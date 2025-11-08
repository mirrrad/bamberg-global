// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isActive = navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinksMobile = document.querySelectorAll('.nav-link');
    navLinksMobile.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            if (navToggle) {
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const targetElement = document.querySelector(href);
            if (!targetElement) return;
            e.preventDefault();

            const navbarEl = document.querySelector('.navbar');
            const navHeight = navbarEl ? navbarEl.getBoundingClientRect().height : 0;
            const targetY = window.pageYOffset + targetElement.getBoundingClientRect().top - (navHeight + 12);
            window.scrollTo({ top: targetY, behavior: 'smooth' });
        });
    });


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
                        navbar.classList.add('hidden'); // fully hide past home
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
                    navbar.classList.add('hidden');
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
    // Growers simple section — lightbox for images
    const thumbs = document.querySelectorAll('.grower-thumb');
    const modal = document.getElementById('img-modal');
    const modalImg = document.getElementById('img-modal-img');
    const modalTitle = document.getElementById('img-modal-title');
    const modalDesc = document.getElementById('img-modal-desc');
    const modalClose = document.getElementById('img-modal-close');

    const modalContent = document.getElementById('img-modal-content');
    let currentOpenSrc = null;
    function openModal(src, title, desc) {
        if (!modal || !modalContent) return;
        // If same image is already open, toggle close
        if (!modal.hasAttribute('hidden') && currentOpenSrc === src) {
            closeModal();
            return;
        }

        currentOpenSrc = src;
        // set background image on the content so it fills the centered card
        modalContent.style.backgroundImage = src ? `url('${src}')` : '';
        // set hidden img src for accessibility
        if (modalImg) modalImg.src = src || '';
        if (modalTitle) modalTitle.textContent = title || '';
        if (modalDesc) modalDesc.textContent = desc || '';
        modal.removeAttribute('hidden');
        // add class to animate
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        if (!modal) return;
        // animate out
        modal.classList.remove('open');
        // small delay to allow CSS transition, then hide
        setTimeout(() => {
            modal.setAttribute('hidden', '');
            document.body.style.overflow = '';
            if (modalImg) modalImg.src = '';
            if (modalTitle) modalTitle.textContent = '';
            if (modalDesc) modalDesc.textContent = '';
            if (modalContent) modalContent.style.backgroundImage = '';
            currentOpenSrc = null;
        }, 240);
    }
    thumbs.forEach(t => {
        const src = t.getAttribute('data-full');
        const title = t.dataset && t.dataset.title ? t.dataset.title : t.getAttribute('data-title');
        const desc = t.dataset && t.dataset.desc ? t.dataset.desc : t.getAttribute('data-desc');
        t.addEventListener('click', () => {
            // toggle if same thumb clicked; open otherwise
            if (!modal.hasAttribute('hidden') && currentOpenSrc === src) {
                closeModal();
            } else {
                openModal(src, title, desc);
            }
        });
        t.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault();
            if (!modal.hasAttribute('hidden') && currentOpenSrc === src) closeModal(); else openModal(src, title, desc);
        } });
    });
    if (modalClose) modalClose.addEventListener('click', closeModal);
    // clicking overlay (outside content) closes — existing behavior
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    // clicking the modal content itself toggles close (user asked clicking again minimizes)
    if (modalContent) modalContent.addEventListener('click', (e) => {
        // only close when clicking the content background/image area (not links)
        if (e.target === modalContent || e.target === modalImg) {
            closeModal();
        }
    });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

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
    
    // Observe all sections for animation - only hide if not already in view
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isInView = rect.top < (window.innerHeight - 20) && rect.bottom > 20;
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        if (!isInView) {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
        } else {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
        observer.observe(section);
    });
    
    // Animate hero section immediately
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }

    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        // Show/hide button based on scroll position
        function toggleBackToTop() {
            const scrollY = window.pageYOffset || document.documentElement.scrollTop;
            // Show button after scrolling 300px
            if (scrollY > 300) {
                backToTopButton.removeAttribute('hidden');
            } else {
                backToTopButton.setAttribute('hidden', '');
            }
        }

        // Initial check
        toggleBackToTop();

        // Update on scroll
        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        // Scroll to top on click
        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});