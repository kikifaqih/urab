(() => {
  'use strict';

  const WHATSAPP_ADMIN = '6282399364490';
  const STORAGE_KEYS = { products: 'sweetchoco_products_v1', cart: 'sweetchoco_cart_v1' };
  const DEMO_ADMIN = { username: 'admin', password: 'sweet123' };

  const seedProducts = [
    { id: 'pisang-original', name: 'Pisang Coklat Original', category: 'pisang', description: 'Pisang pilihan dibalut kulit renyah dengan cokelat lumer yang bikin nagih.', price: 12000, image: 'assets/pisang-coklat.webp', badge: 'BEST SELLER', best: true, stock: 25, available: true, soon: false },
    { id: 'pisang-keju', name: 'Pisang Coklat Keju', category: 'pisang', description: 'Perpaduan cokelat lumer dan taburan keju yang gurih.', price: 14000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 20, available: true, soon: false },
    { id: 'pisang-tiramisu', name: 'Pisang Coklat Tiramisu', category: 'pisang', description: 'Sensasi manis cokelat dengan sentuhan rasa tiramisu.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'MUST TRY', best: false, stock: 18, available: true, soon: false },
    { id: 'pisang-matcha', name: 'Pisang Coklat Matcha', category: 'pisang', description: 'Paduan pisang, cokelat, dan matcha yang segera hadir.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'COMING SOON', best: false, stock: 0, available: false, soon: true },
    { id: 'pisang-oreo', name: 'Pisang Coklat Oreo', category: 'pisang', description: 'Cokelat lumer bertemu renyahnya remahan Oreo.', price: 15000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 16, available: true, soon: false },
    { id: 'es-cokelat', name: 'Es Cokelat', category: 'minuman', description: 'Minuman cokelat dingin dengan rasa cokelat yang nikmat.', price: 10000, image: 'assets/pisang-coklat.webp', badge: 'CHoco TIME', best: true, stock: 30, available: true, soon: false },
    { id: 'matcha-latte', name: 'Matcha Latte', category: 'minuman', description: 'Matcha creamy dengan sensasi segar untuk menemani harimu.', price: 13000, image: 'assets/coconut-latte.webp', badge: 'CREAMY', best: false, stock: 20, available: true, soon: false },
    { id: 'milk-tea', name: 'Milk Tea', category: 'minuman', description: 'Teh susu lembut yang pas dinikmati kapan saja.', price: 10000, image: 'assets/coconut-latte.webp', badge: '', best: false, stock: 24, available: true, soon: false },
    { id: 'thai-tea', name: 'Thai Tea', category: 'minuman', description: 'Teh ala Thailand dengan rasa manis dan creamy.', price: 10000, image: 'assets/lemon-tea.webp', badge: 'FAVORIT', best: false, stock: 24, available: true, soon: false },
    { id: 'lemon-tea', name: 'Lemon Tea', category: 'minuman', description: 'Teh lemon segar dengan rasa citrus yang menyenangkan.', price: 8000, image: 'assets/lemon-tea.webp', badge: 'FRESH', best: false, stock: 25, available: true, soon: false },
    { id: 'coconut-latte', name: 'Coconut Latte', category: 'minuman', description: 'Latte lembut dengan sentuhan kelapa dan kopi.', price: 14000, image: 'assets/coconut-latte.webp', badge: 'SPECIAL', best: false, stock: 16, available: true, soon: false },
    { id: 'kopi-susu', name: 'Kopi Susu', category: 'minuman', description: 'Paduan kopi dan susu yang bisa kamu atur tingkat pahitnya.', price: 12000, image: 'assets/coconut-latte.webp', badge: 'COFFEE', best: false, stock: 18, available: true, soon: false },
    { id: 'paket-hemat-solo', name: 'Paket Hemat Solo', category: 'bundling', description: '1 Pisang Coklat Original + 1 Lemon Tea. Harga paket lebih hemat daripada beli satuan!', price: 18000, image: 'assets/pisang-coklat.webp', badge: 'HEMAT Rp2.000', best: true, stock: 15, available: true, soon: false },
    { id: 'paket-hemat-berdua', name: 'Paket Hemat Berdua', category: 'bundling', description: '2 Pisang Coklat Original + 2 Es Cokelat. Pas untuk dinikmati berdua.', price: 39000, image: 'assets/pisang-coklat.webp', badge: 'FAVORIT', best: false, stock: 10, available: true, soon: false },
    { id: 'paket-rame', name: 'Paket Rame-Rame', category: 'bundling', description: '3 Pisang Coklat Original + 3 Lemon Tea. Cocok untuk kumpul dan santai bersama teman.', price: 55000, image: 'assets/pisang-coklat.webp', badge: 'PAKET KOMPLIT', best: false, stock: 8, available: true, soon: false }
  ];

  const bundleSeedProducts = seedProducts.filter(product => product.category === 'bundling');

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const rupiah = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value) || 0);
  const safeText = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const readStorage = (key, fallback) => {
    try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
    catch { return fallback; }
  };
  const saveStorage = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { showToast('Penyimpanan browser penuh. Coba gunakan foto yang lebih kecil.'); return false; }
  };

  let products = readStorage(STORAGE_KEYS.products, null);
  if (!Array.isArray(products) || !products.length) {
    products = seedProducts.map(product => ({ ...product }));
    saveStorage(STORAGE_KEYS.products, products);
  }
  // One-time catalog migration: add starter bundles to existing browser catalogs
  // without overwriting any products or re-adding bundles removed by the admin later.
  try {
    if (!localStorage.getItem('sweetchoco_bundles_migrated_v1')) {
      const existingIds = new Set(products.map(product => product.id));
      bundleSeedProducts.forEach(product => { if (!existingIds.has(product.id)) products.push({ ...product }); });
      saveStorage(STORAGE_KEYS.products, products);
      localStorage.setItem('sweetchoco_bundles_migrated_v1', '1');
    }
  } catch { /* Browser storage may be unavailable; the current page still works. */ }
  let cart = readStorage(STORAGE_KEYS.cart, []);
  if (!Array.isArray(cart)) cart = [];
  let activeCategory = 'all';
  let searchTerm = '';
  let selectedProduct = null;
  let selectedToppings = [];
  let selectedIce = 'Normal';
  let selectedSweetness = 'Normal';
  let selectedCoffee = 'Sedang';
  let detailQuantity = 1;
  let toastTimer = null;
  let adminEditingId = null;
  let adminLoggedIn = false;
  let pendingAdminImage = '';

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function getProduct(id) { return products.find(product => product.id === id); }
  function totalQtyForProduct(id) { return cart.filter(item => item.productId === id).reduce((sum, item) => sum + item.qty, 0); }
  function availableStock(product) { return Math.max(0, Number(product?.stock || 0) - totalQtyForProduct(product?.id)); }
  function isCoffee(product) { return ['kopi-susu', 'coconut-latte'].includes(product?.id) || /kopi|coffee/i.test(product?.name || ''); }
  function productImage(product) { return product?.image || 'assets/pisang-coklat.webp'; }
  function saveProducts() { saveStorage(STORAGE_KEYS.products, products); }
  function saveCart() { saveStorage(STORAGE_KEYS.cart, cart); }

  function productCard(product, index) {
    const stock = Number(product.stock || 0);
    const isAvailable = product.available && stock > 0 && !product.soon;
    const badge = product.soon ? 'COMING SOON' : (product.badge || (product.best ? 'BEST SELLER' : 'FRESH DAILY'));
    const badgeClass = product.soon ? 'soon' : (product.best ? 'best' : '');
    const stockLabel = product.soon ? 'Segera hadir' : (stock <= 0 || !product.available ? 'Habis' : `Stok ${stock}`);
    const categoryLabel = product.category === 'pisang' ? 'Pisang Coklat' : (product.category === 'bundling' ? 'Bundling / Paket Hemat' : 'Minuman Segar');
    return `<article class="product-card" style="animation-delay:${Math.min(index * 45, 280)}ms">
      <div class="product-image ${product.category === 'pisang' || product.category === 'bundling' ? 'image-fit-contain' : ''}">
        ${badge ? `<span class="product-badge ${badgeClass}">${safeText(badge)}</span>` : ''}
        <span class="stock-chip ${isAvailable ? '' : 'out'}">${safeText(stockLabel)}</span>
        <img src="${safeText(productImage(product))}" alt="${safeText(product.name)}" loading="lazy" onerror="this.src='assets/brand-logo.webp'">
      </div>
      <div class="product-info">
        <span class="product-category">${categoryLabel}</span>
        <h3>${safeText(product.name)}</h3><p>${safeText(product.description || '')}</p>
        <div class="product-card-bottom"><div class="product-price"><strong>${rupiah(product.price)}</strong><small>${isAvailable ? 'Harga per porsi' : (product.soon ? 'Segera tersedia' : 'Tidak tersedia')}</small></div><button class="add-button" data-add="${safeText(product.id)}" aria-label="Pilih ${safeText(product.name)}" ${isAvailable ? '' : 'disabled'}>${isAvailable ? '+' : '·'}</button></div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const filtered = products.filter(product => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const text = `${product.name} ${product.description || ''} ${product.category}`.toLowerCase();
      return matchesCategory && text.includes(searchTerm.toLowerCase());
    });
    $('#productGrid').innerHTML = filtered.map(productCard).join('');
    $('#emptyProducts').classList.toggle('hidden', filtered.length > 0);
    $('#allCount').textContent = products.length;
    $$('.category-tab').forEach(button => button.classList.toggle('active', button.dataset.category === activeCategory));
  }

  function openModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const focusable = $('input,button,textarea,select,a', backdrop);
    if (focusable) setTimeout(() => focusable.focus(), 100);
  }
  function closeModal(id) {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (!$$('.modal-backdrop.open,.drawer-backdrop.open').length) document.body.classList.remove('no-scroll');
  }
  function openCart() { renderCart(); openModal('cartBackdrop'); }
  function closeCart() { closeModal('cartBackdrop'); }

  function getToppingPrice() { return selectedToppings.reduce((sum, topping) => sum + topping.price, 0); }
  function getProductOptionText(options) {
    if (!options) return '';
    if (options.bundle) return 'Paket hemat (isi sesuai deskripsi produk)';
    const parts = [];
    if (options.toppings?.length) parts.push(`Topping: ${options.toppings.map(t => t.name).join(', ')}`);
    if (options.ice) parts.push(`Es: ${options.ice}`);
    if (options.sweetness) parts.push(`Manis: ${options.sweetness}`);
    if (options.coffee) parts.push(`Kepahitan kopi: ${options.coffee}`);
    return parts.join(' • ') || 'Standar';
  }
  function renderProductModal(product) {
    selectedProduct = product;
    selectedToppings = [];
    selectedIce = 'Normal';
    selectedSweetness = 'Normal';
    selectedCoffee = 'Sedang';
    detailQuantity = 1;
    const banana = product.category === 'pisang';
    const drink = product.category === 'minuman';
    const bundle = product.category === 'bundling';
    const coffee = drink && isCoffee(product);
    const categoryTitle = banana ? 'PISANG COKLAT' : (bundle ? 'BUNDLING / PAKET HEMAT' : 'MINUMAN SEGAR');
    const topOptions = [
      { name: 'Keju', price: 3000 }, { name: 'Oreo', price: 3000 }, { name: 'Almond', price: 3000 }, { name: 'Extra Cokelat', price: 2500 }, { name: 'Meses', price: 2000 }
    ];
    $('#productModalContent').innerHTML = `<div class="product-detail-grid">
      <div class="detail-image"><img src="${safeText(productImage(product))}" alt="${safeText(product.name)}" onerror="this.src='assets/brand-logo.webp'"></div>
      <div class="detail-info"><span class="eyebrow">${categoryTitle}</span><h2 id="productModalTitle">${safeText(product.name)}</h2><p>${safeText(product.description || '')}</p><div class="detail-price" id="detailPrice">${rupiah(product.price)}</div>
        ${banana ? `<div class="option-group"><h4>Variasi topping <small style="font-weight:500;color:#a18c7b">(opsional)</small></h4><div class="option-list">${topOptions.map((item, index) => `<button type="button" class="option-chip" data-topping="${index}">${item.name} +${rupiah(item.price)}</button>`).join('')}</div></div>` : ''}
        ${drink ? `<div class="option-group"><h4>Level es</h4><div class="option-list">${['Normal', 'Less Ice', 'No Ice'].map(value => `<button type="button" class="option-chip ${value === 'Normal' ? 'selected' : ''}" data-ice="${value}">${value}</button>`).join('')}</div></div>` : ''}
        ${drink ? `<div class="option-group"><h4>Tingkat kemanisan</h4><div class="option-list">${['Normal', 'Less Sugar', 'No Sugar'].map(value => `<button type="button" class="option-chip ${value === 'Normal' ? 'selected' : ''}" data-sweetness="${value}">${value}</button>`).join('')}</div></div>` : ''}
        ${coffee ? `<div class="option-group"><h4>Tingkat kepahitan kopi</h4><div class="option-list">${['Ringan', 'Sedang', 'Kuat'].map(value => `<button type="button" class="option-chip ${value === 'Sedang' ? 'selected' : ''}" data-coffee="${value}">${value}</button>`).join('')}</div></div>` : ''}
        <div class="detail-qty"><span style="font-size:10px;font-weight:800;color:#806b5b">Jumlah</span><div class="qty-control"><button type="button" id="detailMinus" aria-label="Kurangi jumlah">−</button><strong id="detailQty">1</strong><button type="button" id="detailPlus" aria-label="Tambah jumlah">+</button></div></div>
        <button type="button" class="button button-primary detail-add" id="detailAdd">Tambah ke Keranjang <span>→</span></button>
      </div>
    </div>`;
    const updatePrice = () => { $('#detailPrice').textContent = rupiah((Number(product.price) + getToppingPrice()) * detailQuantity); $('#detailQty').textContent = detailQuantity; };
    $$('[data-topping]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => {
      const topping = topOptions[Number(button.dataset.topping)];
      const index = selectedToppings.findIndex(item => item.name === topping.name);
      if (index >= 0) { selectedToppings.splice(index, 1); button.classList.remove('selected'); }
      else { selectedToppings.push(topping); button.classList.add('selected'); }
      updatePrice();
    }));
    $$('[data-ice]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedIce = button.dataset.ice; $$('[data-ice]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $$('[data-sweetness]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedSweetness = button.dataset.sweetness; $$('[data-sweetness]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $$('[data-coffee]', $('#productModalContent')).forEach(button => button.addEventListener('click', () => { selectedCoffee = button.dataset.coffee; $$('[data-coffee]', $('#productModalContent')).forEach(el => el.classList.toggle('selected', el === button)); }));
    $('#detailMinus').addEventListener('click', () => { detailQuantity = Math.max(1, detailQuantity - 1); updatePrice(); });
    $('#detailPlus').addEventListener('click', () => { detailQuantity = Math.min(availableStock(product), detailQuantity + 1); updatePrice(); });
    $('#detailAdd').addEventListener('click', () => {
      const opts = { bundle, toppings: banana ? selectedToppings.map(item => ({ ...item })) : [], ice: drink ? selectedIce : '', sweetness: drink ? selectedSweetness : '', coffee: coffee ? selectedCoffee : '' };
      addToCart(product, detailQuantity, opts);
    });
    updatePrice();
    openModal('productModal');
  }

  function addToCart(product, quantity, options) {
    if (!product || !product.available || product.soon || Number(product.stock) <= 0) { showToast('Maaf, menu ini sedang tidak tersedia.'); return; }
    const remaining = availableStock(product);
    if (quantity > remaining || remaining <= 0) { showToast(`Stok ${product.name} yang tersedia ${remaining} porsi.`); return; }
    const unitPrice = Number(product.price) + (options.toppings || []).reduce((sum, item) => sum + Number(item.price), 0);
    const configKey = JSON.stringify(options);
    const existing = cart.find(item => item.productId === product.id && item.configKey === configKey);
    if (existing) existing.qty += quantity;
    else cart.push({ key: `${product.id}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`, productId: product.id, name: product.name, image: productImage(product), unitPrice, qty: quantity, options, configKey });
    saveCart();
    renderCart();
    renderProducts();
    closeModal('productModal');
    showToast(`${product.name} berhasil ditambahkan ke keranjang!`);
  }

  function renderCart() {
    const itemsEl = $('#cartItems');
    const empty = cart.length === 0;
    $('#cartEmpty').classList.toggle('hidden', !empty);
    $('#cartSummary').classList.toggle('hidden', empty);
    itemsEl.classList.toggle('hidden', empty);
    $('#cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    itemsEl.innerHTML = cart.map(item => `<div class="cart-item">
      <div class="cart-item-image"><img src="${safeText(item.image || 'assets/pisang-coklat.webp')}" alt="${safeText(item.name)}" onerror="this.src='assets/brand-logo.webp'"></div>
      <div class="cart-item-info"><h4>${safeText(item.name)}</h4><small>${safeText(getProductOptionText(item.options))}</small><strong>${rupiah(item.unitPrice * item.qty)}</strong></div>
      <div class="cart-item-controls"><button type="button" data-cart-minus="${safeText(item.key)}" aria-label="Kurangi">−</button><span style="font-size:10px;font-weight:800">${item.qty}</span><button type="button" data-cart-plus="${safeText(item.key)}" aria-label="Tambah">+</button><button type="button" class="remove-item" data-cart-remove="${safeText(item.key)}" aria-label="Hapus">×</button></div>
    </div>`).join('');
    const total = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    $('#cartSubtotal').textContent = rupiah(total);
    $('#cartTotal').textContent = rupiah(total);
    $('#cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    saveCart();
  }

  function updateCartItem(key, delta) {
    const item = cart.find(entry => entry.key === key);
    if (!item) return;
    const product = getProduct(item.productId);
    if (delta > 0 && item.qty >= Number(product?.stock || 0)) { showToast(`Stok ${item.name} hanya ${product?.stock || 0} porsi.`); return; }
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(entry => entry.key !== key);
    saveCart(); renderCart(); renderProducts();
  }
  function removeCartItem(key) { cart = cart.filter(item => item.key !== key); saveCart(); renderCart(); renderProducts(); showToast('Produk dihapus dari keranjang.'); }

  function openCheckout() {
    if (!cart.length) { showToast('Keranjang kamu masih kosong.'); return; }
    closeCart();
    renderCheckoutReview();
    $('#checkoutError').textContent = '';
    openModal('checkoutModal');
  }
  function renderCheckoutReview() {
    const total = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    $('#checkoutReview').innerHTML = cart.map(item => `<div class="review-line"><span>${safeText(item.name)} × ${item.qty}</span><strong>${rupiah(item.unitPrice * item.qty)}</strong></div>`).join('') + `<div class="review-line review-total"><span>Total pesanan</span><strong>${rupiah(total)}</strong></div>`;
  }
  function syncAddressField() {
    const isDelivery = $('input[name="fulfillment"]:checked')?.value === 'Diantar';
    $('#addressField').classList.toggle('hidden', !isDelivery);
    $('#customerAddress').required = isDelivery;
  }

  function submitCheckout(event) {
    event.preventDefault();
    const name = $('#customerName').value.trim();
    const phone = $('#customerPhone').value.replace(/[^0-9+]/g, '').trim();
    const fulfillment = $('input[name="fulfillment"]:checked')?.value || 'Diantar';
    const address = $('#customerAddress').value.trim();
    const note = $('#customerNote').value.trim();
    const error = $('#checkoutError');
    error.textContent = '';
    if (name.length < 2) { error.textContent = 'Masukkan nama lengkap (minimal 2 karakter).'; $('#customerName').focus(); return; }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) { error.textContent = 'Periksa kembali nomor WhatsApp kamu.'; $('#customerPhone').focus(); return; }
    if (fulfillment === 'Diantar' && address.length < 8) { error.textContent = 'Masukkan alamat pengantaran yang jelas.'; $('#customerAddress').focus(); return; }
    if (!cart.length) { error.textContent = 'Keranjang masih kosong.'; return; }
    for (const item of cart) {
      const product = getProduct(item.productId);
      if (!product || !product.available || product.soon || Number(product.stock) < item.qty) {
        error.textContent = `Stok ${item.name} berubah. Silakan periksa keranjang terlebih dahulu.`;
        return;
      }
    }
    const total = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const orderLines = cart.map(item => {
      const options = getProductOptionText(item.options);
      return `• ${item.name} x ${item.qty} = ${rupiah(item.unitPrice * item.qty)}\n  ${options}`;
    }).join('\n');
    const message = [
      'Halo SweetChoco! Saya ingin memesan:',
      '',
      `Nama: ${name}`,
      `Nomor WhatsApp: ${phone}`,
      'Daftar Pesanan:',
      orderLines,
      '',
      `Total Pesanan: ${rupiah(total)}`,
      `Alamat: ${fulfillment === 'Diantar' ? address : 'Ambil sendiri di lokasi SweetChoco, Tabahawa, Kel. Salahuddin'}`,
      `Metode Pesanan: ${fulfillment}`,
      `Catatan: ${note || '-'}`,
      '',
      'Mohon konfirmasi pesanan saya. Terima kasih!'
    ].join('\n');
    const url = `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url;
    showToast('WhatsApp terbuka. Periksa pesanan lalu tekan Kirim.');
  }

  /* Admin demo — edits are saved in this browser only. */
  function renderAdminLogin() {
    adminLoggedIn = false;
    $('#adminContent').innerHTML = `<div class="admin-login"><img class="admin-mark" src="assets/brand-logo.webp" alt="SweetChoco"><span class="eyebrow">AREA KHUSUS PEMILIK</span><h2 id="adminTitle">Admin <span>SweetChoco.</span></h2><p>Masuk untuk mengelola produk, paket hemat, harga, dan stok.</p><form id="adminLoginForm"><label class="form-field"><span>Username</span><input id="adminUsername" autocomplete="username" placeholder="Username" required></label><label class="form-field"><span>Password</span><input id="adminPassword" type="password" autocomplete="current-password" placeholder="Password" required></label><p class="form-error" id="adminLoginError"></p><button class="button button-primary" type="submit">Masuk Dashboard <span>→</span></button></form><p class="admin-demo-note">Akun demo: <strong>admin</strong> &nbsp;|&nbsp; Password: <strong>sweet123</strong></p></div>`;
    $('#adminLoginForm').addEventListener('submit', event => {
      event.preventDefault();
      if ($('#adminUsername').value.trim() === DEMO_ADMIN.username && $('#adminPassword').value === DEMO_ADMIN.password) {
        adminLoggedIn = true; renderAdminDashboard();
      } else $('#adminLoginError').textContent = 'Username atau password belum sesuai.';
    });
  }

  function renderAdminDashboard() {
    if (!adminLoggedIn) { renderAdminLogin(); return; }
    const totalProducts = products.length;
    const availableProducts = products.filter(product => product.available && product.stock > 0 && !product.soon).length;
    const totalStock = products.reduce((sum, product) => sum + Number(product.stock || 0), 0);
    $('#adminContent').innerHTML = `<div class="admin-dashboard-head"><div><span class="eyebrow">PENGELOLAAN TOKO</span><h2 id="adminTitle">Dashboard <span>Admin.</span></h2></div><button type="button" class="admin-logout" id="adminLogout">Keluar</button></div>
      <div class="admin-stat-grid"><div class="admin-stat"><small>TOTAL PRODUK</small><strong>${totalProducts}</strong></div><div class="admin-stat"><small>PRODUK AKTIF</small><strong>${availableProducts}</strong></div><div class="admin-stat"><small>TOTAL STOK</small><strong>${totalStock}</strong></div></div>
      <form class="admin-product-form" id="adminProductForm"><h3 id="adminFormTitle">Tambah produk baru</h3><div class="admin-fields">
        <label>Nama produk<input id="adminProductName" required maxlength="70" placeholder="Nama produk"></label>
        <label>Kategori<select id="adminProductCategory"><option value="pisang">Pisang Coklat</option><option value="minuman">Minuman</option><option value="bundling">Bundling / Paket Hemat</option></select></label>
        <label>Harga (Rupiah)<input id="adminProductPrice" required type="number" min="0" step="500" placeholder="12000"></label>
        <label>Stok tersedia<input id="adminProductStock" required type="number" min="0" step="1" placeholder="20"></label>
        <label class="full">Deskripsi<textarea id="adminProductDescription" rows="2" maxlength="180" placeholder="Deskripsi singkat produk"></textarea></label>
        <label>Label produk<input id="adminProductBadge" maxlength="24" placeholder="BEST SELLER (opsional)"></label>
        <label>Gambar produk<input id="adminProductImageFile" type="file" accept="image/*"><small style="font-size:8px;color:#a18b78;font-weight:500">Atau masukkan path gambar di bawah.</small></label>
        <label class="full">Path gambar / URL<input id="adminProductImage" placeholder="assets/foto-produk.webp"></label>
        <label class="full" style="display:flex;flex-direction:row;align-items:center;gap:8px"><input id="adminProductAvailable" type="checkbox" checked style="width:auto;accent-color:#c87637"> Produk tersedia untuk dipesan</label>
      </div><div class="admin-form-actions"><button class="button button-primary" type="submit" id="adminSaveButton">Simpan Produk</button><button class="admin-logout hidden" type="button" id="adminCancelEdit">Batal edit</button></div><p class="form-error" id="adminProductError"></p></form>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>PRODUK</th><th>HARGA</th><th>STOK</th><th>AKTIF</th><th>AKSI</th></tr></thead><tbody id="adminProductRows"></tbody></table></div>
      <div class="admin-warning">Catatan: dashboard ini adalah mode demo tanpa server. Data produk, harga, dan stok disimpan di browser perangkat ini. Untuk penggunaan bisnis sungguhan, pasang autentikasi server dan database agar login serta data stok terlindungi dan tersinkron antarperangkat.</div>`;
    $('#adminLogout').addEventListener('click', () => { adminLoggedIn = false; adminEditingId = null; renderAdminLogin(); });
    $('#adminCancelEdit').addEventListener('click', resetAdminForm);
    $('#adminProductForm').addEventListener('submit', saveAdminProduct);
    $('#adminProductImageFile').addEventListener('change', handleAdminImageFile);
    renderAdminRows();
  }

  function renderAdminRows() {
    const rows = $('#adminProductRows');
    if (!rows) return;
    rows.innerHTML = products.map(product => `<tr data-admin-row="${safeText(product.id)}"><td><strong>${safeText(product.name)}</strong><span>${product.category === 'pisang' ? 'Pisang Coklat' : (product.category === 'bundling' ? 'Bundling / Paket Hemat' : 'Minuman')}</span></td><td>${rupiah(product.price)}</td><td><input type="number" min="0" step="1" value="${Number(product.stock || 0)}" data-stock-input="${safeText(product.id)}" aria-label="Stok ${safeText(product.name)}"></td><td><input type="checkbox" class="status-toggle" data-status-input="${safeText(product.id)}" ${product.available ? 'checked' : ''} aria-label="Status ${safeText(product.name)}"></td><td><button class="table-action" type="button" data-edit-product="${safeText(product.id)}">Edit</button><button class="table-action delete" type="button" data-delete-product="${safeText(product.id)}">Hapus</button></td></tr>`).join('');
    $$('[data-stock-input]', rows).forEach(input => input.addEventListener('change', () => {
      const product = getProduct(input.dataset.stockInput); if (!product) return;
      product.stock = Math.max(0, Math.floor(Number(input.value) || 0)); saveProducts(); renderAdminDashboard(); renderProducts(); renderCart(); showToast('Stok produk berhasil diperbarui.');
    }));
    $$('[data-status-input]', rows).forEach(input => input.addEventListener('change', () => {
      const product = getProduct(input.dataset.statusInput); if (!product) return;
      product.available = input.checked; saveProducts(); renderAdminDashboard(); renderProducts(); showToast('Status ketersediaan diperbarui.');
    }));
    $$('[data-edit-product]', rows).forEach(button => button.addEventListener('click', () => editAdminProduct(button.dataset.editProduct)));
    $$('[data-delete-product]', rows).forEach(button => button.addEventListener('click', () => deleteAdminProduct(button.dataset.deleteProduct)));
  }

  function resetAdminForm() {
    const form = $('#adminProductForm');
    if (form) form.reset();
    adminEditingId = null; pendingAdminImage = '';
    if ($('#adminFormTitle')) $('#adminFormTitle').textContent = 'Tambah produk baru';
    if ($('#adminSaveButton')) $('#adminSaveButton').textContent = 'Simpan Produk';
    if ($('#adminCancelEdit')) $('#adminCancelEdit').classList.add('hidden');
    if ($('#adminProductAvailable')) $('#adminProductAvailable').checked = true;
    if ($('#adminProductError')) $('#adminProductError').textContent = '';
  }
  function editAdminProduct(id) {
    const product = getProduct(id); if (!product) return;
    adminEditingId = id;
    $('#adminProductName').value = product.name;
    $('#adminProductCategory').value = product.category;
    $('#adminProductPrice').value = product.price;
    $('#adminProductStock').value = product.stock;
    $('#adminProductDescription').value = product.description || '';
    $('#adminProductBadge').value = product.badge || '';
    $('#adminProductImage').value = product.image || '';
    $('#adminProductAvailable').checked = !!product.available;
    $('#adminFormTitle').textContent = `Edit: ${product.name}`;
    $('#adminSaveButton').textContent = 'Simpan Perubahan';
    $('#adminCancelEdit').classList.remove('hidden');
    $('#adminProductForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function deleteAdminProduct(id) {
    const product = getProduct(id); if (!product) return;
    if (!window.confirm(`Hapus produk "${product.name}" dari katalog?`)) return;
    products = products.filter(item => item.id !== id);
    cart = cart.filter(item => item.productId !== id);
    saveProducts(); saveCart(); renderAdminDashboard(); renderProducts(); renderCart(); showToast('Produk berhasil dihapus.');
  }
  async function handleAdminImageFile(event) {
    const file = event.target.files?.[0];
    if (!file) { pendingAdminImage = ''; return; }
    if (!file.type.startsWith('image/')) { $('#adminProductError').textContent = 'Pilih berkas gambar yang valid.'; return; }
    if (file.size > 8 * 1024 * 1024) { $('#adminProductError').textContent = 'Ukuran gambar maksimal 8 MB.'; event.target.value = ''; return; }
    try {
      pendingAdminImage = await compressImage(file);
      $('#adminProductImage').value = '';
      $('#adminProductError').textContent = 'Foto siap digunakan. Gambar akan disimpan di browser ini.';
    } catch { $('#adminProductError').textContent = 'Foto tidak dapat diproses. Coba gambar lain.'; }
  }
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const image = new Image();
        image.onerror = reject;
        image.onload = () => {
          const scale = Math.min(1, 900 / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext('2d');
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/webp', 0.78));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
  function saveAdminProduct(event) {
    event.preventDefault();
    const name = $('#adminProductName').value.trim();
    const category = $('#adminProductCategory').value;
    const price = Math.floor(Number($('#adminProductPrice').value));
    const stock = Math.floor(Number($('#adminProductStock').value));
    const description = $('#adminProductDescription').value.trim();
    const badge = $('#adminProductBadge').value.trim();
    const imagePath = $('#adminProductImage').value.trim();
    const available = $('#adminProductAvailable').checked;
    const error = $('#adminProductError'); error.textContent = '';
    if (name.length < 2 || !Number.isFinite(price) || price < 0 || !Number.isFinite(stock) || stock < 0) { error.textContent = 'Periksa nama, harga, dan stok produk.'; return; }
    const image = pendingAdminImage || imagePath || (adminEditingId ? getProduct(adminEditingId)?.image : (category === 'pisang' || category === 'bundling' ? 'assets/pisang-coklat.webp' : 'assets/lemon-tea.webp'));
    if (adminEditingId) {
      const product = getProduct(adminEditingId);
      if (!product) return;
      Object.assign(product, { name, category, price, stock, description, badge, image, available, soon: false });
    } else {
      const baseId = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'produk';
      let id = baseId; let suffix = 2;
      while (getProduct(id)) id = `${baseId}-${suffix++}`;
      products.push({ id, name, category, price, stock, description, badge, image, available, best: false, soon: false });
    }
    saveProducts(); resetAdminForm(); renderAdminDashboard(); renderProducts(); renderCart(); showToast('Data produk berhasil disimpan.');
  }

  function setupNavigation() {
    $('#mobileMenuButton').addEventListener('click', () => {
      const nav = $('#mobileNav'); const open = nav.classList.toggle('open');
      $('#mobileMenuButton').setAttribute('aria-expanded', String(open));
      $('#mobileMenuButton').textContent = open ? '×' : '☰';
    });
    $$('#mobileNav a').forEach(link => link.addEventListener('click', () => { $('#mobileNav').classList.remove('open'); $('#mobileMenuButton').setAttribute('aria-expanded', 'false'); $('#mobileMenuButton').textContent = '☰'; }));
    $$('.nav-link').forEach(link => link.addEventListener('click', () => { $$('.nav-link').forEach(item => item.classList.toggle('active', item === link)); }));
    $('#cartOpen').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', closeCart);
    $('#startShopping').addEventListener('click', () => { closeCart(); document.getElementById('produk').scrollIntoView({ behavior: 'smooth' }); });
    $('#checkoutOpen').addEventListener('click', openCheckout);
    $('#checkoutForm').addEventListener('submit', submitCheckout);
    $$('input[name="fulfillment"]').forEach(input => input.addEventListener('change', syncAddressField));
    syncAddressField();
    $('#adminOpen').addEventListener('click', () => { renderAdminLogin(); openModal('adminModal'); });
  }

  function setupInteractions() {
    $$('.category-tab').forEach(button => button.addEventListener('click', () => { activeCategory = button.dataset.category; renderProducts(); }));
    $$('[data-show-category]').forEach(link => link.addEventListener('click', () => {
      activeCategory = link.dataset.showCategory;
      searchTerm = '';
      $('#productSearch').value = '';
      renderProducts();
    }));
    $('#productSearch').addEventListener('input', event => { searchTerm = event.target.value.trim(); renderProducts(); });
    $('#productGrid').addEventListener('click', event => {
      const button = event.target.closest('[data-add]'); if (!button) return;
      const product = getProduct(button.dataset.add); if (product) renderProductModal(product);
    });
    $('#cartItems').addEventListener('click', event => {
      const minus = event.target.closest('[data-cart-minus]');
      const plus = event.target.closest('[data-cart-plus]');
      const remove = event.target.closest('[data-cart-remove]');
      if (minus) updateCartItem(minus.dataset.cartMinus, -1);
      if (plus) updateCartItem(plus.dataset.cartPlus, 1);
      if (remove) removeCartItem(remove.dataset.cartRemove);
    });
    $$('[data-close]').forEach(button => button.addEventListener('click', () => closeModal(button.dataset.close)));
    $$('.modal-backdrop').forEach(backdrop => backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(backdrop.id); }));
    $('#cartBackdrop').addEventListener('click', event => { if (event.target === $('#cartBackdrop')) closeCart(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') { ['productModal','checkoutModal','adminModal','cartBackdrop'].forEach(closeModal); } });
  }

  function setupReveal() {
    const revealItems = $$('.reveal');
    if (!('IntersectionObserver' in window)) { revealItems.forEach(item => item.classList.add('visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  }

  function init() {
    $('#year').textContent = new Date().getFullYear();
    renderProducts(); renderCart(); setupNavigation(); setupInteractions(); setupReveal();
    // A small keyboard shortcut makes search convenient on desktop.
    document.addEventListener('keydown', event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#productSearch').focus(); document.getElementById('produk').scrollIntoView({ behavior: 'smooth' }); }
    });
  }

  init();
})();
