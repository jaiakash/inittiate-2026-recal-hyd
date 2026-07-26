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

// Render Alumni Spotlights
function renderSpotlights() {
  const container = document.getElementById('spotlights-grid');
  if (!container) return;
  
  container.innerHTML = alumniSpotlights.map(story => `
    <div class="icard">
      <div class="avatar" style="margin-bottom: 14px; width: 48px; height: 48px; background: var(--navy); color: #fff; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: var(--serif); font-weight: 600;">
        ${story.initials}
      </div>
      <span class="eyebrow" style="font-size: 0.68rem; margin-bottom: 6px;">${story.batch}</span>
      <h3>${story.tagline}</h3>
      <p style="margin: 6px 0 14px; font-weight: 600; color: var(--navy);">${story.name}</p>
      <p>${story.role}</p>
      <a href="#" class="read-more" data-story-id="${story.id}">Read full story →</a>
    </div>
  `).join('');

  container.querySelectorAll('.read-more').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const storyId = link.getAttribute('data-story-id');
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

// Story Reader Modal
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
      <div style="background: var(--bg); border: 1px solid var(--hair); border-radius: 12px; padding: 20px; margin-bottom: 16px;">
        <span class="eyebrow" style="color: var(--red); font-size: 0.72rem;">${story.tagline}</span>
        <h3 style="color: var(--navy); margin-top: 4px;">${story.role}</h3>
      </div>
      <p style="font-size: 1.05rem; line-height: 1.7; color: var(--ink);">${story.story}</p>
    `;
  }

  if (modal) modal.classList.add('active');
}
