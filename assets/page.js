(function () {
  var site = window.DemoSite;
  if (!site) return;
  var C = site.config, S = site.shop, esc = site.esc, persona = site.persona;
  var SK = (window.DEMO_SKINS || {})[site.SHOP] || {};
  var T = SK.theme || 'lw', CUR = S.currency || '€';
  document.documentElement.setAttribute('data-theme', T);

  var svg = function (body, o) { o = o || {}; return '<svg viewBox="0 0 ' + (o.vb || '24 24') + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.fill ? 'none' : 'currentColor') + '" stroke-width="' + (o.w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>'; };
  var ICON = {
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    heart: svg('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10Z"/>'),
    cart: svg('<path d="M3 4h2.500l2.200 11h10.300l1.800-8H6.500"/><circle cx="9.500" cy="19" r="1.400"/><circle cx="17" cy="19" r="1.400"/>'),
    bag: svg('<path d="M5 8h14l-1.400 11.200a1 1 0 0 1-1 .8H7.400a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.100"/>'),
    check: svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>', { w: 2.2 }),
    undo: svg('<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="M8 5 4 9l4 4"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
    right: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { w: 2 }),
    left: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', { w: 2 }),
    cal: svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>'),
    out: svg('<path d="M10 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4M15 8l4 4-4 4M19 12H9"/>'),
    star: svg('<path d="m12 3 2.700 5.800 6.300.800-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.800L12 3Z"/>', { fill: 'currentColor' }),
    box: svg('<path d="m3 7.500 9-4.500 9 4.500v9L12 21l-9-4.500v-9Z"/><path d="m3 7.500 9 4.500 9-4.500M12 12v9"/>'),
    doc: svg('<path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
    'return': svg('<path d="M4 9h11a5 5 0 0 1 0 10H9"/><path d="M8 5 4 9l4 4"/>'),
    shield: svg('<path d="M12 3 5 6v5c0 4.500 2.900 8.300 7 10 4.100-1.700 7-5.500 7-10V6l-7-3Z"/><path d="m9.200 12 2 2 3.800-4"/>'),
    tag: svg('<path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.500" cy="8.500" r="1.300"/>'),
    cancel: svg('<circle cx="12" cy="12" r="9"/><path d="m8.500 8.500 7 7M15.500 8.500l-7 7"/>')
  };
  var OK = '<span class="okc">' + ICON.check + '</span>';

  function money(v) { return esc(CUR) + esc(v); }
  function im(src, alt, cls) {
    var m = /\/plain\/(https:.+)$/.exec(src || '');
    return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="' + esc(src) + '" alt="' + esc(alt || '') + '"' + (m ? ' data-alt="' + esc(m[1]) + '"' : '') + '>';
  }
  function dotsHtml(n, on) {
    var d = '';
    for (var i = 0; i < n; i++) d += '<i' + (i === (on || 0) ? ' class="on"' : '') + '></i>';
    return '<div class="dots">' + d + '</div>';
  }
  function rail(cls, items, dots) {
    return '<div class="rail ' + cls + '"><button class="rail-btn prev" type="button" data-rail="-1" aria-label="Previous">' + ICON.left + '</button>' +
      '<div class="rail-track">' + items.join('') + '</div>' +
      '<button class="rail-btn next" type="button" data-rail="1" aria-label="Next">' + ICON.right + '</button>' + (dots ? dotsHtml(dots) : '') + '</div>';
  }
  function head(title) { return title ? '<h2 class="sh">' + esc(title) + '</h2>' : ''; }
  function sec(cls, inner) { return '<section class="sec ' + cls + '"><div class="wrap">' + inner + '</div></section>'; }

  function logoHtml() {
    var w = S.wordmark || [S.name];
    var mark = '<span class="wordmark">' + esc(w[0]) + (w[1] ? '<b>' + esc(w[1]) + '</b>' : '') + (w[2] ? '<i>' + esc(w[2]) + '</i>' : '') + (w[3] ? '<b>' + esc(w[3]) + '</b>' : '') + '</span>';
    if (!S.logo) return mark;
    return '<img src="' + esc(S.logo) + '" alt="' + esc(S.name) + '" data-fallback="1">' + '<template>' + mark + '</template>';
  }

  var BRAND = S.parent || site.SHOP;
  var family = Object.keys(C.shops).filter(function (id) { return id === BRAND || C.shops[id].parent === BRAND; });
  function ribbonHtml() {
    var country = family.length < 2 ? '' : '<div class="country" aria-label="Country shop">' + family.map(function (id) {
      return '<button type="button" data-shop="' + esc(id) + '"' + (id === site.SHOP ? ' class="on"' : '') + ' title="' + esc(C.shops[id].domain) + '">' + esc(C.shops[id].country || C.shops[id].name) + '</button>';
    }).join('') + '</div>';
    return '<div class="ribbon"><div class="wrap"><span class="grp">LUQOM Group <span>·</span> Fin AI Agent demo</span><div class="tabs">' +
      Object.keys(C.shops).filter(function (id) { return !C.shops[id].parent; }).map(function (id) { return '<button type="button" data-shop="' + esc(id) + '"' + (id === BRAND ? ' class="on"' : '') + '>' + esc(C.shops[id].name) + '</button>'; }).join('') +
      '</div>' + country + '<a class="how" href="how-it-works.html">How it works →</a></div></div>';
  }

  function uspHtml() {
    if (T === 'll') {
      return '<div class="usp"><div class="wrap"><div class="l">' + SK.usp.map(function (u) { return '<span>' + OK + '<span>' + u + '</span></span>'; }).join('') + '</div>' +
        '<div class="r">' + (SK.uspRight || []).map(function (u) { return '<button type="button" data-act="service">' + esc(u) + '</button>'; }).join('') + '</div></div></div>';
    }
    return '<div class="usp"><div class="wrap">' + SK.usp.map(function (u) { return '<span>' + (ICON[u[0]] || ICON.check) + esc(u[1]) + '</span>'; }).join('') + '</div></div>';
  }

  function accountHtml() {
    var first = persona.name.split(' ')[0];
    if (site.signedIn) {
      return '<span class="act me" title="' + esc(persona.name) + '">' + ICON.user + '<span>' + esc(first) + '</span></span>' +
        '<button class="act" type="button" data-act="signout">' + ICON.out + '<span>Sign out</span></button>';
    }
    if (T === 'lm') return '';
    var can = site.canSignIn && site.SHOP === persona.shop;
    return '<button class="act" type="button" data-act="signin"' + (can ? '' : ' title="The demo customer account is on ' + esc(C.shops[persona.shop].name) + '"') + '>' + ICON.user + '<span>Sign in</span></button>';
  }
  function headerHtml() {
    var search = '<div class="search"><span>' + esc(SK.search) + '</span>' + ICON.search + '</div>';
    var acts;
    if (T === 'll') acts = accountHtml() + '<span class="act">' + ICON.heart + '<span>Wishlist</span></span><span class="act">' + ICON.cart + '<span>Basket</span></span>';
    else acts = '<button class="act" type="button" data-act="service">' + ICON.info + '<span>Service</span></button>' + accountHtml() + '<span class="act">' + ICON.bag + '<span>Basket</span></span>';
    var rating = SK.rating ? '<div class="rating"><span>Rating: <b>' + esc(SK.rating) + '</b></span><span class="stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<i' + (i === 5 ? ' class="half"' : '') + '>' + ICON.star + '</i>'; }).join('') + '</span></div>' : '';
    var nav = '<nav class="nav"><div class="wrap">' + SK.nav.map(function (n) {
      return '<a href="#" onclick="return false"' + (n[2] ? ' class="' + esc(n[2]) + '"' : '') + '>' + esc(n[0]) + (n[1] ? '<i class="caret"></i>' : '') + (n[2] === 'sale' ? '<span class="pct">%</span>' : '') + '</a>';
    }).join('') + '</div></nav>';
    return '<header class="hdr"><div class="wrap"><a class="logo" href="' + esc(site.pageUrl(site.SHOP)) + '" aria-label="' + esc(S.name) + '">' + logoHtml() + '</a>' +
      search + rating + '<div class="hdr-actions">' + acts + '</div></div>' + nav + '</header>';
  }

  function promoHtml() {
    var p = SK.promo;
    if (!p) return '';
    return '<div class="promo"><div class="wrap">' + (T === 'll' ? '<span class="gift">🎁</span>' : '') + '<span class="pt">' + p.text + '</span>' +
      '<button class="code" type="button" data-copy="' + esc(p.code) + '"><span>' + esc(p.codeLabel) + '</span><b>' + esc(p.code) + '</b>' + ICON.copy + '<span class="cp">' + esc(p.copy) + '</span></button>' +
      '<span class="count"' + (p.until ? ' data-until="' + esc(p.until) + '"' : '') + '>' + ICON.info + '<span></span></span></div></div>';
  }

  function heroHtml() {
    var h = SK.hero;
    if (T === 'll') {
      return '<section class="hero"><div class="wrap"><div class="panel"><div class="ph">' + im(h.img, '') + '</div>' +
        '<div class="tx"><div class="t1">' + esc(h.title) + '</div><div class="t2">' + h.sub + '</div><span class="cta">' + esc(h.cta) + ' →</span></div>' +
        '<div class="badge"><b>' + esc(h.badge) + '</b><span>' + esc(h.badgeText) + '</span></div></div></div></section>';
    }
    if (T === 'lw') {
      return '<section class="hero"><div class="panel"><div class="tx"><span class="k">' + esc(h.kicker) + '</span><span class="t">' + esc(h.title).replace(' ', '<br>') + '</span></div>' +
        '<div class="ph">' + im(h.img2, '', 'b') + im(h.img, '', 'a') + '</div>' +
        '<div class="offer"><span>' + esc(h.lead) + '</span><b>' + esc(h.big) + '</b><span>' + esc(h.sub) + '</span><span class="cta">' + esc(h.cta) + '</span></div>' +
        '<div class="badge"><i>+</i><span>' + esc(h.badgeLead) + '</span><b>' + esc(h.badge) + '</b><span>' + esc(h.badgeText) + '</span></div></div></section>';
    }
    return '<section class="hero"><div class="panel"><button class="rail-btn prev" type="button" aria-label="Previous">' + ICON.left + '</button>' +
      '<div class="slide" data-ph>' + im(h.img, h.alt) + '<div class="fb"><span>' + esc(h.kicker) + '</span><b>' + esc(h.title) + '</b><span class="cta">' + esc(h.cta) + '</span></div></div>' +
      '<button class="rail-btn next" type="button" aria-label="Next">' + ICON.right + '</button></div>' + dotsHtml(h.dots, h.on) + '</section>';
  }

  function ordersHtml() {
    var first = persona.name.split(' ')[0];
    return '<section class="account"><div class="wrap"><div class="card"><div class="top"><span class="av">' + esc(persona.initials) + '</span><div>' +
      '<h2>Welcome back, ' + esc(first) + '</h2><p>' + esc(persona.subtitle) + '</p></div></div>' +
      '<table class="orders"><thead><tr><th>Order</th><th>Placed</th><th>Items</th><th>Status</th><th></th></tr></thead><tbody>' +
      persona.orders.map(function (o) {
        return '<tr><td class="no">' + esc(o.number) + '</td><td class="when">' + esc(o.when) + '</td><td>' + esc(o.items) + '</td>' +
          '<td><span class="pill ' + esc(o.kind) + '">' + esc(o.status) + '</span></td><td class="acts">' +
          (o.actions || []).map(function (a) { return '<button class="link-btn" type="button" data-ask="' + esc(a.ask) + '">' + esc(a.label) + '</button>'; }).join('') + '</td></tr>';
      }).join('') + '</tbody></table></div></div></section>';
  }

  function productHtml(p, s) {
    var img = '<div class="pi" data-ph>' + im(p.img, p.name) + '</div>';
    if (T === 'll') {
      return '<div class="pcard"><div class="pw">' + img + (p.tag ? '<span class="ptag' + (s.big ? ' deal' : '') + '">' + esc(p.tag) + '</span>' : '') + '<span class="heart">' + ICON.heart + '</span></div>' +
        '<div class="pb"><div class="pn">' + esc(p.name) + '</div><div class="rrp">RRP: ' + money(p.rrp) + '</div><div class="pp">' + money(p.price) + '</div>' +
        '<span class="cartbtn">' + ICON.cart + esc(s.cart || 'Add to basket') + '</span><span class="morebtn">More information</span></div></div>';
    }
    if (T === 'lw') {
      return '<div class="pcard"><div class="pw">' + img + '<span class="heart">' + ICON.heart + '</span></div>' +
        '<div class="pb">' + (p.tag ? '<span class="ptag">' + esc(p.tag) + '</span>' : '') + '<div class="pp">' + money(p.price) + '</div><div class="rrp">RRP ' + money(p.rrp) + '</div>' +
        '<div class="pn">' + esc(p.name) + '</div>' + (p.stock ? '<div class="stock">' + OK + '<span>' + esc(p.stock) + '</span></div>' : '') +
        (p.delivery ? '<div class="deliv">' + ICON.cal + '<span>' + esc(p.delivery) + '</span></div>' : '') + '</div></div>';
    }
    return '<div class="pcard">' + (p.tag ? '<span class="ptag">' + esc(p.tag) + '</span>' : '') + img +
      '<div class="pb"><div class="pn">' + esc(p.name) + '</div><div class="pp">' + money(p.price) + '</div>' +
      '<div class="rrp">RRP <s>' + money(p.rrp) + '</s> <span class="bar">|</span> <span class="save">RRP ' + money(p.save) + '</span></div>' +
      (p.stock ? '<div class="stock">' + OK + '<span>' + esc(p.stock) + '</span></div>' : '') + '</div></div>';
  }

  function linkHtml(l) {
    if (typeof l === 'string') return '<span class="fl">' + esc(l) + '</span>';
    return '<button type="button" class="fl' + (l[2] ? ' strong' : '') + '" data-ask="' + esc(l[1]) + '">' + esc(l[0]) + '</button>';
  }
  function chipHtml(c) { return '<span class="chip' + (c.img ? '' : ' noimg') + '" data-ph>' + (c.img ? im(c.img, c.label) : '') + '<em>' + esc(c.label) + '</em></span>'; }

  var SECTION = {
    cats: function (s) {
      return sec('cats', head(s.title) + rail('r-cats', s.items.map(function (c) {
        return '<a class="cat" href="#" onclick="return false"><span class="ci" data-ph>' + im(c.img, c.label) + '</span><span class="cl">' + esc(c.label) + '</span></a>';
      }), s.dots));
    },
    tiles: function (s) {
      return sec('tilesx', head(s.title) + rail('r-tiles', s.items.map(function (c) {
        return '<a class="cat" href="#" onclick="return false"><span class="ci" data-ph>' + im(c.img, c.label) + '</span><span class="cl">' + esc(c.label) + '</span></a>';
      }), s.dots));
    },
    products: function (s) {
      return sec('prods' + (s.big ? ' big' : ''), head(s.title) + rail('r-prods', s.items.map(function (p) { return productHtml(p, s); }), s.dots) +
        (s.more ? '<div class="more"><span class="cta">' + esc(s.more) + ' →</span></div>' : ''));
    },
    promo: function (s) {
      return sec('promoblock', '<div class="pbk"><div class="side" data-ph>' + im(s.imgs[0], '') + '</div><div class="mid"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
        '<p class="tiers">' + esc(s.tiers) + '</p><p class="hint">' + esc(s.hint) + '</p>' +
        '<div class="codebox"><span><small>' + esc(s.codeLabel) + '</small><b>' + esc(s.code) + '</b></span><button type="button" class="cta" data-copy="' + esc(s.code) + '"><span class="cp">Copy</span></button></div></div>' +
        '<div class="side" data-ph>' + im(s.imgs[1], '') + '</div></div><p class="fine">' + esc(s.note) + '</p>');
    },
    mosaic: function (s) {
      return sec('mosaic', '<div class="grid">' + s.items.map(function (m) {
        return '<a class="mz' + (m.wide ? ' wide' : '') + '" href="#" onclick="return false" data-ph>' + im(m.img, m.label) + '<span class="cap"><b>' + esc(m.label) + '</b><span class="cta">' + esc(s.cta) + ' →</span></span></a>';
      }).join('') + '</div>');
    },
    rooms: function (s) {
      return sec('rooms', head(s.title) + '<div class="grid">' + s.items.map(function (m, i) {
        return '<a class="room' + (i === 0 ? ' big' : '') + '" href="#" onclick="return false"><span class="ci" data-ph>' + im(m.img, m.label) + '</span><span class="cl">' + esc(m.label) + '</span></a>';
      }).join('') + '</div>');
    },
    stories: function (s) {
      return sec('stories', head(s.title) + '<div class="grid">' + s.items.map(function (m) {
        return '<a class="story" href="#" onclick="return false"><span class="ci" data-ph>' + im(m.img, m.title) + '</span><span class="sb"><b>' + esc(m.title) + '</b><span>' + esc(m.text) + '</span><u>' + esc(s.cta) + '</u></span></a>';
      }).join('') + '</div>' + dotsHtml(2));
    },
    brands: function (s) {
      return sec('brands', head(s.title) + '<div class="grid">' + s.items.map(function (b) { return '<span class="brand" data-ph>' + im(b.img, b.label) + '<em>' + esc(b.label) + '</em></span>'; }).join('') + '</div>');
    },
    perks: function (s) {
      return sec('perks', head(s.title) + '<div class="grid">' + s.items.map(function (p) {
        return '<div class="perk"><span class="pic" data-ph>' + im(p.img, '') + '</span><span><b>' + esc(p.title) + '</b>' + (p.text ? ' - ' + esc(p.text) : '') + '</span></div>';
      }).join('') + (s.cta ? '<span class="cta">' + esc(s.cta) + '</span>' : '') + '</div>');
    },
    highlights: function (s) {
      return sec('highlights', head(s.title) + '<div class="grid">' + s.items.map(function (h) {
        return '<a class="hl" href="#" onclick="return false"><span class="ci" data-ph>' + im(h.img, h.title) + '</span><span class="hb"><span class="k' + (h.bold ? ' strong' : '') + '">' + esc(h.kicker) + '</span><b>' + esc(h.title) + '</b>' +
          '<span class="x' + (h.bold ? ' strong' : '') + '">' + esc(h.text) + '</span><u>' + esc(h.cta) + '</u></span></a>';
      }).join('') + '</div>');
    },
    pair: function (s) {
      return sec('pair', '<div class="grid">' + s.imgs.map(function (u) { return '<span class="ci" data-ph>' + im(u, '') + '</span>'; }).join('') + '</div>');
    },
    news: function (s) {
      return sec('news', head(s.title) + rail('r-news', s.items.map(function (n) {
        return '<a class="nw" href="#" onclick="return false"><span class="ci" data-ph>' + im(n.img, n.title) + '</span><span class="nd">' + esc(n.date) + '</span><span class="nt">' + esc(n.title) + '</span></a>';
      })));
    },
    service: function () {
      return '<section class="sec service" id="service"><div class="wrap">' + head('Customer service') + '<p class="ssub">Answers in seconds, around the clock, from our AI assistant</p><div class="tiles">' +
        C.service.map(function (t) {
          return '<button class="tile" type="button" data-ask="' + esc(t.ask) + '"><span class="ic">' + (ICON[t.icon] || ICON.box) + '</span><span><b>' + esc(t.title) + '</b><span class="t">' + esc(t.text) + '</span></span></button>';
        }).join('') + '</div></div></section>';
    },
    newsletter: function (s) {
      return sec('newsletter', '<div class="nl"><div class="nlt"><h2>' + esc(s.title) + '</h2><p>' + esc(s.text) + '</p></div><div class="nlf">' +
        (s.radios ? '<div class="radios">' + s.radios.map(function (r, i) { return '<span><i' + (i === 0 ? ' class="on"' : '') + '></i>' + esc(r) + '</span>'; }).join('') + '</div>' : '') +
        '<div class="row">' + s.fields.map(function (f) { return '<span class="field">' + esc(f) + '</span>'; }).join('') + '<span class="cta">' + esc(s.cta) + '</span></div></div></div>');
    }
  };

  function footerHtml() {
    var f = SK.footer;
    if (!f) return '';
    return '<footer class="bfoot"><div class="wrap"><div class="fcols">' + f.cols.map(function (c) {
      return '<div class="fcol"><h3>' + esc(c.title) + '</h3>' + (c.text ? '<p>' + esc(c.text) + '</p>' : '') + (c.links || []).map(linkHtml).join('') + '</div>';
    }).join('') + '</div><div class="fpay"><div class="grp"><h3>' + esc(f.payTitle) + '</h3><div class="chips">' + f.pay.map(chipHtml).join('') + '</div></div>' +
      '<div class="grp"><h3>' + esc(f.shipTitle) + '</h3><div class="chips">' + f.ship.map(chipHtml).join('') + '</div></div>' +
      (f.reviews ? '<div class="grp"><h3>' + esc(f.reviewsTitle) + '</h3><div class="trust"><span class="stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<i' + (i === 5 ? ' class="half"' : '') + '>' + ICON.star + '</i>'; }).join('') + '</span><span>' + esc(f.reviews) + '</span></div></div>' : '') +
      '</div></div><div class="flegal"><div class="wrap">' + f.legal.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div></div></footer>';
  }

  var html = ribbonHtml() + uspHtml() + headerHtml() + promoHtml() + '<main>' + (site.signedIn ? ordersHtml() : '') + heroHtml() +
    (SK.sections || []).map(function (s) { return SECTION[s.type] ? SECTION[s.type](s) : ''; }).join('') + '</main>' + footerHtml() +
    '<footer class="foot"><div class="wrap"><div class="demo"><strong>Demo environment.</strong> This page was built by Intercom for the LUQOM Group partner session. It is not a real shop: every customer, order and tracking number on it is fictional.</div>' +
      '<div class="sys"><strong>' + esc(S.name) + ' (' + esc(S.entity) + ').</strong> ' + esc(S.systems) + '</div></div></footer>';

  var root = document.getElementById('shop');

  // Images come from the brands' sites: an imgproxy link falls back to its original, and a dead one leaves a plain placeholder.
  root.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.dataset.fallback) { img.outerHTML = img.nextElementSibling.innerHTML; return; }
    if (img.dataset.alt) { var alt = img.dataset.alt; delete img.dataset.alt; img.src = alt; return; }
    var ph = img.closest('[data-ph]');
    if (ph) ph.classList.add('noimg');
    img.remove();
  }, true);

  root.innerHTML = html;
  document.title = S.name + ' | ' + S.tagline;

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.shop) { if (b.dataset.shop !== site.SHOP) site.setShop(b.dataset.shop); return; }
    if (b.dataset.act === 'signout') return site.signOut();
    if (b.dataset.act === 'signin') { if (site.SHOP === persona.shop) site.signIn(); return; }
    if (b.dataset.act === 'service') { var el = document.getElementById('service'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (b.dataset.rail) { var tr = b.parentNode.querySelector('.rail-track'); if (tr) tr.scrollBy({ left: Number(b.dataset.rail) * tr.clientWidth * 0.8, behavior: 'smooth' }); return; }
    if (b.dataset.copy) {
      var cp = b.querySelector('.cp'), was = cp && cp.textContent;
      site.copyText(b.dataset.copy, function () { if (!cp) return; cp.textContent = 'Copied'; setTimeout(function () { cp.textContent = was; }, 1400); });
      return;
    }
    if (b.dataset.ask) site.ask({ text: b.dataset.ask });
  });

  var count = root.querySelector('.count[data-until]');
  if (count) {
    var end = new Date(count.dataset.until).getTime(), out = count.lastElementChild;
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var tick = function () {
      var s = Math.floor((end - Date.now()) / 1000);
      if (s <= 0) { count.style.display = 'none'; return; }
      out.textContent = 'Only ' + two(Math.floor(s / 86400)) + 'D ' + two(Math.floor(s / 3600) % 24) + 'H ' + two(Math.floor(s / 60) % 60) + 'M ' + two(s % 60) + 'S';
    };
    tick();
    setInterval(tick, 1000);
  }
})();
