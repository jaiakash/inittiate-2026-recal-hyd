import { alumniSpotlights } from './data.js';

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderSpotlights();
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

// Render Alumni Spotlights (Faces of the Network)
function renderSpotlights() {
  const container = document.getElementById('spotlights-grid');
  if (!container) return;
  
  container.innerHTML = alumniSpotlights.map(story => `
    <div class="spotlight-card">
      <div class="spotlight-thumb-wrap" data-story-id="${story.id}">
        <img class="spotlight-thumb" src="${story.image}" alt="${story.name} - RECAL Hyderabad Poster" loading="lazy" />
        <span class="spotlight-overlay-icon">🔍 View Poster</span>
      </div>
      
      <div class="spotlight-content">
        <span class="spotlight-badge">${story.badge}</span>
        <h3 class="spotlight-name">${story.name}</h3>
        <div class="spotlight-batch">${story.degree} · ${story.batch}</div>
        <div class="spotlight-role">${story.role}</div>

        <div class="spotlight-box">
          <span class="lbl">Brings to the table</span>
          <b>${story.bringsToTable}</b>
        </div>

        <div class="spotlight-box">
          <span class="lbl">Hoping to find</span>
          <b>${story.hopingToFind}</b>
        </div>

        <div class="spotlight-quote">
          "${story.quote}"
        </div>

        <button class="spotlight-action" data-story-id="${story.id}">
          View Full Poster & Details →
        </button>
      </div>
    </div>
  `).join('');

  // Add click listeners to thumbnail and action button for modal lightbox
  container.querySelectorAll('[data-story-id]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const storyId = el.getAttribute('data-story-id');
      openStoryModal(storyId);
    });
  });
}

// Event Listeners Setup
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

  // Close Modals
  document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        closeAllModals();
      }
    });
  });
}

// Modal Handlers
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
}

// Story Poster Lightbox Modal
function openStoryModal(storyId) {
  closeAllModals();
  const story = alumniSpotlights.find(s => s.id === storyId);
  if (!story) return;

  const modal = document.getElementById('story-modal');
  const title = document.getElementById('story-modal-title');
  const body = document.getElementById('story-modal-body');

  if (title) title.textContent = `${story.name} (${story.batch})`;
  if (body) {
    body.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <img src="${story.image}" alt="${story.name} Full Poster" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; border: 1px solid var(--hair); background: #000;" />
      </div>

      <div style="background: var(--bg); border: 1px solid var(--hair); border-radius: 12px; padding: 20px; margin-bottom: 16px;">
        <span class="eyebrow" style="color: var(--red); font-size: 0.72rem;">${story.badge}</span>
        <h3 style="color: var(--navy); margin-top: 4px;">${story.name} — ${story.role}</h3>
        <p style="color: var(--gold); font-weight: 600; font-size: 0.88rem; margin-top: 4px;">${story.degree} · ${story.batch}</p>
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
