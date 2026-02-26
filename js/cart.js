// cart.js - TEMPUS ELITE CART FUNCTIONALITY

class CartManager {
    constructor() {
        this.cartKey = 'tempusEliteCart';
        this.cart = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartCount();
        this.renderCartItems();
        this.attachGlobalEvents();
    }

    loadCart() {
        try {
            const savedCart = localStorage.getItem(this.cartKey);
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error loading cart:', error);
            return [];
        }
    }

    saveCart() {
        try {
            localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
            this.updateCartCount();
            this.renderCartItems();
        } catch (error) {
            console.error('Error saving cart:', error);
            showNotification('Error al guardar el carrito', 'error');
        }
    }

    addItem(product) {
        if (!product.id || !product.name || !product.price) {
            console.error('Invalid product:', product);
            return false;
        }

        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
            showNotification(`Cantidad actualizada: ${product.name}`);
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image || 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80',
                quantity: product.quantity || 1
            });
            showNotification(`Añadido: ${product.name}`);
        }
        
        this.saveCart();
        this.openCartDrawer();
        return true;
    }

    removeItem(productId) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            showNotification(`Eliminado: ${item.name}`);
            this.cart = this.cart.filter(item => item.id !== productId);
            this.saveCart();
        }
    }

    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
            } else {
                const oldQuantity = item.quantity;
                item.quantity = newQuantity;
                this.saveCart();
                showNotification(`Cantidad actualizada: ${item.name} (${oldQuantity} → ${newQuantity})`);
            }
        }
    }

    getTotalPrice() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getTotalItems() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
    }

    updateCartCount() {
        const countElements = document.querySelectorAll('.cart-count');
        const totalItems = this.getTotalItems();
        
        countElements.forEach(el => {
            el.textContent = totalItems;
            
            // Animación cuando se actualiza
            el.style.animation = 'none';
            el.offsetHeight;
            el.style.animation = 'pulse 0.3s ease';
        });
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total-price');
        
        if (!cartItemsContainer) return;

        if (this.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">✨ Tu carrito está vacío</p>';
            if (cartTotalElement) cartTotalElement.textContent = '$0';
            return;
        }

        let html = '';
        this.cart.forEach(item => {
            html += `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                         onerror="this.src='https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <p class="cart-item-price">$${item.price.toLocaleString()}</p>
                        <div class="cart-item-quantity">
                            <button class="qty-btn minus" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}" aria-label="Eliminar producto">×</button>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;
        
        if (cartTotalElement) {
            cartTotalElement.textContent = `$${this.getTotalPrice().toLocaleString()}`;
        }

        this.attachCartItemEvents();
    }

    attachCartItemEvents() {
        // Botones de disminuir
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.removeEventListener('click', this.handleMinusClick);
            btn.addEventListener('click', this.handleMinusClick.bind(this));
        });

        // Botones de aumentar
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.removeEventListener('click', this.handlePlusClick);
            btn.addEventListener('click', this.handlePlusClick.bind(this));
        });

        // Botones de eliminar
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.removeEventListener('click', this.handleRemoveClick);
            btn.addEventListener('click', this.handleRemoveClick.bind(this));
        });
    }

    handleMinusClick(e) {
        e.preventDefault();
        e.stopPropagation();
        const id = e.currentTarget.dataset.id;
        const item = this.cart.find(i => i.id === id);
        if (item) {
            this.updateQuantity(id, item.quantity - 1);
        }
    }

    handlePlusClick(e) {
        e.preventDefault();
        e.stopPropagation();
        const id = e.currentTarget.dataset.id;
        const item = this.cart.find(i => i.id === id);
        if (item) {
            this.updateQuantity(id, item.quantity + 1);
        }
    }

    handleRemoveClick(e) {
        e.preventDefault();
        e.stopPropagation();
        const id = e.currentTarget.dataset.id;
        this.removeItem(id);
    }

    openCartDrawer() {
        const cartDrawer = document.getElementById('cart-drawer');
        const overlay = document.getElementById('overlay');
        const body = document.body;
        
        if (cartDrawer && overlay) {
            cartDrawer.classList.add('open');
            overlay.classList.add('active');
            body.classList.add('menu-open');
        }
    }

    closeCartDrawer() {
        const cartDrawer = document.getElementById('cart-drawer');
        const overlay = document.getElementById('overlay');
        const body = document.body;
        const navMenu = document.getElementById('nav-menu');
        
        if (cartDrawer) {
            cartDrawer.classList.remove('open');
            if (!navMenu.classList.contains('active')) {
                overlay.classList.remove('active');
            }
            body.classList.remove('menu-open');
        }
    }

    attachGlobalEvents() {
        // Cerrar carrito con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeCartDrawer();
            }
        });
    }

    clearCart() {
        if (this.cart.length > 0) {
            this.cart = [];
            this.saveCart();
            showNotification('Carrito vaciado');
        }
    }
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#C9A84C' : '#ff4444'};
        color: ${type === 'success' ? '#000000' : '#ffffff'};
        padding: 12px 24px;
        border-radius: 30px;
        font-family: 'Inter', sans-serif;
        font-size: 0.9rem;
        letter-spacing: 0.1em;
        z-index: 3000;
        animation: slideUp 0.3s ease, fadeOut 0.3s ease 2.2s forwards;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.1);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2500);
}

// ===== ANIMATION STYLES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translate(-50%, 20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translate(-50%, -10px);
        }
    }
    
    .notification {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// ===== GLOBAL CART INSTANCE =====
window.cartManager = new CartManager();

// ===== GLOBAL ADD TO CART FUNCTION =====
window.addToCart = function(product) {
    if (window.cartManager) {
        return window.cartManager.addItem(product);
    } else {
        console.error('CartManager not initialized');
        return false;
    }
};

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    // Verificar que el carrito está inicializado
    console.log('Cart initialized with', window.cartManager.getTotalItems(), 'items');
});