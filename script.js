/**
 * Nissan Pathfinder - Premium Automotive Website
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initScrollAnimations();
    initCounterAnimations();
    initDriveModes();
    initLifestyleGallery();
    initParallaxEffects();
    initMobileMenu();
});

/**
 * Navbar Scroll Effect
 */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll-triggered Animations
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'animate');
                
                // Trigger counter animation for stats
                if (entry.target.classList.contains('stat-item')) {
                    animateCounter(entry.target.querySelector('.stat-number'));
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.fade-in, .slide-left, .slide-right, .scale-in, ' +
        '.overview-text, .overview-visual, .interior-feature, ' +
        '.tech-card, .feature-card, .stat-item'
    );
    
    animateElements.forEach(el => observer.observe(el));
    
    // Add animation classes to elements
    document.querySelectorAll('.section-header').forEach(el => el.classList.add('fade-in'));
    document.querySelectorAll('.tech-card').forEach((el, i) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${i * 0.1}s`;
    });
}

/**
 * Counter Animation for Stats
 */
function initCounterAnimations() {
    const statItems = document.querySelectorAll('.stat-item');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target.querySelector('.stat-number');
                if (counter && !counter.classList.contains('counted')) {
                    animateCounter(counter);
                    counter.classList.add('counted');
                }
            }
        });
    }, observerOptions);
    
    statItems.forEach(item => observer.observe(item));
}

function animateCounter(element) {
    if (!element) return;
    
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Drive Modes Selector
 */
function initDriveModes() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    const modeTitle = document.querySelector('.mode-title');
    const modeDesc = document.querySelector('.mode-desc');
    const terrainBg = document.querySelector('.terrain-bg');
    const specBars = document.querySelectorAll('.bar-fill');
    
    const modeData = {
        normal: {
            title: 'Normal Mode',
            desc: 'Balanced performance for everyday driving. The intelligent system automatically distributes power between front and rear wheels for optimal efficiency and comfort.',
            specs: [50, 60, 50],
            bgColor: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)'
        },
        sport: {
            title: 'Sport Mode',
            desc: 'Enhanced throttle response and sharper handling. The transmission holds gears longer and steering becomes more responsive for an exhilarating drive.',
            specs: [80, 70, 95],
            bgColor: 'linear-gradient(135deg, #2a1a1a 0%, #1a0a0a 100%)'
        },
        eco: {
            title: 'Eco Mode',
            desc: 'Maximizes fuel efficiency with gentler acceleration curves. Climate control and other systems optimize energy consumption for extended range.',
            specs: [40, 50, 30],
            bgColor: 'linear-gradient(135deg, #1a2a1a 0%, #0a1a0a 100%)'
        },
        snow: {
            title: 'Snow Mode',
            desc: 'Optimized for slippery conditions. Reduces wheel spin on icy surfaces with controlled power delivery and enhanced traction control.',
            specs: [60, 90, 40],
            bgColor: 'linear-gradient(135deg, #2a3a4a 0%, #1a2a3a 100%)'
        },
        sand: {
            title: 'Sand Mode',
            desc: 'Conquers sandy terrain with confidence. Allows more wheel slip to maintain momentum and prevents the vehicle from digging in.',
            specs: [85, 85, 75],
            bgColor: 'linear-gradient(135deg, #3a2a1a 0%, #2a1a0a 100%)'
        },
        mud: {
            title: 'Mud/Rut Mode',
            desc: 'Tackles muddy trails and deep ruts. Uses aggressive traction control and optimized power distribution to pull through challenging terrain.',
            specs: [90, 95, 70],
            bgColor: 'linear-gradient(135deg, #2a2015 0%, #1a1510 100%)'
        },
        tow: {
            title: 'Tow Mode',
            desc: 'Optimized for towing heavy loads up to 6,000 lbs. Adjusts transmission shift points and throttle response for confident trailer handling.',
            specs: [95, 80, 60],
            bgColor: 'linear-gradient(135deg, #252525 0%, #151515 100%)'
        }
    };
    
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mode = btn.getAttribute('data-mode');
            const data = modeData[mode];
            
            // Update active button
            modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update content with animation
            if (modeTitle && modeDesc) {
                modeTitle.style.opacity = '0';
                modeDesc.style.opacity = '0';
                
                setTimeout(() => {
                    modeTitle.textContent = data.title;
                    modeDesc.textContent = data.desc;
                    modeTitle.style.opacity = '1';
                    modeDesc.style.opacity = '1';
                }, 200);
            }
            
            // Update terrain background
            if (terrainBg) {
                terrainBg.style.background = data.bgColor;
            }
            
            // Update spec bars
            specBars.forEach((bar, index) => {
                bar.style.width = `${data.specs[index]}%`;
            });
        });
    });
}

/**
 * Lifestyle Gallery with Horizontal Scroll
 */
function initLifestyleGallery() {
    const track = document.querySelector('.lifestyle-track');
    const cards = document.querySelectorAll('.lifestyle-card');
    const prevBtn = document.querySelector('.lifestyle-nav-btn.prev');
    const nextBtn = document.querySelector('.lifestyle-nav-btn.next');
    const dotsContainer = document.querySelector('.lifestyle-dots');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    const cardWidth = 350 + 32; // card width + gap
    const visibleCards = Math.floor(window.innerWidth / cardWidth);
    const maxIndex = Math.max(0, cards.length - visibleCards);
    
    // Create dots
    cards.forEach((_, i) => {
        if (i <= maxIndex) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    });
    
    function updateGallery() {
        const offset = currentIndex * cardWidth;
        track.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        document.querySelectorAll('.lifestyle-dots .dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateGallery();
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = Math.max(0, currentIndex - 1);
            updateGallery();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = Math.min(maxIndex, currentIndex + 1);
            updateGallery();
        });
    }
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (diff > swipeThreshold) {
            // Swipe left - next
            currentIndex = Math.min(maxIndex, currentIndex + 1);
            updateGallery();
        } else if (diff < -swipeThreshold) {
            // Swipe right - prev
            currentIndex = Math.max(0, currentIndex - 1);
            updateGallery();
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (isElementInViewport(track)) {
            if (e.key === 'ArrowLeft') {
                currentIndex = Math.max(0, currentIndex - 1);
                updateGallery();
            } else if (e.key === 'ArrowRight') {
                currentIndex = Math.min(maxIndex, currentIndex + 1);
                updateGallery();
            }
        }
    });
}

/**
 * Parallax Effects
 */
function initParallaxEffects() {
    const heroCarImg = document.querySelector('.hero-car-img');
    const showcaseCar = document.querySelector('.showcase-car');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        // Hero car subtle movement
        if (heroCarImg && scrollY < window.innerHeight) {
            const translateY = scrollY * 0.1;
            const translateX = scrollY * 0.05;
            heroCarImg.style.transform = `translateY(${translateY}px) translateX(${translateX}px)`;
        }
        
        // Showcase car rotation on scroll
        if (showcaseCar) {
            const carSection = document.querySelector('.overview');
            if (carSection && isElementInViewport(carSection)) {
                const rect = carSection.getBoundingClientRect();
                const progress = 1 - (rect.bottom / (window.innerHeight + rect.height));
                const rotation = progress * 10;
                showcaseCar.style.transform = `rotateY(${rotation}deg)`;
            }
        }
    });
    
    // Mouse parallax for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;
            
            if (heroCarImg) {
                const moveX = xPercent * 20;
                const moveY = yPercent * 10;
                heroCarImg.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
            }
        });
    }
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    
    if (!menuBtn) return;
    
    let isOpen = false;
    
    menuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        menuBtn.classList.toggle('active', isOpen);
        
        // Create mobile menu if it doesn't exist
        let mobileMenu = document.querySelector('.mobile-menu');
        
        if (!mobileMenu) {
            mobileMenu = document.createElement('div');
            mobileMenu.classList.add('mobile-menu');
            mobileMenu.innerHTML = `
                <div class="mobile-menu-content">
                    ${navLinks ? navLinks.innerHTML : ''}
                    ${navCta ? `<a href="#cta" class="mobile-menu-cta">${navCta.textContent}</a>` : ''}
                </div>
            `;
            document.body.appendChild(mobileMenu);
            
            // Add styles dynamically
            const style = document.createElement('style');
            style.textContent = `
                .mobile-menu {
                    position: fixed;
                    top: 70px;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(10, 10, 10, 0.98);
                    backdrop-filter: blur(20px);
                    z-index: 999;
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                }
                .mobile-menu.active {
                    opacity: 1;
                    visibility: visible;
                }
                .mobile-menu-content {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100%;
                    gap: 2rem;
                }
                .mobile-menu ul {
                    list-style: none;
                    text-align: center;
                }
                .mobile-menu li {
                    margin: 1.5rem 0;
                }
                .mobile-menu a {
                    color: white;
                    text-decoration: none;
                    font-size: 1.5rem;
                    font-weight: 500;
                    transition: color 0.3s ease;
                }
                .mobile-menu a:hover {
                    color: #e63946;
                }
                .mobile-menu-cta {
                    padding: 1rem 2rem;
                    background: linear-gradient(135deg, #e63946 0%, #ff6b6b 100%);
                    border-radius: 50px;
                    font-size: 1rem !important;
                }
                .mobile-menu-btn.active span:nth-child(1) {
                    transform: rotate(45deg) translate(5px, 5px);
                }
                .mobile-menu-btn.active span:nth-child(2) {
                    opacity: 0;
                }
                .mobile-menu-btn.active span:nth-child(3) {
                    transform: rotate(-45deg) translate(5px, -5px);
                }
            `;
            document.head.appendChild(style);
            
            // Close menu on link click
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    isOpen = false;
                    menuBtn.classList.remove('active');
                    mobileMenu.classList.remove('active');
                });
            });
        }
        
        mobileMenu.classList.toggle('active', isOpen);
    });
}

/**
 * Utility Functions
 */
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom > 0 &&
        rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
        rect.right > 0
    );
}

/**
 * Performance: Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Lazy Loading Images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

/**
 * Smooth reveal on page load
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove any loading states
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 500);
    }
});

/**
 * Gallery Image Viewer
 */
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const feature = item.getAttribute('data-feature');
        
        // Could implement a lightbox here
        console.log(`Feature: ${feature}`);
    });
});

/**
 * Button Ripple Effect
 */
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
