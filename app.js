const registeredAttendees = (typeof window !== 'undefined' && window.RECAL_DATA && window.RECAL_DATA.registeredAttendees) ? window.RECAL_DATA.registeredAttendees : [];
const chapterOfficeMembers = (typeof window !== 'undefined' && window.RECAL_DATA && window.RECAL_DATA.chapterOfficeMembers) ? window.RECAL_DATA.chapterOfficeMembers : [];

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
});

// Toast Helper
function showToast(message) {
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
  setupAttendeesSection();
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

      <p style="font-style: italic; color: #4a4634; border-left: 3px solid var(--red); padding-left: 12px; margin: 0 0 16px 0;">
        "${story.quote}"
      </p>

      ${story.linkedin ? `
        <a href="${story.linkedin}" target="_blank" rel="noopener" class="btn btn-ghost" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px; border-color: #0a66c2; color: #0a66c2; margin-bottom: 12px;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.46 1.46 0 1 0 0 2.92 1.46 1.46 0 0 0 0-2.92z"/></svg>
          Connect on LinkedIn Profile
        </a>
      ` : ''}

      <a href="https://docs.google.com/forms/d/1KJfDBrYEYG8kIx08cXtCIjT6leWImEtrncqH2d901q4/preview" target="_blank" rel="noopener" class="btn btn-red" style="width: 100%; text-align: center;">Register for iNITTiate 2026 →</a>
    `;
  }

  if (modal) modal.classList.add('active');
}

// REGISTERED ATTENDEES SECTION SETUP
function setupAttendeesSection() {
  const gridContainer = document.getElementById('registered-attendees-grid');
  const searchInput = document.getElementById('attendee-search-input');
  const clearBtn = document.getElementById('attendee-search-clear');
  const resetBtn = document.getElementById('reset-attendee-search-btn');
  const emptyState = document.getElementById('attendees-empty-state');
  const countBadgeNum = document.getElementById('attendees-count-num');
  const navBadgeNum = document.getElementById('nav-attendees-badge');
  const decadeChips = document.querySelectorAll('#decade-filter-chips .chip');

  if (!gridContainer) return;

  let currentDecade = 'all';
  let currentQuery = '';

  // Update navbar total count
  if (navBadgeNum) {
    navBadgeNum.textContent = `${registeredAttendees.length}+`;
  }

  function render() {
    const query = currentQuery.toLowerCase().trim();
    
    const filtered = registeredAttendees.filter(item => {
      const matchDecade = currentDecade === 'all' || item.decade === currentDecade;
      const matchQuery = !query || 
        item.name.toLowerCase().includes(query) ||
        (item.role && item.role.toLowerCase().includes(query)) ||
        (item.batch && item.batch.includes(query)) ||
        (item.dept && item.dept.toLowerCase().includes(query)) ||
        (item.degree && item.degree.toLowerCase().includes(query)) ||
        (item.quote && item.quote.toLowerCase().includes(query));
      
      return matchDecade && matchQuery;
    });

    if (countBadgeNum) {
      countBadgeNum.textContent = `${filtered.length}`;
    }

    if (filtered.length === 0) {
      gridContainer.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
    } else {
      gridContainer.style.display = 'grid';
      if (emptyState) emptyState.style.display = 'none';

      gridContainer.innerHTML = filtered.map(item => {
        const initials = item.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        const avatarImg = item.image ? `<img src="${item.image}" alt="${item.name}" class="attendee-avatar-img" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'avatar-initials\\'>${initials}</div>';" />` : `<div class="avatar-initials">${initials}</div>`;
        const linkedinHref = item.linkedin || `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(item.name + ' NIT Trichy')}`;
        
        return `
          <div class="attendee-card" data-id="${item.id}">
            <div class="attendee-card-top">
              <div class="attendee-avatar-box">
                ${avatarImg}
              </div>
              <span class="attendee-badge">${item.badge || 'CONFIRMED ATTENDEE'}</span>
            </div>

            <div class="attendee-card-body">
              <h3 class="attendee-name">${item.name}</h3>
              <div class="attendee-sub">${item.degree || 'B.Tech'} · Class of ${item.batch}</div>
              <div class="attendee-role">${item.role || 'Alumni'}</div>
              ${item.quote ? `<p class="attendee-quote">"${item.quote}"</p>` : ''}
            </div>

            <div class="attendee-card-footer">
              <a href="${linkedinHref}" target="_blank" rel="noopener" class="attendee-linkedin-link" onclick="event.stopPropagation();" title="Connect with ${item.name} on LinkedIn">
                <svg class="linkedin-svg" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.46 1.46 0 1 0 0 2.92 1.46 1.46 0 0 0 0-2.92z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
              <button class="attendee-card-details-btn" onclick="openStoryModal('${item.id}')">View Details</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Initial render
  render();

  // Search input listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      if (clearBtn) {
        clearBtn.style.display = currentQuery ? 'block' : 'none';
      }
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentQuery = '';
      clearBtn.style.display = 'none';
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentQuery = '';
      currentDecade = 'all';
      if (clearBtn) clearBtn.style.display = 'none';
      decadeChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-decade') === 'all'));
      render();
    });
  }

  // Decade chips listeners
  decadeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      decadeChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentDecade = chip.getAttribute('data-decade') || 'all';
      render();
    });
  });
}


