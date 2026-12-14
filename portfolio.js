const navbarToggle = document.querySelector('#navbarToggle');
const navbarContent = document.querySelector('#navbarContent');
const themeToggle = document.querySelector('#themeToggle');
const navLogo = document.querySelector('#navLogo');
const navLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');
const navSections = [...navLinks]
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

/* ---- THEME + LOGO SWAP ---- */
function setTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-mode', isLight);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.innerHTML = isLight
      ? '<i class="bi bi-moon-fill"></i><span>Dark</span>'
      : '<i class="bi bi-sun-fill"></i><span>Light</span>';
  }

  // Swap the navbar logo based on theme
  if (navLogo) {
    const nextSrc = isLight ? navLogo.dataset.logoLight : navLogo.dataset.logoDark;
    if (nextSrc && navLogo.getAttribute('src') !== nextSrc) {
      navLogo.setAttribute('src', nextSrc);
    }
    // If we go back to dark, remove the "light logo missing" fallback class
    if (!isLight) {
      navLogo.classList.remove('logo-swap-failed');
    }
  }

  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
}

setTheme(localStorage.getItem('portfolio-theme') || 'dark');

themeToggle?.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
  setTheme(nextTheme);
});

/* ---- MOBILE NAV TOGGLE ---- */
function closeNavbarMenu() {
  navbarContent?.classList.remove('is-open');
  navbarToggle?.setAttribute('aria-expanded', 'false');
}

navbarToggle?.addEventListener('click', () => {
  const isOpen = navbarContent.classList.toggle('is-open');
  navbarToggle.setAttribute('aria-expanded', String(isOpen));
});

/* ---- ACTIVE LINK HIGHLIGHT ---- */
function setActiveNav(sectionId) {
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('active', isActive);
    link.toggleAttribute('aria-current', isActive);
  });
}

function updateActiveNavOnScroll() {
  const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
  const activationLine = navbarHeight + 1;
  let currentSectionId = navSections[0]?.id;

  navSections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop <= activationLine) {
      currentSectionId = section.id;
    }
  });

  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    currentSectionId = navSections[navSections.length - 1]?.id;
  }

  if (currentSectionId) {
    setActiveNav(currentSectionId);
  }
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const sectionId = link.getAttribute('href').slice(1);
    setActiveNav(sectionId);
    closeNavbarMenu();
  });
});

document.querySelector('#hireMeBtn')?.addEventListener('click', closeNavbarMenu);

updateActiveNavOnScroll();
window.addEventListener('scroll', updateActiveNavOnScroll);
window.addEventListener('resize', () => {
  updateActiveNavOnScroll();
  if (window.innerWidth >= 992) {
    closeNavbarMenu();
  }
});

/* ---- FLOATING ICON DELAYS ---- */
const icons = document.querySelectorAll(".floating-icon");

icons.forEach((icon, index) => {
  icon.style.animationDelay = `${index * 0.5}s`;
});

/* ---- RESUME CARD GLOW ---- */
const cards = document.querySelectorAll(".resume-card");

cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
    radial-gradient(circle at ${x}px ${y}px,
    rgba(139,92,246,0.25),
    rgba(11,0,23,1) 45%)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "#0b0017";
  });
});

/* ---- TIMELINE CARD GLOW ---- */
const cardss = document.querySelectorAll(".timeline-card");

cardss.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(circle at ${x}px ${y}px,
      rgba(99,102,241,0.35),
      rgba(15,15,35,0.95) 45%)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "rgba(255,255,255,0.06)";
  });
});

/* ---- BACKGROUND VIDEOS (if any) ---- */
document.querySelectorAll('.video-bg video').forEach(video => {
  video.play().catch(e => console.log("Autoplay blocked, but hover works"));
});

/* ---- SWIPER SLIDER ---- */
document.addEventListener('DOMContentLoaded', function () {
  const swiper = new Swiper('.skill-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
      1200: { slidesPerView: 4 }
    }
  });
});

/* ---- FADE-UP: PROFILE SECTION ---- */
document.addEventListener("DOMContentLoaded", function() {
  const elements = document.querySelectorAll('.luxury-profile .profile-image-wrapper, .luxury-profile .profile-content');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach(el => observer.observe(el));
});

/* ---- FADE-UP: CONTACT SECTION ---- */
const fadeElements = document.querySelectorAll('#contact .fade-up, #contact .contact-card-dark, #contact .social-links-dark');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});