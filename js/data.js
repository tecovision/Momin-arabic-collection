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
    imgs: ['jannet-black-blue', 'jannet-white-red'], size: null, notes: null, best: true,
    options: { label: 'Pack', values: [['Black'], ['Blue'], ['White'], ['Red (Givaudan label)']] },
    desc: 'Concentrated perfume oil. The pack label states it is free from alcohol and made in the U.A.E.' },
  { id: 'al-madina-attar', name: 'Al Madina Attar', cat: 'perfumes', brand: 'Al Madina', price: 450, sample: true,
    imgs: ['madina'], size: '12 ml', notes: null, best: true, illustrative: true,
    desc: 'Attar in a glass bottle, presented in a green velvet box. A thoughtful gift.' },
  { id: 'sabaya-edp', name: 'Sabaya Eau de Parfum', cat: 'perfumes', brand: 'Sabaya', price: 1200, sample: true,
    imgs: ['sabaya'], size: '100 ml (3.4 fl. oz.)', notes: null, best: true, illustrative: true,
    desc: 'Eau de parfum for him and her, in a deep teal bottle with a gold crown cap.' },
  { id: 'ibraq-diamond', name: 'Ibraq Diamond Collection Set', cat: 'perfumes', brand: 'Ibraq', price: 1800, sample: true,
    imgs: ['ibraq'], size: 'Set of 6 · [bottle size to be added]', notes: null,
    desc: 'Six-bottle gift set: Emerald Soul, Nude Coral, Grey Pearl, White Regent, Black Carbon and Purple Heart.' },
  { id: 'clensta-set', name: 'Clensta Eau de Parfum Set', cat: 'perfumes', brand: 'Clensta', price: 799, sample: true,
    imgs: ['clensta'], size: '4 × 20 ml', notes: null,
    desc: 'Four eau de parfum sprays in one box: Founder, Ombre, Oud and Bleu.' },
  { id: 'marj', name: 'Marj Perfume', cat: 'perfumes', brand: 'MAC Fragrances', price: 300, sample: true,
    imgs: ['marj'], size: null, notes: null,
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
  { ...bukhoor('oudh-al-shadab', 'Oudh Al Shadab Bakhoor', 'shadab', 400), best: true },
  { ...bukhoor('qasr-al-oud', 'Qasr Al Oud Bakhoor', 'qasr', 400), best: true },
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
    imgs: ['cap-grey', 'cap-white', 'cap-navy', 'cap-black'], best: true,
    options: { label: 'Color', values: [['Grey', '#8c8f93'], ['White', '#f7f5ef'], ['Navy', '#1f2d5d'], ['Black', '#181818']], photos: true },
    desc: 'Knitted skull cap with an open weave.' },
  { id: 'miswak', name: 'Miswak', cat: 'accessories', brand: 'Momin', price: 30, sample: true, imgs: ['stk-miswak'], stock: true,
    desc: '[Placeholder product. Add pack details and your own photo.]' },
  { id: 'humidifier', name: 'Humidifier', cat: 'accessories', brand: 'Generic', price: 650, sample: true, imgs: ['humidifier'],
    desc: 'Compact USB-powered humidifier. [Add capacity and whether it can be used with fragrance oil.]' }
];
