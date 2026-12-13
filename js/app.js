(() => {
  'use strict';

  const main = document.getElementById('main');
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* [bracketed] text is highlighted as a placeholder */
  const text = s => esc(s).replace(/\[[^\]]*\]/g, m => `<span class="ph">${m}</span>`);
  const byId = id => PRODUCTS.find(p => p.id === id);
  const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';
  const money = n => '₹' + n.toLocaleString('en-IN');
  const price = p => money(p.price) + (p.sample ? '<abbr class="star" title="Sample price">*</abbr>' : '');

  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem('momin.' + key)) ?? fallback; } catch { return fallback; } },
    set(key, val) { try { localStorage.setItem('momin.' + key, JSON.stringify(val)); } catch { /* private mode: keep in memory only */ } }
  };
  let cart = store.get('cart', []).filter(l => byId(l.id));
  let wish = store.get('wish', []).filter(byId);
  let gift = store.get('gift', { on: false, note: '' });

  const save = () => { store.set('cart', cart); store.set('wish', wish); store.set('gift', gift); badges(); };
  const subtotal = () => cart.reduce((t, l) => t + byId(l.id).price * l.qty, 0);
  const total = () => subtotal() + (gift.on ? SHOP.giftWrapFee : 0);
  const wa = msg => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`;

  function badges() {
    for (const [id, n] of [['cart-count', cart.reduce((t, l) => t + l.qty, 0)], ['wish-count', wish.length]]) {
      const el = document.getElementById(id);
      el.textContent = n;
      el.hidden = !n;
    }
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- shared pieces ---------- */
  const picture = (name, alt, eager) => name
    ? `<img src="img/${name}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    : `<span class="noimg" role="img" aria-label="${esc(alt)}: photo placeholder"><span>Photo placeholder</span></span>`;

  const heart = p => {
    const on = wish.includes(p.id);
    return `<button type="button" class="heart" data-action="wish" data-id="${p.id}" aria-pressed="${on}" aria-label="Wishlist ${esc(p.name)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z"/></svg></button>`;
  };

  const card = p => `<li class="card">
    <a href="#/product/${p.id}">
      <span class="shot">${picture(p.imgs[0], p.name)}${p.stock ? '<span class="tag">Stock photo</span>' : ''}</span>
      <span class="brand">${esc(p.brand)}</span>
      <span class="name">${esc(p.name)}</span>
      <span class="price">${price(p)}</span>
    </a>
    ${heart(p)}
    ${p.options || p.sizes
      ? `<a class="btn ghost" href="#/product/${p.id}">Choose options<span class="sr"> for ${esc(p.name)}</span></a>`
      : `<button type="button" class="btn ghost" data-action="add" data-id="${p.id}">Add to cart<span class="sr">: ${esc(p.name)}</span></button>`}
  </li>`;

  const grid = list => `<ul class="grid">${list.map(card).join('')}</ul>`;
  const section = (title, body, link) => `<section class="wrap section">
    <div class="head"><h2>${title}</h2>${link ? `<a href="${link}">View all<span class="sr">: ${title}</span></a>` : ''}</div>${body}</section>`;
  const empty = (title, body) => `<div class="wrap section center"><h1>${title}</h1><p>${body}</p><a class="btn" href="#/shop">Browse the shop</a></div>`;
  const pageHead = (title, sub) => `<div class="page-head"><div class="wrap"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div>`;

  /* ---------- pages ---------- */
  function home() {
    return `
    <section class="hero">
      <div class="wrap">
        <div>
          <p class="eyebrow">Bijapur · Attar, Oud &amp; Sunnah essentials</p>
          <h1>Fragrance for prayer, home and every gathering</h1>
          <p>Attar, perfumes, bakhoor, thobes and Islamic essentials. Browse online and order on WhatsApp.</p>
          <p class="row"><a class="btn gold" href="#/shop">Shop the collection</a><a class="btn light" href="#/contact">Visit the store</a></p>
        </div>
        <div class="arch">${picture('hero', 'Perfume and attar bottles on lit, arched wooden shelves', true)}</div>
      </div>
    </section>
    ${section('Shop by category', `<ul class="cats">${CATEGORIES.map(c => `<li><a href="#/shop?cat=${c.id}">
      <span class="arch">${picture(c.img, '')}</span><span>${esc(c.name)}</span></a></li>`).join('')}</ul>`)}
    ${section('Best sellers', `<p class="hint"><span class="ph">[Sample selection: choose your real best sellers]</span></p>` + grid(PRODUCTS.filter(p => p.best).slice(0, 4)), '#/shop')}
    <section class="band"><div class="wrap">
      <h2>Ramadan &amp; Eid</h2>
      <p>Gift sets, bakhoor and thobes for the blessed season. <span class="ph">[Add offer details]</span></p>
      <p>Gift wrapping can be added in your cart.</p>
      <a class="btn gold" href="#/shop">Find a gift</a>
    </div></section>
    ${section('New arrivals', `<p class="hint"><span class="ph">[Sample selection: choose your real new arrivals]</span></p>` + grid(['discovery-kit', 'gift-collection', 'monthly-fragrance-collection', 'nurah-bakhoor'].map(byId)), '#/shop?sort=new')}`;
  }

  const SORTS = { featured: 'Featured', new: 'Newest', low: 'Price: low to high', high: 'Price: high to low', name: 'Name: A to Z' };

  function filterList(q) {
    const term = (q.get('q') || '').trim().toLowerCase();
    const cat = q.get('cat'), brand = q.get('brand'), max = Number(q.get('max')), sort = q.get('sort') || 'featured';
    const list = PRODUCTS.filter(p =>
      (!cat || p.cat === cat) && (!brand || p.brand === brand) && (!max || p.price <= max) &&
      (!term || `${p.name} ${p.brand} ${catName(p.cat)} ${p.desc}`.toLowerCase().includes(term)));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'new') list.reverse();
    if (sort === 'featured') list.sort((a, b) => (b.best ? 1 : 0) - (a.best ? 1 : 0));
    return list;
  }

  const results = list => list.length ? grid(list)
    : `<div class="center"><p>No products match. Try a different search or clear the filters.</p><a class="btn ghost" href="#/shop">Clear filters</a></div>`;
  const countText = n => `${n} product${n === 1 ? '' : 's'}`;

  function shop(q) {
    const cat = q.get('cat') || '';
    const opt = (v, label, cur) => `<option value="${esc(v)}"${String(v) === cur ? ' selected' : ''}>${esc(label)}</option>`;
    const brands = [...new Set(PRODUCTS.filter(p => !cat || p.cat === cat).map(p => p.brand))].sort();
    const list = filterList(q);
    return `${pageHead(cat ? esc(catName(cat)) : 'Shop', '')}
    <div class="wrap section tight">
      <nav class="chips" aria-label="Categories">
        <a href="#/shop"${!cat ? ' aria-current="page"' : ''}>All</a>
        ${CATEGORIES.map(c => `<a href="#/shop?cat=${c.id}"${c.id === cat ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('')}
      </nav>
      <form class="filters" id="filters" role="search">
        <label class="wide">Search<input type="search" name="q" value="${esc(q.get('q') || '')}" placeholder="Attar, bakhoor, cap…" autocomplete="off"></label>
        <label>Brand<select name="brand">${opt('', 'All brands', q.get('brand') || '')}${brands.map(b => opt(b, b, q.get('brand'))).join('')}</select></label>
        <label>Price<select name="max">${opt('', 'Any price', q.get('max') || '')}${[200, 500, 1000, 1500].map(n => opt(n, 'Up to ' + money(n), q.get('max'))).join('')}</select></label>
        <label>Sort by<select name="sort">${Object.entries(SORTS).map(([v, l]) => opt(v, l, q.get('sort') || 'featured')).join('')}</select></label>
      </form>
      <p class="hint" id="result-count" role="status">${countText(list.length)}</p>
      <h2 class="sr">Products</h2>
      <div id="results">${results(list)}</div>
    </div>`;
  }

  function product(id) {
    const p = byId(id);
    if (!p) return empty('Product not found', 'It may have been removed.');
    const fragrance = ['perfumes', 'oud', 'bakhoor'].includes(p.cat);
    const tba = '<span class="ph">[to be added]</span>';
    const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id);
    if (related.length < 4) related.push(...PRODUCTS.filter(x => x.best && x.cat !== p.cat));
    const radios = (name, legend, values, swatch) => `<fieldset><legend>${legend}</legend><div class="opts">${values.map((v, i) => `
      <label><input type="radio" name="${name}" value="${esc(v[0])}" data-index="${i}"${i === 0 ? ' checked' : ''}>
      <span>${swatch && v[1] ? `<i style="background:${v[1]}"></i>` : ''}${esc(v[0])}</span></label>`).join('')}</div></fieldset>`;

    return `<div class="wrap section product">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/shop">Shop</a> / <a href="#/shop?cat=${p.cat}">${esc(catName(p.cat))}</a></nav>
      <div class="gallery">
        <div class="shot big" id="big">${picture(p.imgs[0], p.name, true)}</div>
        ${p.imgs.length > 1 ? `<div class="thumbs">${p.imgs.map((im, i) => `<button type="button" data-action="thumb" data-img="${im}" aria-pressed="${i === 0}" aria-label="Show photo ${i + 1}">${picture(im, '')}</button>`).join('')}</div>` : ''}
        ${p.stock ? '<p class="hint">Stock photo for illustration. It does not show the actual item.</p>' : ''}
        ${p.illustrative ? '<p class="hint">Illustrative image. The packaging you receive may look different.</p>' : ''}
      </div>
      <div class="info">
        <p class="brand">${esc(p.brand)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="price big-price">${price(p)}</p>
        <p>${text(p.desc)}</p>
        <form id="buy" data-id="${p.id}">
          ${p.options ? radios('option', p.options.label, p.options.values, true) : ''}
          ${p.sizes ? radios('size', 'Size (sample)', p.sizes.map(s => [s])) : ''}
          <div class="row">
            <label class="qty">Quantity<input type="number" name="qty" value="1" min="1" max="20" inputmode="numeric" required></label>
            <button class="btn" type="submit">Add to cart</button>
            ${heart(p)}
          </div>
        </form>
        <p><a href="${wa(`Assalamu alaikum, I am interested in ${p.name}. Is it available?`)}" target="_blank" rel="noopener">Ask about this on WhatsApp</a></p>
        ${fragrance ? `<dl class="specs">
          <dt>Size</dt><dd>${p.size ? text(p.size) : tba}</dd>
          <dt>Top notes</dt><dd>${p.notes ? esc(p.notes.top) : tba}</dd>
          <dt>Heart notes</dt><dd>${p.notes ? esc(p.notes.heart) : tba}</dd>
          <dt>Base notes</dt><dd>${p.notes ? esc(p.notes.base) : tba}</dd>
        </dl>` : ''}
        ${p.thobe ? `<dl class="specs"><dt>Fabric</dt><dd>${p.fabric ? esc(p.fabric) : tba}</dd><dt>Care</dt><dd>${tba}</dd></dl>
        <details open><summary>Size guide</summary>
          <p>Measure from the top of the shoulder to the ankle for length, and around the fullest part for chest. <span class="ph">[Add your measurements]</span></p>
          <div class="scroll"><table><thead><tr><th scope="col">Size</th><th scope="col">Length (in)</th><th scope="col">Chest (in)</th><th scope="col">Sleeve (in)</th></tr></thead>
          <tbody>${p.sizes.map(s => `<tr><th scope="row">${s}</th><td>[–]</td><td>[–]</td><td>[–]</td></tr>`).join('')}</tbody></table></div>
        </details>` : ''}
      </div>
    </div>
    ${section('You may also like', grid(related.slice(0, 4)))}`;
  }

  const lineDetail = l => [l.option, l.size && 'Size ' + l.size].filter(Boolean).join(' · ');

  function summary(withButton) {
    return `<aside class="summary" aria-label="Order summary">
      <h2>Order summary</h2>
      <dl>
        <dt>Items</dt><dd>${money(subtotal())}</dd>
        ${gift.on ? `<dt>Gift wrapping*</dt><dd>${money(SHOP.giftWrapFee)}</dd>` : ''}
        <dt>Delivery</dt><dd>Confirmed on WhatsApp</dd>
        <dt class="total">Total before delivery</dt><dd class="total">${money(total())}</dd>
      </dl>
      ${withButton ? '<a class="btn" href="#/checkout">Checkout</a>' : ''}
    </aside>`;
  }

  function cartPage() {
    if (!cart.length) return empty('Your cart is empty', 'Add something you love and it will appear here.');
    return `${pageHead('Your cart')}
    <div class="wrap section two">
      <div>
        <ul class="lines">${cart.map((l, i) => {
          const p = byId(l.id);
          const img = p.options && p.options.photos ? p.imgs[p.options.values.findIndex(v => v[0] === l.option)] : p.imgs[0];
          return `<li>
            <a class="shot" href="#/product/${p.id}" tabindex="-1" aria-hidden="true">${picture(img, '')}</a>
            <div>
              <a class="name" href="#/product/${p.id}">${esc(p.name)}</a>
              <p class="hint">${esc(lineDetail(l))}</p>
              <p class="price">${price(p)}</p>
              <div class="stepper">
                <button type="button" data-action="qty" data-i="${i}" data-d="-1" aria-label="Decrease quantity of ${esc(p.name)}"${l.qty <= 1 ? ' disabled' : ''}>−</button>
                <span><span class="sr">Quantity </span>${l.qty}</span>
                <button type="button" data-action="qty" data-i="${i}" data-d="1" aria-label="Increase quantity of ${esc(p.name)}"${l.qty >= 20 ? ' disabled' : ''}>+</button>
                <button type="button" class="link" data-action="remove" data-i="${i}">Remove<span class="sr"> ${esc(p.name)}</span></button>
              </div>
            </div>
          </li>`;
        }).join('')}</ul>
        <div class="giftbox">
          <label class="check"><input type="checkbox" id="gift-on"${gift.on ? ' checked' : ''}><span>Add gift wrapping (${money(SHOP.giftWrapFee)}<abbr class="star" title="Sample price">*</abbr>)</span></label>
          ${gift.on ? `<label>Gift message (optional)<textarea id="gift-note" rows="3" maxlength="200">${esc(gift.note)}</textarea></label>` : ''}
        </div>
      </div>
      ${summary(true)}
    </div>`;
  }

  function checkout() {
    if (!cart.length) return empty('Nothing to check out', 'Your cart is empty.');
    const who = store.get('who', {});
    const field = (name, label, attrs) => `<label>${label}<input name="${name}" value="${esc(who[name] || '')}" ${attrs}></label>`;
    return `${pageHead('Checkout', 'Fill in your details, then send the order to us on WhatsApp. We confirm stock, delivery charge and payment there.')}
    <div class="wrap section two">
      <div>
        <form id="order" class="stack">
          ${field('name', 'Full name', 'autocomplete="name" required')}
          ${field('phone', 'Mobile number', 'type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+ \\-]{10,15}" title="10 to 15 digits" required')}
          ${field('address', 'Address', 'autocomplete="street-address" required')}
          ${field('city', 'City', 'autocomplete="address-level2" required')}
          ${field('pin', 'PIN code', 'autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{6}" title="6 digits" required')}
          <label>Order notes (optional)<textarea name="notes" rows="3"></textarea></label>
          <button class="btn" type="submit">Review order</button>
        </form>
        <div id="send" tabindex="-1" hidden></div>
      </div>
      ${summary(false)}
    </div>`;
  }

  function orderMessage(d) {
    const lines = cart.map(l => {
      const p = byId(l.id), extra = lineDetail(l);
      return `• ${l.qty} × ${p.name}${extra ? ` (${extra})` : ''}: ${money(p.price * l.qty)}`;
    });
    return [
      'Assalamu alaikum, I would like to order:',
      ...lines,
      gift.on && `Gift wrapping: ${money(SHOP.giftWrapFee)}`,
      gift.on && gift.note && `Gift message: ${gift.note}`,
      `Total before delivery: ${money(total())}`,
      `\nName: ${d.name}`,
      `Mobile: ${d.phone}`,
      `Address: ${d.address}, ${d.city} ${d.pin}`,
      d.notes && `Notes: ${d.notes}`
    ].filter(Boolean).join('\n');
  }

  function wishlist() {
    if (!wish.length) return empty('Your wishlist is empty', 'Tap the heart on any product to save it here.');
    return `${pageHead('Your wishlist')}<div class="wrap section"><h2 class="sr">Saved products</h2>${grid(wish.map(byId))}</div>`;
  }

  const about = () => `${pageHead('About us', 'Momin Arabic Collection, Bijapur')}
    <div class="wrap section prose">
      <img class="wide-img" src="img/shop-front.webp" alt="The Momin Arabic Collection storefront at night on J.M Road" width="1400" height="642">
      <h2>Our store</h2>
      <p>We sell perfumes and attar, bakhoor and incense, thobes, Islamic caps, miswak and other essentials. Find us on J.M Road, Badi Kaman, opposite Kannat Masjid.</p>
      <h2>Our story</h2>
      <p><span class="ph">[Add your story: who started the shop, when, and what you care about.]</span></p>
    </div>`;

  const contact = () => `${pageHead('Contact us', 'Message, call or visit the store.')}
    <div class="wrap section two even">
      <div>
        <h2>Visit</h2>
        <p>J.M Road, Badi Kaman,<br>Opp. Kannat Masjid, Bijapur</p>
        <p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Momin Arabic Collection, JM Road, Badi Kaman, Bijapur')}" target="_blank" rel="noopener">Search on Google Maps</a></p>
        <h2>Call or message</h2>
        <p><a href="tel:+919500325698">+91 95003 25698</a> (WhatsApp)<br><a href="tel:+917795711046">+91 77957 11046</a></p>
        <p>Instagram: Abdul bari momin</p>
        <h2>Opening hours</h2>
        <p><span class="ph">[Add opening hours and Friday timings]</span></p>
      </div>
      <form id="enquiry" class="stack">
        <h2>Send a message</h2>
        <label>Your name<input name="name" autocomplete="name" required></label>
        <label>Message<textarea name="message" rows="5" required></textarea></label>
        <button class="btn" type="submit">Continue on WhatsApp</button>
      </form>
    </div>`;

  const shipping = () => {
    const blank = (title, hint) => `<h2>${title}</h2><p><span class="ph">[${hint}]</span></p>`;
    return `${pageHead('Shipping &amp; Returns')}
    <div class="wrap section prose">
      <p class="notice">This page is a template. Replace every highlighted item with your real policy before launch.</p>
      ${blank('Delivery areas and time', 'Where you deliver, and how many days it takes')}
      ${blank('Delivery charges', 'Charges, and any free-delivery threshold')}
      ${blank('Payment', 'Accepted methods, for example UPI or cash on delivery')}
      ${blank('Returns and exchanges', 'Return window, condition of items, and what cannot be returned, such as opened fragrances')}
      ${blank('Damaged or wrong items', 'How to report a problem and how soon')}
      <p><a href="#/contact">Contact us</a> with any question before ordering.</p>
    </div>`;
  };

  /* ---------- routing ---------- */
  const parse = () => {
    const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?');
    return { parts: path.split('/'), q: new URLSearchParams(query) };
  };

  function render() {
    const { parts: [page, arg], q } = parse();
    const pages = { '': home, shop: () => shop(q), product: () => product(arg), cart: cartPage, checkout, wishlist, about, contact, shipping };
    main.innerHTML = (Object.hasOwn(pages, page) ? pages[page] : () => empty('Page not found', 'Let us take you back to the shop.'))();
    const h1 = $('h1', main);
    document.title = (page && h1 ? h1.textContent + ' · ' : '') + 'Momin Arabic Collection';
    document.querySelectorAll('#nav a').forEach(a => {
      const current = a.getAttribute('href') === '#/' + (page === 'product' ? 'shop' : page);
      current ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
  }

  /* re-render in place without losing keyboard focus */
  function refresh() {
    const a = document.activeElement, keep = a && main.contains(a) ? { ...a.dataset, elId: a.id } : null;
    const y = scrollY;
    render();
    scrollTo(0, y);
    if (!keep) return;
    const sel = keep.elId ? '#' + keep.elId : ['action', 'id', 'i', 'd'].filter(k => keep[k] !== undefined).map(k => `[data-${k}="${keep[k]}"]`).join('');
    const target = sel && $(sel, main);
    (target && !target.disabled ? target : main).focus({ preventScroll: true });
  }

  function closeMenu() {
    document.body.classList.remove('menu-open');
    $('.menu-btn').setAttribute('aria-expanded', 'false');
  }

  addEventListener('hashchange', () => { closeMenu(); render(); scrollTo(0, 0); main.focus({ preventScroll: true }); });

  /* ---------- events ---------- */
  function addToCart(id, qty = 1, option = '', size = '') {
    const line = cart.find(l => l.id === id && l.option === option && l.size === size);
    if (line) line.qty = Math.min(20, line.qty + qty);
    else cart.push({ id, qty, option, size });
    save();
    toast(`${byId(id).name} added to cart`);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('#skip')) { e.preventDefault(); main.focus(); return; }
    if (e.target.closest('#nav a')) closeMenu();
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const { action, id, i, d } = b.dataset;
    if (action === 'menu') {
      const open = document.body.classList.toggle('menu-open');
      b.setAttribute('aria-expanded', open);
    }
    if (action === 'close-offer') document.getElementById('offer').remove();
    if (action === 'add') addToCart(id);
    if (action === 'wish') {
      const on = !wish.includes(id);
      wish = on ? [...wish, id] : wish.filter(x => x !== id);
      save();
      toast(on ? 'Saved to wishlist' : 'Removed from wishlist');
      if (parse().parts[0] === 'wishlist') refresh();
      else document.querySelectorAll(`[data-action="wish"][data-id="${id}"]`).forEach(h => h.setAttribute('aria-pressed', on));
    }
    if (action === 'qty') { cart[i].qty = Math.max(1, Math.min(20, cart[i].qty + Number(d))); save(); refresh(); }
    if (action === 'remove') { cart.splice(i, 1); save(); refresh(); toast('Removed from cart'); }
    if (action === 'clear') { cart = []; gift = { on: false, note: '' }; save(); location.hash = '#/'; }
    if (action === 'thumb') {
      $('#big').innerHTML = picture(b.dataset.img, $('h1', main).textContent, true);
      document.querySelectorAll('[data-action="thumb"]').forEach(t => t.setAttribute('aria-pressed', t === b));
    }
  });

  function applyFilters(form) {
    const { q } = parse();
    for (const [k, v] of new FormData(form)) v && v !== 'featured' ? q.set(k, v) : q.delete(k);
    const qs = q.toString();
    history.replaceState(null, '', '#/shop' + (qs ? '?' + qs : ''));
    const list = filterList(q);
    $('#results').innerHTML = results(list);
    $('#result-count').textContent = countText(list.length);
  }

  main.addEventListener('input', e => {
    const f = e.target.closest('#filters');
    if (f) applyFilters(f);
    if (e.target.id === 'gift-note') { gift.note = e.target.value; save(); }
    /* details changed after review: the old WhatsApp message is stale */
    if (e.target.closest('#order')) document.getElementById('send').hidden = true;
  });

  main.addEventListener('change', e => {
    if (e.target.id === 'gift-on') { gift.on = e.target.checked; save(); refresh(); }
    if (e.target.name === 'option') {
      const p = byId($('#buy').dataset.id);
      if (p.options.photos) $(`[data-img="${p.imgs[e.target.dataset.index]}"]`, main).click();
    }
  });

  main.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f));
    if (f.id === 'buy') addToCart(f.dataset.id, Number(d.qty), d.option || '', d.size || '');
    if (f.id === 'order') {
      const { notes, ...who } = d;
      store.set('who', who);
      const box = document.getElementById('send');
      const msg = orderMessage(d);
      box.innerHTML = `<h2>Your order message</h2><pre>${esc(msg)}</pre>
        <p>Your order is placed only after you send this message in WhatsApp.</p>
        <p class="row"><a class="btn" href="${wa(msg)}" target="_blank" rel="noopener">Send on WhatsApp</a>
        <button type="button" class="btn ghost" data-action="clear">I've sent it, clear my cart</button></p>`;
      box.hidden = false;
      box.focus();
    }
    if (f.id === 'enquiry') window.open(wa(`Assalamu alaikum, this is ${d.name}.\n${d.message}`), '_blank', 'noopener');
  });

  addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { closeMenu(); $('.menu-btn').focus(); }
  });

  badges();
  render();
})();
