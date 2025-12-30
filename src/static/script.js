// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isActive = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });
  }

  // Close mobile menu when clicking on a link
  const navLinksMobile = document.querySelectorAll('.nav-link');
  navLinksMobile.forEach((link) => {
    link.addEventListener('click', function () {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const navbar = document.querySelector('.navbar');
  const heroSection = document.getElementById('home');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const targetElement = document.querySelector(href);
      if (!targetElement) return;
      e.preventDefault();

      // Update navbar visibility based on target section
      // Navbar should only show on home section, hide on all others
      if (targetElement.id === 'home' && navbar) {
        navbar.classList.remove('hidden');
        navbar.classList.remove('compact');
      } else if (navbar) {
        // Hide navbar for all sections except home
        navbar.classList.add('hidden');
      }

      // Use requestAnimationFrame to ensure DOM updates before calculating scroll
      requestAnimationFrame(() => {
        // Calculate scroll position
        // If navbar is hidden, don't account for its height
        const navHeight = navbar && !navbar.classList.contains('hidden') ? navbar.offsetHeight : 0;

        // Calculate scroll position using getBoundingClientRect for accuracy
        const rect = targetElement.getBoundingClientRect();
        const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const elementTop = rect.top + currentScrollTop;

        // Scroll to position that places section exactly at top (below navbar if visible)
        // Since navbar is hidden for non-home sections, navHeight will be 0
        const targetY = Math.round(elementTop - navHeight);

        // Scroll to exact position
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth',
        });
      });
    });
  });

  // Scroll spy for navigation
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNavLink() {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink);
  updateActiveNavLink(); // Initial call

  // Navbar visibility: show only on home section, hide on all others
  if (navbar && heroSection) {
    // Prefer IntersectionObserver for accuracy across browsers
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Show navbar when home section is visible
              navbar.classList.remove('hidden');
              navbar.classList.remove('compact');
            } else {
              // Hide navbar when past home section
              navbar.classList.add('hidden');
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(heroSection);
    } else {
      // Fallback
      const updateNavbarVisibility = function () {
        const threshold = heroSection.offsetTop + heroSection.offsetHeight - 10;
        const pastHero = window.scrollY > threshold;
        if (pastHero) {
          // Hide navbar when past home section
          navbar.classList.add('hidden');
        } else {
          // Show navbar when on home section
          navbar.classList.remove('hidden');
          navbar.classList.remove('compact');
        }
      };
      window.addEventListener('scroll', updateNavbarVisibility, { passive: true });
      window.addEventListener('resize', updateNavbarVisibility);
      updateNavbarVisibility();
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

    // Prevent modal from opening for Nagaland and Coorg (they use dedicated pages)
    if (
      src === 'assets/images/pages/nagaland/naga.jpg' ||
      src === 'assets/images/pages/coorg/coorg.jpg' ||
      title === 'Naga Arabica' ||
      title === 'Coorg — Cumbour Plantation'
    ) {
      return;
    }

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
    if (modalDesc) modalDesc.innerHTML = desc || '';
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
      if (modalDesc) modalDesc.innerHTML = '';
      if (modalContent) modalContent.style.backgroundImage = '';
      currentOpenSrc = null;
    }, 240);
  }
  thumbs.forEach((t) => {
    const src = t.getAttribute('data-full');
    const title = t.dataset && t.dataset.title ? t.dataset.title : t.getAttribute('data-title');
    const desc = t.dataset && t.dataset.desc ? t.dataset.desc : t.getAttribute('data-desc');

    // Check if this is a grower that opens in a new tab
    const isNagaland = src === 'assets/images/pages/nagaland/naga.jpg' || title === 'Naga Arabica';
    const isCoorg =
      src === 'assets/images/pages/coorg/coorg.jpg' || title === 'Coorg — Cumbour Plantation';

    // Handle both click and touch events for mobile compatibility
    const handleGrowerClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      if (isNagaland) {
        // Open Nagaland page in new tab
        const newWindow = window.open('nagaland.html', '_blank', 'noopener,noreferrer');
        // If popup blocked, fallback to same tab navigation
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
          window.location.href = 'nagaland.html';
        }
        return false;
      } else if (isCoorg) {
        // Open Coorg page in new tab
        const newWindow = window.open('coorg.html', '_blank', 'noopener,noreferrer');
        // If popup blocked, fallback to same tab navigation
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
          window.location.href = 'coorg.html';
        }
        return false;
      } else {
        // Toggle modal for other growers
        if (!modal.hasAttribute('hidden') && currentOpenSrc === src) {
          closeModal();
        } else {
          openModal(src, title, desc);
        }
      }
    };

    t.addEventListener('click', handleGrowerClick, { capture: true });
    t.addEventListener('touchend', handleGrowerClick, { capture: true, passive: false });
    t.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isNagaland) {
          // Open Nagaland page in new tab
          window.open('nagaland.html', '_blank', 'noopener,noreferrer');
        } else if (isCoorg) {
          // Open Coorg page in new tab
          window.open('coorg.html', '_blank', 'noopener,noreferrer');
        } else {
          if (!modal.hasAttribute('hidden') && currentOpenSrc === src) closeModal();
          else openModal(src, title, desc);
        }
      }
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  // clicking overlay (outside content) closes — existing behavior
  if (modal)
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  // clicking the modal content itself toggles close (user asked clicking again minimizes)
  if (modalContent)
    modalContent.addEventListener('click', (e) => {
      // only close when clicking the content background/image area (not links)
      if (e.target === modalContent || e.target === modalImg) {
        closeModal();
      }
    });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all sections for animation - only hide if not already in view
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight - 20 && rect.bottom > 20;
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
    const toggleBackToTop = function () {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      // Show button after scrolling 300px
      if (scrollY > 300) {
        backToTopButton.removeAttribute('hidden');
      } else {
        backToTopButton.setAttribute('hidden', '');
      }
    };

    // Initial check
    toggleBackToTop();

    // Update on scroll
    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    // Scroll to top on click
    backToTopButton.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // Expandable Phone Button
  const floatingPhone = document.getElementById('floating-phone');
  if (floatingPhone) {
    let isExpanded = false;

    floatingPhone.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!isExpanded) {
        // First click: expand to show phone number
        isExpanded = true;
        floatingPhone.classList.add('expanded');
        floatingPhone.setAttribute('aria-label', 'Click again to call +91 88484 21012');
      } else {
        // Second click: initiate call
        window.location.href = 'tel:+918848421012';
      }
    });

    // Collapse when clicking outside or after a delay
    document.addEventListener('click', function (e) {
      if (isExpanded && !floatingPhone.contains(e.target)) {
        isExpanded = false;
        floatingPhone.classList.remove('expanded');
        floatingPhone.setAttribute('aria-label', 'Call us');
      }
    });

    // Also collapse on scroll
    window.addEventListener(
      'scroll',
      function () {
        if (isExpanded) {
          isExpanded = false;
          floatingPhone.classList.remove('expanded');
          floatingPhone.setAttribute('aria-label', 'Call us');
        }
      },
      { passive: true }
    );
  }
});
