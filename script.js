/* ==========================================================================
   SAKSHI CHAUDHARI — PERSONAL DEVELOPER PORTFOLIO
   Vanilla JavaScript (No Frameworks)
   ========================================================================== */

/**
 * CENTRAL CONFIGURATION
 * Edit the empty string values below to activate your real links.
 * Empty values remain safe placeholders and show a helpful notification
 * instead of navigating to a fake or broken URL.
 */
const PORTFOLIO_CONFIG = {
  resumePath: 'assets/Sakshi_Chaudhari_Resume.pdf',
  resumeAvailable: false, // Set to true after adding assets/Sakshi_Chaudhari_Resume.pdf

  socials: {
    github: 'https://github.com/sakshi28-git',
    linkedin: 'https://www.linkedin.com/in/sakshi-chaudhari-80a13636a/',
    email: 'sakshichaudhari0109@gmail.com',
  },

  projects: {
    eduguide: {
      github: '', // Example: 'https://github.com/your-username/eduguide'
      demo: '',   // Example: 'https://eduguide-demo.example.com'
    },
    fashion: {
      github: '',
      demo: '',
    },
  },

  certifications: {
    infosysPythonHacking: '', // Optional: URL to your Infosys Springboard certificate
  },

  typingRoles: [
    'Computer Engineering Student',
    'Aspiring AI/ML Engineer',
    'Python Developer',
    'Web Developer',
  ],
};

/* --------------------------------------------------------------------------
   1. TOAST NOTIFICATION HELPER
   -------------------------------------------------------------------------- */
function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;

  // Keep at most 2 visible toasts for a clean UI
  while (region.children.length >= 2) {
    region.removeChild(region.firstElementChild);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <svg class="icon icon-blue" viewBox="0 0 24 24" aria-hidden="true" style="margin-top:2px">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
    <span></span>
  `;
  toast.querySelector('span').textContent = message;
  region.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 240);
  }, 4200);
}

/* --------------------------------------------------------------------------
   2. DYNAMIC COPYRIGHT YEAR
   -------------------------------------------------------------------------- */
function initCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   3. MOBILE NAVIGATION & STICKY HEADER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function setMenuState(isOpen) {
    if (!toggle || !menu) return;
    toggle.classList.toggle('is-open', isOpen);
    menu.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const currentlyOpen = menu.classList.contains('is-open');
      setMenuState(!currentlyOpen);
    });

    // Close menu when clicking a link
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenuState(false);
        toggle.focus();
      }
    });

    // Close menu when clicking outside header
    document.addEventListener('click', (event) => {
      if (menu.classList.contains('is-open') && header && !header.contains(event.target)) {
        setMenuState(false);
      }
    });
  }

  // Sticky header border / shadow on scroll + back-to-top button visibility
  const backToTop = document.getElementById('back-to-top');
  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active navigation state using IntersectionObserver
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const activeMap = new Map();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          activeMap.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId = null;
        let bestRatio = 0;
        activeMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            const isMatch = href === `#${bestId}`;
            link.classList.toggle('active', isMatch);
            if (isMatch) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    sections.forEach((section) => {
      // Only observe sections represented in the top navbar
      if (document.querySelector(`.nav-link[href="#${section.id}"]`)) {
        sectionObserver.observe(section);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. HERO TYPING EFFECT
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  const roles = PORTFOLIO_CONFIG.typingRoles;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || roles.length === 0) {
    target.textContent = roles[0] || '';
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 75;

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 360;
    }

    window.setTimeout(tick, delay);
  }

  // Wait briefly before beginning deletion cycle for smooth first impression
  window.setTimeout(tick, 1800);
}

/* --------------------------------------------------------------------------
   5. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (items.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. SAFE CONFIGURABLE LINKS (Socials, Projects, Certifications)
   -------------------------------------------------------------------------- */
function isValidExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function initSocialLinks() {
  document.querySelectorAll('[data-social]').forEach((anchor) => {
    const key = anchor.dataset.social;
    const rawValue = (PORTFOLIO_CONFIG.socials[key] || '').trim();

    if (key === 'email') {
      if (rawValue) {
        anchor.setAttribute('href', `mailto:${rawValue}`);
        if (anchor.classList.contains('contact-card-value')) {
          anchor.textContent = rawValue;
        }
      } else {
        anchor.addEventListener('click', (event) => {
          event.preventDefault();
          showToast('Email placeholder: add your real email in PORTFOLIO_CONFIG.socials.email inside js/script.js.');
        });
      }
      return;
    }

    if (isValidExternalUrl(rawValue)) {
      anchor.setAttribute('href', rawValue);
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
      anchor.setAttribute('aria-label', `${key.charAt(0).toUpperCase() + key.slice(1)} profile`);
      anchor.setAttribute('title', `${key.charAt(0).toUpperCase() + key.slice(1)}`);
      if (anchor.classList.contains('contact-card-value')) {
        anchor.textContent = rawValue.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
      }
    } else {
      anchor.addEventListener('click', (event) => {
        event.preventDefault();
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        showToast(`${label} URL is not configured yet. Add your link in PORTFOLIO_CONFIG.socials.${key} inside js/script.js.`);
      });
    }
  });
}

function initProjectLinks() {
  document.querySelectorAll('[data-project-link]').forEach((anchor) => {
    const [projectKey, linkType] = (anchor.dataset.projectLink || '').split('.');
    const url = PORTFOLIO_CONFIG.projects[projectKey]?.[linkType] || '';
    const readableType = linkType === 'demo' ? 'Live Demo' : 'GitHub repository';

    if (isValidExternalUrl(url)) {
      anchor.setAttribute('href', url.trim());
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    } else {
      anchor.addEventListener('click', (event) => {
        event.preventDefault();
        showToast(`No ${readableType} URL added yet. Update PORTFOLIO_CONFIG.projects.${projectKey}.${linkType} in js/script.js.`);
      });
    }
  });
}

function initCertificationLinks() {
  document.querySelectorAll('[data-cert-link]').forEach((anchor) => {
    const key = anchor.dataset.certLink;
    const url = PORTFOLIO_CONFIG.certifications[key] || '';

    if (isValidExternalUrl(url)) {
      anchor.setAttribute('href', url.trim());
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    } else {
      anchor.addEventListener('click', (event) => {
        event.preventDefault();
        showToast('Certificate link placeholder: add your URL in PORTFOLIO_CONFIG.certifications inside js/script.js.');
      });
    }
  });
}

/* --------------------------------------------------------------------------
   7. RESUME AVAILABILITY HANDLING (Avoids Broken Downloads & 404 Errors)
   -------------------------------------------------------------------------- */
function initResumeDownload() {
  const path = PORTFOLIO_CONFIG.resumePath;
  const resumeExists = Boolean(PORTFOLIO_CONFIG.resumeAvailable);
  const buttons = document.querySelectorAll('[data-resume-action]');
  const statusEl = document.getElementById('resume-status');
  const helperEl = document.getElementById('resume-helper');

  if (resumeExists) {
    buttons.forEach((btn) => {
      btn.setAttribute('href', path);
      btn.setAttribute('download', 'Sakshi_Chaudhari_Resume.pdf');
    });
    if (statusEl) {
      statusEl.classList.add('is-ready');
      statusEl.innerHTML = 'Resume file ready: <code>assets/Sakshi_Chaudhari_Resume.pdf</code>';
    }
    if (helperEl) {
      helperEl.textContent = 'PDF available for download';
    }
  } else {
    if (statusEl) {
      statusEl.classList.add('is-missing');
      statusEl.innerHTML = 'Placeholder active — add your PDF at <code>assets/Sakshi_Chaudhari_Resume.pdf</code> to enable download.';
    }
    if (helperEl) {
      helperEl.textContent = 'File not added yet';
    }
    buttons.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        showToast('Resume file not found yet. Place your PDF at assets/Sakshi_Chaudhari_Resume.pdf to enable direct download.');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   8. CONTACT FORM VALIDATION (Frontend Only — No Fake Submission)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name'),
      validate(val) {
        if (!val) return 'Please enter your name.';
        if (val.length < 2) return 'Name must be at least 2 characters long.';
        return '';
      },
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email'),
      validate(val) {
        if (!val) return 'Please enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) return 'Please enter a valid email address.';
        return '';
      },
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('error-subject'),
      validate(val) {
        if (!val) return 'Please enter a subject.';
        if (val.length < 3) return 'Subject must be at least 3 characters long.';
        return '';
      },
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message'),
      validate(val) {
        if (!val) return 'Please write a message.';
        if (val.length < 10) return 'Message must be at least 10 characters long.';
        return '';
      },
    },
  };

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input || !field.error) return true;
    const value = field.input.value.trim();
    const errorMsg = field.validate(value);

    field.error.textContent = errorMsg;
    field.input.setAttribute('aria-invalid', String(Boolean(errorMsg)));
    return !errorMsg;
  }

  // Real-time validation once user starts correcting
  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;
    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let isValid = true;
    let firstInvalid = null;

    Object.keys(fields).forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });

    feedback.hidden = false;

    if (!isValid) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = 'Please fix the highlighted fields before continuing.';
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Explicitly do NOT pretend the message was sent
    feedback.className = 'form-feedback is-validated';
    feedback.textContent =
      'All fields passed frontend validation! However, no message was sent because this form is not yet connected to a backend or email service (such as Formspree, EmailJS, or a Node.js API).';
  });
}

/* --------------------------------------------------------------------------
   9. PROJECT SCREENSHOT SWITCHERS
   -------------------------------------------------------------------------- */
function initProjectScreenshotSwitchers() {
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const slides = gallery.querySelectorAll('.project-screenshot[data-slide]');
    const buttons = gallery.querySelectorAll('.switcher-btn[data-slide-target]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.slideTarget;

        slides.forEach((slide) => {
          slide.classList.toggle('is-active', slide.dataset.slide === target);
        });

        buttons.forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle('is-active', isActive);
          other.setAttribute('aria-selected', String(isActive));
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   10. INITIALIZE APPLICATION
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initCopyrightYear();
  initNavigation();
  initTypingEffect();
  initScrollReveal();
  initSocialLinks();
  initProjectLinks();
  initProjectScreenshotSwitchers();
  initCertificationLinks();
  initResumeDownload();
  initContactForm();
});
