(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
})();

// Mobile menu toggle
(function initMobileMenu() {
  const navToggle  = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!navToggle || !mobileMenu) return;

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      mobileMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
})();


// Language switcher using Google Translate widget
(function initLanguageSwitcher() {

  function triggerGoogleTranslate(lang) {
    const select = document.querySelector('.goog-te-combo');
    if (!select) { setTimeout(() => triggerGoogleTranslate(lang), 500); return; }
    select.value = lang;
    select.dispatchEvent(new Event('change'));
  }

  function setLanguage(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    try { localStorage.setItem('preferredLang', lang); } catch (e) {}

    if (lang === 'en') {
      const googCookie = document.cookie.match(/googtrans=([^;]+)/);
      if (googCookie) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + location.hostname + ';';
        location.reload();
      }
    } else {
      triggerGoogleTranslate(lang);
    }
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  try {
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang && savedLang !== 'en') setTimeout(() => setLanguage(savedLang), 800);
  } catch (e) {}

})();

// Scroll animations using Intersection Observer
(function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');
  if (!fadeElements.length || !('IntersectionObserver' in window)) {
    fadeElements.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  fadeElements.forEach(el => observer.observe(el));
})();


// Contact form handling
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  if (!form) return;

  function validateField(field) {
    const isValid = field.checkValidity() && field.value.trim() !== '';
    field.classList.toggle('error', !isValid);
    return isValid;
  }

  function showSuccess() {
    form.style.display = 'none';
    successMsg.style.display = 'block';
    successMsg.focus();
  }

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => field.classList.remove('error'));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const requiredFields = form.querySelectorAll('[required]');
    let isFormValid = true;
    requiredFields.forEach(field => { if (!validateField(field)) isFormValid = false; });
    if (!isFormValid) return;

    const formData = {
      name:    document.getElementById('name').value.trim(),
      email:   document.getElementById('email').value.trim(),
      reason:  document.getElementById('reason').value,
      message: document.getElementById('message').value.trim()
    };

    const submitBtn     = form.querySelector('button[type="submit"]');
    const originalText  = submitBtn.querySelector('span').textContent;
    submitBtn.disabled  = true;
    submitBtn.querySelector('span').textContent = 'Sending…';

    try {
      const response = await fetch('/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(formData)
      });
      const result = await response.json();
      if (result.success) {
        showSuccess();
      } else {
        throw new Error(result.error || 'Unknown error');
      }
    } catch (error) {
      console.error('Form error:', error);
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = originalText;
      alert('There was an error sending your message. Please try again.');
    }
  });
})();

// YouTube API video cards
(function initYouTubeVideos() {
  const grid    = document.getElementById('videosGrid');
  const loading = document.getElementById('videosLoading');
  const errorEl = document.getElementById('videosError');

  if (!grid) return; // Only run on pages with a videos section

  function createVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.setAttribute('data-youtube', video.id);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Play: ${video.title}`);

    card.innerHTML = `
      <div class="video-card-thumb">
        <img
          src="${video.thumbnail}"
          alt="${video.title}"
          loading="lazy"
          onerror="this.src='https://img.youtube.com/vi/${video.id}/hqdefault.jpg'"
        />
        <div class="video-card-overlay">
          <div class="play-btn" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
      <div class="video-card-info">
        <h3 class="video-card-title">${video.title}</h3>
        <span class="video-card-date">${video.published}</span>
      </div>
    `;

    card.addEventListener('click',   () => openLightbox(video.id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openLightbox(video.id);
    });

    return card;
  }
  async function loadVideos() {
    try {
      const response = await fetch('/api/youtube');
      const data     = await response.json();

      if (loading) loading.style.display = 'none';

      if (!data.videos || data.videos.length === 0) {
        // Hide the whole section if no videos configured yet
        const section = document.getElementById('videos');
        if (section) section.style.display = 'none';
        return;
      }

      data.videos.forEach(video => grid.appendChild(createVideoCard(video)));

    } catch (err) {
      console.error('YouTube fetch error:', err);
      if (loading) loading.style.display = 'none';
      if (errorEl) errorEl.style.display = 'block';
    }
  }

  loadVideos();
})();

// Open YouTube video in a new tab (lightbox can be added later)
function openLightbox(videoId) {
  window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
}

// Static gallery video items
document.querySelectorAll('.gallery-item--video').forEach(item => {
  item.addEventListener('click', () => {
    const videoId = item.dataset.youtube;
    if (videoId) openLightbox(videoId);
  });
});