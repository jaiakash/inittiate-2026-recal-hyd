import { registeredAttendees } from './data.js';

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

// Render 3 Random Alumni Profiles on Page Refresh from Full Roster
function renderSpotlights() {
  const container = document.getElementById('spotlights-grid');
  if (!container) return;

  // Shuffle all registered attendees randomly
  const shuffled = [...registeredAttendees].sort(() => 0.5 - Math.random());

  // Select 3 random profiles
  const selectedProfiles = shuffled.slice(0, 3);
  
  container.innerHTML = selectedProfiles.map(profile => renderCardHTML(profile)).join('');

  // Add click listeners for modal lightbox
  container.querySelectorAll('[data-story-id]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const storyId = el.getAttribute('data-story-id');
      openStoryModal(storyId);
    });
  });
}

// Card HTML Template Helper with Dynamic Image & Fallback Handling
function renderCardHTML(profile) {
  const imagePath = profile.image || 'images/inittiate_logo.png';
  return `
    <div class="spotlight-card">
      <div class="spotlight-thumb-wrap" data-story-id="${profile.id}">
        <img class="spotlight-thumb" src="${imagePath}" alt="${profile.name} - RECAL Poster" loading="lazy" onerror="this.onerror=null; this.src='images/inittiate_logo.png';" />
        <span class="spotlight-overlay-icon">🔍 View Poster</span>
      </div>
      
      <div class="spotlight-content">
        <span class="spotlight-badge">${profile.badge || 'ALUMNI SPOTLIGHT'}</span>
        <h3 class="spotlight-name">${profile.name}</h3>
        <div class="spotlight-batch">${profile.degree} · Class of ${profile.batch}</div>
        <div class="spotlight-role">${profile.role}</div>

        <div class="spotlight-box">
          <span class="lbl">Brings to the table</span>
          <b>${profile.bringsToTable}</b>
        </div>

        <div class="spotlight-box">
          <span class="lbl">Hoping to find</span>
          <b>${profile.hopingToFind}</b>
        </div>

        <div class="spotlight-quote">
          "${profile.quote}"
        </div>

        <button class="spotlight-action" data-story-id="${profile.id}">
          View Full Poster & Details →
        </button>
      </div>
    </div>
  `;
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

