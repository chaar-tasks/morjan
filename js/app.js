/**
 * Al Marjan For Agricultural Produce Export
 * Interactive Bilingual Corporate Application (Vanilla JS)
 */

(function () {
  'use strict';

  // Replace this placeholder with Al Marjan's real WhatsApp number (international format, digits only)
  const WHATSAPP_NUMBER = '00000000000';

  const STORAGE_LANG_KEY = 'almarjan_lang';
  let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === 'en' ? 'en' : 'ar';
  let activeFilter = 'all';
  let currentModalProduct = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const highlightIcons = ['sprout', 'shield-check', 'truck', 'globe-2'];
  const whyIcons = ['award', 'leaf', 'package-check', 'handshake'];
  const marketIcons = ['briefcase', 'layers', 'messages-square'];

  // ── Utilities ──────────────────────────────────────────────
  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(path) {
    return getNestedValue(window.ALMARJAN_I18N[currentLang], path) || path;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // ── Render Dynamic Sections ────────────────────────────────
  function renderHighlights() {
    const grid = document.getElementById('highlightsGrid');
    if (!grid) return;
    const items = t('highlights.items');
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <div class="highlight-item">
        <div class="highlight-top">
          <span class="highlight-num">${item.kicker}</span>
          <span class="highlight-icon"><i data-lucide="${highlightIcons[idx] || 'check'}"></i></span>
        </div>
        <h3 class="highlight-title">${item.title}</h3>
        <span class="highlight-sub">${item.subtitle}</span>
      </div>`
      )
      .join('');
  }

  function renderAboutPillars() {
    const list = document.getElementById('aboutPillars');
    if (!list) return;
    const pillars = t('about.pillars');
    list.innerHTML = pillars
      .map(
        (text) => `
      <li class="about-pillar">
        <span class="about-pillar-icon"><i data-lucide="check"></i></span>
        <span>${text}</span>
      </li>`
      )
      .join('');
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    const products = window.ALMARJAN_PRODUCTS || [];
    const arrowName = currentLang === 'ar' ? 'arrow-left' : 'arrow-right';

    grid.innerHTML = products
      .map((product) => {
        const isVisible =
          activeFilter === 'all' ||
          (activeFilter === 'seasonal' && product.seasonal) ||
          product.category === activeFilter;

        const catLabel = product.category === 'fruits' ? t('catalog.catFruit') : t('catalog.catVeg');
        const primaryName = product.name[currentLang];
        const secondaryName = product.name[currentLang === 'ar' ? 'en' : 'ar'];

        return `
        <article class="product-card ${isVisible ? '' : 'is-hidden'}" data-product-id="${product.id}" tabindex="0" role="button" aria-label="${primaryName}">
          <div class="product-media">
            <img src="${product.image}" alt="${primaryName} — ${secondaryName}" loading="lazy" />
            <div class="product-overlay"></div>
            <div class="product-badges">
              <span class="badge-cat">${catLabel}</span>
              ${product.seasonal ? `<span class="badge-seasonal">${t('catalog.seasonalBadge')}</span>` : ''}
            </div>
          </div>
          <div class="product-body">
            <div class="product-names">
              <h3 class="product-name-primary">${primaryName}</h3>
              <span class="product-name-secondary">${secondaryName}</span>
            </div>
            <p class="product-desc">${product.shortDesc[currentLang]}</p>
            <div class="product-foot">
              <span>${t('catalog.viewDetails')}</span>
              <i data-lucide="${arrowName}" class="arrow-icon"></i>
            </div>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.product-card').forEach((card) => {
      const open = () => openProductModal(card.dataset.productId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderWhy() {
    const grid = document.getElementById('whyGrid');
    if (!grid) return;
    const items = t('why.items');
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <div class="why-card reveal">
        <div class="why-top">
          <span class="why-num">${item.num}</span>
          <span class="why-icon"><i data-lucide="${whyIcons[idx] || 'star'}"></i></span>
        </div>
        ${currentLang === 'ar' ? `<span class="why-en">${item.enTitle}</span>` : ''}
        <h3 class="why-title">${item.title}</h3>
        <p class="why-desc">${item.desc}</p>
      </div>`
      )
      .join('');
  }

  function renderQualityTimeline() {
    const container = document.getElementById('qualityTimeline');
    if (!container) return;
    const steps = t('quality.steps');
    container.innerHTML = steps
      .map(
        (step) => `
      <div class="process-step reveal">
        <div class="step-badge">${step.num}</div>
        <div>
          ${currentLang === 'ar' ? `<div class="step-en">${step.enTitle}</div>` : ''}
          <h3 class="step-title">${step.title}</h3>
          <p class="step-desc">${step.desc}</p>
        </div>
      </div>`
      )
      .join('');
  }

  function renderMarketsFeatures() {
    const container = document.getElementById('marketsFeatures');
    if (!container) return;
    const items = t('markets.features');
    container.innerHTML = items
      .map(
        (item, idx) => `
      <div class="market-feature">
        <div class="market-feature-icon"><i data-lucide="${marketIcons[idx] || 'globe'}"></i></div>
        <div>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </div>`
      )
      .join('');
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    const items = t('gallery.items');
    grid.innerHTML = items
      .map(
        (item) => `
      <figure class="gallery-item" data-src="${item.src}" data-caption="${item.caption}" tabindex="0" role="button">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <figcaption class="gallery-caption">
          <span>${item.caption}</span>
          <i data-lucide="maximize-2" style="width:16px;height:16px;"></i>
        </figcaption>
      </figure>`
      )
      .join('');

    grid.querySelectorAll('.gallery-item').forEach((el) => {
      const open = () => openLightbox(el.dataset.src, el.dataset.caption);
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function populateProductSelect() {
    const select = document.getElementById('productInterest');
    if (!select) return;
    const currentValue = select.value;
    const products = window.ALMARJAN_PRODUCTS || [];
    const options = [
      `<option value="general">${t('contact.form.productOther')}</option>`,
      ...products.map(
        (p) => `<option value="${p.id}">${p.name[currentLang]} (${p.name[currentLang === 'ar' ? 'en' : 'ar']})</option>`
      )
    ];
    select.innerHTML = options.join('');
    if (currentValue) select.value = currentValue;
  }

  // ── Apply Language & Direction ─────────────────────────────
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);

    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.title =
      currentLang === 'ar'
        ? 'شركة المرجان لتصدير الحاصلات الزراعية | Al Marjan Export'
        : 'Al Marjan For Agricultural Produce Export | شركة المرجان لتصدير الحاصلات الزراعية';

    // Static text bindings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    // Placeholder bindings
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    // Directional arrows
    document.querySelectorAll('[data-dir-arrow]').forEach((el) => {
      el.setAttribute('data-lucide', currentLang === 'ar' ? 'arrow-left' : 'arrow-right');
    });

    // Re-render dynamic blocks
    renderHighlights();
    renderAboutPillars();
    renderProducts();
    renderWhy();
    renderQualityTimeline();
    renderMarketsFeatures();
    renderGallery();
    populateProductSelect();
    refreshIcons();
    observeReveals();

    // Update modal if currently open
    if (currentModalProduct) {
      updateProductModalContent(currentModalProduct);
    }
  }

  // ── Header Scroll & Active Link ────────────────────────────
  function initHeader() {
    const header = document.getElementById('siteHeader');
    const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function onScroll() {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      const scrollPos = window.scrollY + 140;
      let activeId = 'home';
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          activeId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href').replace('#', '');
        link.classList.toggle('active', href === activeId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile Menu ────────────────────────────────────────────
  function initMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const toggle = document.getElementById('menuToggle');
    const closeBtn = document.getElementById('mobileMenuClose');
    const backdrop = document.getElementById('mobileMenuBackdrop');

    function openMenu() {
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    }

    function closeMenu() {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    toggle.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);
    menu.querySelectorAll('[data-close-menu]').forEach((el) => {
      el.addEventListener('click', closeMenu);
    });
  }

  // ── Product Filtering ──────────────────────────────────────
  function setFilter(filter) {
    activeFilter = filter;
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    renderProducts();
    refreshIcons();

    if (window.gsap && !prefersReducedMotion) {
      gsap.fromTo(
        grid.querySelectorAll('.product-card:not(.is-hidden)'),
        { opacity: 0, y: 16, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out' }
      );
    }
  }

  function initFilters() {
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });

    document.querySelectorAll('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', () => setFilter(link.dataset.footerFilter));
    });
  }

  // ── Product Detail Modal ───────────────────────────────────
  function updateProductModalContent(product) {
    const primary = product.name[currentLang];
    const secondary = product.name[currentLang === 'ar' ? 'en' : 'ar'];
    const catLabel = product.category === 'fruits' ? t('catalog.catFruit') : t('catalog.catVeg');

    document.getElementById('modalImg').src = product.image;
    document.getElementById('modalImg').alt = primary;
    document.getElementById('modalTitle').textContent = primary;
    document.getElementById('modalSubtitle').textContent = secondary;
    document.getElementById('modalDesc').textContent = product.description[currentLang];

    document.getElementById('modalBadges').innerHTML = `
      <span class="badge-cat">${catLabel}</span>
      ${product.seasonal ? `<span class="badge-seasonal">${t('catalog.seasonalBadge')}</span>` : ''}
    `;

    document.getElementById('modalSpecs').innerHTML = `
      <div class="spec-row">
        <span class="spec-label">${t('modal.varieties')}</span>
        <span class="spec-val">${product.varieties[currentLang]}</span>
      </div>
      <div class="spec-row">
        <span class="spec-label">${t('modal.packaging')}</span>
        <span class="spec-val">${product.packaging[currentLang]}</span>
      </div>
      <div class="spec-row">
        <span class="spec-label">${t('modal.specifications')}</span>
        <span class="spec-val">${product.specifications[currentLang]}</span>
      </div>
      <div class="spec-row">
        <span class="spec-label">${t('modal.availability')}</span>
        <span class="spec-val">${product.availability[currentLang]}</span>
      </div>
    `;

    const waText =
      currentLang === 'ar'
        ? `مرحباً شركة المرجان، أرغب في الاستفسار عن منتج: ${primary} (${secondary}).`
        : `Hello Al Marjan Export, I would like to inquire about: ${primary} (${secondary}).`;
    document.getElementById('modalWhatsappBtn').href = buildWhatsAppUrl(waText);
  }

  function openProductModal(productId) {
    const product = (window.ALMARJAN_PRODUCTS || []).find((p) => p.id === productId);
    if (!product) return;
    currentModalProduct = product;
    updateProductModalContent(product);

    const modal = document.getElementById('productModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    refreshIcons();
  }

  function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    currentModalProduct = null;
  }

  function initProductModal() {
    const modal = document.getElementById('productModal');
    document.getElementById('productModalClose').addEventListener('click', closeProductModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProductModal();
    });

    document.getElementById('modalInquireBtn').addEventListener('click', () => {
      const selectedId = currentModalProduct ? currentModalProduct.id : 'general';
      closeProductModal();
      const select = document.getElementById('productInterest');
      if (select) select.value = selectedId;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('fullName').focus(), 600);
    });
  }

  // ── Gallery Lightbox ───────────────────────────────────────
  function openLightbox(src, caption) {
    const modal = document.getElementById('lightboxModal');
    document.getElementById('lightboxImg').src = src;
    document.getElementById('lightboxImg').alt = caption;
    document.getElementById('lightboxCaption').textContent = caption;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeLightbox();
      }
    });
  }

  // ── B2B Inquiry Form Validation ────────────────────────────
  function initInquiryForm() {
    const form = document.getElementById('inquiryForm');
    const successBox = document.getElementById('formSuccess');
    const waLink = document.getElementById('successWhatsappLink');
    if (!form) return;

    function validateField(input) {
      const error = input.parentElement.querySelector('.field-error');
      let valid = true;
      const value = input.value.trim();

      if (input.hasAttribute('required') && !value) {
        valid = false;
      } else if (input.type === 'email' && value) {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }

      input.classList.toggle('invalid', !valid);
      if (error) error.classList.toggle('visible', !valid);
      return valid;
    }

    form.querySelectorAll('input, textarea').forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      form.querySelectorAll('[required]').forEach((input) => {
        if (!validateField(input)) allValid = false;
      });
      if (!allValid) return;

      const data = new FormData(form);
      const select = document.getElementById('productInterest');
      const productText = select ? select.options[select.selectedIndex].text : '';

      const summary =
        currentLang === 'ar'
          ? `طلب استفسار تجاري — شركة المرجان\nالاسم: ${data.get('fullName')}\nالشركة: ${data.get('companyName')}\nالبريد: ${data.get('email')}\nالهاتف: ${data.get('phone')}\nالدولة: ${data.get('country')}\nالمنتج: ${productText}\nالكمية: ${data.get('quantity') || '—'}\nالرسالة: ${data.get('message')}`
          : `Business Inquiry — Al Marjan Export\nName: ${data.get('fullName')}\nCompany: ${data.get('companyName')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nCountry: ${data.get('country')}\nProduct: ${productText}\nQuantity: ${data.get('quantity') || '—'}\nMessage: ${data.get('message')}`;

      waLink.href = buildWhatsAppUrl(summary);
      successBox.classList.add('visible');
      form.reset();
      populateProductSelect();
      successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // ── Scroll Reveals & GSAP Entrance ─────────────────────────
  let revealObserver = null;

  function observeReveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((n) => revealObserver.observe(n));
  }

  function initHeroAnimations() {
    if (!window.gsap || prefersReducedMotion) return;
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.7 })
      .from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.35')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.75 }, '-=0.45')
      .from('.hero-actions .btn', { y: 18, opacity: 0, duration: 0.65, stagger: 0.1 }, '-=0.45');
  }

  // ── Boot ───────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initFilters();
    initProductModal();
    initLightbox();
    initInquiryForm();

    // Language switchers
    ['langSwitcher', 'mobileLangSwitcher', 'footerLangSwitcher'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
        });
      }
    });

    applyLanguage(currentLang);
    initHeroAnimations();
  });
})();
