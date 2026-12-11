// Modelled on each brand's real home page of 10 December 2026; images load from the brands' own sites, none are stored here.
(function () {
  var LLCDN = 'https://cdn.lampenlicht.nl/', LLSRC = 'https://www.lampandlight.eu/media/';
  var W = function (sig, file) { return LLCDN + sig + '/rs:fit:::1:1/sm:1/plain/' + LLSRC + 'wysiwyg/' + file; };
  var P = function (sig, file, preset) { return LLCDN + sig + '/pr:recommended_products_grid' + (preset === 0 ? '' : '_retina') + '/plain/' + LLSRC + 'catalog/product/' + file; };
  var LW = 'https://www.lampenwelt.de/media/', LWH = LW + '.renditions/wysiwyg/dach/homepage/';
  var CDN = function (a, k, w, id) { return 'https://lw-cdn.com/images/' + a + '/k_' + k + ';w_' + w + ';h_' + w + ';q_90/' + id + '.webp'; };
  var LM = 'https://www.lampemesteren.com/media/', SB = 'https://a.storyblok.com/f/297009/';

  var llCats = function (wall, xmas, spots, outdoor) {
    return [
      { label: 'Track lighting', img: W('l5HaXT7CSgrzmHiQvbId0oR8wdjTfAEN6SB-9Uy2tJk', 'Topcategorie_1_4.jpg') },
      { label: 'Pendant lights', img: W('AIHWEmSrMqgiBGTWGcU8M1N38KHivWPPkBIL-jlQlfY', 'Topcategorie_2_4.jpg') },
      { label: wall, img: W('MvJgmeLZNoQ_5h0oX9fIwd5Rr1X8tRwKm3bIqygeOf4', 'Topcategorie_3_4.jpg') },
      { label: 'Ceiling lights', img: W('ZkecFdgihwfk5NBM5dHVjKWwVqCsO3VpJ4_JO_tAJqI', 'Topcategorie_5_6.jpg') },
      { label: xmas, img: W('CMqCiGl2GuqWilKyAx9E6ydYOze3k_NjVU6UdYd69Z4', 'Topcategorie_7_4.jpg') },
      { label: 'Floor lamps', img: W('pY4toLao01WSl10YDt2zD7ZH2112WgCD_ygId_6ifEg', 'Topcategorie_6_4.jpg') },
      { label: spots, img: W('su63p0Fj6VTroWwf0RDp0EjNAnJFVYAlhdemf2uei_4', 'Topcategorie_8_2.jpg') },
      { label: 'LED', img: W('O9PMmzdffQGdbYJyYFS2kJxz78Vij-arSzgwdEBGGIA', 'Topcategorie_9_3.jpg') },
      { label: outdoor, img: W('CTo1jz-RSSPcPQX_WOipJ7xiK1i1cLPbIotc8nlSui0', 'Topcategorie_4_6.jpg') }
    ];
  };
  var llRooms = function (garden) {
    return [
      { label: 'Living room', img: W('03ptaazlVjFi_8E2OBk92HlhvDenLcno1Gwa3NIxyOQ', 'Topruimtes_36_2.jpg') },
      { label: 'Bedroom', img: W('HSsqCFgKkz-DD5NvKJSw-D84T4Ab3tSz07GGgnWfxAQ', 'Topruimtes_37_2.jpg') },
      { label: 'Bathroom', img: W('QhKxE41fREUdXPkqzEl_i9ODzWKe3ymoYOvVPgwZRhk', 'Topruimtes_38_2.jpg') },
      { label: 'Dining room', img: W('cxfw_wXok0dM8SC3-cnXVjwbdIliItb_9XEyp_5nmp4', 'Topruimtes_34_3.jpg') },
      { label: 'Kitchen', img: W('P80hk9QTAWLSrb1HVUjniVBvrFPr-eX2aBLY_WdmS9w', 'Topruimtes_35_2.jpg') },
      { label: garden, img: W('eCzmPqKXjxTOpdmGjjoN-3c_YXuR9f6_T6Dyjcs0Y2Q', 'Topruimtes_39_2.jpg') },
      { label: 'Home office', img: W('K-vXZ5cPqNU3FMo5Una4NTCEki-22860P_kQy1HdR-Y', 'Topruimtes_33_3.jpg') },
      { label: 'Children\'s room', img: W('_L6oeO-rHapncLlWL2nN-01cu-qje1VKZpGStY7wD8M', 'Topruimtes_40_2.jpg') }
    ];
  };
  // Prices are [UK, NL] as shown on each shop.
  var llDeals = [
    ['Wall Light Bronze with White Shade and Adjustable Arm - Ladas Deluxe', P('GFOXZTfH3V7hkYIhTn9najI9_jlfI396D2gOAlKLLm4', '1/0/7303_102370_0.jpg'), ['37.95', '74.95'], ['43.95', '89.95']],
    ['Modern Track Lighting System with 6 White Spotlights 1-Phase 300cm - Iconic Jeana', P('Cu5NN8SUbquAaXtkQShpIXm_LIL3MQrkZwVmC5wf_V0', '1/0/3322_109624_0.png'), ['70.95', '149.00'], ['80.95', '185.00']],
    ['Art Deco Pendant Lamp Black with Smoke Glass 3-Lights - Pallon', P('PreFx1Yve8nF-UeVdive58v9SRSDSjzGDP6LIntyszE', '9/9/4906_99086_0.jpg'), ['64.95', '149.00'], ['78.95', '179.00']],
    ['Design Pendant Light Black with Smoke Glass 4-Light - Dome', P('joNytpQiLIu6CycD0E_7iWslCB1L9-M1x47o0o1Atw4', '1/0/1537_102220_0.png'), ['119.00', '175.00'], ['139.00', '209.00']],
    ['Industrial Ceiling Light Brass 6 Lights - Sydney', P('YUwjC9ytrmWpzE36wiyyAd3EBHRci-aXG8JbMb_EZzM', '9/9/3920_99133_0.jpg'), ['46.95', '90.95'], ['54.95', '109.00']],
    ['Design Floor Lamp Black with Smoke Glass - Qara Down', P('py8lix_QfRfzHAEgz5GxZmW7g8WPr37BowyEHULVpyU', '1/0/6640_102197_0.jpg'), ['99.95', '145.00'], ['122.50', '175.00']],
    ['Modern Floor Lamp Black with Fabric Shade - Stojan', P('7I3QIQmPY6XUB1P3EXr91SSiA4UumB2OkgmJzx4p5C8', '1/0/5314_102913_0.png'), ['67.95', '115.00'], ['80.95', '139.00']],
    ['Design Ceiling Light Black with Smoke Glass 4-Light - Uvas', P('aCZg8tkIges3SEfwi74vDSysSocaPSudjje6EP61z6E', '1/0/7907_102344_0.png', 0), ['94.95', '205.00'], ['115.00', '245.00']]
  ];
  var llNew = [
    ['Design Pendant Lamp Brass with Clear Ribbed Glass 5-Light - Karel', P('qFX9Opnnw6QxZjAcuFs5mY4OU4H8FMXYHiAHROdqHrE', '1/1/7223_111453_0.png'), ['145.00', '265.00'], ['179.00', '315.00']],
    ['Retro Pendant Lamp Brown with Double Amber Glass - Bloom', P('wUVt_6F4xkueVG44RAPqrwUG4lcUQnc4ZHuzhU8ghdg', '1/1/8410_111355_0.png'), ['115.00', '195.00'], ['135.00', '229.00']],
    ['Retro Ceiling Lamp Brown with Double Amber Glass - Bloom', P('7FuY8_e-xfYVm3lzQYBM4TC71Uu2tascEd7kx1pi35A', '1/1/2893_111354_0.png'), ['125.00', '189.00'], ['139.00', '225.00']],
    ['Retro Pendant Lamp Beige with Metal Shade - Ophelia', P('jKEqRrLWgn_MiKWU3PJIN3IL-1VF7vC7d1voumV_lvA', '1/1/1314_110916_0.jpg'), ['90.95', '145.00'], ['105.00', '175.00']],
    ['Japandi Pendant Lamp Walnut Wood with Beige Shade 30cm - Henge', P('B7v_QuxJXrfnTX7TOFn4pIRVs8pR0Tmqj34y113UGqg', '1/1/1455_111390_0.jpg'), ['46.95', '82.95'], ['52.95', '105.00']],
    ['Japandi Pendant Lamp Walnut Wood with Beige Shade 5-Light - Henge', P('hzuz9ijrxzJnekSml6wxmZbbI1cnRtLbqyw9IwkVKwA', '1/1/6719_111391_0.jpg'), ['129.00', '219.00'], ['149.00', '265.00']]
  ];
  var llProducts = function (list, i, tag) {
    return list.map(function (p) {
      var price = p[2 + i], off = Math.round((1 - parseFloat(price[0]) / parseFloat(price[1])) * 100);
      return { name: p[0], img: p[1], price: price[0], rrp: price[1], tag: tag || ('-' + off + '%') };
    });
  };
  var llMosaic = function (wall, outdoor) {
    return [
      { label: 'Pendant lights', img: W('y0LVTAaiFB7WJpjiCH125EQKYYW74iYG3-IbL8bYMFI', 'LenL/HP/hanglampen.jpg') },
      { label: wall, img: W('U0NjfFQ0Zn6aJkB-3bLc0zB3uedhtuWaS13Wbh03jd8', 'LenL/HP/wandlampen2.jpg'), wide: true },
      { label: 'Table lamps', img: W('12pZbh0d-g5QVQti4VBgbCJtqz9kGPSnjEqv8TqSA7Y', 'LenL/HP/tafellampen2.jpg'), wide: true },
      { label: outdoor, img: W('_6AQRzyt_M2K0M8l0Tpn6fQJ_TwuXwdhBuKuslrLExE', 'LenL/HP/buitenverlichting.jpg') }
    ];
  };
  var llPerks = [
    { img: W('FcSFtykNKQow2LSMQmLL-qsKKk1pqfhE_czGTHHYu50', 'tevreden.jpg'), title: '100% satisfaction', text: 'We\'re only satisfied when you are!' },
    { img: W('1wVyAmXxyoIehSfJdD0bFA2GjybX2tcKyBKVrK2KZIY', 'laagste_prijs.jpg'), title: 'Lowest price guarantee', text: 'Seen a lamp cheaper? We\'ll refund the difference!' },
    { img: W('5VMUW93JNwVv47MxrpCbgnkxHBW1KeTNlsZcVzCHg-k', 'snel_en_gemakkelijk.jpg'), title: 'Fast & easy', text: 'Always 6,000+ lamps directly in stock' }
  ];
  var llPromoImgs = [W('904-oXKChjx246_4WsavEJga1d2WrVy9KiNoRKjU9YI', 'visual_geel_blok_links_4_1.jpg'), W('WhQhoFs8r7DMNh5I3XQJ2TJShIKftJoH8usg30DL_2E', 'visual_geel_blok_rechts_4_1.jpg')];
  var UKF = 'https://www.lampandlight.co.uk/media/wysiwyg/';
  var llPay = [
    { label: 'Mastercard', img: UKF + 'Footer_icons/mastercard.png' }, { label: 'Visa', img: UKF + 'visa.png' },
    { label: 'PayPal', img: UKF + 'Footer_icons/paypal.png' }, { label: 'Klarna', img: UKF + 'klarna.png' }, { label: 'Apple Pay', img: UKF + 'Footer_icons/apple_pay.png' }
  ];
  var ask = {
    order: 'Where is my order?', invoice: 'I need a copy of my invoice', ret: 'I want to return my lamp, how does that work?',
    warranty: 'My lamp stopped working, is that covered by warranty?', cancel: 'I want to cancel my order'
  };

  window.DEMO_SKINS = {
    ll: {
      theme: 'll', search: 'Search', uspRight: ['Help & Contact'],
      usp: ['Free delivery over £75', '<b>90 days</b> return policy', 'Customers give us a <b>4/5</b>'],
      nav: [['Indoor lighting', 1], ['Outdoor lighting', 1], ['LED lighting', 1], ['Smart lighting', 1], ['Lighting by room', 1], ['Light bulbs', 1], ['New'], ['Business'], ['Sale']],
      promo: { text: '<b>10% EXTRA from £80 & 14% EXTRA from £130*</b>', codeLabel: 'Promo code', code: 'XMAS-DEAL', copy: 'Copy', until: '2026-12-14T23:00:00Z' },
      hero: { img: W('AIHWEmSrMqgiBGTWGcU8M1N38KHivWPPkBIL-jlQlfY', 'Topcategorie_2_4.jpg'), title: 'CHRISTMAS DEALS', sub: 'at least <b>20% discount</b>', cta: 'Shop now', badge: '+14%', badgeText: 'extra discount*' },
      sections: [
        { type: 'cats', title: 'Top Categories', items: llCats('Wall lights', 'Christmas lighting', 'Spotlights', 'Outdoor lighting') },
        { type: 'cats', title: 'Popular Areas', items: llRooms('Garden lights') },
        { type: 'promo', imgs: llPromoImgs, title: 'CHRISTMAS DEALS', text: 'Get your home ready for the festive season with the perfect lighting! Save at least 20% on everything* + get an EXTRA discount as a gift:', tiers: '10% extra from £80* | 14% extra from £130*', hint: 'Copy the discount code and add it to your basket!', codeLabel: 'Your action code', code: 'XMAS-DEAL', note: '*Applies to the recommended retail price and is not valid on light bulbs or for business customers.' },
        { type: 'products', title: 'Discover Mega Deals', big: true, items: llProducts(llDeals, 0, 'MEGA DEAL'), more: 'View all Mega Deals' },
        { type: 'mosaic', items: llMosaic('Wall lights', 'Outdoor lighting'), cta: 'Shop now' },
        { type: 'perks', items: llPerks, cta: 'About us' },
        { type: 'products', title: 'New arrivals', items: llProducts(llNew, 0) },
        { type: 'service' },
        { type: 'newsletter', title: 'Always be informed?', text: 'Surprise discount! Sign up to our newsletter and receive an exclusive discount code straight away.', fields: ['Enter your firstname here', 'Enter your email address here'], cta: 'Sign up' }
      ],
      footer: {
        cols: [
          { title: 'About lampandlight.co.uk', links: ['About us', 'Terms and conditions', 'Privacy and cookies', 'Right of Withdrawal', '#yeslampandlightcouk', 'Contact'] },
          { title: 'Help & Contact', links: ['My lampandlight.co.uk', 'Payment', ['Delivery', ask.order], ['Service and warranty', ask.warranty], ['Returns', ask.ret], ['Withdraw from contract', ask.cancel], 'FAQs', 'Business order?'] },
          { title: 'About our lamps', links: ['All lamps', 'Inspiration', 'Assembly instructions', 'All about lighting', 'All about garden lighting', 'All about LED lighting', 'All about light sources', 'All about track lighting', 'All about smart lighting'] },
          { title: 'Follow us on social media', text: 'Stay informed of the latest trends and promotions and get inspiration for your interior!' }
        ],
        payTitle: 'Pay safely with', pay: llPay, shipTitle: 'Our delivery partner', ship: [{ label: 'DPD', img: UKF + 'Footer_icons/dpd.png' }],
        legal: ['All prices on our website are incl. VAT and excl. any shipping costs.', '© 2006-2026 lampandlight.co.uk']
      }
    },

    nl: {
      theme: 'll', search: 'Search for...', uspRight: ['Help & Contact', 'Stores'],
      usp: ['Free shipping on orders over €50', '<b>90-day</b> cooling-off period', 'Customers give us a <b>4.5/5</b>'],
      nav: [['Interior lighting', 1], ['Outdoor lights', 1], ['LED lighting', 1], ['Smart lighting', 1], ['Lighting per room', 1], ['Light sources', 1], ['Commercial'], ['Outlet'], ['Competitively priced']],
      promo: { text: '<b>10% EXTRA from €90 & 14% EXTRA from €140*</b>', codeLabel: 'Promo code', code: 'XMAS-DEAL', copy: 'Copy', until: '2026-12-14T23:00:00Z' },
      hero: { img: W('AIHWEmSrMqgiBGTWGcU8M1N38KHivWPPkBIL-jlQlfY', 'Topcategorie_2_4.jpg'), title: 'CHRISTMAS DEALS', sub: '<b>always low prices</b>', cta: 'View deals', badge: '+14%', badgeText: 'extra discount*' },
      sections: [
        { type: 'cats', title: 'Top categories', items: llCats('Wall lamps', 'Christmas lights', 'Spots', 'Outdoor lights') },
        { type: 'cats', title: 'Top Rooms', items: llRooms('Garden lighting') },
        { type: 'promo', imgs: llPromoImgs, title: 'CHRISTMAS DEALS', text: 'Get your home ready for the festive season with the perfect lighting! Always low prices + an EXTRA discount as a gift:', tiers: '10% extra from €90* | 14% extra from €140*', hint: 'Copy the discount code and add it to your shopping cart!', codeLabel: 'Your promo code', code: 'XMAS-DEAL', note: '*Applies to the recommended retail price and is not valid on light sources or for business customers.' },
        { type: 'products', title: 'Discover Mega Deals', big: true, items: llProducts(llDeals, 1, 'MEGA DEAL'), more: 'View all Mega Deals', cart: 'Add to cart' },
        { type: 'mosaic', items: llMosaic('Wall lamps', 'Outdoor lights'), cta: 'Shop now' },
        { type: 'perks', items: llPerks, cta: 'About us' },
        { type: 'products', title: 'New arrivals', items: llProducts(llNew, 1), cart: 'Add to cart' },
        { type: 'service' },
        { type: 'newsletter', title: 'Always want to stay up to date?', text: 'Surprise discount! Sign up for our newsletter and receive an exclusive discount code immediately.', fields: ['First name', 'Email address'], cta: 'Sign up' }
      ],
      footer: {
        cols: [
          { title: 'About lampenlicht.nl', links: ['About us', 'Our stores', 'General Terms and Conditions', 'Privacy & cookies', 'Accessibility Statement', 'Right of withdrawal', 'Working at lampenlicht.nl', 'Contact'] },
          { title: 'Help & Contact', links: ['My lampenlicht.nl', 'Pay', ['Deliver', ask.order], ['Service & warranty', ask.warranty], ['Return', ask.ret], ['Revoke contract', ask.cancel], 'Other questions (FAQ)', 'Ordering for business?'] },
          { title: 'About our lamps', links: ['All lamps', 'Inspiration', 'Seen on TV', 'Assembly instructions', 'Everything about lighting', 'Everything about garden lighting', 'Everything about LED lighting', 'Everything about light sources', 'Everything about track lighting'] },
          { title: 'Follow us on social media', text: 'Stay up to date with the latest trends and offers and get inspiration for your interior!' }
        ],
        payTitle: 'Pay securely with', pay: [{ label: 'iDEAL | Wero', img: 'https://www.lampenlicht.nl/media/wysiwyg/payments/iDEAL_Wero_Lockup_Yellow_Horizontal_RGB_2_.png' }].concat(llPay.slice(0, 4)),
        shipTitle: 'Our delivery partner', ship: [{ label: 'DPD', img: UKF + 'Footer_icons/dpd.png' }],
        legal: ['All prices on our website include VAT and exclude any shipping costs.', '© 2006-2026 lampenlicht.nl']
      }
    },

    lw: {
      theme: 'lw', search: 'Find your light...', rating: 'Excellent',
      usp: [['check', 'Over 25 years of experience'], ['undo', '30-day returns'], ['check', 'Europe\'s largest choice of brands']],
      nav: [['Indoor lighting'], ['Rooms'], ['Outdoor lighting'], ['Light bulbs'], ['New in'], ['Christmas'], ['Brands'], ['SALE', 0, 'sale'], ['Business customers'], ['OUTLET'], ['More']],
      promo: { text: '<b>EXTRA 11% from €119 & 14% from €179</b> on almost everything', codeLabel: 'Code:', code: 'XMAS', copy: 'copy' },
      hero: {
        kicker: 'XMAS', title: 'SHOPPING DAYS', img: LWH + 'top-categories/tischleuchten-top-cat-slider.png', img2: LWH + 'top-categories/10042728.png',
        lead: 'Up to', big: '65%', sub: 'in all categories*', cta: 'Save now', badge: '14%', badgeLead: 'Up to', badgeText: 'EXTRA on almost everything**'
      },
      sections: [
        { type: 'cats', title: 'Our most popular categories', dots: 2, items: [
          { label: 'Ceiling lights', img: LWH + 'top-categories/deckenleuchten-02-top-cat-slider.png' },
          { label: 'Pendant lights', img: LWH + 'top-categories/pendelleuchten-top-cat-slider-02.png' },
          { label: 'Outdoor wall lights', img: LWH + 'top-categories/aussenwandleuchten-top-cat-slider.png' },
          { label: 'Wall lights', img: LWH + 'top-categories/black-season-wandleuchte-top-cat-slider.png' },
          { label: 'Spotlights', img: LWH + 'top-categories/strahler-top-cat-slider.png' },
          { label: 'Floor lamps', img: LWH + 'top-categories/stehleuchten-top-cat-slider.png' },
          { label: 'Table lamps', img: LWH + 'top-categories/tischleuchten-top-cat-slider.png' },
          { label: 'Path lights', img: LWH + 'top-categories/wegeleuchten-top-cat-slider.png' },
          { label: 'Christmas stars', img: LWH + 'top-categories/10042728.png' }
        ] },
        { type: 'rooms', title: 'Shop by room', items: [
          { label: 'Living room', img: LWH + 'top-rooms/Wohnzimmer-Herbst-Winter-d.jpg' },
          { label: 'Bathroom', img: LWH + 'top-rooms/Badezimmer-Herbst-Winter-d.jpg' },
          { label: 'Bedroom', img: LWH + 'top-rooms/Schlafzimmer-Herbst-Winter-d.jpg' },
          { label: 'Dining room', img: LWH + 'top-rooms/Esszimmer-Herbst-Winter-d.jpg' },
          { label: 'Kitchen', img: LWH + 'top-rooms/Kueche-Herbst-Winter-d.jpg' }
        ] },
        { type: 'tiles', title: 'Outdoor lighting', dots: 2, items: [
          { label: 'Path & bollard lights', img: LWH + 'top-outdoor/cat-slider-angular-wegeleuchten-d-240x180.jpg' },
          { label: 'Sensor wall lights', img: LWH + 'top-outdoor/aussenwandleuchten-sensor-d.jpg' },
          { label: 'Pedestal lights', img: LWH + 'top-outdoor/sockelleuchten-d.jpg' },
          { label: 'Outdoor lights with sensor', img: LWH + 'top-outdoor/cat-slider-angular-aussenleuchten-sensor-d-240x180.jpg' },
          { label: 'Smart outdoor lights', img: LWH + 'top-outdoor/smart-home-aussenleuchten-d.jpg' },
          { label: 'Globe lights', img: LWH + 'top-outdoor/cat-slider-angular-kugelleuchten-d-240x180.jpg' },
          { label: 'Christmas lighting', img: LWH + 'top-outdoor/weihnachtsbeleuchtung-d.jpg' }
        ] },
        { type: 'cats', title: 'Shop by style', dots: 2, items: [
          { label: 'Design', img: LWH + 'top-styles/black-season-design-cat-slider-d.png' },
          { label: 'Minimalist', img: LWH + 'top-styles/black-season-minimalistisch-cat-slider-d.png' },
          { label: 'Natural materials', img: LWH + 'top-styles/black-season-natural-cat-slider-d.png' },
          { label: 'Joyful Living', img: LWH + 'top-styles/black-season-joyful-cat-slider-d.png' },
          { label: 'Vintage / Retro', img: LWH + 'top-styles/black-season-retro-cat-slider-d.png' },
          { label: 'Industrial', img: LWH + 'top-styles/black-season-industrial-cat-slider-d.png' },
          { label: 'Young living', img: LWH + 'top-styles/black-season-junges-wohnen-cat-slider-d.png' }
        ] },
        { type: 'products', title: 'Our recommendations', dots: 3, items: [
          { name: 'Lindby Linaro track system, GU10, 4-light', img: CDN('9EEFA70E2D5E', '37ddb8ab7b902a8bcf9d338fb05d2518', 353, '10034401'), price: '99.90', rrp: '119.90', tag: 'RRP -16%', stock: 'In stock. Delivered before Christmas¹', delivery: 'Delivery time: 4 - 7 working days' },
          { name: 'Lindby Sebatin ceiling light, Ø 40 cm, cream', img: CDN('6B7CC549BDB1', '6ee021c3bc9bc673f6d32cb8576d821a', 353, '9620332'), price: '59.90', rrp: '99.90', tag: 'RRP -40%', stock: 'In stock. Delivered before Christmas¹', delivery: 'Delivery time: 1 - 3 working days' },
          { name: 'Lava ceiling light, sand/cognac, glass, Ø 15 cm', img: CDN('A56D42498E89', 'b3065e38dce61ea5b9efd7570c5da1a7', 353, '10055427'), price: '59.90', rrp: '79.90', tag: 'RRP -25%', stock: 'In stock. Delivered before Christmas¹', delivery: 'Delivery time: 1 - 3 working days' },
          { name: 'Lindby Libbie pendant light, 1-light, cream, Ø 45 cm', img: CDN('F7153AF7FE13', 'a0edced86ed5d59fd5d362929a33c243', 353, '10041972'), price: '69.90', rrp: '99.90', tag: 'RRP -30%', stock: 'In stock. Delivered before Christmas¹', delivery: 'Delivery time: 4 - 7 working days' },
          { name: 'Cleo ceiling light, Ø 30 cm, IP20, black, metal', img: CDN('8165E7062E3C', '01083c31e08e5b75a3a3b732ce8739b9', 353, '9049006'), price: '34.90', rrp: '69.90', tag: 'RRP -50%', delivery: 'Delivery time: 9 - 13 working days' }
        ] },
        { type: 'stories', title: 'Current trends & topics', cta: 'Discover now', items: [
          { title: 'Indoor bestsellers', text: 'Customer favourites at a glance', img: LW + '.renditions/wysiwyg/dach/banner/slider/kat-slider-content/defaults/DACH-Bestseller-contentslider-d-420x260_1.jpg' },
          { title: 'TRIO', text: 'Modern lighting ideas for your home.', img: LW + '.renditions/wysiwyg/dach/banner/slider/kat-slider-content/trio-contentslider-dez_26-d.jpg' },
          { title: 'Christmas trends 2026', text: 'Bring the magic of Christmas home', img: LW + '.renditions/wysiwyg/dach/banner/slider/kat-slider-content/defaults/weihnachtstrends-2026-d.jpg' }
        ] },
        { type: 'brands', title: 'Our top brands', items: ['artemide', 'flos', 'lucande', 'nordlux', 'lindby', 'philips'].map(function (b) {
          return { label: b.charAt(0).toUpperCase() + b.slice(1), img: LW + 'wysiwyg/' + b + '_markenslider-M2_180x180.jpg' };
        }) },
        { type: 'service' },
        { type: 'newsletter', title: 'Newsletter', text: 'Offers, new arrivals and lighting ideas, straight to your inbox.', radios: ['Private customer', 'Business'], fields: ['Enter your e-mail address'], cta: 'Sign up' }
      ],
      footer: {
        cols: [
          { title: 'Customer service', links: [['Withdraw from contract', ask.cancel, 1], 'FAQ & advice', ['Check order status', ask.order], ['Returns', ask.ret], 'Payment methods', 'Shipping information', 'Contact', ['Manufacturer warranties', ask.warranty], 'Reviews'] },
          { title: 'About Lampenwelt.de', links: ['About us', 'Newsletter', 'Marketing cooperations', 'Careers', 'Lighting design', 'Voucher codes', 'Newsroom', 'Inspiration | Guides'] },
          { title: 'Site information', links: ['Terms and conditions', 'Privacy', 'Legal notice', 'Right of withdrawal', 'Statutory warranty'] }
        ],
        payTitle: 'Payment methods', pay: [
          { label: 'PayPal', img: LW + 'wysiwyg/paypal.svg' }, { label: 'Visa', img: LW + 'wysiwyg/visa.svg' }, { label: 'Mastercard', img: LW + 'wysiwyg/mastercard_vrt.svg' },
          { label: 'American Express', img: LW + 'wysiwyg/american-express.svg' }, { label: 'Apple Pay', img: LW + 'wysiwyg/dach/cms/payment/applepay.svg' }, { label: 'Invoice', img: LW + 'wysiwyg/rechnung_flat.svg' },
          { label: 'PREPAYMENT' }, { label: 'CASH ON DELIVERY' }
        ],
        shipTitle: 'Shipping partners', ship: [{ label: 'DPD', img: LW + 'wysiwyg/dpd.svg' }, { label: 'GLS', img: LW + 'wysiwyg/gls.svg' }],
        reviewsTitle: 'Customer reviews', reviews: 'TrustScore 4.4',
        legal: ['Crossed-out prices are the manufacturer\'s recommended retail price. All prices in €, incl. VAT, plus shipping costs.', '© 2026 Lampenwelt GmbH']
      }
    },

    lm: {
      theme: 'lm', search: 'You can search our shop here',
      usp: [['check', 'Authorised retailer'], ['check', '100+ different designer brands'], ['check', 'Professional customer service']],
      nav: [['Indoor lighting'], ['Outdoor lighting'], ['Home accessories'], ['Christmas'], ['Brands'], ['Inspiration'], ['New'], ['Sale'], ['Professional']],
      promo: { text: '<b>14% from 79 €</b> on items marked “14 % extra” <u>Shop now</u>', codeLabel: 'CODE:', code: 'ICON', copy: 'COPY' },
      hero: { img: LM + 'wysiwyg/EN-frontpage-slider-d-2560x700px_20.jpg', alt: 'Limited edition: PH 1/1 Piano by Louis Poulsen', dots: 7, on: 3, kicker: 'Limited edition:', title: 'PH 1/1 PIANO', cta: 'Discover now' },
      sections: [
        { type: 'products', title: 'Our top deals', items: [
          { name: 'PH 5 500 Pendant Light, Monochrome Oyster Grey - Louis Poulsen', img: CDN('EE6386108BF8', '180a4f81fa1cbd93888992e93eb6c5b1', 431, '10001568'), price: '800.00', rrp: '1,020.00', save: '220.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'Stella Christmas tree stand, wood – Skagerak by FRITZ HANSEN', img: CDN('83424010679A', '7822629a9331ccb60f579f2116dd05da', 431, '70007523'), price: '285.00', rrp: '389.00', save: '104.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'Elysia candle holder, stainless steel, height 41.7 cm - ferm LIVING', img: CDN('BE9EE31481D4', '4c6c83bdd6aaff2a7684c99f0487d898', 431, '10049569'), price: '84.00', rrp: '117.00', save: '33.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'Panthella floor lamp, white/opal - Louis Poulsen', img: CDN('3C3F6DAC9935', '00d7b6a69c25708bd5dcccf1bfe7e08e', 431, '70006623'), price: '848.00', rrp: '1,080.00', save: '232.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'Tense LED pendant light, Ø 55 cm, white - New Works', img: CDN('FDF8E613426F', '710f797fb1615d535f9fef19e71c4736', 431, '70037924'), price: '295.00', rrp: '435.00', save: '140.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'Arco LED arc floor lamp, chrome, height 240 cm - FLOS', img: CDN('3591A0F0F39D', '6d36fe93475887d45149e8d9b1cfb4ab', 431, '3510003'), price: '2,471.00', rrp: '2,745.00', save: '274.00', stock: 'In stock. Delivery in time for Christmas¹' },
          { name: 'VL45 Radiohus hanging light, Ø 25 cm, white - Louis Poulsen', img: CDN('CD7207AF809B', '8c59408370308d62bb0c7f6048a335f6', 431, '10040286'), price: '426.00', rrp: '565.00', save: '139.00', tag: 'SALE', stock: 'In stock. Delivery in time for Christmas¹' }
        ] },
        { type: 'highlights', title: 'Selected Highlights', items: [
          { kicker: 'DCW', title: 'End-of-Year SALE', text: 'Up to 20%', cta: 'Save now', bold: true, img: SB + '600x500/8d63729651/dcw-eoy-sale.png' },
          { kicker: 'Browse our gift guide.', title: 'Christmas Gifts', text: 'Make your loved ones happy.', cta: 'Browse now', img: SB + '600x500/50cbe6f985/christmas-tradition.png' },
          { kicker: 'Louis Poulsen', title: 'PH1/1 Piano', text: 'Limited Edition', cta: 'Discover now', bold: true, img: SB + '600x500/aebbd98e9e/piano.png' }
        ] },
        { type: 'cats', title: 'Our most popular categories', dots: 2, items: [
          { label: 'Pendant Lights', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Pendelleuchten_3.png' },
          { label: 'Table Lamps', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Tischleuchten_3.png' },
          { label: 'Christmas Lights', img: LM + '.renditions/wysiwyg/Weihnachtsbeleuchtung_1.png' },
          { label: 'Floor Lamps', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Stehleuchte_3.png' },
          { label: 'Wall Lights', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Wandleuchten_3.png' },
          { label: 'Ceiling Lights', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Deckenleuchte_3.png' },
          { label: 'Outdoor Lights', img: LM + '.renditions/wysiwyg/homepage/Categorie-pictures/Au_enleuchte_3.png' }
        ] },
        { type: 'pair', imgs: [LM + '.renditions/wysiwyg/EN-links.jpg', LM + '.renditions/wysiwyg/EN-rechts.jpg'] },
        { type: 'news', title: 'News', items: [
          { date: 'December 2, 2026', title: 'Sidara by Nordlux', img: SB + '245x205/aaad345ba2/viden-om-paerer.png' },
          { date: 'November 25, 2026', title: 'New from Flos', img: SB + '245x205/3fe9b57222/tip-of-the-tongue.png' },
          { date: 'November 20, 2026', title: 'Teresa by Kartell', img: SB + '768x600/c9a638ec0a/teresa.png/m/460x0' },
          { date: 'November 12, 2026', title: 'New to our store: &Klevering', img: SB + '300x250/20d177bc9b/klevering.png' },
          { date: 'November 11, 2026', title: 'Fall New Arrivals: New Works', img: SB + '768x481/0a5e6782f7/new-works-novelties.png/m/460x0' }
        ] },
        { type: 'perks', title: 'Your Advantages', items: [
          { img: LM + 'wysiwyg/CustomerServiceIcon_3.svg', title: 'Professional Customer Service' },
          { img: LM + 'wysiwyg/ReturnIcon_2.svg', title: '30-day return policy' }
        ] },
        { type: 'service' },
        { type: 'newsletter', title: 'Newsletter', text: 'Be the first to hear about our exclusive offers and the latest design trends in lighting.', fields: ['Please enter your email address'], cta: 'Subscribe' }
      ],
      footer: {
        cols: [
          { title: 'Customer service', links: ['info@lampemesteren.com', 'FAQ'] },
          { title: 'Customer service', links: ['Monday-Friday: 8.30 - 14.00'] },
          { title: 'Shipping and returns', links: [['Shipping & Delivery', ask.order], ['Returns', ask.ret], 'Refunds', ['Cancel contract', ask.cancel, 1]] },
          { title: 'Your benefits', links: ['Newsletter', '30-day return policy'] },
          { title: 'About Lampemesteren', links: ['About us', 'Terms & Conditions', 'Privacy Policy', 'Legal notice', ['Statutory warranty', ask.warranty]] }
        ],
        payTitle: 'Payment options', pay: [{ label: 'Mastercard' }, { label: 'Visa' }, { label: 'Maestro' }, { label: 'Amex' }, { label: 'PayPal', img: LM + 'wysiwyg/Payment_options/PayPal_1.png' }, { label: 'Apple Pay' }],
        shipTitle: 'Freight', ship: [{ label: 'GLS', img: LM + 'wysiwyg/Shipping_options/GLS_1.png' }, { label: 'DPD', img: LM + 'wysiwyg/Shipping_options/DPD_1.png' }],
        legal: ['Lampemesteren GmbH', '© 2026 Lampemesteren GmbH']
      }
    }
  };
})();
