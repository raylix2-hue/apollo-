/* ================================================
   MAISON APOLLO V2 - PREMIUM INTERACTIONS
   ================================================ */

// === DOM ELEMENTS ===
const loader = document.getElementById('loader');
const hero = document.getElementById('hero');
const heroImg = document.getElementById('hero-img');
const boutique = document.getElementById('boutique');
const checkout = document.getElementById('checkout');
const nav = document.getElementById('nav');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartCountEl = document.querySelector('.cart-count');
const cursor = document.querySelector('.cursor-dot');
const particlesContainer = document.getElementById('particles');

// === STATE ===
let cart = JSON.parse(localStorage.getItem('apollo_cart')) || [];
let currentCategory = 'men';
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

// === PRODUCT CATALOG ===
const catalog = {
    men: [
        { id: 1, name: "Manteau Cachemire", price: 2850, type: "vetements", img: "https://images.unsplash.com/photo-1593032465175-d81201b70459?w=600" },
        { id: 2, name: "Costume Trois Pièces", price: 4200, type: "vetements", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600" },
        { id: 3, name: "Chemise Soie", price: 380, type: "vetements", img: "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600" },
        { id: 4, name: "Richelieu Cuir", price: 950, type: "chaussures", img: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600" },
        { id: 5, name: "Valise Voyage", price: 1600, type: "accessoires", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
        { id: 6, name: "Pull Mérinos", price: 620, type: "vetements", img: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600" },
        { id: 7, name: "Chronographe Or", price: 12500, type: "accessoires", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600" },
        { id: 8, name: "Écharpe Cachemire", price: 420, type: "accessoires", img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600" },
        { id: 9, name: "Lunettes Titane", price: 580, type: "accessoires", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
        { id: 10, name: "Chelsea Boots", price: 890, type: "chaussures", img: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600" },
        { id: 11, name: "Blouson Agneau", price: 2200, type: "vetements", img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600" },
        { id: 12, name: "Attaché-Case", price: 1350, type: "accessoires", img: "https://images.unsplash.com/photo-1606509036573-984bb420f4c6?w=600" }
    ],
    women: [
        { id: 13, name: "Robe Soirée", price: 2800, type: "vetements", img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600" },
        { id: 14, name: "Tailleur Couture", price: 2450, type: "vetements", img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600" },
        { id: 15, name: "Sac Signature", price: 3800, type: "accessoires", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
        { id: 16, name: "Blouse Dentelle", price: 520, type: "vetements", img: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600" },
        { id: 17, name: "Parure Diamants", price: 8500, type: "accessoires", img: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600" },
        { id: 18, name: "Escarpins Vernis", price: 1050, type: "chaussures", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600" },
        { id: 19, name: "Manteau Laine", price: 2650, type: "vetements", img: "https://images.unsplash.com/photo-1591369822096-35c938988a25?w=600" },
        { id: 20, name: "Pochette Soirée", price: 1900, type: "accessoires", img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600" },
        { id: 21, name: "Ceinture Python", price: 480, type: "accessoires", img: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600" },
        { id: 22, name: "Bottes Cuissardes", price: 1450, type: "chaussures", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600" },
        { id: 23, name: "Chapeau Fédora", price: 380, type: "accessoires", img: "https://images.unsplash.com/photo-1565786497121-7e4467d020d5?w=600" },
        { id: 24, name: "Lunettes Oversized", price: 520, type: "accessoires", img: "https://images.unsplash.com/photo-1570222094114-28a9d88a2b64?w=600" }
    ]
};

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initParticles();
    initHeroParallax();
    updateCartUI();
});

// === LOADER ===
function initLoader() {
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
}

// === CURSOR ===
function initCursor() {
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        if (cursor) {
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
        }

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    document.addEventListener('mouseover', (e) => {
        if (e.target.matches('button, a, .nav-cart, .cta-btn, .product-card, .filter-item')) {
            document.body.classList.add('cursor-hover');
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.matches('button, a, .nav-cart, .cta-btn, .product-card, .filter-item')) {
            document.body.classList.remove('cursor-hover');
        }
    });
}

// === PARTICLES ===
function initParticles() {
    for (let i = 0; i < 30; i++) {
        createParticle();
    }
}

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (15 + Math.random() * 10) + 's';
    particle.style.width = (2 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
}

// === HERO PARALLAX ===
function initHeroParallax() {
    document.addEventListener('mousemove', (e) => {
        if (!boutique.classList.contains('hidden')) return;

        const moveX = (e.clientX - window.innerWidth / 2) * 0.02;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.02;

        if (heroImg) {
            heroImg.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
        }
    });
}

// === CART ===
function saveCart() {
    localStorage.setItem('apollo_cart', JSON.stringify(cart));
}

function formatPrice(num) {
    return num.toLocaleString('fr-FR') + ' €';
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
    document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : '';
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`${product.name} ajouté`);
    toggleCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <i class="ph ph-bag"></i>
                <p>Votre sélection est vide</p>
            </div>
        `;
    } else {
        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                        <span class="qty-value">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="ph ph-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// === TOAST ===
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="ph ph-check-circle"></i><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// === BOUTIQUE ===
function enterBoutique(category) {
    currentCategory = category;
    renderBoutique(category);
    boutique.classList.remove('hidden');
    nav.style.display = 'none'; // Hide main nav
    document.body.style.overflow = 'hidden';
}

function exitBoutique() {
    boutique.classList.add('hidden');
    nav.style.display = 'flex'; // Show main nav
    hero.style.opacity = '1';
    hero.style.pointerEvents = 'auto';
    document.body.style.overflow = '';
}

function renderBoutique(category, filter = 'all') {
    let products = catalog[category];
    if (filter !== 'all') {
        products = products.filter(p => p.type === filter);
    }

    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    boutique.innerHTML = `
        <header class="boutique-header">
            <button class="boutique-back" onclick="exitBoutique()">
                <i class="ph ph-house"></i>
            </button>
            <div class="boutique-title" onclick="exitBoutique()">APOLLO</div>
            <button class="boutique-cart-btn" onclick="toggleCart()">
                <i class="ph ph-bag"></i>
                <span class="boutique-cart-count">${cartCount}</span>
            </button>
        </header>
        
        <div class="boutique-filters">
            <div class="filter-tabs">
                <button class="filter-tab ${filter === 'all' ? 'active' : ''}" onclick="filterProducts('all')">Tout</button>
                <button class="filter-tab ${filter === 'vetements' ? 'active' : ''}" onclick="filterProducts('vetements')">Vêtements</button>
                <button class="filter-tab ${filter === 'chaussures' ? 'active' : ''}" onclick="filterProducts('chaussures')">Chaussures</button>
                <button class="filter-tab ${filter === 'accessoires' ? 'active' : ''}" onclick="filterProducts('accessoires')">Accessoires</button>
            </div>
            <div class="collection-tabs">
                <button class="collection-tab ${category === 'men' ? 'active' : ''}" onclick="switchCategory('men')">Homme</button>
                <button class="collection-tab ${category === 'women' ? 'active' : ''}" onclick="switchCategory('women')">Femme</button>
            </div>
        </div>
        
        <main class="boutique-main">
            <div class="products-header">
                <h1 class="products-title">${category === 'men' ? 'Collection Homme' : 'Collection Femme'}</h1>
                <span class="products-count">${products.length} pièces</span>
            </div>
            
            <div class="products-grid">
                ${products.map((product, index) => `
                    <article class="product-card" style="animation-delay: ${index * 0.05}s">
                        <div class="product-image">
                            <img src="${product.img}" alt="${product.name}" loading="lazy">
                            <button class="product-add-btn" onclick='addToCart(${JSON.stringify(product).replace(/'/g, "\\'")})'">
                                <i class="ph ph-plus"></i>
                            </button>
                        </div>
                        <div class="product-info">
                            <h3 class="product-name">${product.name}</h3>
                            <p class="product-price">${formatPrice(product.price)}</p>
                        </div>
                    </article>
                `).join('')}
            </div>
        </main>
    `;
}

function filterProducts(type) {
    renderBoutique(currentCategory, type);
}

function switchCategory(category) {
    currentCategory = category;
    renderBoutique(category, 'all');
}

function initMagnetic() {
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

// === CHECKOUT ===
function goToCheckout() {
    if (cart.length === 0) {
        showToast('Votre panier est vide');
        return;
    }

    toggleCart();
    renderCheckout();
    checkout.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function exitCheckout() {
    checkout.classList.add('hidden');
    boutique.classList.remove('hidden');
}

function renderCheckout() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    checkout.innerHTML = `
        <header class="checkout-header">
            <button class="checkout-back" onclick="exitCheckout()">
                <i class="ph ph-arrow-left"></i>
            </button>
            <div class="checkout-title">PAIEMENT</div>
            <div class="checkout-secure">
                <i class="ph ph-lock-simple"></i>
            </div>
        </header>

        <div class="checkout-grid">
            <div class="checkout-items">
                <h1 class="checkout-items-title">Mon Panier</h1>
                <p class="checkout-items-count">${totalQty} article${totalQty > 1 ? 's' : ''}</p>

                ${cart.map(item => `
                    <div class="checkout-item">
                        <img src="${item.img}" alt="${item.name}" class="checkout-item-image">
                        <div class="checkout-item-details">
                            <h3 class="checkout-item-name">${item.name}</h3>
                            <p class="checkout-item-price">${formatPrice(item.price)}</p>
                            <div class="checkout-item-qty">
                                <button class="qty-btn" onclick="updateQtyCheckout(${item.id}, -1)">−</button>
                                <span class="qty-value">${item.qty}</span>
                                <button class="qty-btn" onclick="updateQtyCheckout(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <div class="checkout-item-total">
                            ${formatPrice(item.price * item.qty)}
                        </div>
                        <button class="checkout-item-remove" onclick="removeFromCartCheckout(${item.id})">
                            <i class="ph ph-trash"></i>
                        </button>
                    </div>
                `).join('')}
            </div>

            <div class="checkout-summary">
                <h2 class="summary-title">Récapitulatif</h2>
                <div class="summary-box">
                    <div class="summary-row">
                        <span>Sous-total</span>
                        <span>${formatPrice(totalPrice)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Livraison Express</span>
                        <span class="summary-free">Offerte</span>
                    </div>
                    <div class="summary-row">
                        <span>Emballage Cadeau</span>
                        <span class="summary-free">Inclus</span>
                    </div>
                    <div class="summary-total-row">
                        <span>Total</span>
                        <span>${formatPrice(totalPrice)}</span>
                    </div>
                    <button class="checkout-cta" onclick="processPayment()">
                        Confirmer la commande
                    </button>
                    <div class="summary-benefits">
                        <div><i class="ph ph-shield-check"></i> Paiement sécurisé</div>
                        <div><i class="ph ph-arrow-u-up-left"></i> Retours gratuits 30j</div>
                        <div><i class="ph ph-gift"></i> Emballage offert</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Checkout quantity functions
function updateQtyCheckout(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCartCheckout(id);
        } else {
            saveCart();
            updateCartUI();
            renderCheckout();
        }
    }
}

function removeFromCartCheckout(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    if (cart.length === 0) {
        exitCheckout();
    } else {
        renderCheckout();
    }
}

function processPayment() {
    showToast('Commande confirmée ! Merci.');
    cart = [];
    saveCart();
    updateCartUI();

    setTimeout(() => {
        checkout.classList.add('hidden');
        boutique.classList.add('hidden');
        document.body.style.overflow = '';
    }, 2000);
}

// === KEYBOARD SHORTCUTS ===
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (cartSidebar.classList.contains('open')) toggleCart();
        if (!checkout.classList.contains('hidden')) exitCheckout();
        if (!boutique.classList.contains('hidden')) exitBoutique();
    }
});

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === CONSOLE BRANDING ===
console.log(
    '%c✦ MAISON APOLLO ✦',
    'font-size: 20px; font-weight: bold; color: #d4a853; background: #0a0a0a; padding: 15px 30px;'
);
console.log(
    '%cL\'Art du Luxe Contemporain',
    'font-size: 12px; font-style: italic; color: #888;'
);