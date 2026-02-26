// main.js - TEMPUS ELITE VERSIÓN COMPLETA

document.addEventListener('DOMContentLoaded', function() {
    // ===== ELEMENTOS DEL DOM =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.getElementById('overlay');
    const body = document.body;
    const dropdown = document.querySelector('.dropdown');
    
    // ===== FUNCIONES DEL MENÚ HAMBURGUESA =====
    function openMenu() {
        hamburger.classList.add('active');
        navMenu.classList.add('active');
        overlay.classList.add('active');
        body.classList.add('menu-open');
        console.log('Menú abierto');
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        body.classList.remove('menu-open');
        
        // Cerrar dropdown en móvil
        if (dropdown && window.innerWidth <= 768) {
            dropdown.classList.remove('active');
        }
        console.log('Menú cerrado');
    }

    // Toggle del menú al hacer click en hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // ===== DROPDOWN MENU FUNCTIONALITY =====
    if (dropdown) {
        const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
        
        // Desktop: hover effect (manejado por CSS)
        // Móvil: click effect
        if (window.innerWidth <= 768) {
            dropdownToggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                dropdown.classList.toggle('active');
            });
        }

        // Cerrar dropdown al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target) && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        });
    }

    // ===== OVERLAY CLICK =====
    if (overlay) {
        overlay.addEventListener('click', function() {
            closeMenu();
            closeCartDrawer();
        });
    }

    // ===== CERRAR MENÚ AL HACER CLICK EN ENLACES =====
    const navLinks = document.querySelectorAll('.nav-menu a:not(.dropdown-toggle)');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMenu();
        });
    });

    // ===== CERRAR AL REDIMENSIONAR A DESKTOP =====
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            }
            if (dropdown) {
                dropdown.classList.remove('active');
            }
        }
    });

    // ===== CART DRAWER FUNCTIONALITY =====
    const cartIcon = document.getElementById('cart-icon');
    const cartDrawer = document.getElementById('cart-drawer');
    const closeCart = document.getElementById('close-cart');

    function openCart() {
        if (cartDrawer && overlay) {
            cartDrawer.classList.add('open');
            overlay.classList.add('active');
            body.classList.add('menu-open');
            console.log('Carrito abierto');
        }
    }

    function closeCartDrawer() {
        if (cartDrawer && overlay) {
            cartDrawer.classList.remove('open');
            // Solo cerrar overlay si el menú no está activo
            if (!navMenu.classList.contains('active')) {
                overlay.classList.remove('active');
            }
            body.classList.remove('menu-open');
            console.log('Carrito cerrado');
        }
    }

    if (cartIcon) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            openCart();
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', function(e) {
            e.preventDefault();
            closeCartDrawer();
        });
    }

    // ===== HEART ANIMATION =====
    const heartIcon = document.querySelector('.icon-heart');
    if (heartIcon) {
        heartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            // Animación del corazón
            const heart = this.querySelector('.heart-icon');
            heart.style.animation = 'none';
            heart.offsetHeight; // Trigger reflow
            heart.style.animation = 'heartbeat 0.8s ease';
            
            // Mensaje de feedback (opcional)
            if (this.classList.contains('active')) {
                showNotification('Añadido a favoritos ♡');
            } else {
                showNotification('Eliminado de favoritos');
            }
        });
    }

    // ===== NOTIFICATION SYSTEM =====
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--gold);
            color: var(--black);
            padding: 12px 24px;
            border-radius: 30px;
            font-family: var(--font-sans);
            font-size: 0.9rem;
            letter-spacing: 0.1em;
            z-index: 3000;
            animation: slideUp 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        `;
        
        document.body.appendChild(notification);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // ===== SCROLL EFFECT FOR NAVBAR =====
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===== KEYBOARD ACCESSIBILITY =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            }
            if (cartDrawer.classList.contains('open')) {
                closeCartDrawer();
            }
            if (dropdown && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        }
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== ACTIVE LINK HIGHLIGHT =====
    function setActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-menu a');
        
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath === currentPath || 
                (currentPath.includes('/collections/') && linkPath.includes('/collections/'))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    setActiveLink();

    // ===== PREVENT BODY SCROLL WHEN MENU OPEN =====
    // (ya implementado en openMenu/closeMenu)

    console.log('Tempus Elite JS initialized');
});
