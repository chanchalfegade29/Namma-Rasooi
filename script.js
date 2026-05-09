/* ============================================
   NAMMA RASOOI - Premium Indian Restaurant
   JavaScript Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // HERO STATS COUNTER ANIMATION
    // ============================================
    
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Start counter animation when hero is visible
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;
    
    function checkCounters() {
        if (!countersAnimated && window.scrollY < 100) {
            setTimeout(() => {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.count);
                    animateCounter(stat, target, 2000);
                });
                countersAnimated = true;
            }, 1500);
        }
    }
    
    checkCounters();
    
    // ============================================
    // TYPING EFFECT FOR SUBTITLE
    // ============================================
    
    const typingText = document.getElementById('typingText');
    const phrases = [
        'Authentic Flavours from Our Rasooi to Your Plate',
        'Where Every Bite Tells a Story',
        'Experience the Magic of Indian Cuisine',
        'Crafted with Love, Served with Pride'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;
    
    function typeWriter() {
        if (!typingText) return;
        
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before next phrase
        }
        
        setTimeout(typeWriter, typingSpeed);
    }
    
    // Start typing effect after page loads
    setTimeout(typeWriter, 1500);
    
    // ============================================
    // SPARKLE PARTICLES EFFECT
    // ============================================
    
    const sparkleContainer = document.getElementById('sparkleContainer');
    
    function createSparkle() {
        if (!sparkleContainer) return;
        
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        // Random position
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 6 + 3;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        
        // Random animation duration
        sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        
        sparkleContainer.appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(() => {
            sparkle.remove();
        }, 5000);
    }
    
    // Create sparkles continuously
    setInterval(createSparkle, 300);
    
    // Initial sparkles
    for (let i = 0; i < 20; i++) {
        setTimeout(createSparkle, i * 100);
    }
    
    // ============================================
    // CURSOR GLOW EFFECT
    // ============================================
    
    const cursorGlow = document.getElementById('cursorGlow');
    const heroSection = document.querySelector('.hero');
    
    if (cursorGlow && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
        
        heroSection.addEventListener('mouseenter', () => {
            cursorGlow.style.opacity = '1';
        });
        
        heroSection.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }
    
    // ============================================
    // PARALLAX EFFECT ON MOUSE MOVE
    // ============================================
    
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;
            
            // Apply parallax to floating food
            const floatingFoods = document.querySelectorAll('.floating-food');
            floatingFoods.forEach((food, index) => {
                const depth = (index + 1) * 15;
                food.style.transform = `translate(${xPercent * depth}px, ${yPercent * depth}px)`;
            });
            
            // Apply parallax to mandala rings
            const mandalaRings = document.querySelectorAll('.mandala-ring');
            mandalaRings.forEach((ring, index) => {
                const depth = (index + 1) * 5;
                ring.style.transform = `translate(-50%, -50%) rotate(${xPercent * 10}deg)`;
            });
        });
    }
    
    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'btn-ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // ============================================
    // MAGNETIC BUTTON EFFECT
    // ============================================
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.02)`;
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // ============================================
    // NAVIGATION
    // ============================================
    
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Sticky navbar on scroll
    function handleScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top button visibility
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Mobile navigation toggle
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // ============================================
    // HERO SLIDER - SMOOTH CROSSFADE
    // ============================================
    
    // Query slides and dots dynamically to support any number
    // ADVANCED HERO SLIDESHOW: Navigation, progress bar, transitions
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dots = Array.from(document.querySelectorAll('.dot'));
    let currentSlide = 0;
    let isTransitioning = false;
    let slideInterval;
    
    function showSlide(index) {
        if (isTransitioning || index === currentSlide) return;
        isTransitioning = true;
        
        const prevSlide = slides[currentSlide];
        const nextSlide = slides[index];
        
        // Setup z-index layers
        slides.forEach((slide, i) => {
            slide.style.zIndex = 0;
            if (i !== currentSlide && i !== index) {
                slide.classList.remove('active', 'exiting');
            }
        });
        
        // Previous slide starts exiting
        prevSlide.style.zIndex = 1;
        prevSlide.classList.add('exiting');
        prevSlide.classList.remove('active');
        
        // New slide comes in on top
        nextSlide.style.zIndex = 2;
        nextSlide.classList.remove('exiting');
        
        // Small delay for smoother crossfade effect
        requestAnimationFrame(() => {
            nextSlide.classList.add('active');
        });
        
        // Update dots with smooth animation
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Clean up previous slide after transition
        setTimeout(() => {
            prevSlide.classList.remove('exiting');
        }, 1500);
        
        currentSlide = index;
        
        // Reset transition lock
        setTimeout(() => {
            isTransitioning = false;
        }, 1600);
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    
    // Progress bar element
    const progressBar = document.getElementById('slideProgressBar');
    
    function resetProgressBar() {
        if (progressBar) {
            progressBar.style.animation = 'none';
            progressBar.offsetHeight; // Trigger reflow
            progressBar.style.animation = 'progressBar 5s linear forwards, shimmer 2s linear infinite';
        }
    }
    
    function pauseProgressBar() {
        if (progressBar) {
            const computedStyle = window.getComputedStyle(progressBar);
            const currentWidth = computedStyle.width;
            progressBar.style.animation = 'none';
            progressBar.style.width = currentWidth;
        }
    }
    
    function resumeProgressBar() {
        if (progressBar) {
            progressBar.style.animation = 'none';
            progressBar.offsetHeight;
            progressBar.style.animation = 'progressBar 5s linear forwards, shimmer 2s linear infinite';
        }
    }
    
    function startSlideshow() {
        resetProgressBar();
        slideInterval = setInterval(() => {
            nextSlide();
            resetProgressBar();
        }, 4000);
    }
    
    function stopSlideshow() {
        clearInterval(slideInterval);
    }
    
    // Initialize slideshow - auto-play continuously
    slides[0].classList.add('active');
    slides[0].style.zIndex = 2;
    startSlideshow();
    
    // Dot navigation - continues auto-play after click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            if (index !== currentSlide) {
                stopSlideshow();
                showSlide(index);
                startSlideshow();
            }
        });
    });
    
    // Arrow navigation
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopSlideshow();
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prev);
            startSlideshow();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopSlideshow();
            nextSlide();
            startSlideshow();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (window.scrollY < window.innerHeight) {
            if (e.key === 'ArrowLeft') {
                stopSlideshow();
                const prev = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(prev);
                startSlideshow();
            } else if (e.key === 'ArrowRight') {
                stopSlideshow();
                nextSlide();
                startSlideshow();
            }
        }
    });
    
    // ============================================
    // MENU FILTER
    // ============================================
    
    // === CART FUNCTIONALITY ===
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateCartCount() {
        const cartCount = document.getElementById('cartCount');
        const count = cart.reduce((sum, item) => sum + item.qty, 0);
        if (cartCount) cartCount.textContent = count;
    }

    function updateCartSidebar() {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        if (!cartSidebar || !cartItems || !cartTotal) return;
        cartItems.innerHTML = '';
        let total = 0;
        if (cart.length === 0) {
            cartItems.innerHTML = '<div style="text-align:center;color:#aaa;margin-top:2rem;">Your cart is empty</div>';
        } else {
            cart.forEach((item, idx) => {
                total += item.price * item.qty;
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}</div>
                        <div class="cart-item-qty">
                            <button class="cart-qty-btn" data-action="dec" data-idx="${idx}">-</button>
                            <span>${item.qty}</span>
                            <button class="cart-qty-btn" data-action="inc" data-idx="${idx}">+</button>
                            <button class="cart-qty-btn" data-action="remove" data-idx="${idx}" style="margin-left:10px;background:#ffdddd;">&times;</button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(div);
            });
        }
        cartTotal.textContent = total;
        updateCartCount();
    }

    function addToCart(dish) {
        const idx = cart.findIndex(item => item.name === dish.name);
        if (idx > -1) {
            cart[idx].qty += 1;
        } else {
            cart.push({ ...dish, qty: 1 });
        }
        saveCart();
        updateCartSidebar();
    }

    // Attach add to cart to all menu add-btns
    function setupAddToCartButtons() {
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const card = btn.closest('.menu-card');
                if (!card) return;
                const name = card.querySelector('.menu-card-content h3').textContent;
                const price = parseInt(card.querySelector('.price').textContent.replace(/[^\d]/g, ''));
                const image = card.querySelector('.menu-card-image img').src;
                addToCart({ name, price, image });
                // Animation
                const icon = btn.querySelector('i');
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-check');
                setTimeout(() => {
                    icon.classList.remove('fa-check');
                    icon.classList.add('fa-plus');
                }, 1200);
            });
        });
    }
    setupAddToCartButtons();

    // Cart sidebar open/close
    const openCart = document.getElementById('openCart');
    const closeCart = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    if (openCart && cartSidebar) {
        openCart.addEventListener('click', () => {
            cartSidebar.classList.add('active');
        });
    }
    if (closeCart && cartSidebar) {
        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
        });
    }

    // Cart item qty change
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('cart-qty-btn')) {
            const idx = parseInt(e.target.dataset.idx);
            const action = e.target.dataset.action;
            if (action === 'inc') cart[idx].qty++;
            if (action === 'dec' && cart[idx].qty > 1) cart[idx].qty--;
            if (action === 'remove') cart.splice(idx, 1);
            saveCart();
            updateCartSidebar();
        }
    });

    // Payment button
    const proceedPayment = document.getElementById('proceedPayment');
    if (proceedPayment) {
        proceedPayment.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Payment processing is not implemented in this demo.');
        });
    }

    // On page load
    updateCartSidebar();

    // When new dish is added by admin, re-setup add to cart
    const menuGrid = document.querySelector('.menu-grid');
    if (menuGrid) {
        const observer = new MutationObserver(() => {
            setupAddToCartButtons();
        });
        observer.observe(menuGrid, { childList: true });
    }
        prevSpecialBtn.addEventListener('click', function() {
            specialsTrack.scrollBy({
                left: -specialCardWidth,
                behavior: 'smooth'
            });
        });
        
        nextSpecialBtn.addEventListener('click', function() {
            specialsTrack.scrollBy({
                left: specialCardWidth,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // REVIEWS CAROUSEL
    // ============================================
    
    const reviewsTrack = document.getElementById('reviewsTrack');
    const prevReviewBtn = document.getElementById('prevReview');
    const nextReviewBtn = document.getElementById('nextReview');
    
    if (reviewsTrack && prevReviewBtn && nextReviewBtn) {
        const reviewCardWidth = 410;
        
        prevReviewBtn.addEventListener('click', function() {
            reviewsTrack.scrollBy({
                left: -reviewCardWidth,
                behavior: 'smooth'
            });
        });
        
        nextReviewBtn.addEventListener('click', function() {
            reviewsTrack.scrollBy({
                left: reviewCardWidth,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // RESERVATION FORM
    // ============================================
    
    const reservationForm = document.getElementById('reservationForm');
    
    if (reservationForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Show success message (in a real app, this would send to a server)
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Reservation Confirmed!';
            submitBtn.style.background = 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                this.reset();
            }, 3000);
            
            // Log reservation data (would be sent to server)
            console.log('Reservation Details:', data);
        });
    }
    
    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ============================================
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements and observe them
    const animatedElements = document.querySelectorAll(
        '.about-content, .about-image, .menu-card, .special-card, ' +
        '.feature-card, .review-card, .contact-info, .reservation-form'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // IMAGE LAZY LOADING (Native + Fallback)
    // ============================================
    
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading is supported
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    } else {
        // Fallback for browsers that don't support native lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const lazyImageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const lazyImage = entry.target;
                    lazyImage.src = lazyImage.src;
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        
        lazyImages.forEach(image => {
            lazyImageObserver.observe(image);
        });
    }
    
    // ============================================
    // ADD TO CART ANIMATION (MENU ITEMS)
    // ============================================
    
    const addButtons = document.querySelectorAll('.add-btn');
    
    addButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 100%;
                height: 100%;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Change icon temporarily
            const icon = this.querySelector('i');
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-check');
            
            setTimeout(() => {
                icon.classList.remove('fa-check');
                icon.classList.add('fa-plus');
            }, 1500);
        });
    });
    
    // Add ripple keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // ============================================
    // PARALLAX EFFECT FOR HERO (Subtle)
    // ============================================
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
    
    // ============================================
    // FORM INPUT ANIMATIONS
    // ============================================
    
    const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.querySelector('i').style.color = 'var(--gold)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.querySelector('i').style.color = 'var(--text-light)';
        });
    });
    
    // ============================================
    // AUTO-HIDE NAVBAR ON SCROLL DOWN (Mobile)
    // ============================================
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        if (window.innerWidth <= 768) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                // Scrolling down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        } else {
            navbar.style.transform = 'translateY(0)';
        }
    });
    
    // ============================================
    // PRELOADER (Optional Enhancement)
    // ============================================
    
    window.addEventListener('load', function() {
        document.body.style.overflow = 'auto';
        
        // Trigger initial animations
        setTimeout(() => {
            document.querySelectorAll('.hero-content > *').forEach((el, index) => {
                el.style.animationPlayState = 'running';
            });
        }, 100);
    });
    
    // ============================================
    // TOUCH SWIPE FOR CAROUSELS (Mobile)
    // ============================================
    
    function addSwipeSupport(track) {
        let startX, scrollLeft;
        let isDown = false;
        
        track.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - track.offsetLeft;
            scrollLeft = track.scrollLeft;
        });
        
        track.addEventListener('touchend', () => {
            isDown = false;
        });
        
        track.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            const x = e.touches[0].pageX - track.offsetLeft;
            const walk = (x - startX) * 2;
            track.scrollLeft = scrollLeft - walk;
        });
    }
    
    if (specialsTrack) addSwipeSupport(specialsTrack);
    if (reviewsTrack) addSwipeSupport(reviewsTrack);
    
    // ============================================
    // CONSOLE GREETING
    // ============================================
    
    console.log('%c🍛 Namma Rasooi', 'font-size: 24px; font-weight: bold; color: #8B1A1A;');
    console.log('%cAuthentic Indian Cuisine', 'font-size: 14px; color: #D4AF37;');
    console.log('%cWebsite crafted with ❤️', 'font-size: 12px; color: #666;');
    
    // ============================================
    // ADMIN PANEL FUNCTIONALITY
    // ============================================
    
    const adminPanelBtn = document.getElementById('adminPanelBtn');
    const adminModalOverlay = document.getElementById('adminModalOverlay');
    const adminModalClose = document.getElementById('adminModalClose');
    const cancelAddDish = document.getElementById('cancelAddDish');
    const addDishForm = document.getElementById('addDishForm');
    const adminSuccessMessage = document.getElementById('adminSuccessMessage');
    const menuGrid = document.querySelector('.menu-grid');
    
    // Open admin modal
    if (adminPanelBtn) {
        adminPanelBtn.addEventListener('click', function(e) {
            e.preventDefault();
            adminModalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close admin modal functions
    function closeAdminModal() {
        adminModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
        addDishForm.reset();
        adminSuccessMessage.classList.remove('show');
    }

    // Reset form to add another dish
    window.resetAdminForm = function() {
        addDishForm.reset();
        adminSuccessMessage.classList.remove('show');
        // Reset progress steps
        document.querySelectorAll('.progress-step').forEach((step, index) => {
            if (index === 0) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }
    
    if (adminModalClose) {
        adminModalClose.addEventListener('click', closeAdminModal);
    }
    
    if (cancelAddDish) {
        cancelAddDish.addEventListener('click', closeAdminModal);
    }
    
    // Close on overlay click
    if (adminModalOverlay) {
        adminModalOverlay.addEventListener('click', function(e) {
            if (e.target === adminModalOverlay) {
                closeAdminModal();
            }
        });
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && adminModalOverlay.classList.contains('active')) {
            closeAdminModal();
        }
    });
    
    // Handle form submission - Add new dish
    if (addDishForm) {
        addDishForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const dishName = document.getElementById('dishName').value;
            const dishDescription = document.getElementById('dishDescription').value;
            const dishPrice = document.getElementById('dishPrice').value;
            const dishCategory = document.getElementById('dishCategory').value;
            const dishType = document.querySelector('input[name="dishType"]:checked').value;
            const dishImage = document.getElementById('dishImage').value || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';
            
            // Create new menu card
            const newCard = document.createElement('div');
            newCard.className = 'menu-card';
            newCard.dataset.category = dishCategory;
            newCard.style.opacity = '0';
            newCard.style.transform = 'scale(0.8)';
            
            newCard.innerHTML = `
                <div class="menu-card-image">
                    <img src="${dishImage}" alt="${dishName}" loading="lazy">
                    <span class="menu-badge ${dishType}">${dishType === 'vegetarian' ? 'Veg' : 'Non-Veg'}</span>
                    <span class="menu-badge new-dish">NEW</span>
                </div>
                <div class="menu-card-content">
                    <h3>${dishName}</h3>
                    <p>${dishDescription}</p>
                    <div class="menu-card-footer">
                        <span class="price">₹${dishPrice}</span>
                        <button class="add-btn"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            `;
            
            // Add to menu grid at the beginning
            if (menuGrid) {
                menuGrid.insertBefore(newCard, menuGrid.firstChild);
                
                // Animate the new card
                setTimeout(() => {
                    newCard.style.transition = 'all 0.5s ease';
                    newCard.style.opacity = '1';
                    newCard.style.transform = 'scale(1)';
                }, 50);
                
                // Add click handler for the add button
                const addBtn = newCard.querySelector('.add-btn');
                if (addBtn) {
                    addBtn.addEventListener('click', function(e) {
                        e.preventDefault();
                        const icon = this.querySelector('i');
                        icon.classList.remove('fa-plus');
                        icon.classList.add('fa-check');
                        this.style.background = '#2E7D32';
                        
                        setTimeout(() => {
                            icon.classList.remove('fa-check');
                            icon.classList.add('fa-plus');
                            this.style.background = '';
                        }, 1500);
                    });
                }
            }
            
            // Show success message
            adminSuccessMessage.classList.add('show');
            
            // Update progress steps to complete
            document.querySelectorAll('.progress-step').forEach(step => {
                step.classList.add('active');
            });

            // Reset form and close modal after delay
            setTimeout(() => {
                closeAdminModal();
                
                // Scroll to menu section to show the new dish
                const menuSection = document.getElementById('menu');
                if (menuSection) {
                    menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 3000);
            
            // Log the new dish (in a real app, this would be sent to a server)
            console.log('%c🍽️ New Dish Added!', 'font-size: 14px; font-weight: bold; color: #2E7D32;');
            console.log({
                name: dishName,
                description: dishDescription,
                price: dishPrice,
                category: dishCategory,
                type: dishType,
                image: dishImage
            });
        });
    }
    
