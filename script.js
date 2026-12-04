/* ═══════════════════════════════════════════
   Portfolio — Interactive Script
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Cursor Glow ── */
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  } else if (glow) {
    glow.style.display = 'none';
  }

  /* ── Navbar Scroll ── */
  const nav = document.getElementById('nav');
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav__link');

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);

    // Active link highlight
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Body Scroll Lock Helper ── */
  const toggle = document.getElementById('navToggle');
  const linksWrap = document.getElementById('navLinks');

  function syncBodyScroll() {
    const menuOpen = linksWrap && linksWrap.classList.contains('open');
    const certOpen = modal && modal.classList.contains('active');
    const projOpen = projectModal && projectModal.classList.contains('active');
    document.body.style.overflow = (menuOpen || certOpen || projOpen) ? 'hidden' : '';
  }

  /* ── Mobile Menu ── */
  function setMenuOpen(open) {
    if (!toggle || !linksWrap) return;
    if (nav) nav.classList.toggle('menu-open', open);
    linksWrap.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
    syncBodyScroll();
  }

  if (toggle && linksWrap) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      setMenuOpen(!linksWrap.classList.contains('open'));
    });
    linksWrap.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && linksWrap.classList.contains('open')) {
        setMenuOpen(false);
      }
    }, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && linksWrap.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  /* ── Scroll Reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      }),
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  /* ── Counter Animation ── */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '+';
      let current = 0;
      const step = Math.max(1, Math.floor(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current + suffix;
      }, 30);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ── Contact Form ── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('.btn--primary');
      const origHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
      btn.style.pointerEvents = 'none';
      setTimeout(() => {
        btn.innerHTML = origHTML;
        btn.style.pointerEvents = '';
        form.reset();
      }, 2500);
    });
  }

  /* ── Smooth Anchor Scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ── Typing Effect for Hero Role ── */
  const roleEl = document.querySelector('.hero__role');
  if (roleEl) {
    const roles = ['BSIT Student · Web Developer', 'A Developer in Training', 'PHP & JavaScript Enthusiast', 'Building the Future with Code'];
    let roleIdx = 0, charIdx = 0, deleting = false;
    const type = () => {
      const current = roles[roleIdx];
      roleEl.textContent = current.substring(0, charIdx) || '\u00A0';
      if (!deleting) {
        charIdx++;
        if (charIdx > current.length) { deleting = true; setTimeout(type, 1800); return; }
      } else {
        charIdx--;
        if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; }
      }
      setTimeout(type, deleting ? 35 : 70);
    };
    setTimeout(type, 1200);
  }

  /* ── Certificate Filtering ── */
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      certCards.forEach(card => {
        if (card._filterTimer) clearTimeout(card._filterTimer);
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card._filterTimer = setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          card._filterTimer = setTimeout(() => {
            card.classList.add('hidden');
          }, 250);
        }
      });
    });
  });

  /* ── Certificate Data & Lightbox Modal ── */
  const certificates = [
    {
      title: "Introduction to AI Literacy and Responsible Use",
      issuer: "Mapúa University × CHED (Handog ng Pangulo Caravan)",
      date: "15 September 2026",
      id: "LM5JOJRNJ0PB0",
      badge: "Micro-Credential",
      badgeClass: "cert-badge--ai",
      img: "assets/images/certificate/ai-literacy.png",
      reflection: "This training broadened my perspective on integrating AI into development ethically—emphasizing algorithmic responsibility, data integrity, and respecting user privacy in modern intelligent systems."
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy & DICT-ITU DTC Initiative",
      date: "14 September 2026",
      id: "a6ecea28-58ee-40d0-963e-7292305ddf54",
      badge: "Cisco Verified",
      badgeClass: "cert-badge--cisco",
      img: "assets/images/certificate/cybersecurity.png",
      reflection: "Gained crucial foundations in cyber defense, threat analysis, and secure coding practices—reinforcing that security is a non-negotiable requirement across every layer of web application design."
    },
    {
      title: "Digital Awareness",
      issuer: "Cisco Networking Academy & DICT-ITU DTC Initiative",
      date: "14 September 2026",
      id: "63715151-3800-4ad8-b1ec-d9297bee953f",
      badge: "Cisco Verified",
      badgeClass: "cert-badge--cisco",
      img: "assets/images/certificate/digital-awareness.png",
      reflection: "Enhanced my digital literacy and workplace collaboration skills, deepening my appreciation for cyber hygiene, internet safety standards, and responsible communication as an IT professional."
    },
    {
      title: "Computer Hardware Basics",
      issuer: "Cisco Networking Academy & DICT-ITU DTC Initiative",
      date: "13 September 2026",
      id: "4f02aaf2-307e-4c5c-a670-554d27d69809",
      badge: "Cisco Verified",
      badgeClass: "cert-badge--cisco",
      img: "assets/images/certificate/hardware-basics.png",
      reflection: "Solidified my core understanding of computer architecture and diagnostics, giving me a strong physical-layer foundation to better troubleshoot and optimize software-hardware interactions."
    },
    {
      title: "Soft Skills Seminar",
      issuer: "J.H. Cerilles State College — School of Computing Studies",
      date: "25 September 2026",
      id: "",
      badge: "Seminar",
      badgeClass: "cert-badge--seminar",
      img: "assets/images/certificate/soft-skills-seminar.jpg",
      reflection: "Strengthened my interpersonal communication, adaptability, and collaborative mindset—reinforcing that strong soft skills are just as essential as technical expertise in IT."
    },
    {
      title: "Building Your IT Career: Cloud Computing & Microsoft Technologies",
      issuer: "J.H. Cerilles State College — School of Computing Studies",
      date: "13 October 2026",
      id: "",
      badge: "Seminar",
      badgeClass: "cert-badge--seminar",
      img: "assets/images/certificate/building-it-career.jpg",
      reflection: "Gained valuable industry perspective on cloud computing career paths, Microsoft Azure technologies, and how targeted certifications can accelerate growth in the IT field."
    },
    {
      title: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      date: "04 December 2026",
      id: "a6fb7c4b-5f05-425b-9d1f-48c10939d73f",
      badge: "Cisco Verified",
      badgeClass: "cert-badge--cisco",
      img: "assets/images/certificate/data-science.jpg",
      reflection: "Built a solid foundation in data analysis and data-driven thinking—helping me turn raw information into actionable insights for modern web and software systems."
    }
  ];

  let currentCertIdx = 0;
  const modal = document.getElementById('certModal');
  const modalBackdrop = document.getElementById('certModalBackdrop');
  const modalClose = document.getElementById('certModalClose');
  const modalImg = document.getElementById('certModalImg');
  const modalTitle = document.getElementById('certModalTitle');
  const modalMeta = document.getElementById('certModalMeta');
  const modalBadge = document.getElementById('certModalBadge');
  const modalId = document.getElementById('certModalId');
  const modalLink = document.getElementById('certModalLink');
  const modalReflectionText = document.getElementById('certModalReflectionText');
  const prevBtn = document.getElementById('certPrevBtn');
  const nextBtn = document.getElementById('certNextBtn');

  function renderCertModal(index) {
    currentCertIdx = (index + certificates.length) % certificates.length;
    const cert = certificates[currentCertIdx];
    if (!cert) return;

    modalImg.src = cert.img;
    modalImg.alt = cert.title;
    modalTitle.textContent = cert.title;
    modalMeta.textContent = `${cert.issuer} · ${cert.date}`;
    modalBadge.textContent = cert.badge;
    if (cert.id) {
      modalId.style.display = '';
      modalId.querySelector('span').textContent = cert.id;
    } else {
      modalId.style.display = 'none';
    }
    modalLink.href = cert.img;
    if (modalReflectionText) {
      modalReflectionText.textContent = `"${cert.reflection}"`;
    }
  }

  function openModal(index) {
    renderCertModal(index);
    if (modal) {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      syncBodyScroll();
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      syncBodyScroll();
    }
  }

  window.openCertModal = openModal;
  window.closeCertModal = closeModal;

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderCertModal(currentCertIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderCertModal(currentCertIdx + 1));

  // Keyboard navigation for modal
  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderCertModal(currentCertIdx - 1);
    if (e.key === 'ArrowRight') renderCertModal(currentCertIdx + 1);
  });

  /* ── Copy Credential ID ── */
  const toast = document.getElementById('copyToast');
  let toastTimer = null;

  window.copyCertId = function (text, btn) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
    } else {
      const tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }

    if (btn) {
      const origHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check" style="color:var(--accent-2)"></i>';
      setTimeout(() => { btn.innerHTML = origHTML; }, 2000);
    }

    if (toast) {
      toast.classList.add('show');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }
  };

  /* ── Project Showcase Modal ── */
  const projects = [
    {
      title: "Student Violation Alert System",
      category: "Web Application",
      desc: "A violation management system with role-based access, real-time alerts, student tracking, and comprehensive reporting dashboards.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      slides: [
        { img: "assets/images/project-1.png", label: "Dashboard & Violation Tracking" }
      ]
    },
    {
      title: "Online Store Platform",
      category: "E-Commerce",
      desc: "A collection of responsive e-commerce storefronts featuring product catalogs, category browsing, cart management, and tailored UI themes.",
      tech: ["PHP", "MySQL", "CSS3", "AJAX"],
      slides: [
        { img: "assets/images/projects/shopsphere.jpg", label: "ShopSphere — Celestial Luxury Marketplace" },
        { img: "assets/images/projects/buzzbuy.jpg", label: "BuzzBuy — Modern Lifestyle & Gradient Storefront" },
        { img: "assets/images/projects/clickcart.png", label: "ClickCart — Pastel Fashion Storefront" },
        { img: "assets/images/projects/prelab-boutique.jpg", label: "Pre-lab Boutique — Dark Minimalist Store" },
        { img: "assets/images/projects/thriftify.jpg", label: "Thriftify — Multi-Category Thrift Store" }
      ]
    },
    {
      title: "Developer Portfolio",
      category: "Personal",
      desc: "This very portfolio — a sleek, animated single-page site built with vanilla HTML, CSS, and JavaScript with modern design patterns.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive"],
      slides: [
        { img: "assets/images/profile.png", label: "Portfolio Hero & Profile" }
      ]
    }
  ];

  let currentProjectIdx = 0;
  let currentSlideIdx = 0;
  const projectModal = document.getElementById('projectModal');
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalImg = document.getElementById('projectModalImg');
  const projectModalThumbs = document.getElementById('projectModalThumbs');
  const projectModalCategory = document.getElementById('projectModalCategory');
  const projectModalCounter = document.getElementById('projectModalCounter');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalSlideTitle = document.getElementById('projectModalSlideTitle');
  const projectModalDesc = document.getElementById('projectModalDesc');
  const projectModalTech = document.getElementById('projectModalTech');
  const projectModalLink = document.getElementById('projectModalLink');
  const projectPrevBtn = document.getElementById('projectPrevBtn');
  const projectNextBtn = document.getElementById('projectNextBtn');

  function renderProjectSlide(slideIndex) {
    const project = projects[currentProjectIdx];
    if (!project) return;

    const slides = project.slides;
    currentSlideIdx = (slideIndex + slides.length) % slides.length;
    const slide = slides[currentSlideIdx];

    projectModalImg.src = slide.img;
    projectModalImg.alt = `${project.title} - ${slide.label}`;
    projectModalCategory.textContent = project.category;
    projectModalTitle.textContent = project.title;
    projectModalSlideTitle.textContent = slide.label;
    projectModalDesc.textContent = project.desc;
    projectModalLink.href = slide.img;

    const showNav = slides.length > 1;
    projectPrevBtn.style.display = showNav ? '' : 'none';
    projectNextBtn.style.display = showNav ? '' : 'none';
    projectModalThumbs.style.display = showNav ? 'flex' : 'none';
    projectModalCounter.style.display = showNav ? '' : 'none';
    if (showNav) {
      projectModalCounter.querySelector('span').textContent = `${currentSlideIdx + 1} / ${slides.length}`;
    }

    projectModalTech.innerHTML = project.tech.map(t => `<span>${t}</span>`).join('');
    projectModalThumbs.innerHTML = slides.map((s, idx) => `
      <button class="project-modal__thumb ${idx === currentSlideIdx ? 'active' : ''}" type="button" onclick="setProjectSlide(${idx})" title="${s.label}">
        <img src="${s.img}" alt="${s.label}">
      </button>
    `).join('');
  }

  window.setProjectSlide = function (slideIndex) {
    renderProjectSlide(slideIndex);
  };

  /* ── Touch Swipe Helper for Modals ── */
  function attachModalSwipe(modalEl, onPrev, onNext) {
    if (!modalEl) return;
    let startX = 0;
    let startY = 0;
    modalEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    modalEl.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx > 0) onPrev();
        else onNext();
      }
    }, { passive: true });
  }

  attachModalSwipe(modal, () => renderCertModal(currentCertIdx - 1), () => renderCertModal(currentCertIdx + 1));

  window.openProjectModal = function (projectIdx) {
    currentProjectIdx = projectIdx;
    renderProjectSlide(0);
    if (projectModal) {
      projectModal.classList.add('active');
      projectModal.setAttribute('aria-hidden', 'false');
      syncBodyScroll();
    }
  };

  function closeProjectModal() {
    if (projectModal) {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
      syncBodyScroll();
    }
  }

  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);
  if (projectModalBackdrop) projectModalBackdrop.addEventListener('click', closeProjectModal);
  if (projectPrevBtn) projectPrevBtn.addEventListener('click', () => renderProjectSlide(currentSlideIdx - 1));
  if (projectNextBtn) projectNextBtn.addEventListener('click', () => renderProjectSlide(currentSlideIdx + 1));
  attachModalSwipe(projectModal, () => renderProjectSlide(currentSlideIdx - 1), () => renderProjectSlide(currentSlideIdx + 1));

  document.addEventListener('keydown', (e) => {
    if (!projectModal || !projectModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') renderProjectSlide(currentSlideIdx - 1);
    if (e.key === 'ArrowRight') renderProjectSlide(currentSlideIdx + 1);
  });
});
