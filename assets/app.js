(function () {
  var C = window.DEMO_CONFIG;
  if (!C) { console.error('demo.config.js did not load'); return; }

  var P = C.storagePrefix || 'demo';
  var K = { shop: P + '_shop', signedIn: P + '_signed_in', identity: P + '_messenger_identity', reset: P + '_reset_messenger', pending: P + '_pending_question', used: P + '_session_used' };
  var SHOPS = C.shops, PERSONA = C.persona;
  var APP_ID = C.appId, API_BASE = C.apiBase;
  var REGION = String(C.region || 'us').toUpperCase();

  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

  function personaJwt() { return (window.PERSONA_JWTS && window.PERSONA_JWTS[PERSONA.id]) || window.PERSONA_JWT || null; }
  function isIndex() { return !/how-it-works\.html$/i.test(location.pathname); }
  function shopFromUrl() { var m = /[?&]shop=([a-z]+)/.exec(location.search); return (m && SHOPS[m[1]]) ? m[1] : null; }

  var urlShop = shopFromUrl();
  var signedIn = load(K.signedIn) === '1';
  // The persona is a customer of one shop only; without her signed token the Messenger would reject the boot.
  if (signedIn && (!personaJwt() || (urlShop && urlShop !== PERSONA.shop))) { signedIn = false; store(K.signedIn, null); }
  var SHOP = signedIn ? PERSONA.shop : (urlShop || load(K.shop) || C.defaultShop);
  if (!SHOPS[SHOP]) SHOP = C.defaultShop;
  store(K.shop, SHOP);
  document.documentElement.setAttribute('data-shop', SHOP);

  function pageUrl(shop) { return 'index.html?shop=' + shop + '&intercomTest=true'; }
  function cleanUrl() {
    var u = new URL(location.href);
    if (isIndex()) u.searchParams.set('shop', SHOP); else u.searchParams.delete('shop');
    // In test mode the Messenger only activates on URLs carrying intercomTest=true; harmless when live.
    u.searchParams.set('intercomTest', 'true');
    return u.toString();
  }

  // Intercom sets cookies with a Domain attribute on real hostnames; a host-only delete never matches them.
  function clearIntercomCookies() {
    var parts = location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) domains.push(parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('intercom-') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function clearMessengerStorage() {
    [localStorage, sessionStorage].forEach(function (s) {
      try { Object.keys(s).forEach(function (k) { if (k.indexOf('intercom.') === 0) s.removeItem(k); }); } catch (e) {}
    });
  }
  // Storage is cleared on the next load, not here: the Messenger re-saves its screen and drafts while this page unloads.
  function endSession() {
    if (window.Intercom) window.Intercom('shutdown');
    clearIntercomCookies();
    store(K.reset, '1');
  }
  function restart(opts) {
    opts = opts || {};
    endSession();
    if (opts.signOut) store(K.signedIn, null);
    if (opts.signIn) store(K.signedIn, '1');
    var target = new URL(pageUrl(opts.signIn ? PERSONA.shop : (opts.shop || SHOP)), location.href).toString();
    if (target === location.href) location.reload(); else location.href = target;
  }
  function signIn() { if (personaJwt()) restart({ signIn: true }); }
  function signOut() { store(K.pending, null); restart({ signOut: true }); }
  function setShop(id) {
    if (!SHOPS[id]) return;
    store(K.pending, null);
    restart({ shop: id, signOut: signedIn && id !== PERSONA.shop });
  }
  function newConversation() { store(K.pending, null); restart({}); }

  function messengerDoc() {
    try {
      var f = document.querySelector('iframe[name="intercom-messenger-frame"]');
      return (f && f.contentDocument) || null;
    } catch (e) { return null; }
  }
  function composer() { var d = messengerDoc(); return (d && d.querySelector('[contenteditable="true"]')) || null; }
  function composerHas(text) { var el = composer(); return !!el && el.textContent.indexOf(text) >= 0; }
  // The composer is a Lexical editor: it only picks up a programmatic selection on the next
  // selectionchange event, so the edit that relies on it has to wait a tick.
  function replaceComposer(el, text, cb) {
    var doc = el.ownerDocument;
    el.focus();
    doc.execCommand('selectAll', false, null);
    setTimeout(function () {
      if (text) doc.execCommand('insertText', false, text); else doc.execCommand('delete', false, null);
      setTimeout(cb, 250);
    }, 120);
  }

  // Starts a NEW conversation. showNewMessage is dropped while the Messenger boots and ignored over a draft, hence
  // clear + retry; if it opens the composer without the text, the text is typed in instead.
  function say(text, cb) {
    store(K.used, '1');
    var retries = 0;
    function fire() {
      if (window.Intercom) window.Intercom('showNewMessage', text);
      var polls = 0;
      (function poll() {
        if (composerHas(text)) return cb && cb(true);
        if (++polls < 8) return setTimeout(poll, 200);
        var el = composer();
        if (el && retries >= 1) return replaceComposer(el, text, function () { if (cb) cb(composerHas(text)); });
        if (++retries < 6) return prepare();
        if (cb) cb(false);
      })();
    }
    function prepare() {
      var el = composer();
      if (el && el.textContent.trim() && !composerHas(text)) replaceComposer(el, '', fire); else fire();
    }
    prepare();
  }

  // A hand-off replaces the composer with an email field, so an email follow-up is filled in there.
  function emailField(text) {
    if (!/^\S+@\S+\.\S+$/.test(text)) return null;
    var d = messengerDoc();
    var list = d ? d.querySelectorAll('input[type="email"]') : [];
    for (var i = 0; i < list.length; i++) if (!list[i].disabled && !list[i].readOnly) return list[i];
    return null;
  }
  // The field is a React input: only the native setter plus an input event updates its state.
  function fillField(el, text) {
    var win = el.ownerDocument.defaultView;
    el.focus();
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set.call(el, text);
    el.dispatchEvent(new win.Event('input', { bubbles: true }));
    el.dispatchEvent(new win.Event('change', { bubbles: true }));
    return el.value === text;
  }
  // Types a follow-up into the OPEN conversation (showNewMessage would start a new one); false when there is no composer.
  function reply(text, cb) {
    var field = emailField(text);
    if (field) return cb && cb(fillField(field, text));
    var el = composer();
    if (!el) return cb && cb(false);
    replaceComposer(el, text, function () {
      if (window.Intercom) window.Intercom('show');
      if (cb) cb(composerHas(text));
    });
  }

  // Every new question runs in a fresh Messenger session: each scenario is a different customer, and an e-mail
  // a visitor typed during an earlier hand-off must not follow them into the next conversation.
  // q.signIn true or false picks the identity for this question; left out, the current identity stays.
  function ask(q, cb) {
    var shop = q.shop || SHOP;
    var asPersona = q.signIn === undefined ? (signedIn && !q.signOut && shop === PERSONA.shop)
                                           : (!!q.signIn && !!personaJwt() && shop === PERSONA.shop);
    if (shop !== SHOP || asPersona !== signedIn || load(K.used) === '1' || !isIndex()) {
      store(K.pending, JSON.stringify({ text: q.text, id: q.id || null }));
      restart({ shop: shop, signIn: asPersona, signOut: !asPersona });
      return false;
    }
    say(q.text, cb);
    return true;
  }
  var pendingQuestion = null;
  try { pendingQuestion = JSON.parse(load(K.pending) || 'null'); } catch (e) {}
  store(K.pending, null);
  function whenBooted(fn) {
    var tries = 0;
    (function wait() {
      if ((window.Intercom && window.Intercom.booted) || ++tries > 60) return setTimeout(fn, 400);
      setTimeout(wait, 200);
    })();
  }

  function copyText(text, cb) {
    var done = function (ok) { if (cb) cb(ok); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }

  // The Messenger shows a blank panel when it rejects a signed-in user (bad or expired JWT); the ping says why.
  var identityResult = null, identityWaiters = [];
  function identityStatus(cb) {
    if (!signedIn) return cb({ level: 'visitor', who: 'Visitor · not signed in', detail: 'Fin sees an anonymous visitor and asks for a second detail before it shows any order data.' });
    var who = PERSONA.name + ' · signed in';
    if (identityResult) return cb(identityResult);
    identityWaiters.push(cb);
    if (identityWaiters.length > 1) return;
    var s = window.intercomSettings || {};
    // Mirror the Messenger's own ping: the JWT travels inside user_data, and the edge
    // answers a bare ping (no v/g/s/platform) with a generic 403 whatever the identity.
    var hex = Array.from(crypto.getRandomValues(new Uint8Array(20))).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    var fd = new URLSearchParams();
    fd.append('app_id', s.app_id);
    fd.append('v', '3');
    fd.append('g', hex);
    fd.append('s', (crypto.randomUUID ? crypto.randomUUID() : hex));
    fd.append('r', location.href);
    fd.append('platform', 'web');
    fd.append('installation_type', 'js-snippet');
    fd.append('source', 'apiBoot');
    fd.append('page_title', document.title);
    fd.append('referer', location.href);
    fd.append('user_data', JSON.stringify({ intercom_user_jwt: s.intercom_user_jwt }));
    fetch(s.api_base + '/messenger/web/ping', { method: 'POST', body: fd }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var code = j && j.errors && j.errors[0] && j.errors[0].code;
        if (r.status === 403) return { level: 'bad', who: who, detail: 'Identity rejected (403' + (code ? ', ' + code : '') + '): the Messenger refuses this signed-in customer. Ask Intercom for a fresh persona_jwt.js.' };
        if (r.ok && j.user && j.user.role === 'user_role') return { level: 'ok', who: who, detail: 'Signed identity accepted: Fin knows this customer and skips the identity question.' };
        if (r.ok) return { level: 'warn', who: who, detail: 'The Messenger answered but treated this customer as a visitor. Ask Intercom for a fresh persona_jwt.js.' };
        return { level: 'warn', who: who, detail: 'The Messenger ping answered ' + r.status + '. Reload and check again.' };
      });
    }).catch(function () {
      return { level: 'warn', who: who, detail: 'Could not reach the Messenger API to check the identity.' };
    }).then(function (res) {
      identityResult = res;
      identityWaiters.splice(0).forEach(function (f) { f(res); });
    });
  }

  window.DemoSite = { config: C, APP_ID: APP_ID, REGION: REGION, K: K, SHOP: SHOP, shop: SHOPS[SHOP], signedIn: signedIn, persona: PERSONA,
    canSignIn: !!personaJwt(), pendingQuestion: pendingQuestion, isIndex: isIndex, pageUrl: pageUrl,
    esc: esc, store: store, load: load, copyText: copyText, signIn: signIn, signOut: signOut, setShop: setShop, newConversation: newConversation,
    ask: ask, say: say, reply: reply, composer: composer, messengerDoc: messengerDoc, identityStatus: identityStatus, whenBooted: whenBooted };

  if (location.href !== cleanUrl()) history.replaceState(null, '', cleanUrl());

  var identityNow = signedIn ? PERSONA.id : 'visitor';
  var identityChanged = load(K.identity) !== identityNow;
  if (identityChanged) clearIntercomCookies();
  if (identityChanged || load(K.reset)) {
    store(K.reset, null);
    store(K.used, null);
    clearMessengerStorage();
  }
  store(K.identity, identityNow);

  var settings = { app_id: APP_ID, api_base: API_BASE, alignment: 'right', horizontal_padding: 24, vertical_padding: 24 };
  var look = SHOPS[SHOP].messenger || {};
  for (var m in look) settings[m] = look[m];
  if (signedIn) {
    for (var a in PERSONA.settings) settings[a] = PERSONA.settings[a];
    // Fin only trusts a signed-in profile when the boot carries the signed token.
    settings.intercom_user_jwt = personaJwt();
  }
  window.intercomSettings = settings;
  (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/'+APP_ID;var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(document.readyState==='complete'){l();}else{w.addEventListener('load',l,false);}}})();

})();
