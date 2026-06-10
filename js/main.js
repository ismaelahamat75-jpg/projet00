document.addEventListener('DOMContentLoaded', () => {

  // --- STICKY HEADER ---
  const header = document.querySelector('.header');
  const handleScrollHeader = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Trigger initially

  // --- MOBILE NAV MENU TOGGLE ---
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- SCROLLSPY (ACTIVE LINK HIGHLIGHTING) ---
  const sections = document.querySelectorAll('section[id]');
  const handleScrollSpy = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (targetLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetLink.classList.add('active');
        } else {
          targetLink.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', handleScrollSpy);
  handleScrollSpy(); // Trigger initially

  // --- REVEAL ON SCROLL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, no need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- TEAM INTERACTIVE TABS ---
  const teamTabs = document.querySelectorAll('.team-tab-item');
  const teamHighlightTitle = document.querySelector('.team-highlight-title');
  const teamHighlightDesc = document.querySelector('.team-highlight-desc');

  const tabDetails = {
    digital: {
      title: "Pôle Digital & Communication",
      desc: "Créer une présence de marque impactante, piloter des stratégies de communication créatives et positionner nos projets au cœur des conversations d'aujourd'hui."
    },
    business: {
      title: "Pôle Commerce & Développement",
      desc: "Analyser les marchés, concevoir des modèles d'affaires résilients, structurer les offres commerciales et accompagner nos clients vers des performances tangibles."
    },
    technologie: {
      title: "Pôle Technologie & Développement",
      desc: "Développer des architectures logicielles robustes, concevoir des solutions web et mobiles intuitives et intégrer les meilleures innovations techniques du marché."
    },
    projets: {
      title: "Pôle Management de Projets",
      desc: "Piloter l'exécution, coordonner les expertises multidisciplinaires et transformer les feuilles de route ambitieuses en livrables d'excellence opérationnelle."
    }
  };

  teamTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs
      teamTabs.forEach(t => t.classList.remove('active'));
      // Add active to current tab
      tab.classList.add('active');

      // Update highlight panel details with animation
      const specialty = tab.getAttribute('data-specialty');
      if (specialty && tabDetails[specialty]) {
        // Fade out transition
        teamHighlightTitle.style.opacity = '0';
        teamHighlightDesc.style.opacity = '0';
        teamHighlightTitle.style.transform = 'translateY(10px)';
        teamHighlightDesc.style.transform = 'translateY(10px)';

        setTimeout(() => {
          teamHighlightTitle.textContent = tabDetails[specialty].title;
          teamHighlightDesc.textContent = tabDetails[specialty].desc;

          // Fade in back
          teamHighlightTitle.style.opacity = '1';
          teamHighlightDesc.style.opacity = '1';
          teamHighlightTitle.style.transform = 'translateY(0)';
          teamHighlightDesc.style.transform = 'translateY(0)';
        }, 250);
      }
    });
  });

  // Quick setup for transitions on highlight details
  if (teamHighlightTitle && teamHighlightDesc) {
    teamHighlightTitle.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    teamHighlightDesc.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  }

  // --- CONTACT FORM SUBMISSION WITH SIMULATION ---
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Basic local validation
      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
      }

      // Simulate API post
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="animate-spin" style="width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2;" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor"></path>
        </svg>
        Envoi en cours...
      `;

      // CSS for spin if not already defined (adding quick keyframe)
      const styleTag = document.createElement('style');
      styleTag.innerHTML = `
        .animate-spin { animation: spin-loading 1s linear infinite; }
        @keyframes spin-loading { 100% { transform: rotate(360deg); } }
      `;
      document.head.appendChild(styleTag);

      setTimeout(() => {
        // Hide form, show success message
        contactForm.style.display = 'none';
        formSuccess.style.display = 'flex';

        // Set user name in success message if needed
        const userNameSpan = document.getElementById('successUserName');
        if (userNameSpan) {
          userNameSpan.textContent = nameInput.value.trim();
        }
      }, 1500);
    });
  }

  // --- DYNAMIC GLASS EFFECT INSIDE CARDS (MOUSE GLOW) ---
  const glassCards = document.querySelectorAll('.glass-card, .service-card');
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set custom properties for local background position
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // Adding quick mouse light CSS glow to document
  const glowStyle = document.createElement('style');
  glowStyle.innerHTML = `
    .glass-card, .service-card {
      position: relative;
    }
    .glass-card::before, .service-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      background: radial-gradient(
        400px circle at var(--mouse-x, 0) var(--mouse-y, 0),
        rgba(56, 189, 248, 0.06),
        transparent 40%
      );
      z-index: 0;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.5s ease;
    }
    .glass-card:hover::before, .service-card:hover::before {
      opacity: 1;
    }
    .glass-card *, .service-card * {
      position: relative;
      z-index: 1;
    }
  `;
  document.head.appendChild(glowStyle);

});
