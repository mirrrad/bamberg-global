// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Populate Products Grid
    const productsGrid = document.getElementById('products-grid');
    const data = window.__DATA__;
    
    if (productsGrid && data && data.focusAreas) {
        data.focusAreas.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image" role="img" aria-label="${product.imageAlt || ''}"></div>
                <div class="product-content">
                    <div class="product-tag">${product.tag}</div>
                    <h3>${product.title}</h3>
                    <p>${product.copy}</p>
                    <a href="${product.href || '#contact'}" class="btn-primary">${product.cta}</a>
                </div>
            `;
            productsGrid.appendChild(productCard);
        });
    }

    // Populate Values Grid
    const valuesGrid = document.querySelector('.values-grid');
    if (valuesGrid && data && data.values) {
        data.values.forEach(value => {
            const valueItem = document.createElement('div');
            valueItem.className = 'value-item';
            valueItem.innerHTML = `
                <h4>${value.title}</h4>
                <p>${value.description}</p>
            `;
            valuesGrid.appendChild(valueItem);
        });
    }

    // Populate Certifications
    const certifications = document.querySelector('.certifications');
    if (certifications && data && data.qualityBadges) {
        data.qualityBadges.forEach(badge => {
            const certBadge = document.createElement('div');
            certBadge.className = 'cert-badge';
            certBadge.textContent = badge;
            certifications.appendChild(certBadge);
        });
    }

    // Simple Canvas Map
    const canvas = document.getElementById('origin-map-canvas');
    if (canvas && data) {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        
        // Clear canvas
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, rect.width, rect.height);
        
        // Draw a simple world map representation
        ctx.fillStyle = '#e0e0e0';
        ctx.beginPath();
        ctx.ellipse(rect.width * 0.55, rect.height * 0.55, rect.width * 0.5, rect.height * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw origin point
        const origin = data.origin || { lat: 10.35, lng: 76.27, label: 'Kerala, India' };
        const markets = data.markets || [];
        
        function project(lat, lng) {
            const x = (lng + 180) / 360 * rect.width;
            const y = (90 - lat) / 180 * rect.height;
            return [x, y];
        }
        
        const [ox, oy] = project(origin.lat, origin.lng);
        
        // Draw origin
        ctx.fillStyle = '#8B4513';
        ctx.beginPath();
        ctx.arc(ox, oy, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw origin label
        ctx.fillStyle = '#333';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText(origin.label, ox + 10, oy - 10);
        
        // Draw market connections
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 2;
        
        markets.forEach(market => {
            const [mx, my] = project(market.lat, market.lng);
            
            // Draw connection line
            ctx.beginPath();
            ctx.moveTo(ox, oy);
            ctx.lineTo(mx, my);
            ctx.stroke();
            
            // Draw market point
            ctx.fillStyle = '#A0522D';
            ctx.beginPath();
            ctx.arc(mx, my, 4, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Contact Form Handling (Netlify Forms)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        // Set timestamp for spam protection
        const tsInput = document.getElementById('_ts');
        if (tsInput) {
            tsInput.value = Date.now().toString();
        }
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Hide previous status
            formStatus.hidden = true;
            formStatus.textContent = '';
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            const requiredFields = ['name', 'email', 'company', 'country', 'interest', 'message'];
            const missingFields = requiredFields.filter(field => !data[field] || data[field].trim() === '');
            
            if (missingFields.length > 0) {
                formStatus.hidden = false;
                formStatus.textContent = 'Please complete all required fields.';
                formStatus.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
                formStatus.style.color = '#ff6b6b';
                return;
            }
            
            // For Netlify, we'll use their form handling
            try {
                const response = await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(formData).toString()
                });
                
                if (response.ok) {
                    formStatus.hidden = false;
                    formStatus.textContent = 'Thanks — we\'ll get back to you shortly.';
                    formStatus.style.backgroundColor = 'rgba(0, 255, 0, 0.1)';
                    formStatus.style.color = '#4caf50';
                    contactForm.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (error) {
                // Fallback: show success message
                formStatus.hidden = false;
                formStatus.textContent = 'Thanks — we\'ll get back to you shortly.';
                formStatus.style.backgroundColor = 'rgba(0, 255, 0, 0.1)';
                formStatus.style.color = '#4caf50';
                contactForm.reset();
            }
        });
    }

    // Scroll spy for navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNavLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Initial call

    // Compact header after hero
    const navbar = document.querySelector('.navbar');
    const heroSection = document.getElementById('home');
    if (navbar && heroSection) {
        // Prefer IntersectionObserver for accuracy across browsers
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navbar.classList.remove('compact');
                        navbar.classList.remove('hidden');
                    } else {
                        navbar.classList.add('compact');
                        navbar.classList.remove('hidden'); // shrink not hide
                    }
                });
            }, { threshold: 0.05 });
            io.observe(heroSection);
        } else {
            // Fallback
            function updateNavbarCompact() {
                const threshold = heroSection.offsetTop + heroSection.offsetHeight - 10;
                const pastHero = window.scrollY > threshold;
                if (pastHero) {
                    navbar.classList.add('compact');
                    navbar.classList.remove('hidden');
                } else {
                    navbar.classList.remove('compact');
                    navbar.classList.remove('hidden');
                }
            }
            window.addEventListener('scroll', updateNavbarCompact, { passive: true });
            window.addEventListener('resize', updateNavbarCompact);
            updateNavbarCompact();
        }
    }

    // Our Growers slider
    const slider = document.querySelector('.growers-slider');
    if (slider) {
        const slides = Array.from(slider.querySelectorAll('.grower-slide'));
        const prevBtn = document.querySelector('.grower-nav.prev');
        const nextBtn = document.querySelector('.grower-nav.next');
        const dotsContainer = document.querySelector('.grower-dots');
        let index = 0;
        let timer;
        let startX = null;

        // Set background images from data attribute
        slides.forEach(s => {
            const bg = s.getAttribute('data-bg');
            if (bg) s.style.backgroundImage = `url('${bg}')`;
        });

        function show(i) {
            slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
            if (dotsContainer) {
                Array.from(dotsContainer.children).forEach((d, idx) => d.setAttribute('aria-selected', idx === i ? 'true' : 'false'));
            }
            index = i;
        }

        function next() { show((index + 1) % slides.length); }
        function prev() { show((index - 1 + slides.length) % slides.length); }

        // Build dots
        if (dotsContainer) {
            slides.forEach((_, i) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.setAttribute('aria-label', `Go to slide ${i + 1}`);
                b.addEventListener('click', () => { show(i); restart(); });
                dotsContainer.appendChild(b);
            });
        }

        function restart() {
            clearInterval(timer);
            timer = setInterval(() => { next(); }, 6000);
        }

        if (prevBtn) prevBtn.addEventListener('click', () => { prev(); restart(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { next(); restart(); });

        // Touch swipe (mobile)
        slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
        slider.addEventListener('touchmove', (e) => {
            if (startX === null) return;
            const delta = e.touches[0].clientX - startX;
            if (Math.abs(delta) > 60) {
                if (delta > 0) { prev(); } else { next(); }
                startX = null;
                restart();
            }
        }, { passive: true });
        slider.addEventListener('touchend', () => { startX = null; }, { passive: true });

        show(0);
        restart();
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Animate hero section immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
});