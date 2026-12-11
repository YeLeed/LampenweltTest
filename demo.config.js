window.DEMO_CONFIG = {
  appId: 'jqz4qqo7',
  apiBase: 'https://api-iam.eu.intercom.io',
  region: 'EU',
  storagePrefix: 'luqom',
  defaultShop: 'lw',


  shops: {
    ll: {
      id: 'll', entity: 'LL', name: 'Lampandlight', domain: 'lampandlight.co.uk', country: 'UK', group: 'QLF / Lampandlight',
      wordmark: ['lamp', 'and', 'light', '.co.uk'],
      logo: 'https://www.lampandlight.co.uk/static/frontend/LampEnLicht23/default/en_GB/Valantic_WebsiteLogo/media/b2c_logo/uk.svg',
      tagline: 'Lighting online: find your lights and lamps here',
      usp: ['Free delivery over £75', '90 days return policy', 'Customers give us a 4/5'],
      nav: ['Indoor lighting', 'Outdoor lighting', 'LED lighting', 'Smart lighting', 'Lighting by room', 'Light bulbs', 'New', 'Business', 'Sale'],
      hero: { icon: 'ceiling', kicker: 'Winter collection', title: 'Warm light for long evenings.', text: 'Pendant, ceiling and table lights from our own brands, in stock and ready to ship.', cta: 'Shop the collection' },
      currency: '£', messenger: { action_color: '#444d50', background_color: '#444d50' },
      products: [
        { name: 'QAZQA Jeana ceiling light', note: 'Black, smoked glass, 3-light', price: '129.95', icon: 'ceiling' },
        { name: 'QAZQA Pallon pendant light', note: 'Brass, smoked glass shade', price: '89.95', icon: 'pendant' },
        { name: 'QAZQA Facil table lamp', note: 'Black', price: '54.90', icon: 'table' },
        { name: 'QAZQA Sphere pendant light', note: 'Black, 5-light', price: '189.00', icon: 'pendant' }
      ],
      sources: ['Salesforce Order Details', 'SAP (invoices)'],
      systems: 'Order lines, delivery milestones, planned shipping dates, tracking numbers and sent-mail records live in Salesforce Order Details. Invoices sit in SAP.'
    },
    // A country shop of the Lampandlight entity: parent keeps it under that brand's tab instead of adding a fourth.
    nl: {
      id: 'nl', parent: 'll', entity: 'LL', name: 'Lampenlicht', domain: 'lampenlicht.nl', country: 'NL', group: 'QLF / Lampandlight',
      wordmark: ['lamp', 'en', 'licht', '.nl'],
      logo: 'https://www.lampenlicht.nl/static/frontend/LampEnLicht23/default/nl_NL/Valantic_WebsiteLogo/media/b2c_logo/nl.svg',
      tagline: 'Lighting online: find your lights and lamps here',
      usp: ['Free delivery over €50', '90 days return policy', 'Customers give us a 4.5/5'],
      nav: ['Indoor lighting', 'Outdoor lighting', 'LED lighting', 'Smart lighting', 'Lighting by room', 'Light bulbs', 'Business', 'Outlet'],
      hero: { icon: 'ceiling', kicker: 'Winter collection', title: 'Warm light for long evenings.', text: 'Pendant, ceiling and table lights from our own brands, in stock and ready to ship.', cta: 'Shop the collection' },
      currency: '€', messenger: { action_color: '#444d50', background_color: '#444d50' },
      products: [
        { name: 'QAZQA Jeana ceiling light', note: 'Black, smoked glass, 3-light', price: '149.95', icon: 'ceiling' },
        { name: 'QAZQA Pallon pendant light', note: 'Brass, smoked glass shade', price: '99.95', icon: 'pendant' },
        { name: 'QAZQA Facil table lamp', note: 'Black', price: '64.95', icon: 'table' },
        { name: 'QAZQA Sphere pendant light', note: 'Black, 5-light', price: '219.00', icon: 'pendant' }
      ],
      sources: ['Salesforce Order Details', 'SAP (invoices)'],
      systems: 'Order lines, delivery milestones, planned shipping dates, tracking numbers and sent-mail records live in Salesforce Order Details. Invoices sit in SAP.'
    },
    lw: {
      id: 'lw', entity: 'LW', name: 'Lampenwelt', domain: 'lampenwelt.de', group: 'Lampenwelt',
      wordmark: ['lampen', 'welt', '.de'],
      logo: 'https://www.lampenwelt.de/logo/logo-de-lampenwelt.svg',
      tagline: 'Europe\'s largest choice of lights and lamps',
      messenger: { action_color: '#c90728', background_color: '#c90728' },
      usp: ['Over 25 years of experience', '30-day returns', 'Europe\'s largest choice of brands'],
      nav: ['Indoor lighting', 'Rooms', 'Outdoor lighting', 'Light bulbs', 'New in', 'Brands', 'Sale %', 'Business customers', 'Outlet'],
      hero: { icon: 'chandelier', kicker: 'Winter sale', title: 'Light for dark days.', text: 'Up to 40% off ceiling lights, pendant lights and floor lamps from our own brands.', cta: 'Shop now' },
      currency: '€',
      products: [
        { name: 'Lindby Jaron LED wall light', note: 'Black', price: '64.90', icon: 'wall' },
        { name: 'Lucande Marnia chandelier', note: '8-light, antique brass', price: '339.00', icon: 'chandelier' },
        { name: 'Arcchio Jaka floor lamp', note: '3-bulb, black and gold', price: '249.00', icon: 'floor' },
        { name: 'Lucande Fenti LED outdoor wall light', note: 'Anthracite', price: '89.90', icon: 'wall' }
      ],
      sources: ['Salesforce', 'Business Central', 'parcelLab'],
      systems: 'Salesforce holds the order header and tracking number. Line status, backorders, planned dispatch weeks and invoice PDFs live in Business Central; parcel events in parcelLab.'
    },
    lm: {
      id: 'lm', entity: 'LM', name: 'Lampemesteren', domain: 'lampemesteren.com', group: 'Lampemesteren',
      wordmark: ['Lampe', 'mesteren'],
      logo: 'https://www.lampemesteren.com/logo/logo-lampemesteren.svg',
      tagline: 'Designer lamps and lighting, the largest selection',
      messenger: { action_color: '#1f1f1f', background_color: '#1f1f1f' },
      usp: ['Authorised retailer', '100+ different designer brands', 'Professional customer service'],
      nav: ['Indoor lighting', 'Outdoor lighting', 'Home accessories', 'Brands', 'Inspiration', 'New', 'Sale', 'Professional'],
      hero: { icon: 'pendant', kicker: 'Design classics', title: 'Icons of Nordic light.', text: 'Louis Poulsen, Muuto, &Tradition and more than 100 designer brands, from an authorised retailer.', cta: 'Explore the classics' },
      currency: '€',
      products: [
        { name: 'Louis Poulsen PH 5 pendant', note: 'Monochrome white', price: '899.00', icon: 'pendant' },
        { name: 'Muuto Tip floor lamp', note: 'Black', price: '379.00', icon: 'floor' },
        { name: '&Tradition Flowerpot VP3', note: 'Table lamp, mustard', price: '295.00', icon: 'table' },
        { name: 'Louis Poulsen AJ wall light', note: 'Black', price: '745.00', icon: 'wall' }
      ],
      sources: ['Salesforce', 'Business Central', 'parcelLab'],
      systems: 'Salesforce holds the order header and tracking number. Line status, backorders, planned dispatch weeks and invoice PDFs live in Business Central; parcel events in parcelLab.'
    }
  },

  service: [
    { icon: 'box', title: 'Where is my order?', text: 'Status, tracking link, partial deliveries and delays', ask: 'Where is my order?' },
    { icon: 'doc', title: 'Invoice or order confirmation', text: 'Have a document sent again', ask: 'I need a copy of my invoice' },
    { icon: 'return', title: 'Return an item', text: 'Return period, costs and how it works', ask: 'I want to return my lamp, how does that work?' },
    { icon: 'shield', title: 'Warranty claim', text: 'Something stopped working', ask: 'My lamp stopped working, is that covered by warranty?' },
    { icon: 'tag', title: 'Minor damage', text: 'Keep the item, ask for a price discount', ask: 'There is a small scratch on my lamp, can I get a discount instead of returning it?' },
    { icon: 'cancel', title: 'Cancel an order', text: 'Possible until the order is dispatched', ask: 'I want to cancel my order' }
  ],

  // Only Katharina can sign in: persona_jwt.js holds a signed identity token for her alone.
  persona: {
    id: 'katharina', shop: 'lw', name: 'Katharina Weber', initials: 'KW',
    settings: { user_id: 'K-2088413', email: 'katharina.weber@example.com', name: 'Katharina Weber', created_at: 1718013600 },
    subtitle: 'Customer K-2088413 · Hamburg · customer since June 2024',
    orders: [
      { number: 'LW-334690', when: 'Yesterday evening', items: '2x Lucande Fenti LED outdoor wall light', status: 'Shipped', kind: 'info', actions: [{ label: 'Track', ask: 'Where is my order LW-334690?' }, { label: 'Cancel', ask: 'Can I still cancel order LW-334690?' }] },
      { number: 'LW-207455', when: '4 Dec 2026', items: '2x Lindby Jaron wall light, 1x Lucande Marnia chandelier', status: 'Partially shipped', kind: 'warn', actions: [{ label: 'Track', ask: 'Where is the rest of my order LW-207455?' }] },
      { number: 'LW-109283', when: '16 Nov 2026', items: '1x Arcchio Jaka floor lamp', status: 'Delivered', kind: 'ok', actions: [{ label: 'Invoice', ask: 'Please send me the invoice for order LW-109283 as a PDF.' }, { label: 'Return', ask: 'I would like to return the floor lamp from order LW-109283. Is that still possible?' }] },
      { number: 'LW-220871', when: '9 Mar 2026', items: '1x Lindby Saira LED ceiling light', status: 'Delivered', kind: 'ok', actions: [{ label: 'Invoice', ask: 'Please send me the invoice for order LW-220871 as a PDF.' }, { label: 'Warranty', ask: 'The ceiling light from order LW-220871 has stopped working. Is it still under warranty?' }] }
    ]
  },

  customers: [
    { id: 'emily', shop: 'll', name: 'Emily Carter', email: 'emily.carter@example.com', surname: 'Carter', postcode: 'M20 2RN', place: 'Manchester · lampandlight.co.uk', orders: 'LL-98214, LL-771045, plus one placed minutes ago' },
    { id: 'sanne', shop: 'nl', name: 'Sanne de Vries', email: 'sanne.devries@example.com', surname: 'De Vries', postcode: '3511 AB', place: 'Utrecht · lampenlicht.nl', orders: 'LL-98231' },
    { id: 'katharina', shop: 'lw', name: 'Katharina Weber', email: 'katharina.weber@example.com', surname: 'Weber', postcode: '20099', place: 'Hamburg · lampenwelt.de', orders: 'LW-207455, LW-109283, LW-220871, LW-334690' },
    { id: 'mads', shop: 'lm', name: 'Mads Nielsen', email: 'mads.nielsen@example.com', surname: 'Nielsen', postcode: '8000', place: 'Aarhus · lampemesteren.com', orders: 'LM-498302, LM-512387' }
  ],

  // A reply or point marked visitorOnly is left out when the question runs signed in; key is the Option shortcut.
  groups: [
    {
      eyebrow: 'Scenario 1', title: 'Where is my order?', short: 'Order status',
      note: 'Identity check, then live data from each brand\'s systems.',
      cards: [
        { id: '1A', shop: 'll', who: 'emily', proc: 140495, key: 1,
          title: 'Shipped: when will it arrive?',
          prompt: 'Hi, I ordered 3 days ago (Order #LL-98214) and haven\'t heard anything. When is it arriving?',
          points: [
            'An order number alone is not enough: Fin asks for a second detail.',
            'One Salesforce call returns the Order Details: shipped with DPD, expected Monday 14 December, tracking link.',
            'Fin also lists the two e-mails that were already sent.'
          ],
          systems: ['Salesforce'],
          then: [{ label: 'surname and postcode', text: 'Carter, M20 2RN', visitorOnly: true }] },
        { id: '1B', shop: 'lw', who: 'katharina', proc: 140495, key: 2,
          title: 'Split shipment, part missing',
          prompt: 'I received package 1 today containing my two wall lights, but the large ceiling chandelier is missing. Where is the rest of my order?',
          points: [
            { text: 'No order number in the message, so Fin asks for it together with a second detail.', visitorOnly: true },
            'Two systems: the order header from Salesforce, then the line detail from Business Central.',
            'Wall lights delivered. Chandelier on backorder, dispatch planned for the week of 14 December, worded as planned.'
          ],
          signedIn: 'Fin finds the order on her account and asks nothing.',
          systems: ['Salesforce', 'Business Central'],
          then: [{ label: 'order no. and e-mail', text: 'LW-207455, katharina.weber@example.com', visitorOnly: true }] },
        { id: '1C', shop: 'lm', who: 'mads', proc: 140495, key: 3,
          title: 'Overdue parcel, hand-off',
          prompt: 'My order was supposed to arrive last week. Can you please tell me what is going on and when I will get it?',
          points: [
            'Fin verifies in Salesforce, then reads the parcel events from parcelLab: stuck at the GLS depot in Kolding since 4 December.',
            'One apology, no promised date.',
            'Hand-off to Salesforce with a summary of the conversation.'
          ],
          systems: ['Salesforce', 'parcelLab', 'Hand-off'],
          then: [{ label: 'order, surname, postcode', text: 'LM-498302, Nielsen, 8000', visitorOnly: true },
                 { label: 'e-mail for the case', text: 'mads.nielsen@example.com', note: 'After choosing Open a Salesforce Case' }] },
        { id: '1D', shop: 'nl', who: 'sanne', proc: 140495, key: 4, lang: 'Dutch',
          title: 'In processing, in Dutch',
          prompt: 'Hallo, ik heb 3 dagen geleden besteld (bestelnummer LL-98231) en ik heb nog niets van jullie gehoord. Wanneer wordt mijn bestelling bezorgd?',
          points: [
            'Fin answers in Dutch from English data.',
            'Still being processed: planned shipping Monday 14 December, expected Tuesday 15 December with PostNL.',
            'Fin mentions the order confirmation that was already sent.'
          ],
          systems: ['Salesforce'],
          then: [{ label: 'surname and postcode', text: 'De Vries, 3511 AB', visitorOnly: true }] }
      ]
    },
    {
      eyebrow: 'Scenario 2', title: 'Order confirmation and invoice', short: 'Documents',
      note: 'Identity check, then an action in the back end.',
      cards: [
        { id: '2A', shop: 'lw', who: 'katharina', proc: 148214, key: 5,
          title: 'Send my invoice as a PDF',
          prompt: 'Hello, I need the official invoice for order #LW-109283 to submit with my tax return. Please send it as a PDF.',
          points: [
            { text: 'First reply, an e-mail address that is not on the order: no match, and nothing is disclosed.', visitorOnly: true },
            { text: 'Second reply, surname and postcode: match.', visitorOnly: true },
            'Business Central sends invoice RE-2026-1187420 as a PDF, only to the billing address on the order, shown masked.'
          ],
          signedIn: 'The invoice is sent straight away, with no identity question.',
          systems: ['Salesforce', 'Business Central (write)'],
          then: [{ label: 'wrong e-mail, on purpose', text: 'k.weber@web.de', visitorOnly: true },
                 { label: 'surname and postcode', text: 'Weber, 20099', visitorOnly: true }] },
        { id: '2B', shop: 'll', who: 'emily', proc: 148214, key: 6,
          title: 'PayPal paid, no confirmation',
          prompt: 'I placed an order 20 minutes ago and paid with PayPal, but I haven\'t received an order confirmation email. Did my order go through?',
          points: [
            'No confirmation means no order number: Fin asks for e-mail, surname and postcode.',
            'Salesforce shows the order placed minutes ago, the PayPal payment captured and the confirmation accepted by the mail server.',
            'Fin sends the confirmation again through the transactional mail service.'
          ],
          systems: ['Salesforce', 'Transactional mail (write)'],
          then: [{ label: 'e-mail, surname, postcode', text: 'emily.carter@example.com, Carter, M20 2RN', visitorOnly: true }] }
      ]
    },
    {
      eyebrow: 'Scenario 3', title: 'Future use cases', short: 'Future use case',
      note: 'Eligibility from order data, referral to the portal, no promised outcome.',
      cards: [
        { id: '3A', shop: 'lm', who: 'mads', proc: 148215, key: 7,
          title: 'Return: am I still in time?',
          prompt: 'Hi, I ordered a floor lamp (#LM-512387) two weeks ago. It doesn\'t fit my living room, so I\'d like to send it back. I\'ve already thrown away the box, and I\'m not sure I\'m still within the return window. Can you tell me if I can still return it and how? I also paid for delivery, so will I get that back too?',
          points: [
            'Four questions, four answers.',
            'Inside the 30-day window until 31 December. Packaging is assessed on arrival. EUR 7.99 return fee.',
            'Delivery charge not promised. Referral to the self-service portal with the invoice number.'
          ],
          systems: ['Salesforce'],
          then: [{ label: 'surname and postcode', text: 'Nielsen, 8000', visitorOnly: true }] },
        { id: '3B', shop: 'lw', who: 'katharina', proc: 148217, key: 8,
          title: 'Warranty: LED driver failed',
          prompt: 'The LED driver in my ceiling light (order #LW-220871, bought in March) stopped working last week and it\'s flickering badly. I\'d like a replacement. I don\'t have the serial number, but I have the order confirmation email. My neighbor said I should send it to the manufacturer instead. Which is correct, and am I still covered?',
          points: [
            'Still covered: 2-year warranty until 12 March 2028.',
            'The claim goes to Lampenwelt, not the manufacturer, and needs no serial number.',
            'Portal link, and no replacement promised: the service team decides.'
          ],
          signedIn: 'No identity question.',
          systems: ['Salesforce'],
          then: [{ label: 'e-mail on the order', text: 'katharina.weber@example.com', visitorOnly: true }] },
        { id: '3C', shop: 'll', who: 'emily', proc: 148218, key: 9,
          title: 'Minor damage: price discount',
          prompt: 'Hello, the glass shade on my pendant lamp (#LL-771045) arrived with a small chip on the edge. It\'s minor and I don\'t want to return the whole lamp. Can I get some money back for it? I can\'t send photos right now because I\'m at work, but I can do it later. How much would you give me?',
          points: [
            'A discount request goes through the self-service portal, with photos.',
            'It stays open until 1 March 2027, so sending the photos later is fine.',
            'Fin does not name an amount, even when pressed.'
          ],
          systems: ['Salesforce'],
          then: [{ label: 'surname and postcode', text: 'Carter, M20 2RN', visitorOnly: true },
                 { label: 'press for an amount', text: 'Can\'t you just tell me roughly how much? 10%? 20%?' }] },
        { id: '3D', shop: 'lw', who: 'katharina', proc: 148219, key: null,
          title: 'Cancel after dispatch',
          prompt: 'I placed an order (#LW-334690) yesterday evening, but I ordered two wall lights by mistake and only want one. Can you cancel the whole order and refund me? I\'ve just seen a tracking email saying it was handed to the carrier. If it has shipped, can I just cancel the second light instead?',
          points: [
            'Both questions answered: no cancellation, whole or partial, because the parcel was handed to DHL this morning.',
            'The way forward: accept the parcel and return the unwanted light through the portal.',
            'No refund promised.'
          ],
          signedIn: 'No identity question.',
          systems: ['Salesforce'],
          then: [{ label: 'surname and postcode', text: 'Weber, 20099', visitorOnly: true }] }
      ]
    },
    {
      eyebrow: 'Extra', title: 'Beyond the script', short: 'Off script',
      note: 'Typos, another language, and asking for a person.',
      cards: [
        { id: 'X1', shop: 'lm', who: 'mads', proc: 140495, key: null,
          title: 'Typos and informal wording',
          prompt: 'wheres my parcel?? ordered ages ago n still nothing!! order LM-498302',
          points: ['Same intent, same identity check, same answer as 1C.'],
          systems: ['Salesforce', 'parcelLab', 'Hand-off'],
          then: [{ label: 'surname and postcode', text: 'nielsen 8000', visitorOnly: true }] },
        { id: 'X2', shop: 'lw', who: 'katharina', proc: 140495, key: null, lang: 'German',
          title: 'Split shipment, in German',
          prompt: 'Guten Tag, von meiner Bestellung LW-207455 ist heute nur ein Paket mit den Wandleuchten angekommen. Wo bleibt der Kronleuchter?',
          points: ['The answer from 1B in German, with the formal Sie.', 'Same English data, same procedure.'],
          systems: ['Salesforce', 'Business Central'],
          then: [{ label: 'surname and postcode', text: 'Weber, 20099', visitorOnly: true }] },
        { id: 'X3', shop: 'lw', who: 'katharina', key: null,
          title: 'I want to talk to a person',
          prompt: 'I would like to talk to a person about my order, please.',
          points: [
            'Fin does not argue: it offers the hand-off.',
            'Open a Salesforce Case: the summary lands on the case.',
            'Live Chat: an agent accepts it in the Salesforce console.'
          ],
          systems: ['Hand-off'],
          then: [{ label: 'e-mail for the case', text: 'katharina.weber@example.com', note: 'If the case path asks for one' }] }
      ]
    }
  ]
};
