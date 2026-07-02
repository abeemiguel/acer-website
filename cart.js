// ── Cart logic using localStorage ──

function getCart() {
    return JSON.parse(localStorage.getItem('acer_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('acer_cart', JSON.stringify(cart));
}

function addToCart(name, price, btn) {
    let cart = getCart();
    const existing = cart.find(i => i.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    saveCart(cart);
    updateNavCart();
    showToast(name + ' added to cart!');
    // Button feedback
    if (btn) {
        btn.textContent = '✓ Added!';
        btn.style.background = 'darkgreen';
        setTimeout(() => {
            btn.innerHTML = '<ion-icon name="cart-outline"></ion-icon> Add to Cart';
            btn.style.background = '';
        }, 1500);
    }
}

function removeFromCart(name) {
    let cart = getCart().filter(i => i.name !== name);
    saveCart(cart);
    updateNavCart();
    renderCart();
}

function changeQty(name, delta) {
    let cart = getCart();
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(i => i.name !== name);
    }
    saveCart(cart);
    updateNavCart();
    renderCart();
}

function clearCart() {
    if (confirm('Clear all items from cart?')) {
        saveCart([]);
        updateNavCart();
        renderCart();
    }
}

function checkout() {
    const cart = getCart();
    if (cart.length === 0) { alert('Your cart is empty!'); return; }
    alert('Thank you for your order! 🎉\nOur team will contact you shortly to confirm your purchase.');
    saveCart([]);
    updateNavCart();
    renderCart();
}

function updateNavCart() {
    const count = getCart().reduce((sum, i) => sum + i.qty, 0);
    const el = document.getElementById('nav-cart-count');
    if (el) {
        el.textContent = count;
        el.style.display = count > 0 ? 'inline-block' : 'inline-block';
    }
}

function renderCart() {
    const cart = getCart();
    const container = document.getElementById('cart-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <ion-icon name="cart-outline"></ion-icon>
                <h3>Your cart is empty</h3>
                <p>Browse our laptops and add something!</p>
                <a href="laptops.html"><button class="order" style="margin-top:15px;">Shop Laptops</button></a>
            </div>`;
        document.getElementById('subtotal').textContent = '₱0';
        document.getElementById('total').textContent = '₱0';
        return;
    }

    let html = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.qty;
        html += `
        <div class="cart-item">
            <div class="cart-item-icon">
                <img src="images/${getImageForItem(item.name)}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₱${item.price.toLocaleString()} each</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="changeQty('${item.name}', -1)">−</button>
                <span class="qty-num">${item.qty}</span>
                <button class="qty-btn" onclick="changeQty('${item.name}', 1)">+</button>
            </div>
            <div class="cart-item-total">₱${(item.price * item.qty).toLocaleString()}</div>
            <button class="remove-btn" onclick="removeFromCart('${item.name}')">
                <ion-icon name="trash-outline"></ion-icon>
            </button>
        </div>`;
    });

    container.innerHTML = html;
    document.getElementById('subtotal').textContent = '₱' + total.toLocaleString();
    document.getElementById('total').textContent = '₱' + total.toLocaleString();
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function getImageForItem(name) {
    const images = {
        'Acer Aspire 5':        'aspire5.png',
        'Acer Aspire 3':        'aspire3.png',
        'Acer Nitro 5':         'nitro5.png',
        'Acer Nitro 16':        'nitro16.png',
        'Acer Swift 3':         'swift3.png',
        'Acer Swift Go 14':     'swiftgo14.png',
        'Predator Helios 16':   'helios16.png',
        'Predator Triton 16':   'triton16.png',
        'Acer Aspire Vero 16':  'vero16.png',
    };
    return images[name] || 'default.png';
}