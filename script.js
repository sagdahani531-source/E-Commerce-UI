const products = [
  { id:1, name:"The Midnight Tote", category:"bags", emoji:"👜", price:289, oldPrice:380, badge:"New", desc:"Hand-stitched Italian leather with gold hardware." },
  { id:2, name:"Prestige Chronograph", category:"watches", emoji:"⌚", price:1250, oldPrice:1600, badge:"Hot", desc:"Swiss movement, sapphire crystal, 42mm case." },
  { id:3, name:"Velvet Heel Mule", category:"shoes", emoji:"👠", price:195, oldPrice:260, badge:"Sale", desc:"Hand-crafted suede with cushioned insole." },
  { id:4, name:"Gold Pavé Ring", category:"jewelry", emoji:"💍", price:420, oldPrice:null, badge:null, desc:"18K gold plated with micro-set diamonds." },
  { id:5, name:"Noir Elixir", category:"fragrance", emoji:"🫧", price:165, oldPrice:210, badge:"Sale", desc:"Oud, amber, and black rose. 50ml EDP." },
  { id:6, name:"The Mini Crossbody", category:"bags", emoji:"👛", price:175, oldPrice:null, badge:"New", desc:"Compact design with adjustable chain strap." },
  { id:7, name:"Pearl Drop Earrings", category:"jewelry", emoji:"🔮", price:95, oldPrice:130, badge:"Sale", desc:"Freshwater pearl with sterling silver hook." },
  { id:8, name:"Classic Derby Shoe", category:"shoes", emoji:"👞", price:340, oldPrice:null, badge:null, desc:"Full-grain calfskin, Goodyear welt construction." },
  { id:9, name:"Slim Pilot Watch", category:"watches", emoji:"🕐", price:890, oldPrice:1100, badge:null, desc:"Titanium case, luminous hands, 200m water resistant." },
  { id:10, name:"Rose Bloom Eau", category:"fragrance", emoji:"🌹", price:120, oldPrice:null, badge:"New", desc:"Bulgarian rose, peony, and white musk. 30ml." },
  { id:11, name:"Woven Raffia Bag", category:"bags", emoji:"🧺", price:145, oldPrice:195, badge:"Sale", desc:"Summer essential with leather trim detailing." },
  { id:12, name:"Diamond Tennis Bracelet", category:"jewelry", emoji:"✨", price:780, oldPrice:950, badge:"Hot", desc:"Sterling silver with lab-grown diamond line." },
];

let cart = [];
let wishlist = new Set();

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  document.getElementById('productCount').textContent = filtered.length + ' Items';

  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s">
      <div class="product-img">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <button class="product-wishlist ${wishlist.has(p.id) ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)">
          ${wishlist.has(p.id) ? '❤️' : '🤍'}
        </button>
        ${p.emoji}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">
            $${p.price}
            ${p.oldPrice ? `<span>$${p.oldPrice}</span>` : ''}
          </div>
          <button class="add-to-cart" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCart();
  showToast(`✦ ${product.name} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCart();
}

function updateCart() {
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = '$' + total.toLocaleString();

  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <div>Your cart is empty</div>
        <div style="font-size:13px;color:var(--muted)">Add some luxury to your life</div>
      </div>`;
  } else {
    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <div class="cart-item-img">${c.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name}</div>
          <div class="cart-item-price">$${(c.price * c.qty).toLocaleString()}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQty(${c.id}, -1)">−</button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${c.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${c.id})">🗑</button>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.textContent = '🤍';
    btn.classList.remove('active');
  } else {
    wishlist.add(id);
    btn.textContent = '❤️';
    btn.classList.add('active');
    showToast('✦ Added to wishlist');
  }
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function checkout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  showToast('✦ Order placed successfully!');
  cart = [];
  updateCart();
  toggleCart();
}

renderProducts();
updateCart();