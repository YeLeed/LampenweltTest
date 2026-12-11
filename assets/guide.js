(function () {
  var site = window.DemoSite;
  if (!site) return;
  var C = site.config, esc = site.esc, P = (C.storagePrefix || 'demo');
  var KEY = { closed: P + '_guide_closed', tab: P + '_guide_tab', modes: P + '_guide_modes', state: P + '_guide_state', scroll: P + '_guide_scroll_' };
  var FONT = 'Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  var W = 364;
  var INK = '#15171a', MUTED = '#646a73', FAINT = '#989da5', LINE = '#e5e2dc', CHALK = '#f1efea', PAPER = '#f7f6f3',
    ORANGE = '#ff5600', ORANGE_INK = '#c2410c', ORANGE_SOFT = '#fff3ea', GREEN = '#15803d', GREEN_SOFT = '#e6f4ea';

  var CSS = [
    '.lq-guide{position:fixed;top:0;left:0;bottom:0;width:' + W + 'px;background:' + PAPER + ';color:' + INK + ';z-index:150;display:flex;flex-direction:column;font:13px/1.45 ' + FONT + ';transform:translateX(-100%);transition:transform .25s cubic-bezier(.2,.7,.2,1);border-right:1px solid #dedad2;box-shadow:8px 0 28px rgba(21,23,26,.07);color-scheme:light;-webkit-font-smoothing:antialiased}',
    '.lq-guide *{box-sizing:border-box}',
    '.lq-guide :where(button){font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0;text-align:left}',
    '.lq-guide :where(a){color:inherit}',
    '.lq-guide :focus-visible{outline:2px solid ' + ORANGE + ';outline-offset:2px}',
    'body.lq-guide-open .lq-guide{transform:none}',
    'body.lq-guide-open{padding-left:' + W + 'px}',

    '.lq-head{padding:15px 16px 0;background:#fff;border-bottom:1px solid ' + LINE + '}',
    '.lq-title{display:flex;align-items:center;gap:10px}',
    '.lq-mark{width:10px;height:10px;background:' + ORANGE + ';border-radius:2px;flex:none}',
    '.lq-title h2{margin:0;flex:1;font-size:15.5px;font-weight:650;letter-spacing:-.01em;line-height:1.25}',
    '.lq-title h2 small{display:block;font-size:11.5px;font-weight:500;color:' + MUTED + ';letter-spacing:0}',
    '.lq-close{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:' + MUTED + ';font-size:20px;line-height:1}',
    '.lq-close:hover{background:' + CHALK + ';color:' + INK + '}',
    '.lq-tabs{display:flex;gap:22px;margin-top:13px}',
    '.lq-tabs button{padding:0 0 10px;font-size:13px;font-weight:600;color:' + MUTED + ';border-bottom:2px solid transparent;margin-bottom:-1px}',
    '.lq-tabs button:hover{color:' + INK + '}',
    '.lq-tabs button.on{color:' + INK + ';border-bottom-color:' + ORANGE + '}',

    '.lq-body{flex:1;overflow-y:auto;padding:16px 14px 22px}',
    '.lq-sec{margin:0 0 22px}',
    '.lq-sec>header{margin:0 2px 9px}',
    '.lq-eyebrow{font-size:10.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:' + ORANGE_INK + '}',
    '.lq-sec h3{margin:1px 0 2px;font-size:14.5px;font-weight:650;letter-spacing:-.005em;line-height:1.3}',
    '.lq-sec header p{margin:0;font-size:12px;color:' + MUTED + '}',
    '.lq-h4{margin:13px 2px 6px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:' + MUTED + '}',

    '.lq-item{background:#fff;border:1px solid ' + LINE + ';border-radius:12px;margin-bottom:7px;transition:border-color .15s,box-shadow .15s}',
    '.lq-item:hover{border-color:#cbc7bf}',
    '.lq-item.open{border-color:' + INK + ';box-shadow:0 8px 22px rgba(21,23,26,.09)}',
    '.lq-row{display:flex;align-items:center;gap:8px;padding:9px 10px}',
    '.lq-toggle{flex:1;min-width:0;display:flex;align-items:flex-start;gap:10px}',
    '.lq-id{flex:none;min-width:30px;height:22px;padding:0 6px;border-radius:6px;background:' + CHALK + ';color:' + INK + ';font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;letter-spacing:.02em;margin-top:1px}',
    '.lq-item.asked .lq-id{background:' + ORANGE + ';color:#fff}',
    '.lq-tt{flex:1;min-width:0;display:block}',
    '.lq-tt b{display:block;font-size:13.5px;font-weight:600;line-height:1.3}',
    '.lq-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:3px;font-size:11.5px;color:' + MUTED + '}',
    '.lq-brand{display:inline-flex;align-items:center;gap:5px;font-weight:500}',
    '.lq-brand i,.lq-bdot{width:7px;height:7px;border-radius:50%;display:inline-block;flex:none}',
    '.lq-ll{background:#fab005}.lq-lw{background:#c90728}.lq-lm{background:#9c7f66}',
    '.lq-chip{font-size:10.5px;font-weight:600;border-radius:999px;padding:0 7px;line-height:17px;background:' + CHALK + ';color:#4a4f57}',
    '.lq-chip.lang{background:#e8f0fe;color:#1d4fb8}',
    '.lq-chip.in{background:' + GREEN_SOFT + ';color:' + GREEN + '}',
    '.lq-kbd{margin-left:auto;font-size:10.5px;color:' + FAINT + ';font-variant-numeric:tabular-nums}',
    '.lq-play{flex:none;width:30px;height:30px;border-radius:50%;background:' + INK + ';color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .12s,background .12s}',
    '.lq-play svg{width:11px;height:11px;margin-left:2px}',
    '.lq-play:hover{background:' + ORANGE + ';transform:scale(1.07)}',

    '.lq-detail{padding:0 10px 11px;border-top:1px solid #f0ede8}',
    '.lq-as{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 1px 0;font-size:11.5px;font-weight:600;color:' + MUTED + '}',
    '.lq-seg{display:inline-flex;background:' + CHALK + ';border-radius:8px;padding:2px}',
    '.lq-seg button{font-size:11.5px;font-weight:600;color:' + MUTED + ';padding:3px 9px;border-radius:6px}',
    '.lq-seg button.on{background:#fff;color:' + INK + ';box-shadow:0 1px 2px rgba(21,23,26,.14)}',
    '.lq-steps{list-style:none;margin:10px 0 0;padding:0}',
    '.lq-steps li+li{margin-top:6px}',
    '.lq-step{display:flex;width:100%;gap:9px;align-items:flex-start;padding:8px 9px;border-radius:10px;border:1px solid ' + LINE + ';background:#fbfaf8;transition:border-color .12s,background .12s}',
    '.lq-step:hover{border-color:' + INK + ';background:#fff}',
    '.lq-step .n{flex:none;width:20px;height:20px;border-radius:50%;background:' + LINE + ';color:#4a4f57;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px}',
    '.lq-step.next{border-color:' + ORANGE + ';background:' + ORANGE_SOFT + '}',
    '.lq-step.next .n{background:' + ORANGE + ';color:#fff}',
    '.lq-step.done .n{background:' + GREEN_SOFT + ';color:' + GREEN + '}',
    '.lq-step .b{flex:1;min-width:0;font-size:13px;line-height:1.4;overflow-wrap:anywhere}',
    '.lq-step .b small{display:block;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:' + MUTED + ';margin-bottom:2px}',
    '.lq-step .b small i{font-style:normal;font-weight:500;font-size:11.5px;letter-spacing:0;text-transform:none;margin-left:6px}',
    '.lq-step .b .q{display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}',
    '.lq-step .b em{display:block;font-size:11.5px;color:' + MUTED + ';margin-top:2px}',
    '.lq-step.done .b .q{color:' + MUTED + '}',
    '.lq-step .k{flex:none;font-size:10.5px;color:' + FAINT + ';margin-top:2px;font-variant-numeric:tabular-nums}',
    '.lq-step.next .k{color:' + ORANGE_INK + ';font-weight:600}',
    '.lq-points{margin:12px 2px 0}',
    '.lq-points h4,.lq-data h4{margin:0 0 4px;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:' + MUTED + '}',
    '.lq-points ul{margin:0;padding:0;list-style:none}',
    '.lq-points li{position:relative;padding-left:14px;font-size:12.5px;line-height:1.45;color:#2b2f36;margin-top:4px}',
    '.lq-points li:before{content:"";position:absolute;left:2px;top:7px;width:5px;height:5px;border-radius:50%;background:' + ORANGE + '}',
    '.lq-points li.in:before{background:' + GREEN + '}',
    '.lq-under{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:12px 2px 0;padding-top:10px;border-top:1px dashed ' + LINE + '}',
    '.lq-sysc{font-size:10.5px;font-weight:600;color:#4a4f57;background:' + CHALK + ';border-radius:5px;padding:0 7px;line-height:18px;white-space:nowrap}',
    '.lq-sysc.w{background:' + ORANGE_SOFT + ';color:' + ORANGE_INK + '}',
    '.lq-sysc.h{background:' + GREEN_SOFT + ';color:' + GREEN + '}',
    '.lq-ar{color:' + FAINT + ';font-size:11px}',
    '.lq-under a{margin-left:auto;font-size:11.5px;font-weight:600;color:' + MUTED + ';text-decoration:none;white-space:nowrap}',
    '.lq-under a:hover{color:' + ORANGE_INK + '}',

    '.lq-bpick{display:flex;gap:6px;margin:0 0 16px}',
    '.lq-bpick button{flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:5px;font-size:11.5px;font-weight:600;color:' + MUTED + ';background:#fff;border:1px solid ' + LINE + ';border-radius:9px;padding:7px 6px;white-space:nowrap}',
    '.lq-bpick button:hover{border-color:#cbc7bf;color:' + INK + '}',
    '.lq-bpick button.on{border-color:' + INK + ';color:' + INK + ';box-shadow:0 2px 8px rgba(21,23,26,.08)}',
    '.lq-bhead{display:flex;align-items:center;gap:10px;margin:0 2px 9px}',
    '.lq-bhead>div{flex:1;min-width:0}',
    '.lq-bhead h3{margin:0;font-size:15px;font-weight:650;line-height:1.25}',
    '.lq-bhead p{margin:0;font-size:11.5px;color:' + MUTED + '}',
    '.lq-now{font-size:10.5px;font-weight:700;color:' + GREEN + ';background:' + GREEN_SOFT + ';border-radius:999px;padding:2px 9px;white-space:nowrap}',
    '.lq-btn{font-size:12px;font-weight:600;border:1px solid #d7d3cb;border-radius:999px;padding:4px 12px;background:#fff;white-space:nowrap;text-decoration:none;display:inline-block}',
    '.lq-btn:hover{border-color:' + INK + '}',
    '.lq-btn[disabled]{opacity:.5;cursor:not-allowed}',
    '.lq-data,.lq-cust,.lq-box{background:#fff;border:1px solid ' + LINE + ';border-radius:12px;padding:10px 12px;margin-bottom:7px}',
    '.lq-flow{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-top:6px}',
    '.lq-data p,.lq-box p{margin:8px 0 0;font-size:12px;color:#4a4f57;line-height:1.45}',
    '.lq-cust{font-size:12px;color:#4a4f57}',
    '.lq-cust .nm{display:flex;justify-content:space-between;gap:8px;align-items:baseline}',
    '.lq-cust .nm b{font-size:13px;font-weight:600;color:' + INK + '}',
    '.lq-cust .nm small{font-size:11px;color:' + FAINT + ';white-space:nowrap}',
    '.lq-ids{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 5px}',
    '.lq-ids button{font:11.5px ' + MONO + ';color:' + INK + ';background:' + CHALK + ';border-radius:6px;padding:2px 7px}',
    '.lq-ids button:hover{background:' + INK + ';color:#fff}',

    '.lq-big{display:flex;align-items:center;gap:12px;background:' + INK + ';color:#fff;border-radius:12px;padding:13px 14px;text-decoration:none;margin-bottom:20px}',
    '.lq-big b{display:block;font-size:14px;font-weight:600}',
    '.lq-big span{display:block;font-size:12px;color:#c5c9cf;margin-top:1px}',
    '.lq-big i{margin-left:auto;font-style:normal;color:#ff8a4c;font-size:18px}',
    '.lq-big:hover{background:#25282e}',
    '.lq-proc{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid ' + LINE + ';border-radius:12px;padding:9px 10px 9px 12px;margin-bottom:6px}',
    '.lq-proc>div{flex:1;min-width:0}',
    '.lq-proc b{display:block;font-size:13px;font-weight:600;line-height:1.3}',
    '.lq-proc small{font-size:11.5px;color:' + MUTED + '}',
    '.lq-proc .lq-btn{font-size:11.5px;padding:3px 9px}',
    '.lq-links{display:flex;flex-wrap:wrap;gap:6px}',
    '.lq-box .who{font-size:13px;font-weight:600;color:' + INK + '}',
    '.lq-box .btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}',
    '.lq-keys{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:12px;color:#4a4f57;margin:0}',
    '.lq-keys dt{font-weight:600;color:' + INK + ';white-space:nowrap}',
    '.lq-keys dd{margin:0}',

    '.lq-foot{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid ' + LINE + ';background:#fff;font-size:12px;color:#4a4f57}',
    '.lq-who{flex:1;min-width:0;display:flex;align-items:center;gap:8px;cursor:help}',
    '.lq-who .t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.lq-who .dot{width:8px;height:8px;border-radius:50%;background:#b6bac1;flex:none}',
    '.lq-who.ok .dot{background:' + GREEN + ';box-shadow:0 0 0 3px rgba(21,128,61,.18)}',
    '.lq-who.warn .dot{background:#d97706}',
    '.lq-who.bad .dot{background:#dc2626;box-shadow:0 0 0 3px rgba(220,38,38,.18)}',
    '.lq-who.bad{color:#b91c1c}',

    '.lq-tab{position:fixed;left:16px;bottom:16px;z-index:150;background:' + INK + ';color:#fff;border:0;border-radius:999px;padding:9px 16px 9px 13px;font:600 13px ' + FONT + ';cursor:pointer;box-shadow:0 8px 24px rgba(21,23,26,.28);display:flex;align-items:center;gap:8px}',
    '.lq-tab:before{content:"";width:8px;height:8px;border-radius:2px;background:' + ORANGE + '}',
    '.lq-tab:hover{background:#2b2f36}',
    'body.lq-guide-open .lq-tab{display:none}',
    '.lq-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:' + INK + ';color:#fff;padding:10px 16px;border-radius:999px;font:13px ' + FONT + ';z-index:300;opacity:0;transition:opacity .2s;pointer-events:none;max-width:90vw;text-align:center;box-shadow:0 8px 24px rgba(21,23,26,.3)}',
    '.lq-toast.show{opacity:1}',
    '.lq-toast.bad{background:#b91c1c}',
    '@media (max-width:1100px){body.lq-guide-open{padding-left:0}}',
    '@media (prefers-reduced-motion:reduce){.lq-guide,.lq-item,.lq-play{transition:none}}'
  ].join('');

  var PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 1.3v9.4L10.4 6z" fill="currentColor"/></svg>';
  var TABS = [['cases', 'Use cases'], ['brands', 'Brands'], ['office', 'Back office']];

  var persona = site.persona, shops = C.shops, bo = C.backOffice || {};
  var firstName = persona.name.split(' ')[0];
  function brandOf(shop) { return (shops[shop] && shops[shop].parent) || shop; }
  var cards = [], byId = {}, keyMap = {};
  (C.groups || []).forEach(function (g) {
    (g.cards || []).forEach(function (c) { c.group = g; cards.push(c); byId[c.id] = c; if (c.key) keyMap[c.key] = c.id; });
  });

  function sessionGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function parse(text, fallback) { try { return JSON.parse(text) || fallback; } catch (e) { return fallback; } }

  var tab = site.load(KEY.tab);
  if (!TABS.some(function (t) { return t[0] === tab; })) tab = 'cases';
  var modes = parse(site.load(KEY.modes), {});
  var st = parse(sessionGet(KEY.state), { open: null, asked: null, next: 0 });
  if (!byId[st.open]) st.open = null;
  if (!byId[st.asked]) { st.asked = null; st.next = 0; }
  function saveState() { sessionSet(KEY.state, JSON.stringify(st)); }
  if (site.isIndex() && st.brand !== brandOf(site.SHOP)) { st.brand = brandOf(site.SHOP); saveState(); }

  // A signed-in run only exists for the persona's own questions; every other question runs as a visitor.
  function personaCard(c) { return c.who === persona.id && site.canSignIn; }
  function mode(c) {
    if (!personaCard(c)) return 'visitor';
    return modes[c.id] || (site.signedIn ? 'persona' : 'visitor');
  }
  function replies(c) {
    var m = mode(c);
    return (c.then || []).filter(function (t) { return !(m === 'persona' && t.visitorOnly); });
  }

  var bodyEl, tabsEl, whoEl, toastEl, toastTimer, identity = null;
  function toast(msg, bad) {
    toastEl.textContent = msg;
    toastEl.className = 'lq-toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, bad ? 5000 : 3000);
  }
  function copy(text, okMsg) {
    site.copyText(text, function (ok) {
      if (ok) toast(okMsg || 'Copied to clipboard'); else toast('Could not copy. Select the text and press ⌘C.', true);
    });
  }

  function typed(ok, c) {
    if (ok) toast('Question typed into a new conversation. Press Return to send.');
    else toast('The Messenger did not take the question. Press ' + (c && c.key ? '⌥' + c.key : 'the play button') + ' again once it has loaded.', true);
  }
  function ask(id) {
    var c = byId[id];
    if (!c) return;
    st.open = id; st.asked = id; st.next = 0;
    saveState();
    if (tab === 'office') { tab = 'cases'; site.store(KEY.tab, tab); }
    render();
    reveal(id);
    var m = mode(c);
    var direct = site.ask({ text: c.prompt, shop: c.shop, id: c.id, signIn: m === 'persona' }, function (ok) { typed(ok, c); });
    if (!direct) toast('Opening ' + shops[c.shop].name + (m === 'persona' ? ', signed in as ' + persona.name : '') + '…');
  }
  // Replies go into the conversation that is already open; starting a new one would lose Fin's context.
  function reply(id, n) {
    var c = byId[id], t = c && replies(c)[n];
    if (!t) return;
    site.reply(t.text, function (ok) {
      if (!ok) return copy(t.text, 'No open conversation to type into. Copied instead: click the Messenger composer and paste.');
      toast('Reply typed into the conversation. Press Return to send.');
      st.asked = id; st.next = n + 1;
      saveState();
      render();
    });
  }
  function nextReply() {
    var c = byId[st.asked];
    if (!c) return toast('Ask a question first.', true);
    var list = replies(c);
    if (!list.length) return toast('No replies prepared for this question.', true);
    if (st.next >= list.length) return toast('All replies for this question have been used.', true);
    reply(c.id, st.next);
  }

  function setOpen(open) {
    document.body.classList.toggle('lq-guide-open', open);
    site.store(KEY.closed, open ? '0' : '1');
  }
  function saveScroll() { sessionSet(KEY.scroll + tab, bodyEl.scrollTop); }
  function setTab(t) {
    saveScroll();
    tab = t;
    site.store(KEY.tab, t);
    render();
    bodyEl.scrollTop = +sessionGet(KEY.scroll + t) || 0;
  }
  function reveal(id) {
    var el = bodyEl.querySelector('.lq-item[data-id="' + id + '"]');
    if (!el) return;
    var b = bodyEl.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (r.top < b.top + 8 || r.bottom > b.bottom - 8) bodyEl.scrollTop += r.top - b.top - 12;
  }

  function sysChip(s) {
    var cls = /\(write\)/.test(s) ? ' w' : (/hand-off/i.test(s) ? ' h' : '');
    return '<span class="lq-sysc' + cls + '">' + esc(s) + '</span>';
  }
  function stepHtml(o) {
    return '<li><button type="button" class="lq-step' + (o.done ? ' done' : '') + (o.next ? ' next' : '') + '" ' + o.attr +
      ' title="Types this into the Messenger. Shift-click copies it."><span class="n">' + (o.done ? '✓' : o.n) + '</span>' +
      '<span class="b"><small>' + esc(o.cap) + (o.label ? '<i>' + esc(o.label) + '</i>' : '') + '</small><span class="q">' + esc(o.text) + '</span>' + (o.note ? '<em>' + esc(o.note) + '</em>' : '') + '</span>' +
      (o.key ? '<span class="k">' + esc(o.key) + '</span>' : '') + '</button></li>';
  }
  function detailHtml(c, asked, m) {
    var id = esc(c.id), list = replies(c);
    var html = '<div class="lq-detail">';
    if (personaCard(c)) {
      html += '<div class="lq-as"><span>Ask as</span><span class="lq-seg">' +
        '<button type="button" data-mode="' + id + ':visitor"' + (m === 'visitor' ? ' class="on"' : '') + '>Visitor</button>' +
        '<button type="button" data-mode="' + id + ':persona"' + (m === 'persona' ? ' class="on"' : '') + '>' + esc(firstName) + ', signed in</button></span></div>';
    }
    html += '<ol class="lq-steps">' + stepHtml({ n: 1, cap: 'Customer asks' + (c.lang ? ', in ' + c.lang : ''), text: c.prompt, attr: 'data-ask="' + id + '"',
      done: asked, next: !asked, key: c.key ? '⌥' + c.key : '' });
    list.forEach(function (t, i) {
      var next = asked && i === st.next;
      html += stepHtml({ n: i + 2, cap: 'Then reply', label: t.label, text: t.text, note: t.note, attr: 'data-reply="' + id + ':' + i + '"',
        done: asked && i < st.next, next: next, key: next ? '⌥0' : '' });
    });
    html += '</ol>';
    var points = (c.points || []).filter(function (p) { return !(m === 'persona' && p.visitorOnly); });
    html += '<div class="lq-points"><h4>Point out</h4><ul>' +
      (m === 'persona' && c.signedIn ? '<li class="in">' + esc(c.signedIn) + '</li>' : '') +
      points.map(function (p) { return '<li>' + esc(p.text || p) + '</li>'; }).join('') + '</ul></div>';
    var link = (bo.procedure && c.proc) ? '<a href="' + esc(bo.procedure.replace('{id}', c.proc)) + '" target="_blank" rel="noopener" title="Open the procedure behind this answer in the Fin workspace">Procedure ↗</a>' : '';
    html += '<div class="lq-under">' + (c.systems || []).map(sysChip).join('<span class="lq-ar">→</span>') + link + '</div>';
    return html + '</div>';
  }
  function itemHtml(c, view) {
    var id = esc(c.id), open = st.open === c.id, asked = st.asked === c.id, m = mode(c);
    var meta = (view === 'brands' ? '<span class="lq-chip">' + esc(c.group.short || c.group.title) + '</span>'
        : '<span class="lq-brand"><i class="lq-' + esc(brandOf(c.shop)) + '"></i>' + esc(shops[brandOf(c.shop)].name) + '</span>') +
      (c.lang ? '<span class="lq-chip lang">' + esc(c.lang) + '</span>' : '') +
      (m === 'persona' ? '<span class="lq-chip in">Signed in</span>' : '') +
      (c.key ? '<span class="lq-kbd">⌥' + c.key + '</span>' : '');
    return '<div class="lq-item' + (open ? ' open' : '') + (asked ? ' asked' : '') + '" data-id="' + id + '"><div class="lq-row">' +
      '<button type="button" class="lq-toggle" data-open="' + id + '" aria-expanded="' + open + '">' +
        '<span class="lq-id">' + esc(c.id.replace(/^X\d+$/, '+')) + '</span><span class="lq-tt"><b>' + esc(c.title) + '</b><span class="lq-meta">' + meta + '</span></span></button>' +
      '<button type="button" class="lq-play" data-ask="' + id + '" title="Ask Fin' + (c.key ? ' (⌥' + c.key + ')' : '') + '" aria-label="Ask Fin: ' + esc(c.title) + '">' + PLAY + '</button></div>' +
      (open ? detailHtml(c, asked, m) : '') + '</div>';
  }

  function casesHtml() {
    return (C.groups || []).map(function (g) {
      return '<section class="lq-sec"><header>' + (g.eyebrow ? '<div class="lq-eyebrow">' + esc(g.eyebrow) + '</div>' : '') + '<h3>' + esc(g.title) + '</h3>' +
        (g.note ? '<p>' + esc(g.note) + '</p>' : '') + '</header>' + (g.cards || []).map(function (c) { return itemHtml(c, 'cases'); }).join('') + '</section>';
    }).join('');
  }
  function custHtml(c) {
    var pair = c.surname + ', ' + c.postcode;
    return '<div class="lq-cust"><div class="nm"><b>' + esc(c.name) + '</b><small>' + esc(c.place) + '</small></div>' +
      '<div class="lq-ids"><button type="button" data-copytext="' + esc(pair) + '" title="Copy">' + esc(pair) + '</button>' +
      '<button type="button" data-copytext="' + esc(c.email) + '" title="Copy">' + esc(c.email) + '</button></div>Orders: ' + esc(c.orders) + '</div>';
  }
  // One brand at a time: on a shop front the picker and the page move together; on the how-it-works page it only browses.
  function brandsHtml() {
    var ids = Object.keys(shops).filter(function (b) { return !shops[b].parent; });
    var id = brandOf(shops[st.brand] ? st.brand : site.SHOP);
    var s = shops[id];
    var domains = Object.keys(shops).filter(function (b) { return brandOf(b) === id; }).map(function (b) { return shops[b].domain; }).join(' · ');
    var people = (C.customers || []).filter(function (x) { return brandOf(x.shop) === id; });
    var onScreen = id === brandOf(site.SHOP) && site.isIndex();
    return '<div class="lq-bpick" role="tablist">' + ids.map(function (b) {
        return '<button type="button" role="tab" data-brand="' + esc(b) + '"' + (b === id ? ' class="on" aria-selected="true"' : '') + '><i class="lq-bdot lq-' + esc(b) + '"></i>' + esc(shops[b].name) + '</button>';
      }).join('') + '</div>' +
      '<section class="lq-sec"><div class="lq-bhead"><div><h3>' + esc(s.name) + '</h3><p>' + esc(domains) + '</p></div>' +
      (onScreen ? '<span class="lq-now">On screen</span>' : '<button type="button" class="lq-btn" data-shop="' + esc(id) + '">Open shop</button>') + '</div>' +
      '<div class="lq-data"><h4>Where the data lives</h4><div class="lq-flow">' + (s.sources || []).map(sysChip).join('') + '</div><p>' + esc(s.systems) + '</p></div>' +
      '<div class="lq-h4">Test customer' + (people.length === 1 ? '' : 's') + '</div>' + people.map(custHtml).join('') +
      '<div class="lq-h4">Use cases</div>' + cards.filter(function (c) { return brandOf(c.shop) === id; }).map(function (c) { return itemHtml(c, 'brands'); }).join('') + '</section>';
  }
  function officeHtml() {
    var how = site.isIndex()
      ? '<a class="lq-big" href="how-it-works.html"><div><b>How it works</b><span>Architecture, data per brand, write-back safeguards, testing</span></div><i>→</i></a>'
      : '<a class="lq-big" href="' + esc(site.pageUrl(site.SHOP)) + '"><div><b>Back to the shop</b><span>' + esc(shops[site.SHOP].name) + '</span></div><i>→</i></a>';
    var procs = (bo.procedures || []).map(function (p) {
      return '<div class="lq-proc"><div><b>' + esc(p.name) + '</b><small>' + esc(p.covers) + '</small></div>' +
        (bo.procedure ? '<a class="lq-btn" target="_blank" rel="noopener" href="' + esc(bo.procedure.replace('{id}', p.id)) + '">Open ↗</a>' : '') +
        (bo.simulations ? '<a class="lq-btn" target="_blank" rel="noopener" href="' + esc(bo.simulations.replace('{id}', p.id)) + '">Tests ↗</a>' : '') + '</div>';
    }).join('');
    var links = (bo.links || []).map(function (l) { return '<a class="lq-btn" target="_blank" rel="noopener" href="' + esc(l.href) + '">' + esc(l.label) + ' ↗</a>'; }).join('');
    return how +
      (procs ? '<section class="lq-sec"><header><h3>Procedures</h3><p>What Fin follows for each use case, and the tests that prove it.</p></header>' + procs + '</section>' : '') +
      (links ? '<section class="lq-sec"><header><h3>Fin workspace</h3><p>' + esc(site.APP_ID) + ' · ' + esc(site.REGION) + ' hosting</p></header><div class="lq-links">' + links + '</div></section>' : '') +
      '<section class="lq-sec"><header><h3>This session</h3></header><div class="lq-box"><div class="who" data-id-who></div><p data-id-detail></p><div class="btns">' +
        (site.signedIn ? '<button type="button" class="lq-btn" data-act="signout">Sign out</button>'
          : '<button type="button" class="lq-btn" data-act="signin"' + (site.canSignIn ? '' : ' disabled title="Needs persona_jwt.js next to index.html"') + '>Sign in as ' + esc(persona.name) + '</button>') +
        '<button type="button" class="lq-btn" data-act="new">New session</button></div></div></section>' +
      '<section class="lq-sec"><header><h3>Shortcuts</h3></header><div class="lq-box"><dl class="lq-keys">' +
        '<dt>⌥ 1 to 9</dt><dd>Ask questions 1A to 3C</dd><dt>⌥ 0</dt><dd>Type the next reply</dd><dt>⇧ click</dt><dd>Copy instead of typing</dd><dt>?</dt><dd>Show or hide this menu</dd></dl></div></section>';
  }

  function paintIdentity() {
    if (!identity) return;
    var label = identity.level === 'visitor' ? 'Fin sees a visitor'
      : identity.level === 'ok' ? 'Fin sees ' + persona.name + ', verified'
      : persona.name + (identity.level === 'bad' ? ': identity rejected' : ': identity not confirmed');
    whoEl.className = 'lq-who ' + identity.level;
    whoEl.title = identity.detail;
    whoEl.querySelector('.t').textContent = label;
    var who = bodyEl.querySelector('[data-id-who]'), detail = bodyEl.querySelector('[data-id-detail]');
    if (who) who.textContent = label;
    if (detail) detail.textContent = identity.detail;
  }
  function render() {
    var top = bodyEl.scrollTop;
    bodyEl.innerHTML = tab === 'brands' ? brandsHtml() : tab === 'office' ? officeHtml() : casesHtml();
    bodyEl.scrollTop = top;
    tabsEl.querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.tab === tab;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
    });
    paintIdentity();
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var panel = document.createElement('aside');
    panel.className = 'lq-guide';
    panel.setAttribute('aria-label', 'Demo menu');
    panel.innerHTML = '<div class="lq-head"><div class="lq-title"><span class="lq-mark"></span><h2>Demo menu<small>Fin for LUQOM Group</small></h2>' +
      '<button type="button" class="lq-close" aria-label="Close the menu" title="Close (?)">&times;</button></div>' +
      '<div class="lq-tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" role="tab" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="lq-body"></div>' +
      '<div class="lq-foot"><span class="lq-who"><span class="dot"></span><span class="t">Checking identity…</span></span>' +
      '<button type="button" class="lq-btn" data-act="new" title="Forget the Messenger session and reload">New session</button></div>';
    document.body.appendChild(panel);
    bodyEl = panel.querySelector('.lq-body');
    tabsEl = panel.querySelector('.lq-tabs');
    whoEl = panel.querySelector('.lq-who');

    var opener = document.createElement('button');
    opener.className = 'lq-tab';
    opener.type = 'button';
    opener.textContent = 'Demo menu';
    document.body.appendChild(opener);

    toastEl = document.createElement('div');
    toastEl.className = 'lq-toast';
    document.body.appendChild(toastEl);

    render();
    site.identityStatus(function (res) { identity = res; paintIdentity(); });

    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !panel.contains(b)) return;
      var d = b.dataset, parts;
      if (b.classList.contains('lq-close')) return setOpen(false);
      if (d.tab) return setTab(d.tab);
      if (d.open) {
        st.open = st.open === d.open ? null : d.open;
        saveState();
        render();
        if (st.open) reveal(st.open);
        return;
      }
      if (d.ask) return e.shiftKey ? copy(byId[d.ask].prompt, 'Question copied') : ask(d.ask);
      if (d.reply) {
        parts = d.reply.split(':');
        return e.shiftKey ? copy(replies(byId[parts[0]])[+parts[1]].text) : reply(parts[0], +parts[1]);
      }
      if (d.mode) {
        parts = d.mode.split(':');
        modes[parts[0]] = parts[1];
        site.store(KEY.modes, JSON.stringify(modes));
        if (st.asked === parts[0]) { st.asked = null; st.next = 0; saveState(); }
        return render();
      }
      if (d.brand) {
        st.brand = d.brand; saveState(); render(); bodyEl.scrollTop = 0; saveScroll();
        if (site.isIndex() && brandOf(site.SHOP) !== d.brand) site.setShop(d.brand);
        return;
      }
      if (d.shop) return site.setShop(d.shop);
      if (d.copytext) return copy(d.copytext);
      if (d.act === 'signin') return site.signIn();
      if (d.act === 'signout') return site.signOut();
      if (d.act === 'new') {
        st.asked = null; st.next = 0;
        saveState();
        return site.newConversation();
      }
    });
    opener.addEventListener('click', function () { setOpen(true); });

    function onKey(e) {
      var t = e.target;
      var editing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      if (e.altKey && /^Digit[0-9]$/.test(e.code)) {
        var digit = +e.code.slice(5);
        if (digit === 0) { e.preventDefault(); return nextReply(); }
        if (keyMap[digit]) { e.preventDefault(); ask(keyMap[digit]); }
        return;
      }
      if (editing) return;
      if (e.key === '?') setOpen(!document.body.classList.contains('lq-guide-open'));
    }
    document.addEventListener('keydown', onKey);
    // The Messenger's composer lives in a same-origin iframe, so the ⌥ shortcuts need a listener there too once it exists.
    setInterval(function () {
      var d = site.messengerDoc();
      if (d && !d.__lqKeys) { d.__lqKeys = true; d.addEventListener('keydown', onKey, true); }
    }, 1000);

    setOpen(site.load(KEY.closed) !== '1');
    bodyEl.scrollTop = +sessionGet(KEY.scroll + tab) || 0;
    bodyEl.addEventListener('scroll', saveScroll);
    if (st.open) reveal(st.open);

    var pending = site.pendingQuestion;
    if (pending && pending.text) {
      var pc = byId[pending.id];
      toast('Asking Fin' + (pc ? ' · ' + pc.id : '') + '…');
      site.whenBooted(function () {
        site.say(pending.text, function (ok) { typed(ok, pc); });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
