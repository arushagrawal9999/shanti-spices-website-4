(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const root = document.documentElement;
  const body = document.body;
  const loader = document.querySelector('.page-loader');
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const year = document.querySelector('#current-year');
  const phone = '919630258055';

  body.classList.add('js-ready');
  if (year) year.textContent = new Date().getFullYear();

  // A short, restrained logo reveal; the page remains usable if scripts fail.
  const hideLoader = () => {
    if (!loader || loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    window.setTimeout(() => loader.remove(), 900);
  };
  if (document.readyState === 'complete') window.setTimeout(hideLoader, reducedMotion ? 0 : 500);
  else window.addEventListener('load', () => window.setTimeout(hideLoader, reducedMotion ? 0 : 500), { once: true });
  window.setTimeout(hideLoader, 2600);

  // Mobile navigation.
  const closeMenu = () => {
    nav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    body.classList.remove('menu-open');
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); }, { passive: true });

  // Product selector: one real pack photo represents all selected weights as requested.
  const variants = [...document.querySelectorAll('.variant')];
  const selectedSize = document.querySelector('#selected-size');
  const selectedPrice = document.querySelector('#selected-price');
  const productWhatsApp = document.querySelector('#product-whatsapp');
  const selectVariant = button => {
    const { size, price } = button.dataset;
    variants.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (selectedSize) selectedSize.textContent = size;
    if (selectedPrice) selectedPrice.textContent = `₹${price}`;
    if (productWhatsApp) {
      const message = `Hello Shanti Spices, I am interested in the ${size} Achaar Masala pack (MRP ₹${price}).`;
      productWhatsApp.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }
  };
  variants.forEach(button => button.addEventListener('click', () => selectVariant(button)));

  // Ingredient explorer: descriptions explain culinary role and flavour contribution, not health claims.
  const ingredientBenefits = {
    'Mustard': 'Adds the sharp, pungent bite that gives many Indian pickles their familiar savoury character.',
    'Fenugreek': 'Brings an earthy, gently bitter note that balances the sharper spices in the blend.',
    'Fennel seeds': 'Contribute a mild sweetness and anise-like aroma that softens the heat of the masala.',
    'Red chillies': 'Bring warmth, colour and a lingering chilli note to the pickle.',
    'Rock salt': 'Adds rounded savoury seasoning and helps establish the salt balance of the pickle mixture.',
    'Asafoetida': 'A small amount gives the blend a distinctive savoury aroma and adds depth to the overall flavour.',
    'Salt': 'Seasoning brings the fruit or vegetables and spices together; salt also plays a traditional role in pickle preservation.',
    'Edible vegetable oil': 'Coats the fruit or vegetables and helps carry the aroma of the spices through the pickle mixture.',
    'Cumin': 'Adds warm, earthy depth and a rounded, lightly toasted flavour.',
    'Turmeric': 'Contributes a gentle earthiness and the familiar golden colour of many Indian spice blends.',
    'Black pepper': 'Adds a clean, peppery warmth and a sharper finish.'
  };
  const ingredientButtons = [...document.querySelectorAll('.ingredient-chip')];
  const ingredientName = document.querySelector('#ingredient-name');
  const ingredientIndex = document.querySelector('#ingredient-index');
  const ingredientDescription = document.querySelector('#ingredient-description');
  const selectIngredient = (button, index) => {
    ingredientButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (ingredientName) ingredientName.textContent = button.dataset.ingredient;
    if (ingredientIndex) ingredientIndex.textContent = `${String(index + 1).padStart(2, '0')} / ${String(ingredientButtons.length).padStart(2, '0')}`;
    if (ingredientDescription) {
      ingredientDescription.style.opacity = '0';
      ingredientDescription.style.transform = 'translateY(5px)';
      window.setTimeout(() => {
        ingredientDescription.textContent = ingredientBenefits[button.dataset.ingredient] || 'Contributes to the flavour profile of the Shanti Achaar Masala blend.';
        ingredientDescription.style.opacity = '1';
        ingredientDescription.style.transform = 'translateY(0)';
      }, 130);
    }
  };
  ingredientButtons.forEach((button, index) => button.addEventListener('click', () => selectIngredient(button, index)));

  // Scroll-led pickle preparation: the barni and its spice particles update automatically.
  // No external fruit photographs are used in this section.
  const recipeVisual = document.querySelector('#recipe-visual');
  const recipeFallers = document.querySelector('#recipe-fallers');
  const recipeVisualTitle = document.querySelector('#recipe-visual-title');
  const recipeVisualKicker = document.querySelector('#recipe-visual-kicker');
  const recipeVisualDescription = document.querySelector('#recipe-visual-description');
  const recipeStepIndicator = document.querySelector('#recipe-step-indicator');
  const recipeProgressFill = document.querySelector('#recipe-progress-fill');
  const recipeChapters = [...document.querySelectorAll('.recipe-chapter')];
  const recipeSteps = [...document.querySelectorAll('.recipe-step')];
  let activeRecipe = '';
  let activeStep = null;
  let recipeFrame = 0;

  const particlePalettes = {
    mango: ['#b66a25', '#d69b35', '#8d4b25', '#657a3d', '#c78b43'],
    lemon: ['#d5ad36', '#e7c85a', '#9a9b42', '#b8a15a', '#e6d58a'],
    mixed: ['#a94e32', '#d19a3d', '#6f8548', '#a9a45a', '#c66b3e']
  };

  const playSpiceDrop = type => {
    if (!recipeFallers) return;
    const palette = particlePalettes[type] || particlePalettes.mango;
    recipeFallers.replaceChildren();
    // A restrained mix of seed-like ovals and spice granules falls into the barni.
    for (let i = 0; i < 17; i += 1) {
      const particle = document.createElement('span');
      particle.className = `spice-particle ${i % 3 === 0 ? 'is-seed' : 'is-granule'}`;
      particle.style.setProperty('--particle-x', `${14 + ((i * 37) % 72)}%`);
      particle.style.setProperty('--particle-delay', `${(i % 6) * 0.075}s`);
      particle.style.setProperty('--particle-duration', `${1.05 + (i % 4) * 0.12}s`);
      const particleSize = 4 + (i % 4) * 1.5;
      particle.style.setProperty('--particle-size', `${particleSize}px`);
      particle.style.setProperty('--particle-wide-size', `${particleSize * 1.9}px`);
      particle.style.setProperty('--particle-color', palette[i % palette.length]);
      particle.style.setProperty('--particle-rotation', `${(i * 31) % 160 - 80}deg`);
      recipeFallers.append(particle);
    }
    recipeVisual?.classList.remove('is-dropping');
    void recipeVisual?.offsetWidth;
    recipeVisual?.classList.add('is-dropping');
  };

  const activateRecipe = chapter => {
    if (!chapter) return;
    const type = chapter.dataset.recipe;
    if (!type || type === activeRecipe) return;
    activeRecipe = type;
    recipeChapters.forEach(item => item.classList.toggle('is-active', item === chapter));
    if (recipeVisual) recipeVisual.dataset.recipe = type;
    document.querySelector('#preparation')?.setAttribute('data-active-recipe', type);
    if (recipeVisualTitle) recipeVisualTitle.textContent = chapter.dataset.title || '';
    if (recipeVisualDescription) recipeVisualDescription.textContent = chapter.dataset.description || '';
    if (recipeVisualKicker) recipeVisualKicker.textContent = chapter.dataset.kicker || 'PICKLE PREPARATION';
    playSpiceDrop(type);
    const firstStep = chapter.querySelector('.recipe-step');
    if (firstStep) activateRecipeStep(firstStep);
  };

  const activateRecipeStep = step => {
    if (!step) return;
    activeStep = step;
    recipeSteps.forEach(item => item.classList.toggle('is-current', item === step));
    const chapter = step.closest('.recipe-chapter');
    if (chapter && chapter.dataset.recipe !== activeRecipe) activateRecipe(chapter);
    const stepNo = Number(step.dataset.step || 1);
    const total = Number(step.dataset.total || chapter?.querySelectorAll('.recipe-step').length || 1);
    if (recipeStepIndicator) recipeStepIndicator.textContent = `STEP ${String(stepNo).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (recipeProgressFill) recipeProgressFill.style.width = `${(stepNo / total) * 100}%`;
    if (recipeVisualDescription) recipeVisualDescription.textContent = step.dataset.stepCopy || step.querySelector('p')?.textContent || '';
  };

  const updateRecipeFromViewport = () => {
    recipeFrame = 0;
    const readingLine = window.innerHeight * .53;
    const visibleChapters = recipeChapters.map(chapter => {
      const rect = chapter.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * .84 && rect.bottom > window.innerHeight * .16;
      return { chapter, visible, distance: Math.abs((rect.top + Math.min(rect.height, 150) / 2) - readingLine) };
    }).filter(item => item.visible).sort((a, b) => a.distance - b.distance);
    if (visibleChapters[0]) activateRecipe(visibleChapters[0].chapter);

    const currentChapter = recipeChapters.find(chapter => chapter.dataset.recipe === activeRecipe);
    const currentSteps = currentChapter ? [...currentChapter.querySelectorAll('.recipe-step')] : [];
    const visibleSteps = currentSteps.map(step => {
      const rect = step.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * .78 && rect.bottom > window.innerHeight * .22;
      return { step, visible, distance: Math.abs((rect.top + rect.height / 2) - readingLine) };
    }).filter(item => item.visible).sort((a, b) => a.distance - b.distance);
    if (visibleSteps[0]) activateRecipeStep(visibleSteps[0].step);
  };

  const queueRecipeUpdate = () => {
    if (!recipeFrame) recipeFrame = requestAnimationFrame(updateRecipeFromViewport);
  };

  if (recipeChapters.length) {
    if ('IntersectionObserver' in window) {
      const recipeObserver = new IntersectionObserver(queueRecipeUpdate, {
        rootMargin: '-18% 0px -18% 0px', threshold: [0, .12, .25, .4, .6]
      });
      recipeChapters.forEach(chapter => recipeObserver.observe(chapter));
      const stepObserver = new IntersectionObserver(queueRecipeUpdate, {
        rootMargin: '-34% 0px -36% 0px', threshold: [0, .15, .3, .5, .7]
      });
      recipeSteps.forEach(step => stepObserver.observe(step));
      window.addEventListener('scroll', queueRecipeUpdate, { passive: true });
      window.addEventListener('resize', queueRecipeUpdate, { passive: true });
    }
    activateRecipe(recipeChapters[0]);
    if (recipeChapters[0].querySelector('.recipe-step')) activateRecipeStep(recipeChapters[0].querySelector('.recipe-step'));
  }

  // The original packet cutout responds subtly to pointer movement and opens product details on click.
  const heroProductButton = document.querySelector('#hero-product-button');
  if (heroProductButton && hasFinePointer && !reducedMotion) {
    heroProductButton.addEventListener('pointermove', event => {
      const rect = heroProductButton.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      heroProductButton.style.transform = `perspective(1100px) rotateX(${(-dy * 2.8).toFixed(2)}deg) rotateY(${(dx * 3.6).toFixed(2)}deg) translateY(-3px)`;
    }, { passive: true });
    heroProductButton.addEventListener('pointerleave', () => { heroProductButton.style.transform = ''; });
  }
  heroProductButton?.addEventListener('click', () => document.querySelector('#product')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }));

  // Wholesale enquiry opens WhatsApp with entered details; no data is stored on the site.
  const wholesaleForm = document.querySelector('#wholesale-form');
  wholesaleForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!wholesaleForm.reportValidity()) return;
    const form = new FormData(wholesaleForm);
    const message = [
      'Hello Shanti Spices, I would like to make a business enquiry.',
      `Name: ${form.get('name')}`,
      `Business: ${form.get('business')}`,
      `City: ${form.get('city')}`,
      `Phone: ${form.get('phone')}`,
      `Enquiry type: ${form.get('type')}`,
      form.get('message') ? `Additional details: ${form.get('message')}` : ''
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Active navigation state and compact header.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const observedSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    observedSections.forEach(section => sectionObserver.observe(section));
  }

  // Magnetic buttons and a soft cursor aura are enabled only for fine pointers.
  const cursorAura = document.querySelector('.cursor-aura');
  if (hasFinePointer && !reducedMotion) {
    let pointerX = -300, pointerY = -300, cursorFrame = 0;
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      body.classList.add('pointer-active');
      if (!cursorFrame) cursorFrame = requestAnimationFrame(() => {
        if (cursorAura) cursorAura.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        cursorFrame = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => body.classList.remove('pointer-active'));
    document.querySelectorAll('[data-magnetic]').forEach(element => {
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate3d(${dx * .08}px, ${dy * .10}px, 0)`;
      });
      element.addEventListener('pointerleave', () => { element.style.transform = ''; });
    });
  }

  // Motion system. GSAP enhances the page; a native fallback below keeps content visible.
  const useGsap = !reducedMotion && window.gsap && window.ScrollTrigger;
  if (useGsap) {
    gsap.registerPlugin(ScrollTrigger);
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .to('.page-loader', { duration: .78, opacity: 0, onComplete: hideLoader }, 0)
      .fromTo('.site-header', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: .75 }, .12)
      .fromTo('.hero-eyebrow', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .65 }, .28)
      .fromTo('.hero-title span, .hero-title em', { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .95, stagger: .13 }, .38)
      .fromTo('.hero-lead, .hero-actions, .hero-note', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .12 }, .78)
      .fromTo('.hero-visual', { y: 34, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: 1.15 }, .48)
      .fromTo('.hero-scroll-cue', { opacity: 0 }, { opacity: 1, duration: .5 }, 1.15);

    gsap.utils.toArray('.reveal').forEach(element => {
      gsap.fromTo(element, { y: 32, opacity: 0 }, {
        y: 0, opacity: 1, duration: .9, ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', end: 'top 58%', toggleActions: 'play none none reverse' }
      });
    });
    // The background ambience moves gently between the existing ivory, sage and muted earth palette.
    gsap.to('.ambient-sage', { opacity: .72, ease: 'none', scrollTrigger: { trigger: '#product', start: 'top bottom', end: 'bottom top', scrub: 1.1 } });
    gsap.to('.ambient-earth', { opacity: .72, ease: 'none', scrollTrigger: { trigger: '#ingredients', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
    gsap.to('.ambient-deep', { opacity: .64, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: 1.25 } });
    gsap.to('.hero-visual', { y: -48, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .9 } });
    gsap.to('.product-photo', { y: -24, ease: 'none', scrollTrigger: { trigger: '#product', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.to('.story-year', { rotate: 8, ease: 'none', scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.utils.toArray('.recipe-chapter').forEach(chapter => {
      gsap.fromTo(chapter.querySelectorAll('.recipe-step'), { y: 20, opacity: .42 }, {
        y: 0, opacity: 1, stagger: .08, duration: .65, ease: 'power2.out',
        scrollTrigger: { trigger: chapter, start: 'top 78%', end: 'top 35%', scrub: .65 }
      });
    });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (progressBar) progressBar.style.width = `${self.progress * 100}%`;
        header?.classList.toggle('is-compact', self.scroll() > 30);
      }
    });
    ScrollTrigger.refresh();
  } else {
    hideLoader();
    document.querySelectorAll('.hero-copy > *, .hero-visual, [data-reveal]').forEach(element => {
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
    const updateScroll = () => {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      if (progressBar) progressBar.style.width = `${(window.scrollY / max) * 100}%`;
      header?.classList.toggle('is-compact', window.scrollY > 30);
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'none'; revealObserver.unobserve(entry.target); }
      }), { threshold: .12 });
      document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    } else {
      document.querySelectorAll('.reveal').forEach(element => { element.style.opacity = '1'; element.style.transform = 'none'; });
    }
  }
})();
