/* Catalogue. Edit this file to change products.
   price: rupees. sample: true shows * ("sample price") until you set the real one.
   notes / size: leave null to show a "[to be added]" placeholder.
   illustrative: true marks a styled or generated picture, not a photo of the actual item.
   stock: true marks a stock photo (see img/CREDITS.md). Replace it with your own photo and delete the flag. */

const SHOP = { whatsapp: '919500325698', giftWrapFee: 50 };

const CATEGORIES = [
  { id: 'perfumes', name: 'Perfumes & Attar', img: 'cat-perfumes' },
  { id: 'oud', name: 'Oud', img: 'cat-oud' },
  { id: 'bakhoor', name: 'Bakhoor', img: 'cat-bakhoor' },
  { id: 'thobes', name: 'Thobes', img: 'cat-thobes' },
  { id: 'accessories', name: 'Accessories', img: 'cat-accessories' }
];

const bukhoor = (id, name, img, price) => ({
  id, name, cat: 'bakhoor', brand: 'Al-Alif Perfumes', price, sample: true, imgs: [img], size: '50 g', notes: null,
  illustrative: true, desc: 'Bakhoor in a glass jar with a presentation box. Warm it on charcoal or in an electric burner.'
});

const thobe = (id, name, price, img) => ({
  id, name, cat: 'thobes', brand: 'Momin', price, sample: true, imgs: [img], stock: true, thobe: true,
  sizes: ['52', '54', '56', '58', '60'],
  options: { label: 'Color (sample)', values: [['White', '#f7f5ef'], ['Navy', '#1f2d4d'], ['Grey', '#8c8f93']] },
  fabric: null, desc: '[Placeholder product. Add the description, your own photos, colors and fabric.]'
});

/* Order matters: "Newest" sorting shows later entries first. */
const PRODUCTS = [
  { id: 'jannet-el-firdaus', name: 'Jannet El Firdaus Perfume Oil', cat: 'perfumes', brand: 'Swiss Arabian', price: 250, sample: true,
    imgs: ['jannet-white-red', 'jannet-black-blue'], size: null, notes: null, best: true, illustrative: true,
    options: { label: 'Pack', values: [['White'], ['Red (Givaudan label)'], ['Black'], ['Blue']] },
    desc: 'Concentrated perfume oil. The pack label states it is free from alcohol and made in the U.A.E.' },
  { id: 'al-madina-attar', name: 'Al Madina Attar', cat: 'perfumes', brand: 'Al Madina', price: 450, sample: true,
    imgs: ['madina'], size: '12 ml', notes: null, illustrative: true,
    desc: 'Attar in a glass bottle, presented in a green velvet box. A thoughtful gift.' },
  { id: 'sabaya-edp', name: 'Sabaya Eau de Parfum', cat: 'perfumes', brand: 'Sabaya', price: 1200, sample: true,
    imgs: ['sabaya'], size: '100 ml (3.4 fl. oz.)', notes: null, illustrative: true,
    desc: 'Eau de parfum for him and her, in a deep teal bottle with a gold crown cap.' },
  { id: 'ibraq-diamond', name: 'Ibraq Diamond Collection Set', cat: 'perfumes', brand: 'Ibraq', price: 1800, sample: true,
    imgs: ['ibraq'], size: 'Set of 6 · [bottle size to be added]', notes: null,
    desc: 'Six-bottle gift set: Emerald Soul, Nude Coral, Grey Pearl, White Regent, Black Carbon and Purple Heart.' },
  { id: 'clensta-set', name: 'Clensta Eau de Parfum Set', cat: 'perfumes', brand: 'Clensta', price: 799, sample: true,
    imgs: ['clensta'], size: '4 × 20 ml', notes: null, best: true, illustrative: true,
    desc: 'Four eau de parfum sprays in one box: Founder, Ombre, Oud and Bleu.' },
  { id: 'marj', name: 'Marj Perfume', cat: 'perfumes', brand: 'MAC Fragrances', price: 300, sample: true,
    imgs: ['marj'], size: null, notes: null, best: true, illustrative: true,
    desc: 'Filled and labelled in the MAC Fragrances range, with a gold sphere cap.' },
  { id: 'qaleemat-solid', name: 'Qaleemat Solid Perfume', cat: 'perfumes', brand: 'Ayyub Ali Fragrances', price: 150, sample: false,
    imgs: ['qaleemat'], size: '10 g', notes: null,
    desc: 'Solid perfume in a slim slide tin that fits in a pocket.' },

  { id: 'oud-chips', name: 'Oud Wood Chips', cat: 'oud', brand: 'Momin', price: 900, sample: true, imgs: ['stk-oud-chips'], stock: true, size: null, notes: null,
    desc: '[Placeholder product. Add origin, grade, weight and your own photos.]' },
  { id: 'oud-oil', name: 'Oud Oil', cat: 'oud', brand: 'Momin', price: 1500, sample: true, imgs: ['stk-oud-oil'], stock: true, size: null, notes: null,
    desc: '[Placeholder product. Add origin, bottle size and your own photos.]' },

  bukhoor('al-jawahara', 'Al Jawahara Bakhoor', 'jawahara', 350),
  bukhoor('al-diwan', 'Al Diwan Bakhoor', 'diwan', 350),
  bukhoor('oudh-al-shadab', 'Oudh Al Shadab Bakhoor', 'shadab', 400),
  bukhoor('qasr-al-oud', 'Qasr Al Oud Bakhoor', 'qasr', 400),
  { id: 'al-faris', name: 'Al-Faris Agarbatti', cat: 'bakhoor', brand: 'Ayyub Ali Fragrances', price: 180, sample: true,
    imgs: ['al-faris'], size: '[stick count to be added]', notes: null, illustrative: true,
    desc: 'Incense sticks in a black presentation box.' },
  { id: 'combination-oud', name: 'Combination Oud Agarbatti', cat: 'bakhoor', brand: 'Ayyub Ali Fragrances', price: 180, sample: true,
    imgs: ['combo-oud'], size: '[stick count to be added]', notes: null, illustrative: true,
    desc: 'Oud incense sticks in an ivory presentation box.' },
  { id: 'midnight-oudh', name: 'Midnight Oudh Incense', cat: 'bakhoor', brand: 'Al-Alif Perfumes', price: 200, sample: true,
    imgs: ['midnight'], size: '[stick count to be added]', notes: null, illustrative: true,
    desc: 'Oudh incense sticks for the home.' },

  thobe('classic-thobe', 'Classic Thobe', 1200, 'stk-thobe-classic'),
  thobe('collar-thobe', 'Collared Thobe', 1400, 'stk-thobe-collar'),
  thobe('festive-thobe', 'Eid Thobe', 1800, 'stk-thobe-eid'),

  { id: 'dimashq-cap', name: 'Dimashq Knitted Cap', cat: 'accessories', brand: 'Dimashq', price: 150, sample: true,
    imgs: ['cap-grey', 'cap-white', 'cap-navy', 'cap-black'],
    options: { label: 'Color', values: [['Grey', '#8c8f93'], ['White', '#f7f5ef'], ['Navy', '#1f2d5d'], ['Black', '#181818']], photos: true },
    desc: 'Knitted skull cap with an open weave.' },
  { id: 'miswak', name: 'Miswak', cat: 'accessories', brand: 'Momin', price: 30, sample: true, imgs: ['stk-miswak'], stock: true,
    desc: '[Placeholder product. Add pack details and your own photo.]' },
  { id: 'humidifier', name: 'Humidifier', cat: 'accessories', brand: 'Generic', price: 650, sample: true, imgs: ['humidifier'], best: true, illustrative: true,
    desc: 'Compact USB-powered humidifier. [Add capacity and whether it can be used with fragrance oil.]' },

  { id: 'kannauj-set', name: 'Kannauj Attar Gift Box', cat: 'perfumes', brand: 'Kannauj Fragrance', price: 1500, sample: true,
    imgs: ['kannauj'], size: 'Set of 6 · [bottle size to be added]', notes: null, illustrative: true,
    desc: 'Six attar bottles in a black presentation box with gold lattice detail.' },
  { id: 'abu-haami-set', name: 'Abu Haami Attar Gift Set', cat: 'perfumes', brand: 'Abu Haami', price: 1200, sample: true,
    imgs: ['abu-haami'], size: 'Set of 6 · [bottle size to be added]', notes: null, illustrative: true,
    desc: 'Six attars in one box: Mogra, Real Oud, Geeli Mitti, Kesar Chandan, Ruh Gulab and Kasturi.' },
  { id: 'madhuban-attar', name: 'Kastoor Ras Madhuban Attar', cat: 'perfumes', brand: 'Nirmalaya', price: 350, sample: true,
    imgs: ['nirmalaya'], size: null, notes: null, illustrative: true,
    desc: 'Attar in a slide-out gift box with a peacock design.' },
  { id: 'faransi-bakhoor', name: 'Faransi Emirates Lane Bakhoor', cat: 'bakhoor', brand: 'Faransi', price: 750, sample: true,
    imgs: ['faransi'], size: '[weight to be added]', notes: null, illustrative: true,
    desc: 'Bakhoor in a black jar. [Confirm the product name and whether the burner is included.]' },
  { id: 'hamidi-black-musk', name: 'Muattar Black Musk', cat: 'bakhoor', brand: 'Hamidi', price: 650, sample: true,
    imgs: ['hamidi'], size: '[weight to be added]', notes: null, illustrative: true,
    desc: 'Black musk muattar in a ribbed jar with a gold lid. The burner shown is not listed as part of the product.' },
  { id: 'nurah-bakhoor', name: 'Nurah Gissah Oud Bakhoor', cat: 'bakhoor', brand: 'Nurah', price: 450, sample: true,
    imgs: ['nurah'], size: '[weight to be added]', notes: null, illustrative: true,
    desc: 'Gissah oud bakhoor in an amber jar. The burner and tongs shown are not listed as part of the product.' },

  { id: 'monthly-fragrance-collection', name: 'Monthly Fragrance Collection', cat: 'perfumes', brand: 'Momin', price: 999, sample: true,
    imgs: ['monthly-collection'], size: '[number of roll-ons and bottle size to be added]', notes: null, illustrative: true,
    desc: 'A selection of oud roll-on perfume oils. [Explain what is sent each month and how customers join.]' },
  { id: 'gift-collection', name: 'Gift Collection', cat: 'perfumes', brand: 'Arabian Oud', price: 4500, sample: true,
    imgs: ['gift-collection'], size: '[bottle sizes to be added]', notes: null, illustrative: true,
    desc: 'Three spray perfumes and three oil bottles with a dark lattice-work presentation box.' },
  { id: 'discovery-kit', name: 'Fragrance Discovery Kit', cat: 'perfumes', brand: 'Aden', price: 1200, sample: true,
    imgs: ['discovery-kit'], size: 'Set of 6 · [bottle size to be added]', notes: null, illustrative: true,
    desc: 'Six attars to try: Jannatul Firdaus, Shamama, Kesar Chandan, Asli Gulaab, Heena and Majmua.' }
];
