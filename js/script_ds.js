// StyleCraft Website JavaScript
// This file contains all the interactive functionality for the StyleCraft fashion website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    // Initialize all components
    initNavigation();
    initPageTransitions();
    initProductFiltering();
    initScrollEffects();
    initForms();
    initProductInteractions();
    initAnimations();
    
    // Set initial page based on URL hash
    const pageId = window.location.hash.slice(1) || 'home';
    showPage(pageId);
}

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const logo = document.querySelector('.logo');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    // Add click event to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            showPage(pageId);
        });
    });

    // Logo click event
    logo.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('home');
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        animateMobileToggle(mobileToggle, navLinksContainer.classList.contains('active'));
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            animateMobileToggle(mobileToggle, false);
        });
    });
}

// Mobile toggle animation
function animateMobileToggle(toggle, isActive) {
    const spans = toggle.querySelectorAll('span');
    if (isActive) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Page transition system
function initPageTransitions() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
        const pageId = window.location.hash.slice(1) || 'home';
        showPage(pageId);
    });

    // Add event listeners to all page links
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            showPage(pageId);
        });
    });
}

// Show specific page
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        setTimeout(() => {
            targetPage.classList.add('active');
            // Scroll to top
            window.scrollTo({top: 0, behavior: 'smooth'});
            // Update URL
            updateUrl(pageId);
            // Trigger animations
            triggerAnimations();
        }, 100);
    }

    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Close mobile menu
    const navLinksContainer = document.querySelector('.nav-links');
    const mobileToggle = document.querySelector('.mobile-toggle');
    navLinksContainer.classList.remove('active');
    animateMobileToggle(mobileToggle, false);
}

// Update URL with page ID
function updateUrl(pageId) {
    if (history.pushState) {
        const newUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}#${pageId}`;
        window.history.pushState({path: newUrl}, '', newUrl);
    }
}

// Product filtering system
function initProductFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            
            // Filter products
            productCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Scroll effects and animations
function initScrollEffects() {
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// Form handling
function initForms() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const button = this.querySelector('button');
            const originalText = button.textContent;
            
            if (input.value.trim()) {
                button.textContent = 'Subscribed!';
                button.style.background = '#27ae60';
                input.value = '';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = 'white';
                }, 2000);
            }
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const inputs = this.querySelectorAll('input[required], textarea[required], select[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e74c3c';
                    input.style.boxShadow = '0 0 0 2px rgba(231, 76, 60, 0.2)';
                } else {
                    input.style.borderColor = '#e0e0e0';
                    input.style.boxShadow = 'none';
                }
            });
            
            if (isValid) {
                const submitBtn = this.querySelector('.submit-btn');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                submitBtn.style.opacity = '0.7';
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.background = '#27ae60';
                    submitBtn.style.opacity = '1';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '#e74c3c';
                        submitBtn.disabled = false;
                        this.reset();
                    }, 2500);
                }, 2000);
            } else {
                showFormError(this, 'Please fill in all required fields.');
            }
        });
    }
}

// Show form error message
function showFormError(form, message) {
    // Remove existing error message
    const existingError = form.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        background: #e74c3c;
        color: white;
        padding: 1rem;
        border-radius: 10px;
        margin-top: 1rem;
        text-align: center;
    `;
    
    form.appendChild(errorDiv);
    
    // Remove error message after 3 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Product interactions
function initProductInteractions() {
    // Product card hover effects
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
            const image = this.querySelector('.product-image');
            if (image) image.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            const image = this.querySelector('.product-image');
            if (image) image.style.transform = 'scale(1)';
        });
    });

    // Wishlist functionality
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            
            if (icon.classList.contains('fa-heart')) {
                if (this.classList.contains('liked')) {
                    this.classList.remove('liked');
                    this.style.background = 'rgba(255, 255, 255, 0.9)';
                    this.style.color = '#333';
                    icon.style.color = '#333';
                } else {
                    this.classList.add('liked');
                    this.style.background = '#e74c3c';
                    this.style.color = 'white';
                    icon.style.color = 'white';
                }
            }
            
            // Quick view functionality
            if (icon.classList.contains('fa-eye')) {
                e.stopPropagation();
                showQuickView(this.closest('.product-card'));
            }
            
            // Share functionality
            if (icon.classList.contains('fa-share')) {
                e.stopPropagation();
                shareProduct(this.closest('.product-card'));
            }
        });
    });

    // View Details button functionality
    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showQuickView(this.closest('.product-card'));
        });
    });

    // Service button interactions
    document.querySelectorAll('.service-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simulate booking/action
            const originalText = this.textContent;
            this.textContent = 'Processing...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = 'Booked!';
                this.style.background = '#27ae60';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '#e74c3c';
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    });

    // Search functionality (placeholder)
    document.querySelector('.search-icon').addEventListener('click', function() {
        const searchQuery = prompt('Search for products...');
        if (searchQuery) {
            showPage('products');
            // Filter products based on search
            setTimeout(() => {
                const products = document.querySelectorAll('.product-card');
                products.forEach(product => {
                    const productName = product.querySelector('h3').textContent.toLowerCase();
                    if (productName.includes(searchQuery.toLowerCase())) {
                        product.style.display = 'block';
                        product.style.border = '3px solid #e74c3c';
                    } else {
                        product.style.opacity = '0.3';
                    }
                });
            }, 500);
        }
    });
}

// Show product quick view modal
function showQuickView(productCard) {
    const productName = productCard.querySelector('h3').textContent;
    const productCategory = productCard.querySelector('.product-category').textContent;
    const productPrice = productCard.querySelector('.current-price').textContent;
    const productRating = productCard.querySelector('.stars').innerHTML;
    const ratingText = productCard.querySelector('.rating-text').textContent;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(5px);
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 3rem;
        border-radius: 20px;
        max-width: 500px;
        text-align: center;
        position: relative;
        transform: scale(0.9);
        transition: transform 0.3s ease;
    `;
    
    modalContent.innerHTML = `
        <button class="modal-close" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer;">&times;</button>
        <h2 style="margin-bottom: 1rem; color: #2c3e50;">${productName}</h2>
        <p style="color: #999; margin-bottom: 1rem;">${productCategory}</p>
        <div style="width: 200px; height: 200px; background: linear-gradient(135deg, #667eea, #764ba2); margin: 0 auto 1rem; border-radius: 15px; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;">
            <i class="fas fa-tshirt"></i>
        </div>
        <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1rem;">
            <div style="color: #ffc107;">${productRating}</div>
            <span style="color: #666; font-size: 0.9rem;">${ratingText}</span>
        </div>
        <div style="font-size: 1.6rem; font-weight: bold; color: #e74c3c; margin-bottom: 1.5rem;">${productPrice}</div>
        <p style="color: #666; margin-bottom: 2rem;">This premium product features high-quality materials, perfect fit, and exceptional comfort. Designed for style and durability.</p>
        <button style="background: #e74c3c; color: white; padding: 1rem 2rem; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">View Full Details</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Animate modal in
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // Close modal functionality
    const closeBtn = modalContent.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        closeModal(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// Close modal with animation
function closeModal(modal) {
    const modalContent = modal.querySelector('div');
    modal.style.opacity = '0';
    modalContent.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

// Share product functionality
function shareProduct(productCard) {
    const productName = productCard.querySelector('h3').textContent;
    
    if (navigator.share) {
        navigator.share({
            title: productName,
            text: 'Check out this product from StyleCraft',
            url: window.location.href
        })
        .catch(error => {
            console.log('Error sharing:', error);
            alert('Sharing failed. Please try again.');
        });
    } else {
        alert('Web Share API not supported in your browser. You can copy the page URL to share.');
    }
}

// Animation system
function initAnimations() {
    // Initialize animations on page load
    triggerAnimations();
    
    // Add loading state
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease-in';
    
    // Fade in body on load
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
        triggerAnimations();
    });
}

// Trigger animations for elements in viewport
function triggerAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Reset and observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        el.classList.remove('visible');
        observer.observe(el);
    });
}

// Add CSS for animations
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        @keyframes modalFadeIn {
            from {
                opacity: 0;
                transform: scale(0.8) translateY(-50px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
        
        .product-image {
            transition: transform 0.3s ease;
        }
        
        .feature-card:hover,
        .service-card:hover {
            animation: pulse 0.6s ease-in-out;
        }
        
        .modal-content {
            animation: modalFadeIn 0.3s ease-out;
        }
    `;
    document.head.appendChild(style);
}

// Initialize animation styles
addAnimationStyles();