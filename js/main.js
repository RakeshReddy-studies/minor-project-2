/**
 * AURA Chrono S1 — Interactive Landing Page Scripts
 * Handles: Sticky navbar styling, mobile navigation drawer, scroll reveal animations,
 * interactive finish selector, and Pre-Order/Buy Now modal flow.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Sticky Navbar Scroll State & Active Section Highlighting
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const handleScroll = () => {
    if (window.scrollY > 24) {
      navbar?.classList.add('is-scrolled');
    } else {
      navbar?.classList.remove('is-scrolled');
    }

    const scrollPosition = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Responsive Mobile Menu Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const setMobileMenuOpen = (isOpen) => {
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    iconOpen?.classList.toggle('hidden', isOpen);
    iconClose?.classList.toggle('hidden', !isOpen);
  };

  mobileToggle?.addEventListener('click', () => {
    const isCurrentlyHidden = mobileMenu?.classList.contains('hidden');
    setMobileMenuOpen(Boolean(isCurrentlyHidden));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. Interactive Finish Selector (Benefits Showcase)
     ------------------------------------------------------------------------ */
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const finishNameEl = document.getElementById('selected-finish-name');
  const finishDescEl = document.getElementById('selected-finish-desc');

  const finishDetails = {
    titanium: {
      name: 'Natural Brushed Titanium',
      desc: 'Raw Grade-5 aerospace finish with charcoal fluoroelastomer sport band.'
    },
    obsidian: {
      name: 'Obsidian Stealth DLC',
      desc: 'Diamond-like carbon matte black coating built for zero-glare endurance.'
    },
    alpine: {
      name: 'Summit Titanium & Alpine Loop',
      desc: 'Satin titanium case paired with breathable dual-layer nylon weave.'
    }
  };

  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-finish');
      if (!key || !finishDetails[key]) return;

      swatchButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      if (finishNameEl) finishNameEl.textContent = finishDetails[key].name;
      if (finishDescEl) finishDescEl.textContent = finishDetails[key].desc;
    });
  });

  /* ------------------------------------------------------------------------
     4. Pricing Edition / Pre-Order Modal Flow
     ------------------------------------------------------------------------ */
  const orderModal = document.getElementById('order-modal');
  const orderTriggers = document.querySelectorAll('[data-open-order]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const modalEditionInput = document.getElementById('modal-edition-select');
  const modalPriceDisplay = document.getElementById('modal-price-display');
  const orderForm = document.getElementById('order-form');
  const orderFormView = document.getElementById('order-form-view');
  const orderSuccessView = document.getElementById('order-success-view');
  const confirmedEditionEl = document.getElementById('confirmed-edition-name');

  const editionPrices = {
    'AURA Chrono S1 Standard': '$349',
    'AURA Chrono S1 Titanium Pro': '$449',
    'AURA Chrono S1 Ultra Bundle': '$529'
  };

  const openOrderModal = (edition) => {
    if (!orderModal) return;
    if (modalEditionInput && edition && editionPrices[edition]) {
      modalEditionInput.value = edition;
      if (modalPriceDisplay) modalPriceDisplay.textContent = editionPrices[edition];
    }
    orderFormView?.classList.remove('hidden');
    orderSuccessView?.classList.add('hidden');
    orderModal.classList.remove('hidden');
    orderModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  };

  const closeOrderModal = () => {
    if (!orderModal) return;
    orderModal.classList.add('hidden');
    orderModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  };

  orderTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const edition = btn.getAttribute('data-open-order') || 'AURA Chrono S1 Titanium Pro';
      openOrderModal(edition);
    });
  });

  closeModalBtns.forEach((btn) => {
    btn.addEventListener('click', closeOrderModal);
  });

  orderModal?.addEventListener('click', (event) => {
    if (event.target === orderModal) closeOrderModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && orderModal && !orderModal.classList.contains('hidden')) {
      closeOrderModal();
    }
  });

  modalEditionInput?.addEventListener('change', (event) => {
    const selected = event.target.value;
    if (modalPriceDisplay && editionPrices[selected]) {
      modalPriceDisplay.textContent = editionPrices[selected];
    }
  });

  orderForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const chosenEdition = modalEditionInput?.value || 'AURA Chrono S1 Titanium Pro';
    if (confirmedEditionEl) confirmedEditionEl.textContent = chosenEdition;
    orderFormView?.classList.add('hidden');
    orderSuccessView?.classList.remove('hidden');
    orderForm.reset();
  });

  /* ------------------------------------------------------------------------
     5. Intersection Observer for Smooth Scroll Reveals
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
