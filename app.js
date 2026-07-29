import { registeredAttendees, chapterOfficeMembers } from './data.js';

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
});

// Toast Helper
export function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// Setup Global Event Listeners
function setupEventListeners() {
  // Mobile Nav Drawer Toggle
  const toggleBtn = document.getElementById('nav-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');

  const openDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (mobileOverlay) mobileOverlay.style.display = 'block';
  };
  const closeDrawer = () => {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (mobileOverlay) mobileOverlay.style.display = 'none';
  };

  if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

  // Close Modals on Overlay / Close Click
  document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        closeAllModals();
      }
    });
  });

  setupPosterGallery();
}

function setupPosterGallery() {
  const posterCards = document.querySelectorAll('#main-posters-grid .poster-card');
  const lightboxModal = document.getElementById('poster-lightbox');
  const lightboxClose = document.getElementById('poster-modal-close');
  const lightboxImg = document.getElementById('poster-modal-img');

  // Carousel Prev / Next Buttons
  const carouselGrid = document.getElementById('main-posters-grid');
  const prevBtn = document.getElementById('carousel-prev-btn');
  const nextBtn = document.getElementById('carousel-next-btn');

  if (carouselGrid && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      carouselGrid.scrollBy({ left: -carouselGrid.clientWidth, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      carouselGrid.scrollBy({ left: carouselGrid.clientWidth, behavior: 'smooth' });
    });
  }

  // View Full Image button + card click opens lightbox
  posterCards.forEach(card => {
    const openLightbox = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      const imgSrc = card.getAttribute('data-img');
      if (lightboxImg && imgSrc) {
        lightboxImg.src = imgSrc;
      }
      if (lightboxModal) {
        lightboxModal.classList.add('active');
      }
    };

    const viewBtn = card.querySelector('.view-full-btn');
    if (viewBtn) {
      viewBtn.addEventListener('click', openLightbox);
    }

    card.addEventListener('click', openLightbox);
  });

  // Close Lightbox Modal
  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      lightboxModal.classList.remove('active');
    });
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('poster-lightbox-content') || e.target.classList.contains('poster-lightbox-img-wrap')) {
        lightboxModal.classList.remove('active');
      }
    });
  }
}

// Modal Handlers
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
}

// Poster Lightbox Modal
function openStoryModal(storyId) {
  closeAllModals();
  const story = registeredAttendees.find(s => s.id === storyId);
  if (!story) return;

  const modal = document.getElementById('story-modal');
  const title = document.getElementById('story-modal-title');
  const body = document.getElementById('story-modal-body');

  if (title) title.textContent = `${story.name} (Class of ${story.batch})`;
  if (body) {
    const posterImg = story.image || 'images/inittiate_logo.png';
    body.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="${posterImg}" alt="${story.name} Full Poster" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; border: 1px solid var(--hair); background: #000;" onerror="this.onerror=null; this.src='images/inittiate_logo.png';" />
      </div>

      <div style="background: var(--bg); border: 1px solid var(--hair); border-radius: 12px; padding: 20px; margin-bottom: 16px;">
        <span class="eyebrow" style="color: var(--red); font-size: 0.72rem;">${story.badge || 'CONFIRMED ATTENDEE'}</span>
        <h3 style="color: var(--navy); margin-top: 4px;">${story.name} — ${story.role}</h3>
        <p style="color: var(--gold); font-weight: 600; font-size: 0.88rem; margin-top: 4px;">${story.degree} · Class of ${story.batch}</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
        <div style="background: var(--paper); border: 1px solid var(--hair); border-radius: 8px; padding: 12px;">
          <span style="font-size: 0.68rem; font-weight: 700; color: var(--gold); text-transform: uppercase; letter-spacing: 0.12em; display: block;">Brings to the table</span>
          <b style="color: var(--navy); font-size: 0.95rem;">${story.bringsToTable}</b>
        </div>
        <div style="background: var(--paper); border: 1px solid var(--hair); border-radius: 8px; padding: 12px;">
          <span style="font-size: 0.68rem; font-weight: 700; color: var(--gold); text-transform: uppercase; letter-spacing: 0.12em; display: block;">Hoping to find</span>
          <b style="color: var(--navy); font-size: 0.95rem;">${story.hopingToFind}</b>
        </div>
      </div>

      <p style="font-style: italic; color: #4a4634; border-left: 3px solid var(--red); padding-left: 12px; margin: 0;">
        "${story.quote}"
      </p>

      <a href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview" target="_blank" rel="noopener" class="btn btn-red" style="width: 100%; margin-top: 20px; text-align: center;">Register for iNITTiate 2026 →</a>
    `;
  }

  if (modal) modal.classList.add('active');
}

