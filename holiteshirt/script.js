/* =========================================
   HOLI TEES – JAVASCRIPT
   ========================================= */

// ===== PRODUCT DATA =====
const products = [
  {
    id: 1, name: "Rangoli Splash Tee", category: "tieDye", price: 699, oldPrice: 999,
    discount: 30, badge: "hot", colors: ["#FF6B9D","#FFD93D","#C77DFF"],
    bgFrom: "#fff0f5", bgTo: "#fce4f5",
    svgColors: ["#FF6B9D","#FFD93D","#C77DFF","#FF6348"],
    desc: "Vibrant tie-dye splash"
  },
  {
    id: 2, name: "Happy Holi Graphic Tee", category: "graphic", price: 599, oldPrice: 799,
    discount: 25, badge: "new", colors: ["#FFD93D","#FF6348","#6BCB77"],
    bgFrom: "#fffbe0", bgTo: "#fff3cc",
    svgColors: ["#FFD93D","#FF6348","#6BCB77","#4D96FF"],
    desc: "Bold festival typography"
  },
  {
    id: 3, name: "Mandala Bloom Tee", category: "minimal", price: 799, oldPrice: 1099,
    discount: 27, badge: "sale", colors: ["#4D96FF","#C77DFF","#FF6B9D"],
    bgFrom: "#f0f4ff", bgTo: "#e8eeff",
    svgColors: ["#4D96FF","#C77DFF","#FF6B9D","#6BCB77"],
    desc: "Intricate mandala print"
  },
  {
    id: 4, name: "Couple Color Set", category: "couple", price: 1199, oldPrice: 1799,
    discount: 33, badge: "couple", colors: ["#FF6B9D","#4D96FF"],
    bgFrom: "#fff0f8", bgTo: "#f0f5ff",
    svgColors: ["#FF6B9D","#4D96FF","#FFD93D","#C77DFF"],
    desc: "Matching couple tees"
  },
  {
    id: 5, name: "Neon Burst Tee", category: "graphic", price: 849, oldPrice: 1099,
    discount: 23, badge: "hot", colors: ["#6BCB77","#FFD93D","#FF6B9D"],
    bgFrom: "#f0fff4", bgTo: "#e0ffe8",
    svgColors: ["#6BCB77","#FFD93D","#FF6B9D","#C77DFF"],
    desc: "Neon glow design"
  },
  {
    id: 6, name: "Rainbow Kid's Tee", category: "kids", price: 449, oldPrice: 599,
    discount: 25, badge: "kids", colors: ["#FFD93D","#FF6B9D","#6BCB77","#4D96FF"],
    bgFrom: "#fffbe0", bgTo: "#fff5c0",
    svgColors: ["#FFD93D","#FF6B9D","#6BCB77","#4D96FF"],
    desc: "Fun rainbow cartoon tee"
  },
  {
    id: 7, name: "Watercolor Dream Tee", category: "tieDye", price: 749, oldPrice: 999,
    discount: 25, badge: "new", colors: ["#C77DFF","#FF6B9D","#4D96FF"],
    bgFrom: "#f5f0ff", bgTo: "#ede0ff",
    svgColors: ["#C77DFF","#FF6B9D","#4D96FF","#FFD93D"],
    desc: "Soft watercolor splash"
  },
  {
    id: 8, name: "Powder Play Minimal", category: "minimal", price: 549, oldPrice: 749,
    discount: 27, badge: "sale", colors: ["#FF6348","#FFD93D","#C77DFF"],
    bgFrom: "#fff3f0", bgTo: "#ffe8e0",
    svgColors: ["#FF6348","#FFD93D","#C77DFF","#6BCB77"],
    desc: "Minimal powder print"
  }
];

// ===== TESTIMONIALS DATA =====
const testimonials = [
  {
    stars: "★★★★★",
    text: "\"Wore this at Holi and I felt like a walking rainbow! The colors are SO vibrant and the cotton is incredibly soft. Zero regrets. Already ordered two more for next year!\"",
    emoji: "🌈",
    name: "Priya Sharma",
    tag: "Verified Buyer – Mumbai"
  },
  {
    stars: "★★★★★",
    text: "\"The couple set was a HUGE hit at the celebration. We looked absolutely stunning and the quality exceeded every expectation. Fits perfectly and feels premium!\"",
    emoji: "💑",
    name: "Rahul & Meera",
    tag: "Verified Buyers – Delhi"
  },
  {
    stars: "★★★★★",
    text: "\"Ordered for my entire friend group – 8 tees – and everyone is obsessed. Delivery was lightning fast, packaging was beautiful, and the designs are just *chef's kiss*.\"",
    emoji: "🎉",
    name: "Sneha Kapoor",
    tag: "Verified Buyer – Pune"
  },
  {
    stars: "★★★★★",
    text: "\"Got the Rainbow Kid's Tee for my daughter and she REFUSED to take it off! Super soft on delicate skin, colors stayed bright even after washing. Absolute 5 stars!\"",
    emoji: "👧",
    name: "Anita Desai",
    tag: "Verified Buyer – Ahmedabad"
  }
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('holiTeeCart') || '[]');
const wishlisted = new Set();

// ===== GENERATE T-SHIRT SVG =====
function generateTshirtSVG(colors, w = 200, h = 200, small = false) {
  const c1 = colors[0], c2 = colors[1], c3 = colors[2], c4 = colors[3] || colors[0];
  const s = small ? 0.65 : 1;
  const id = 'g' + Math.random().toString(36).substr(2, 6);
  return `
  <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <radialGradient id="bg${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.9)"/>
        <stop offset="100%" stop-color="rgba(240,240,255,0.5)"/>
      </radialGradient>
      <filter id="sh${id}"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="rgba(0,0,0,0.15)"/></filter>
    </defs>
    <!-- shirt -->
    <path d="M 55 44 L 30 80 L 62 93 L 62 188 L 158 188 L 158 93 L 190 80 L 165 44 L 140 57 Q 124 32 110 32 Q 96 32 80 57 Z"
          fill="url(#bg${id})" filter="url(#sh${id})" stroke="rgba(0,0,0,0.06)" stroke-width="1.2"/>
    <!-- splashes -->
    <circle cx="100" cy="115" r="22" fill="${c1}" opacity="0.85"/>
    <circle cx="128" cy="103" r="17" fill="${c2}" opacity="0.85"/>
    <circle cx="120" cy="135" r="14" fill="${c3}" opacity="0.8"/>
    <circle cx="90" cy="138" r="11" fill="${c4}" opacity="0.75"/>
    <circle cx="138" cy="128" r="13" fill="${c1}" opacity="0.6"/>
    <!-- drops -->
    <ellipse cx="78" cy="105" rx="5" ry="8" fill="${c2}" opacity="0.55" transform="rotate(-25,78,105)"/>
    <ellipse cx="150" cy="115" rx="4" ry="7" fill="${c3}" opacity="0.55" transform="rotate(20,150,115)"/>
    <!-- HOLI text -->
    <text x="110" y="168" text-anchor="middle" font-family="Arial Black, Arial" font-size="14" font-weight="900" fill="white" opacity="0.95" letter-spacing="2">HOLI</text>
  </svg>`;
}

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map((p, i) => {
    const sizes = ['S','M','L','XL','2XL'];
    return `
    <div class="product-card" data-id="${p.id}" style="animation-delay:${i * 0.06}s">
      <div class="card-img-wrap" style="background: linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})">
        ${generateTshirtSVG(p.svgColors, 220, 220)}
        <div class="card-badges">
          <span class="badge badge-${p.badge}">${p.badge === 'hot' ? '🔥 Hot' : p.badge === 'new' ? '✨ New' : p.badge === 'sale' ? '🏷 Sale' : p.badge === 'couple' ? '💑 Couple' : '👶 Kids'}</span>
        </div>
        <button class="card-wish" data-id="${p.id}" aria-label="Wishlist">🤍</button>
      </div>
      <div class="card-body">
        <p class="card-category">${p.desc}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-colors">
          ${p.colors.map((c, j) => `<div class="color-dot ${j===0?'active':''}" style="background:${c}" title="${c}"></div>`).join('')}
        </div>
        <div class="card-sizes">
          ${sizes.map((s, j) => `<span class="card-size ${j===1?'active':''}">${s}</span>`).join('')}
        </div>
        <div class="card-price-row">
          <div class="card-price">
            <span class="price-current">₹${p.price.toLocaleString()}</span>
            <span class="price-old">₹${p.oldPrice.toLocaleString()}</span>
            <span class="price-badge">${p.discount}% off</span>
          </div>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Size click
  grid.querySelectorAll('.card-sizes').forEach(wrap => {
    wrap.querySelectorAll('.card-size').forEach(s => {
      s.addEventListener('click', () => {
        wrap.querySelectorAll('.card-size').forEach(x => x.classList.remove('active'));
        s.classList.add('active');
      });
    });
  });

  // Color dot click
  grid.querySelectorAll('.card-colors').forEach(wrap => {
    wrap.querySelectorAll('.color-dot').forEach(d => {
      d.addEventListener('click', () => {
        wrap.querySelectorAll('.color-dot').forEach(x => x.classList.remove('active'));
        d.classList.add('active');
      });
    });
  });

  // Add to cart
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      const card = btn.closest('.product-card');
      const activeSize = card.querySelector('.card-size.active')?.textContent || 'M';
      addToCart(id, activeSize);
      // Animate button
      btn.style.transform = 'scale(1.4) rotate(90deg)';
      setTimeout(() => { btn.style.transform = ''; }, 300);
    });
  });

  // Wishlist
  grid.querySelectorAll('.card-wish').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    if (wishlisted.has(id)) btn.textContent = '❤️';
    btn.addEventListener('click', () => {
      btn.classList.add('wished');
      if (wishlisted.has(id)) {
        wishlisted.delete(id); btn.textContent = '🤍';
        showToast('Removed from wishlist');
      } else {
        wishlisted.add(id); btn.textContent = '❤️';
        showToast('Added to wishlist! 💕');
      }
      setTimeout(() => btn.classList.remove('wished'), 500);
    });
  });
}

// ===== FILTER TABS =====
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.filter);
  });
});

// ===== CART FUNCTIONS =====
function addToCart(productId, size) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const key = `${productId}-${size}`;
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ key, id: productId, size, qty: 1, name: product.name, price: product.price, svgColors: product.svgColors, bgFrom: product.bgFrom, bgTo: product.bgTo });
  }
  saveCart();
  updateCartUI();
  showToast(`🛒 ${product.name} added to cart!`);
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('holiTeeCart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartCount');
  badge.textContent = total;
  badge.classList.toggle('visible', total > 0);
}

function renderCartItems() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    itemsEl.style.display = 'none';
    footerEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  itemsEl.style.display = 'flex';
  footerEl.style.display = 'block';

  const grandTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalEl.textContent = `₹${grandTotal.toLocaleString()}`;

  itemsEl.innerHTML = cart.map(item => `
    <li class="cart-item" data-key="${item.key}">
      <div class="ci-thumb" style="background:linear-gradient(135deg,${item.bgFrom},${item.bgTo})">
        ${generateTshirtSVG(item.svgColors, 50, 50)}
      </div>
      <div class="ci-details">
        <p class="ci-name">${item.name}</p>
        <p class="ci-meta">Size: ${item.size}</p>
        <p class="ci-price">₹${(item.price * item.qty).toLocaleString()}</p>
        <div class="ci-actions">
          <button class="ci-qty-btn" data-action="dec" data-key="${item.key}">−</button>
          <span class="ci-qty">${item.qty}</span>
          <button class="ci-qty-btn" data-action="inc" data-key="${item.key}">+</button>
          <button class="ci-remove" data-key="${item.key}">🗑 Remove</button>
        </div>
      </div>
    </li>
  `).join('');

  // Qty button listeners
  itemsEl.querySelectorAll('.ci-qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const delta = btn.dataset.action === 'inc' ? 1 : -1;
      changeQty(key, delta);
    });
  });

  itemsEl.querySelectorAll('.ci-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
  });
}

// ===== CART DRAWER =====
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.getElementById('shopNowCart')?.addEventListener('click', closeCart);

// ===== SEARCH =====
const searchBtn = document.getElementById('searchBtn');
const searchClose = document.getElementById('searchClose');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');

searchBtn.addEventListener('click', () => {
  searchBar.classList.add('open');
  searchInput.focus();
});
searchClose.addEventListener('click', () => {
  searchBar.classList.remove('open');
  searchInput.value = '';
  renderProducts();
});
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) { renderProducts(); return; }
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  );
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '<div id="temp-grid"></div>';
  const tempGrid = document.getElementById('temp-grid');
  // Dummy render
  const oldProducts = products;
  const tempArr = filtered;
  grid.innerHTML = tempArr.map((p, i) => {
    const sizes = ['S','M','L','XL','2XL'];
    return `
    <div class="product-card" data-id="${p.id}" style="animation-delay:${i * 0.06}s">
      <div class="card-img-wrap" style="background: linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})">
        ${generateTshirtSVG(p.svgColors, 220, 220)}
        <div class="card-badges">
          <span class="badge badge-${p.badge}">${p.badge === 'hot' ? '🔥 Hot' : p.badge === 'new' ? '✨ New' : p.badge === 'sale' ? '🏷 Sale' : p.badge === 'couple' ? '💑 Couple' : '👶 Kids'}</span>
        </div>
        <button class="card-wish" data-id="${p.id}" aria-label="Wishlist">🤍</button>
      </div>
      <div class="card-body">
        <p class="card-category">${p.desc}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-colors">
          ${p.colors.map((c, j) => `<div class="color-dot ${j===0?'active':''}" style="background:${c}"></div>`).join('')}
        </div>
        <div class="card-sizes">
          ${sizes.map((s, j) => `<span class="card-size ${j===1?'active':''}">${s}</span>`).join('')}
        </div>
        <div class="card-price-row">
          <div class="card-price">
            <span class="price-current">₹${p.price.toLocaleString()}</span>
            <span class="price-old">₹${p.oldPrice.toLocaleString()}</span>
            <span class="price-badge">${p.discount}% off</span>
          </div>
          <button class="add-btn" data-id="${p.id}" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>`;
  }).join('') || '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">No products found for "' + e.target.value + '"</p>';
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK =====
const sections = ['home','products','features','testimonials','contact'];
const navLinksAll = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && scrollY >= el.offsetTop) current = id;
  });
  navLinksAll.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

// ===== BACK TO TOP =====
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== TESTIMONIAL SLIDER =====
function renderTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('sliderDots');
  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="tc-stars">${t.stars}</div>
      <p class="tc-text">${t.text}</p>
      <div class="tc-avatar">${t.emoji}</div>
      <p class="tc-name">${t.name}</p>
      <p class="tc-tag">${t.tag}</p>
    </div>
  `).join('');

  dotsContainer.innerHTML = testimonials.map((_, i) =>
    `<button class="slider-dot ${i===0?'active':''}" data-i="${i}" aria-label="Slide ${i+1}"></button>`
  ).join('');

  let current = 0;
  const dots = dotsContainer.querySelectorAll('.slider-dot');

  function goTo(n) {
    current = (n + testimonials.length) % testimonials.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  dots.forEach(d => d.addEventListener('click', () => goTo(parseInt(d.dataset.i))));

  // Auto-advance
  let autoPlay = setInterval(() => goTo(current + 1), 5000);
  track.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.parentElement.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => goTo(current + 1), 5000);
  });
}

// ===== PARTICLES =====
function initParticles() {
  const container = document.getElementById('particles');
  const colors = ['#FF6B9D','#FFD93D','#6BCB77','#4D96FF','#C77DFF','#FF6348'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 12 + 4;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration:${Math.random() * 12 + 8}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

// ===== TOAST =====
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== NEWSLETTER FORM =====
document.getElementById('nlForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('nlEmail');
  if (email.value) {
    showToast('🎉 Subscribed! Get ready for Holi deals!');
    email.value = '';
  }
});

// ===== PROMO CODE COPY =====
document.querySelector('.promo-code')?.addEventListener('click', function() {
  navigator.clipboard?.writeText(this.textContent).then(() => showToast('✅ Code "HOLI2025" copied!'));
  this.style.transform = 'scale(1.1)';
  setTimeout(() => { this.style.transform = ''; }, 300);
});

// ===== INTERSECTION OBSERVER – Animate on scroll =====
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

function setupScrollAnims() {
  document.querySelectorAll('.feature-card, .size-info, .size-table-wrap, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  renderProducts();
  renderTestimonials();
  updateCartUI();
  setupScrollAnims();
});
