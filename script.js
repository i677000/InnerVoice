const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const modal = document.querySelector('[data-modal]');
const modalCloseButtons = modal.querySelectorAll('[data-close-modal]');
const openModalButton = document.querySelector('[data-action="open-modal"]');
const accordionTriggers = document.querySelectorAll('.accordion__trigger');
const yearElement = document.getElementById('year');
const carousel = document.querySelector('.story-carousel');
const carouselControls = document.querySelectorAll('.control-btn');

function updateTheme(isDark) {
  if (isDark) {
    body.setAttribute('data-theme', 'dark');
  } else {
    body.removeAttribute('data-theme');
  }
  window.localStorage.setItem('inner-voice-theme', isDark ? 'dark' : 'light');
}

function detectPreferredTheme() {
  const savedTheme = window.localStorage.getItem('inner-voice-theme');
  if (savedTheme) {
    return savedTheme === 'dark';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function toggleModal(show) {
  modal.toggleAttribute('hidden', !show);
  if (show) {
    modal.querySelector('.btn--primary').focus();
  } else {
    openModalButton.focus();
  }
}

function initAccordion() {
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      content.hidden = isExpanded;
    });
  });
}

function initCarousel() {
  let currentIndex = 0;
  const items = Array.from(carousel.children);

  function updateCarousel() {
    items.forEach((item, index) => {
      item.style.opacity = index === currentIndex ? '1' : '0.5';
      item.style.transform = index === currentIndex ? 'scale(1.03)' : 'scale(1)';
    });
    carousel.scrollTo({
      left: items[currentIndex].offsetLeft - 16,
      behavior: 'smooth',
    });
  }

  carouselControls.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.direction === 'next') {
        currentIndex = (currentIndex + 1) % items.length;
      } else {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
      }
      updateCarousel();
    });
  });

  updateCarousel();
}

function init() {
  updateTheme(detectPreferredTheme());

  themeToggle?.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') !== 'dark';
    updateTheme(isDark);
  });

  openModalButton?.addEventListener('click', () => toggleModal(true));

  modalCloseButtons.forEach((button) => {
    button.addEventListener('click', () => toggleModal(false));
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      toggleModal(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hasAttribute('hidden')) {
      toggleModal(false);
    }
  });

  initAccordion();
  initCarousel();

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', init);
