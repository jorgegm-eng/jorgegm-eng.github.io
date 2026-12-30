(function () {
  const translations = {
    es: {
      'meta-title': 'Jorge González Muñoz — Software Engineer & Product Engineer',
      'nav-projects': 'Proyectos',
      'nav-about': 'Sobre mí',
      'nav-timeline': 'Trayectoria',
      'nav-stack': 'Stack',
      'nav-contact': 'Contacto',
      'hero-status': 'Disponible · Almería / Remoto',
      'hero-role': 'Software Engineer · Product Engineer & AI',
      'hero-intro':
        'Construyo productos digitales full-stack con arquitectura limpia, interfaces cuidadas y sistemas de IA aplicados a problemas reales: desde plataformas B2B event-driven y analítica en tiempo real hasta automatización en producción.',
      'hero-cta-projects': 'Ver proyectos',
      'hero-cta-cv': 'Descargar CV',
      'card-location': '@jorgegm-eng · Almería, ES',
      'card-focus-title': 'Enfoque actual',
      'card-focus-1': 'Máster en Ing. Informática (Web/Móvil) — UAL',
      'card-focus-2': 'Product Engineer & AI — Evolve',
      'card-focus-3': 'Becario de Ing. del Software — UAL (IoT / LoRa)',
      'card-metric-repos': 'Repos públicos',
      'card-metric-focus': 'Full-Stack & IA',
      'card-metric-lang': 'Inglés B1',

      'projects-eyebrow': 'REPOSITORIOS PÚBLICOS EN GITHUB',
      'projects-title': 'Proyectos seleccionados',
      'projects-subtitle':
        'Plataformas event-driven con IA, PWAs mobile-first y repositorios de ingeniería publicados en mi perfil de GitHub.',
      'proj-signalops-kicker': 'DESTACADO · B2B EVENT-DRIVEN + IA',
      'proj-signalops-desc':
        'Plataforma B2B event-driven de operaciones e incidentes con IA. Combina Hybrid RAG con PostgreSQL pgvector + RRF, agentes de triaje con Human-in-the-Loop, observabilidad SSE en tiempo real y orquestación bidireccional con n8n.',
      'proj-signalops-meta': 'SSE · Human-in-the-Loop · BullMQ',
      'proj-vexly-kicker': 'DESTACADO · PWA MOBILE-FIRST + IA',
      'proj-vexly-desc':
        'PWA mobile-first de aprendizaje con IA que transforma temarios en PDF en planes de estudio adaptativos, flashcards, quizzes, preguntas cortas evaluadas en lote por IA, resúmenes planificados, calendario y rachas diarias.',
      'proj-vexly-meta': 'PWA · Estudio adaptativo · Vercel',
      'proj-demo': 'Demo en vivo',
      'proj-summoner-desc':
        'API de analítica de partidas de League of Legends diseñada en C# / .NET con Clean Architecture (API, Application, Domain, Infrastructure) y despliegue contenerizado con Docker Compose.',
      'proj-sgapp-desc':
        'Aplicación web en PHP conectada a MySQL para la gestión y consulta de catálogo de clientes, con despliegue continuo y demo pública en Vercel.',
      'proj-pris1-desc':
        'Proyecto universitario de Ingeniería del Software (PRIS1) en la Universidad de Almería enfocado en análisis de requisitos, diseño arquitectónico y desarrollo colaborativo.',
      'proj-tests-desc':
        'Colección de ejercicios y suites de pruebas automatizadas en Java (INSO 23/24) orientadas a verificación de calidad, pruebas unitarias y fiabilidad de software.',
      'projects-more': 'Ver todos los repositorios en GitHub',

      'about-eyebrow': 'PERFIL',
      'about-title': 'Sobre mí',
      'about-p1':
        'Como Ingeniero Informático por la Universidad de Almería, entiendo el desarrollo de software no solo como líneas de código, sino como la construcción de herramientas útiles, eficientes y alineadas con las necesidades reales del usuario.',
      'about-p2':
        'Tras trabajar en empresas de producto como Trainingym (.NET / Angular) y desarrollar plataformas de monitorización en tiempo real e IoT en la UAL, actualmente profundizo en ingeniería web/móvil avanzada junto con el programa de Product Engineer & AI en Evolve. Busco situarme en la intersección entre ingeniería de software, experiencia de usuario y automatización mediante IA.',
      'about-languages': 'Idiomas',
      'about-lang-es': 'Español',
      'about-lang-es-level': 'Nativo',
      'about-lang-en': 'Inglés',
      'about-lang-en-level': 'Intermedio (B1)',
      'about-strengths': 'Fortalezas clave',
      'about-s1': 'Resolución de problemas',
      'about-s2': 'Orientación a producto',
      'about-s3': 'Trabajo en equipo',
      'about-s4': 'Adaptabilidad',
      'about-s5': 'Comunicación técnica',
      'about-s6': 'Aprendizaje continuo',

      'timeline-eyebrow': 'RECORRIDO',
      'timeline-title': 'Trayectoria',
      'timeline-exp-heading': 'Experiencia',
      'exp-ual-date': 'Jun 2026 – Actualidad',
      'exp-ual-role': 'Becario de Ingeniería del Software · Almería',
      'exp-ual-b1':
        'Desarrollo Full-Stack de plataforma web para la monitorización en tiempo real del suministro de agua y presión del campus.',
      'exp-ual-b2':
        'Dashboards interactivos con gráficas dinámicas (Chart.js) y mapas geolocalizados (Leaflet) para análisis histórico y predicciones.',
      'exp-ual-b3':
        'Despliegue de redes LoRa (IoT) y optimización de bases de datos relacionales para centralizar telemetría de sensores.',
      'exp-tg-date': 'Mar 2026 – Abr 2026',
      'exp-tg-role': 'Prácticas como Desarrollador Full-Stack · Almería',
      'exp-tg-b1':
        'Desarrollo Full-Stack de funcionalidades y arquitectura de datos con APIs en .NET / C# e integración de vistas en Angular.',
      'exp-tg-b2':
        'Resolución de bugs, refactorización y optimización de flujos de webhooks, login, asistencia y ediciones múltiples.',
      'exp-tg-b3':
        'Trabajo en equipo Agile con Jira, Git, Azure DevOps, Pull Requests y despliegues en sandbox mediante CI/CD.',

      'timeline-edu-heading': 'Educación',
      'edu-evolve-date': 'Oct 2026 – Actualidad',
      'edu-evolve-desc': 'Product Engineer & AI · Madrid — Producto digital, agentes y sistemas de IA en producción.',
      'edu-master-date': 'Sep 2026 – Actualidad',
      'edu-master-desc': 'Máster en Ingeniería Informática — Desarrollo de aplicaciones Web y Móvil.',
      'edu-degree-date': 'Sep 2022 – Jun 2026',
      'edu-degree-desc': 'Grado en Ingeniería Informática.',

      'stack-eyebrow': 'ECOSISTEMA',
      'stack-title': 'Stack técnico',
      'stack-subtitle':
        'Lenguajes, frameworks, bases de datos y herramientas con las que diseño, construyo y despliego soluciones de punta a punta.',
      'stack-cat-1': 'Lenguajes',
      'stack-cat-2': 'Backend & APIs',
      'stack-cat-3': 'Frontend & Móvil',
      'stack-cat-4': 'Bases de Datos',
      'stack-cat-5': 'Cloud, DevOps & Automatización',
      'stack-cat-6': 'IA & Analítica',

      'contact-eyebrow': 'CONTACTO',
      'contact-title': '¿Hablamos sobre ingeniería, producto o IA?',
      'contact-subtitle':
        'Abierto a oportunidades en ingeniería de software, desarrollo full-stack y producto con IA en remoto o Almería.',
      'contact-cv-es': 'Descargar CV (ES)',
      'contact-cv-en': 'Download CV (EN)',
      'footer-copy': '© 2026 Jorge González Muñoz · Almería, España',
      'footer-role': 'Software Engineer & Product Engineer'
    },
    en: {
      'meta-title': 'Jorge González Muñoz — Software Engineer & Product Engineer',
      'nav-projects': 'Projects',
      'nav-about': 'About',
      'nav-timeline': 'Experience',
      'nav-stack': 'Stack',
      'nav-contact': 'Contact',
      'hero-status': 'Available · Almería / Remote',
      'hero-role': 'Software Engineer · Product Engineer & AI',
      'hero-intro':
        'I build full-stack digital products with clean architecture, refined interfaces, and practical AI systems: from event-driven B2B platforms and real-time analytics to production-ready automation.',
      'hero-cta-projects': 'View projects',
      'hero-cta-cv': 'Download CV',
      'card-location': '@jorgegm-eng · Almería, Spain',
      'card-focus-title': 'Current focus',
      'card-focus-1': 'M.Sc. Computer Engineering (Web/Mobile) — UAL',
      'card-focus-2': 'Product Engineer & AI — Evolve',
      'card-focus-3': 'Software Engineering Fellow — UAL (IoT / LoRa)',
      'card-metric-repos': 'Public repos',
      'card-metric-focus': 'Full-Stack & AI',
      'card-metric-lang': 'English B1',

      'projects-eyebrow': 'PUBLIC GITHUB REPOSITORIES',
      'projects-title': 'Selected projects',
      'projects-subtitle':
        'Event-driven AI platforms, mobile-first PWAs, and software engineering repositories published on my GitHub profile.',
      'proj-signalops-kicker': 'FEATURED · B2B EVENT-DRIVEN + AI',
      'proj-signalops-desc':
        'Event-driven B2B AI operations & incident command center combining Hybrid RAG (PostgreSQL pgvector + RRF), guarded triage agents with Human-in-the-Loop approvals, real-time SSE observability, and bidirectional n8n orchestration.',
      'proj-signalops-meta': 'SSE · Human-in-the-Loop · BullMQ',
      'proj-vexly-kicker': 'FEATURED · MOBILE-FIRST PWA + AI',
      'proj-vexly-desc':
        'Mobile-first AI learning PWA that converts PDF study material into adaptive study plans, flashcards, quizzes, batch AI-graded short answers, scheduled summaries, interactive calendar, and daily streaks.',
      'proj-vexly-meta': 'PWA · Adaptive learning · Vercel',
      'proj-demo': 'Live demo',
      'proj-summoner-desc':
        'League of Legends match analytics backend API built with C# / .NET following Clean Architecture (API, Application, Domain, Infrastructure) and containerized via Docker Compose.',
      'proj-sgapp-desc':
        'PHP web application connected to MySQL for managing and browsing a customer catalog, with continuous deployment and a live public demo on Vercel.',
      'proj-pris1-desc':
        'University of Almería software engineering project (PRIS1) focused on requirements analysis, architectural modeling, and collaborative development.',
      'proj-tests-desc':
        'Collection of Java software testing exercises and automated test suites (INSO 23/24) centered on quality assurance, unit testing, and code reliability.',
      'projects-more': 'Browse all repositories on GitHub',

      'about-eyebrow': 'PROFILE',
      'about-title': 'About me',
      'about-p1':
        'As a Computer Engineer from the University of Almería, I view software development not merely as lines of code, but as building useful, efficient tools aligned with real user needs.',
      'about-p2':
        'After shipping full-stack product features at Trainingym (.NET / Angular) and building real-time IoT monitoring platforms at UAL, I am currently deepening my expertise in advanced web/mobile development alongside the Product Engineer & AI program at Evolve. My goal is to work at the intersection of software engineering, user experience, and AI-powered automation.',
      'about-languages': 'Languages',
      'about-lang-es': 'Spanish',
      'about-lang-es-level': 'Native',
      'about-lang-en': 'English',
      'about-lang-en-level': 'Intermediate (B1)',
      'about-strengths': 'Core strengths',
      'about-s1': 'Problem Solving',
      'about-s2': 'Product Mindset',
      'about-s3': 'Teamwork',
      'about-s4': 'Adaptability',
      'about-s5': 'Technical Communication',
      'about-s6': 'Continuous Learning',

      'timeline-eyebrow': 'BACKGROUND',
      'timeline-title': 'Experience & Education',
      'timeline-exp-heading': 'Experience',
      'exp-ual-date': 'Jun 2026 – Present',
      'exp-ual-role': 'Software Engineering Fellow · Almería',
      'exp-ual-b1':
        'Full-Stack development of a web platform for real-time monitoring of campus water supply and network pressure.',
      'exp-ual-b2':
        'Built interactive dashboards with dynamic charts (Chart.js) and geolocated maps (Leaflet) for historical consumption and forecasts.',
      'exp-ual-b3':
        'Deployed LoRa (IoT) sensor networks and optimized relational database pipelines for accurate centralized telemetry.',
      'exp-tg-date': 'Mar 2026 – Apr 2026',
      'exp-tg-role': 'Full-Stack Developer Intern · Almería',
      'exp-tg-b1':
        'Full-Stack development of product features, business logic, and database architecture using .NET / C# APIs and Angular views.',
      'exp-tg-b2':
        'Resolved production bugs and refactored data flows across webhooks, authentication, attendance tracking, and bulk editing.',
      'exp-tg-b3':
        'Collaborated in an Agile team with Jira, Git, Azure DevOps, Pull Request reviews, and sandbox CI/CD deployments.',

      'timeline-edu-heading': 'Education',
      'edu-evolve-date': 'Oct 2026 – Present',
      'edu-evolve-desc': 'Product Engineer & AI Program · Madrid — Digital product engineering, agents, and production AI systems.',
      'edu-master-date': 'Sep 2026 – Present',
      'edu-master-desc': 'M.Sc. in Computer Engineering — Web & Mobile Application Development.',
      'edu-degree-date': 'Sep 2022 – Jun 2026',
      'edu-degree-desc': 'B.Sc. in Computer Engineering.',

      'stack-eyebrow': 'ECOSYSTEM',
      'stack-title': 'Technical stack',
      'stack-subtitle':
        'Languages, frameworks, databases, and automation tools I use to architect, build, and ship production software end to end.',
      'stack-cat-1': 'Languages',
      'stack-cat-2': 'Backend & APIs',
      'stack-cat-3': 'Frontend & Mobile',
      'stack-cat-4': 'Databases',
      'stack-cat-5': 'Cloud, DevOps & Automation',
      'stack-cat-6': 'AI & Analytics',

      'contact-eyebrow': 'CONTACT',
      'contact-title': "Let's talk engineering, product, or AI",
      'contact-subtitle':
        'Open to software engineering, full-stack, and AI product opportunities — remote or based in Almería.',
      'contact-cv-es': 'Download CV (ES)',
      'contact-cv-en': 'Download CV (EN)',
      'footer-copy': '© 2026 Jorge González Muñoz · Almería, Spain',
      'footer-role': 'Software Engineer & Product Engineer'
    }
  };

  const cvPaths = {
    es: './assets/CV_Jorge_Gonzalez_Munoz_ES.pdf',
    en: './assets/CV_Jorge_Gonzalez_Munoz_EN.pdf'
  };

  const btnEs = document.getElementById('lang-es');
  const btnEn = document.getElementById('lang-en');
  const dynamicCvLinks = document.querySelectorAll('[data-cv-dynamic]');

  function setLang(lang) {
    const safeLang = lang === 'en' ? 'en' : 'es';
    const dict = translations[safeLang];
    document.documentElement.lang = safeLang;
    document.title = dict['meta-title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    dynamicCvLinks.forEach((link) => {
      link.setAttribute('href', cvPaths[safeLang]);
    });

    if (btnEs && btnEn) {
      const activeClasses = ['bg-surface-container-highest', 'text-on-surface'];
      const inactiveClasses = ['text-on-surface-variant'];

      if (safeLang === 'es') {
        btnEs.classList.add(...activeClasses);
        btnEs.classList.remove(...inactiveClasses);
        btnEs.setAttribute('aria-pressed', 'true');
        btnEn.classList.remove(...activeClasses);
        btnEn.classList.add(...inactiveClasses);
        btnEn.setAttribute('aria-pressed', 'false');
      } else {
        btnEn.classList.add(...activeClasses);
        btnEn.classList.remove(...inactiveClasses);
        btnEn.setAttribute('aria-pressed', 'true');
        btnEs.classList.remove(...activeClasses);
        btnEs.classList.add(...inactiveClasses);
        btnEs.setAttribute('aria-pressed', 'false');
      }
    }

    try {
      localStorage.setItem('jgm_lang', safeLang);
    } catch (_) {
      // Ignore storage errors in private mode
    }
  }

  if (btnEs) btnEs.addEventListener('click', () => setLang('es'));
  if (btnEn) btnEn.addEventListener('click', () => setLang('en'));

  // Restore saved language preference (default ES)
  let initialLang = 'es';
  try {
    const saved = localStorage.getItem('jgm_lang');
    if (saved === 'en' || saved === 'es') initialLang = saved;
  } catch (_) {}
  setLang(initialLang);

  // Mobile navigation drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileIcon = document.getElementById('mobile-menu-icon');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
      if (mobileIcon) mobileIcon.textContent = isHidden ? 'menu' : 'close';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
        if (mobileIcon) mobileIcon.textContent = 'menu';
      });
    });
  }

  // Subtle specular glass sheen tracking on interactive cards
  document.querySelectorAll('.glass-panel-interactive').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // Scroll reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav section highlighting
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
