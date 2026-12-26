/* ==========================================================================
   APWEBX UI Kit — Documentation Site Script
   Handles: component source code registry, Preview/HTML/CSS tabs,
            copy-to-clipboard with feedback, live search & filter,
            mobile navigation, and color swatch copy.
   ========================================================================== */

const APWEBX_SNIPPETS = {
  'primary-buttons': {
    html: `<button class="apx-btn apx-btn-primary">Get Started</button>
<button class="apx-btn apx-btn-primary apx-btn-pill">
  <i data-lucide="zap"></i> Launch App
</button>
<button class="apx-btn apx-btn-primary apx-btn-soft">Soft Red</button>
<button class="apx-btn apx-btn-primary apx-btn-sm">Small</button>`,
    css: `.apx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 22px;
  font-size: 0.92rem;
  font-weight: 600;
  color: #FFFFFF;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.apx-btn-primary {
  background: #E50914;
  border-color: #E50914;
  box-shadow: 0 4px 18px rgba(229, 9, 20, 0.32);
}
.apx-btn-primary:hover {
  background: #FF2020;
  border-color: #FF2020;
  box-shadow: 0 0 24px rgba(229, 9, 20, 0.35);
  transform: translateY(-2px);
}
.apx-btn-pill { border-radius: 9999px; }`
  },

  'secondary-buttons': {
    html: `<button class="apx-btn apx-btn-secondary">Secondary</button>
<button class="apx-btn apx-btn-outline">Outline</button>
<button class="apx-btn apx-btn-ghost">Ghost Button</button>
<button class="apx-btn apx-btn-secondary" disabled>Disabled</button>`,
    css: `.apx-btn-secondary {
  background: #191919;
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
}
.apx-btn-secondary:hover {
  background: #242424;
  border-color: rgba(255, 255, 255, 0.32);
  transform: translateY(-2px);
}
.apx-btn-outline {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #BDBDBD;
}
.apx-btn-outline:hover {
  border-color: #E50914;
  color: #FFFFFF;
  background: rgba(229, 9, 20, 0.08);
}`
  },

  'gradient-buttons': {
    html: `<button class="apx-btn apx-btn-gradient">
  <i data-lucide="sparkles"></i> Upgrade Pro
</button>
<button class="apx-btn apx-btn-gradient apx-btn-pill apx-btn-lg">
  Explore Components
</button>
<button class="apx-btn apx-btn-gradient-border">Gradient Border</button>`,
    css: `.apx-btn-gradient {
  background: linear-gradient(135deg, #FF2020 0%, #E50914 50%, #8B0000 100%);
  background-size: 200% 200%;
  background-position: 0% 50%;
  border: none;
  box-shadow: 0 6px 24px rgba(229, 9, 20, 0.38);
}
.apx-btn-gradient:hover {
  background-position: 100% 50%;
  box-shadow: 0 0 36px rgba(255, 32, 32, 0.55);
  transform: translateY(-2px);
}`
  },

  'glass-cards': {
    html: `<div class="apx-glass-card">
  <div class="apx-card-icon"><i data-lucide="layers"></i></div>
  <h3 class="apx-card-title">Glassmorphism Surface</h3>
  <p class="apx-card-text">
    Translucent charcoal backdrop with blur, crisp hairline border, and subtle red glow on hover.
  </p>
</div>`,
    css: `.apx-glass-card {
  background: rgba(25, 25, 25, 0.55);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  padding: 24px;
  color: #FFFFFF;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.apx-glass-card:hover {
  border-color: rgba(229, 9, 20, 0.4);
  box-shadow: 0 16px 42px rgba(0, 0, 0, 0.55), 0 0 24px rgba(229, 9, 20, 0.14);
  transform: translateY(-3px);
}`
  },

  'animated-cards': {
    html: `<div class="apx-animated-card">
  <div class="apx-animated-card-inner">
    <div class="apx-card-icon"><i data-lucide="cpu"></i></div>
    <h3 class="apx-card-title">Rotating Glow Border</h3>
    <p class="apx-card-text">
      Pure CSS conic-gradient border animation engineered for zero JavaScript overhead.
    </p>
  </div>
</div>`,
    css: `.apx-animated-card {
  position: relative;
  border-radius: 18px;
  padding: 1px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
}
.apx-animated-card::before {
  content: '';
  position: absolute;
  inset: -60%;
  background: conic-gradient(from 0deg, transparent, #E50914 70deg, #FF2020 110deg, transparent 170deg);
  animation: apx-spin-border 4.5s linear infinite;
}
.apx-animated-card-inner {
  position: relative;
  z-index: 1;
  background: #101010;
  border-radius: 17px;
  padding: 24px;
}
@keyframes apx-spin-border {
  to { transform: rotate(360deg); }
}`
  },

  'navbars': {
    html: `<nav class="apx-navbar" aria-label="Sample Navigation">
  <a href="#" class="apx-navbar-brand">APWEB<span>X</span></a>
  <ul class="apx-navbar-links">
    <li><a href="#" class="active">Home</a></li>
    <li><a href="#">Features</a></li>
    <li><a href="#">Docs</a></li>
    <li><a href="#">Pricing</a></li>
  </ul>
  <a href="#" class="apx-btn apx-btn-primary apx-btn-sm">Sign In</a>
</nav>`,
    css: `.apx-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  background: rgba(16, 16, 16, 0.85);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
}
.apx-navbar-links {
  display: flex;
  align-items: center;
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.apx-navbar-links a {
  color: #BDBDBD;
  text-decoration: none;
  font-size: 0.88rem;
}
.apx-navbar-links a:hover,
.apx-navbar-links a.active { color: #FFFFFF; }`
  },

  'badges': {
    html: `<span class="apx-badge apx-badge-red apx-badge-dot">Live</span>
<span class="apx-badge apx-badge-solid">New v1.0</span>
<span class="apx-badge apx-badge-success">Stable</span>
<span class="apx-badge apx-badge-warning">Beta</span>
<span class="apx-badge apx-badge-neutral">Open Source</span>`,
    css: `.apx-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
  border: 1px solid transparent;
}
.apx-badge-red {
  background: rgba(229, 9, 20, 0.16);
  border-color: rgba(229, 9, 20, 0.4);
  color: #FF6B6B;
}
.apx-badge-solid {
  background: #E50914;
  color: #FFFFFF;
}
.apx-badge-dot::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}`
  },

  'alerts': {
    html: `<div class="apx-alert apx-alert-error" role="alert">
  <i data-lucide="alert-circle"></i>
  <div>
    <span class="apx-alert-title">Deployment Failed</span>
    <span class="apx-alert-desc">Check your build logs and try again.</span>
  </div>
</div>
<div class="apx-alert apx-alert-success" role="status">
  <i data-lucide="check-circle-2"></i>
  <div>
    <span class="apx-alert-title">Published Successfully</span>
    <span class="apx-alert-desc">Your site is live on GitHub Pages.</span>
  </div>
</div>`,
    css: `.apx-alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #191919;
  color: #FFFFFF;
}
.apx-alert-error {
  background: rgba(229, 9, 20, 0.1);
  border-color: rgba(229, 9, 20, 0.4);
}
.apx-alert-success {
  background: rgba(34, 197, 94, 0.1);
  border-color: rgba(34, 197, 94, 0.35);
}`
  },

  'modals': {
    html: `<button class="apx-btn apx-btn-primary" data-apx-modal-open="demo-modal">
  Open Modal Dialog
</button>

<div class="apx-modal-overlay" id="demo-modal" aria-hidden="true">
  <div class="apx-modal" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
    <div class="apx-modal-header">
      <h3 class="apx-modal-title" id="demo-modal-title">Confirm Action</h3>
      <button class="apx-modal-close" data-apx-modal-close aria-label="Close">✕</button>
    </div>
    <div class="apx-modal-body">
      Are you ready to publish this release to your public repository?
    </div>
    <div class="apx-modal-footer">
      <button class="apx-btn apx-btn-secondary apx-btn-sm" data-apx-modal-close>Cancel</button>
      <button class="apx-btn apx-btn-primary apx-btn-sm" data-apx-modal-close>Publish Now</button>
    </div>
  </div>
</div>`,
    css: `.apx-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  visibility: hidden;
  transition: all 0.25s ease;
  z-index: 1200;
}
.apx-modal-overlay.is-open { opacity: 1; visibility: visible; }
.apx-modal {
  max-width: 460px;
  width: 100%;
  background: #101010;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 18px;
  padding: 24px;
}`
  },

  'spinners': {
    html: `<div class="apx-spinner" aria-label="Loading"></div>
<div class="apx-spinner-glow" aria-label="Loading"></div>
<div class="apx-dots-loader" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,
    css: `.apx-spinner {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.12);
  border-top-color: #E50914;
  animation: apx-rotate 0.8s linear infinite;
}
.apx-spinner-glow {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 3px solid rgba(229, 9, 20, 0.18);
  border-top-color: #FF2020;
  box-shadow: 0 0 18px rgba(229, 9, 20, 0.35);
  animation: apx-rotate 0.75s linear infinite;
}
@keyframes apx-rotate { to { transform: rotate(360deg); } }`
  },

  'progress-bars': {
    html: `<div class="apx-progress-wrap">
  <div class="apx-progress-label">
    <span>Build Progress</span>
    <span id="demo-prog-label">75%</span>
  </div>
  <div class="apx-progress">
    <div class="apx-progress-bar is-striped" id="demo-prog-bar" style="width: 75%"></div>
  </div>
</div>`,
    css: `.apx-progress {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  overflow: hidden;
}
.apx-progress-bar {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #8B0000, #E50914, #FF2020);
  box-shadow: 0 0 12px rgba(229, 9, 20, 0.5);
  transition: width 0.5s ease;
}`
  },

  'toggles': {
    html: `<label class="apx-switch">
  <input type="checkbox" checked>
  <span class="apx-switch-track"></span>
  <span>Red Glow Effects</span>
</label>
<label class="apx-switch">
  <input type="checkbox">
  <span class="apx-switch-track"></span>
  <span>Email Alerts</span>
</label>`,
    css: `.apx-switch { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
.apx-switch input { position: absolute; opacity: 0; }
.apx-switch-track {
  position: relative;
  width: 46px;
  height: 25px;
  border-radius: 9999px;
  background: #2A2A2A;
  transition: background 0.25s ease, box-shadow 0.25s ease;
}
.apx-switch-track::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #FFFFFF;
  transition: transform 0.25s ease;
}
.apx-switch input:checked + .apx-switch-track {
  background: #E50914;
  box-shadow: 0 0 14px rgba(229, 9, 20, 0.45);
}
.apx-switch input:checked + .apx-switch-track::after {
  transform: translateX(21px);
}`
  },

  'inputs': {
    html: `<div class="apx-field">
  <label class="apx-label" for="apx-email">Email Address</label>
  <input id="apx-email" type="email" class="apx-input" placeholder="you@apwebx.lk">
  <span class="apx-field-hint">We never share your email address.</span>
</div>
<div class="apx-field">
  <label class="apx-label" for="apx-msg">Project Details</label>
  <textarea id="apx-msg" class="apx-textarea" placeholder="Tell us about your project..."></textarea>
</div>`,
    css: `.apx-input, .apx-textarea {
  width: 100%;
  padding: 11px 14px;
  font-size: 0.92rem;
  color: #FFFFFF;
  background: #121212;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.apx-input:focus, .apx-textarea:focus {
  outline: none;
  border-color: #E50914;
  box-shadow: 0 0 0 3px rgba(229, 9, 20, 0.18);
}`
  },

  'search-bars': {
    html: `<div class="apx-search">
  <i data-lucide="search" class="apx-search-icon"></i>
  <input type="search" class="apx-search-input" placeholder="Search components...">
  <span class="apx-search-kbd">Ctrl K</span>
</div>`,
    css: `.apx-search { position: relative; display: flex; align-items: center; width: 100%; }
.apx-search-icon { position: absolute; left: 14px; width: 17px; color: #7A7A7A; }
.apx-search-input {
  width: 100%;
  padding: 11px 64px 11px 42px;
  color: #FFFFFF;
  background: rgba(25, 25, 25, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 9999px;
}
.apx-search-input:focus {
  outline: none;
  border-color: #E50914;
  box-shadow: 0 0 0 3px rgba(229, 9, 20, 0.18);
}`
  },

  'pricing-cards': {
    html: `<div class="apx-pricing-card is-featured">
  <span class="apx-badge apx-badge-solid apx-pricing-badge">Popular</span>
  <p class="apx-pricing-tier">Pro Studio</p>
  <div class="apx-pricing-price">$29 <span>/ month</span></div>
  <p class="apx-pricing-desc">Everything growing teams need to ship faster.</p>
  <ul class="apx-pricing-features">
    <li><i data-lucide="check"></i> Unlimited UI components</li>
    <li><i data-lucide="check"></i> Commercial license included</li>
    <li><i data-lucide="check"></i> Priority APWEBX support</li>
  </ul>
  <button class="apx-btn apx-btn-gradient apx-btn-block">Choose Pro</button>
</div>`,
    css: `.apx-pricing-card.is-featured {
  background: linear-gradient(180deg, rgba(229, 9, 20, 0.12) 0%, #101010 48%);
  border: 1px solid rgba(229, 9, 20, 0.45);
  border-radius: 18px;
  padding: 28px;
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55), 0 0 28px rgba(229, 9, 20, 0.18);
}`
  },

  'profile-cards': {
    html: `<div class="apx-profile-card">
  <div class="apx-profile-banner"></div>
  <div class="apx-profile-body">
    <div class="apx-profile-avatar">AX</div>
    <h3 class="apx-profile-name">APWEBX Team</h3>
    <p class="apx-profile-role">UI Engineering Studio</p>
    <div class="apx-profile-stats">
      <div class="apx-profile-stat"><strong>20+</strong><span>Components</span></div>
      <div class="apx-profile-stat"><strong>MIT</strong><span>License</span></div>
      <div class="apx-profile-stat"><strong>100%</strong><span>Open</span></div>
    </div>
    <a href="https://apwebx.lk" target="_blank" rel="noopener" class="apx-btn apx-btn-primary apx-btn-sm apx-btn-block">
      Visit Website
    </a>
  </div>
</div>`,
    css: `.apx-profile-card {
  max-width: 320px;
  background: #101010;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  overflow: hidden;
  text-align: center;
}
.apx-profile-banner {
  height: 76px;
  background: linear-gradient(135deg, #8B0000, #E50914 55%, #191919);
}
.apx-profile-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  margin: -36px auto 12px;
  background: #191919;
  border: 3px solid #101010;
  box-shadow: 0 0 0 2px #E50914;
}`
  },

  'tooltips': {
    html: `<div class="apx-tooltip">
  <button class="apx-btn apx-btn-secondary">Hover Top</button>
  <span class="apx-tooltip-content" role="tooltip">Copy snippet to clipboard</span>
</div>
<div class="apx-tooltip apx-tooltip-bottom">
  <button class="apx-btn apx-btn-outline">Hover Bottom</button>
  <span class="apx-tooltip-content" role="tooltip">Built with pure CSS</span>
</div>`,
    css: `.apx-tooltip { position: relative; display: inline-flex; }
.apx-tooltip-content {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  padding: 7px 12px;
  font-size: 0.78rem;
  background: #202020;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
}
.apx-tooltip:hover .apx-tooltip-content {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}`
  },

  'dropdowns': {
    html: `<div class="apx-dropdown">
  <button class="apx-btn apx-btn-secondary" data-apx-dropdown-toggle aria-expanded="false">
    Quick Actions <i data-lucide="chevron-down"></i>
  </button>
  <div class="apx-dropdown-menu" role="menu">
    <button class="apx-dropdown-item"><i data-lucide="copy"></i> Duplicate</button>
    <button class="apx-dropdown-item"><i data-lucide="download"></i> Export HTML</button>
    <button class="apx-dropdown-item"><i data-lucide="settings"></i> Settings</button>
    <div class="apx-dropdown-divider"></div>
    <button class="apx-dropdown-item is-danger"><i data-lucide="trash-2"></i> Delete</button>
  </div>
</div>`,
    css: `.apx-dropdown { position: relative; display: inline-block; }
.apx-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 210px;
  padding: 6px;
  background: #101010;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 12px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
}
.apx-dropdown.is-open .apx-dropdown-menu {
  opacity: 1;
  visibility: visible;
}`
  },

  'toasts': {
    html: `<button class="apx-btn apx-btn-primary"
  data-apx-toast-title="Copied!"
  data-apx-toast-msg="Component snippet ready to paste."
  data-apx-toast-type="success">
  Trigger Success Toast
</button>
<button class="apx-btn apx-btn-secondary"
  data-apx-toast-title="Heads Up"
  data-apx-toast-msg="New APWEBX UI Kit update available."
  data-apx-toast-type="error">
  Trigger Red Alert Toast
</button>`,
    css: `.apx-toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 1500;
}
.apx-toast {
  padding: 13px 15px;
  background: rgba(20, 20, 20, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-left: 3px solid #E50914;
  border-radius: 12px;
  color: #FFFFFF;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.6);
}`
  },

  'animated-backgrounds': {
    html: `<div class="apx-bg-aurora">
  <div class="apx-bg-content">
    <h3 class="apx-card-title">Red Aurora Mesh</h3>
    <p class="apx-card-text">Smooth GPU-accelerated ambient glow.</p>
  </div>
</div>
<div class="apx-bg-grid">
  <div class="apx-bg-content">
    <h3 class="apx-card-title">Moving SaaS Grid</h3>
    <p class="apx-card-text">Subtle infinite grid pan with radial red core.</p>
  </div>
</div>`,
    css: `.apx-bg-aurora {
  position: relative;
  background: #080808;
  overflow: hidden;
  border-radius: 18px;
}
.apx-bg-aurora::before {
  content: '';
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: #E50914;
  filter: blur(55px);
  opacity: 0.45;
  animation: apx-float 8s ease-in-out infinite alternate;
}
@keyframes apx-float {
  to { transform: translate(36px, 24px) scale(1.18); }
}`
  },

  'icon-group-buttons': {
    html: `<button class="apx-btn apx-btn-primary apx-btn-icon" aria-label="Favorite">
  <i data-lucide="heart"></i>
</button>
<div class="apx-btn-group" role="group" aria-label="View options">
  <button class="apx-btn apx-btn-secondary apx-btn-sm">Day</button>
  <button class="apx-btn apx-btn-primary apx-btn-sm">Week</button>
  <button class="apx-btn apx-btn-secondary apx-btn-sm">Month</button>
</div>
<button class="apx-btn apx-btn-primary apx-btn-loading">
  <span class="apx-btn-spinner"></span> Deploying...
</button>`,
    css: `.apx-btn-icon { width: 40px; height: 40px; padding: 0; border-radius: 8px; }
.apx-btn-group { display: inline-flex; border-radius: 8px; overflow: hidden; border: 1px solid rgba(255,255,255,0.16); }
.apx-btn-group .apx-btn { border-radius: 0; border: none; border-right: 1px solid rgba(255,255,255,0.08); }
.apx-btn-spinner { width: 14px; height: 14px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.3); border-top-color: #FFF; animation: apx-rotate 0.7s linear infinite; }`
  },

  'stat-cards': {
    html: `<div class="apx-stat-card">
  <div class="apx-stat-top">
    <span class="apx-stat-label">Monthly Active Users</span>
    <span class="apx-badge apx-badge-success">+24.8%</span>
  </div>
  <div class="apx-stat-value">48,920</div>
  <span class="apx-stat-trend">↑ 9,710 vs last month</span>
  <div class="apx-sparkbars" aria-hidden="true">
    <span style="height:35%"></span><span style="height:55%"></span>
    <span style="height:42%"></span><span style="height:70%"></span>
    <span style="height:64%"></span><span style="height:95%"></span>
  </div>
</div>`,
    css: `.apx-stat-card {
  background: #101010;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 18px;
  padding: 20px 22px;
}
.apx-stat-value { font-size: 2rem; font-weight: 800; color: #FFFFFF; }
.apx-sparkbars { display: flex; align-items: flex-end; gap: 5px; height: 32px; margin-top: 12px; }
.apx-sparkbars span { flex: 1; background: rgba(229,9,20,0.28); border-radius: 4px 4px 0 0; }`
  },

  'testimonial-cards': {
    html: `<div class="apx-testimonial-card">
  <div class="apx-stars" aria-label="5 out of 5 stars">★★★★★</div>
  <p class="apx-testimonial-quote">
    "APWEBX UI Kit cut our landing page build time in half. Every component looks sharp right out of the box."
  </p>
  <div class="apx-testimonial-author">
    <div class="apx-testimonial-avatar">RK</div>
    <div>
      <div class="apx-testimonial-name">Roshan Karthik</div>
      <div class="apx-testimonial-role">Frontend Lead, NovaWeb</div>
    </div>
  </div>
</div>`,
    css: `.apx-testimonial-card {
  background: #101010;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 18px;
  padding: 24px;
}
.apx-stars { color: #FF2020; letter-spacing: 2px; }
.apx-testimonial-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, #E50914, #8B0000);
}`
  },

  'timeline': {
    html: `<div class="apx-timeline">
  <div class="apx-timeline-item">
    <span class="apx-timeline-dot"></span>
    <div class="apx-timeline-date">2026 &bull; v1.0.0</div>
    <h4 class="apx-timeline-title">Public Launch</h4>
    <p class="apx-timeline-text">Released 32 open-source components under MIT License.</p>
  </div>
  <div class="apx-timeline-item">
    <span class="apx-timeline-dot"></span>
    <div class="apx-timeline-date">2026 &bull; Beta</div>
    <h4 class="apx-timeline-title">APWEBX Theme System</h4>
    <p class="apx-timeline-text">Standardized Black &amp; Red design tokens and glow utilities.</p>
  </div>
</div>`,
    css: `.apx-timeline { position: relative; padding-left: 24px; display: flex; flex-direction: column; gap: 18px; }
.apx-timeline::before { content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px; width: 2px; background: rgba(255,255,255,0.1); }
.apx-timeline-dot { position: absolute; left: -24px; top: 4px; width: 14px; height: 14px; border-radius: 50%; background: #E50914; box-shadow: 0 0 12px rgba(229,9,20,0.6); }`
  },

  'accordion': {
    html: `<div class="apx-accordion">
  <div class="apx-accordion-item is-open">
    <button class="apx-accordion-trigger" aria-expanded="true">
      <span>Is APWEBX UI Kit free for commercial use?</span>
      <i data-lucide="chevron-down" class="apx-accordion-icon"></i>
    </button>
    <div class="apx-accordion-content">
      Yes! It is released under the MIT License for personal and commercial projects.
    </div>
  </div>
  <div class="apx-accordion-item">
    <button class="apx-accordion-trigger" aria-expanded="false">
      <span>Do I need npm or React?</span>
      <i data-lucide="chevron-down" class="apx-accordion-icon"></i>
    </button>
    <div class="apx-accordion-content">
      No. Just HTML5, CSS3, and Vanilla JavaScript — open index.html directly.
    </div>
  </div>
</div>`,
    css: `.apx-accordion-item { background: #101010; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; }
.apx-accordion-item.is-open { border-color: rgba(229,9,20,0.45); }
.apx-accordion-trigger { width: 100%; display: flex; justify-content: space-between; padding: 14px 18px; color: #FFF; background: transparent; border: none; cursor: pointer; }
.apx-accordion-content { display: none; padding: 0 18px 16px; color: #BDBDBD; }
.apx-accordion-item.is-open .apx-accordion-content { display: block; }`
  },

  'tabs': {
    html: `<div class="apx-tabs">
  <div class="apx-tabs-list" role="tablist">
    <button class="apx-tab-btn is-active" data-apx-tab="overview" role="tab" aria-selected="true">Overview</button>
    <button class="apx-tab-btn" data-apx-tab="install" role="tab" aria-selected="false">Install</button>
    <button class="apx-tab-btn" data-apx-tab="tokens" role="tab" aria-selected="false">Tokens</button>
  </div>
  <div class="apx-tab-panel is-active" data-apx-panel="overview">Zero-dependency components built for modern SaaS sites.</div>
  <div class="apx-tab-panel" data-apx-panel="install">Link <code>components.css</code> and copy any markup snippet.</div>
  <div class="apx-tab-panel" data-apx-panel="tokens">Deep Black #080808, Primary Red #E50914, Neon Red #FF2020.</div>
</div>`,
    css: `.apx-tabs-list { display: flex; gap: 6px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 16px; }
.apx-tab-btn { padding: 10px 16px; background: transparent; border: none; border-bottom: 2px solid transparent; color: #BDBDBD; cursor: pointer; }
.apx-tab-btn.is-active { color: #FFFFFF; border-bottom-color: #E50914; }
.apx-tab-panel { display: none; }
.apx-tab-panel.is-active { display: block; }`
  },

  'breadcrumbs': {
    html: `<nav aria-label="Breadcrumb">
  <ol class="apx-breadcrumbs">
    <li><a href="#">Home</a></li>
    <li class="apx-crumb-sep">/</li>
    <li><a href="#">Components</a></li>
    <li class="apx-crumb-sep">/</li>
    <li class="apx-crumb-current" aria-current="page">Navigation</li>
  </ol>
</nav>`,
    css: `.apx-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
  padding: 12px 16px;
  background: #101010;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
}
.apx-breadcrumbs a { color: #BDBDBD; text-decoration: none; }
.apx-breadcrumbs a:hover { color: #FF2020; }`
  },

  'pagination': {
    html: `<nav class="apx-pagination" aria-label="Pagination">
  <button class="apx-page-btn" aria-label="Previous">‹</button>
  <button class="apx-page-btn is-active" data-page="1">1</button>
  <button class="apx-page-btn" data-page="2">2</button>
  <button class="apx-page-btn" data-page="3">3</button>
  <button class="apx-page-btn" data-page="4">4</button>
  <button class="apx-page-btn" aria-label="Next">›</button>
</nav>`,
    css: `.apx-pagination { display: inline-flex; gap: 6px; }
.apx-page-btn { min-width: 38px; height: 38px; background: #101010; border: 1px solid rgba(255,255,255,0.16); border-radius: 8px; color: #BDBDBD; cursor: pointer; }
.apx-page-btn.is-active { background: #E50914; border-color: #E50914; color: #FFFFFF; box-shadow: 0 0 16px rgba(229,9,20,0.4); }`
  },

  'select-range': {
    html: `<div class="apx-field">
  <label class="apx-label" for="apx-plan">Select Plan</label>
  <select id="apx-plan" class="apx-select">
    <option>Starter (Free)</option>
    <option selected>Pro Studio ($29/mo)</option>
    <option>Enterprise (Custom)</option>
  </select>
</div>
<div class="apx-field">
  <div class="apx-range-head">
    <span>Glow Intensity</span>
    <span class="apx-range-val" id="glow-val">75%</span>
  </div>
  <input type="range" class="apx-range" min="0" max="100" value="75" data-range-output="glow-val" data-range-suffix="%">
</div>`,
    css: `.apx-select {
  width: 100%; padding: 11px 14px; color: #FFF;
  background: #121212; border: 1px solid rgba(255,255,255,0.16); border-radius: 8px;
}
.apx-range { -webkit-appearance: none; width: 100%; height: 6px; background: rgba(255,255,255,0.12); border-radius: 9999px; }
.apx-range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #E50914; border: 2px solid #FFF; }`
  },

  'avatar-group': {
    html: `<div class="apx-avatar-group" aria-label="Active team members">
  <div class="apx-avatar is-red">AX<span class="apx-status-dot"></span></div>
  <div class="apx-avatar">MK<span class="apx-status-dot"></span></div>
  <div class="apx-avatar">DS<span class="apx-status-dot is-busy"></span></div>
  <div class="apx-avatar">TN</div>
  <div class="apx-avatar apx-avatar-count">+12</div>
</div>`,
    css: `.apx-avatar-group { display: inline-flex; align-items: center; }
.apx-avatar { position: relative; width: 44px; height: 44px; border-radius: 50%; background: #191919; border: 2px solid #080808; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; }
.apx-avatar-group .apx-avatar + .apx-avatar { margin-left: -12px; }
.apx-status-dot { position: absolute; bottom: 1px; right: 1px; width: 11px; height: 11px; border-radius: 50%; background: #22C55E; border: 2px solid #080808; }`
  },

  'skeleton-loaders': {
    html: `<div class="apx-skeleton-card" aria-label="Loading content">
  <div class="apx-skeleton-row">
    <div class="apx-skeleton apx-skeleton-circle"></div>
    <div style="flex:1;display:flex;flex-direction:column;gap:8px;">
      <div class="apx-skeleton apx-skeleton-line is-short"></div>
      <div class="apx-skeleton apx-skeleton-line is-med"></div>
    </div>
  </div>
  <div class="apx-skeleton apx-skeleton-line"></div>
  <div class="apx-skeleton apx-skeleton-line is-med"></div>
</div>`,
    css: `.apx-skeleton {
  background: linear-gradient(90deg, #191919 25%, #262626 50%, #191919 75%);
  background-size: 200% 100%;
  border-radius: 8px;
  animation: apx-shimmer 1.5s ease-in-out infinite;
}
@keyframes apx-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}`
  },

  'command-box': {
    html: `<div class="apx-cmd-box">
  <code><span class="apx-cmd-prefix">$</span>git clone https://github.com/mahilancaris/apwebx-ui-kit.git</code>
  <button class="apx-cmd-copy" data-cmd="git clone https://github.com/mahilancaris/apwebx-ui-kit.git">Copy</button>
</div>`,
    css: `.apx-cmd-box {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 14px 12px 16px;
  background: #0A0A0A; border: 1px solid rgba(255,255,255,0.16); border-radius: 12px;
  font-family: 'JetBrains Mono', monospace; font-size: 0.84rem;
}
.apx-cmd-prefix { color: #E50914; margin-right: 8px; }`
  }
};

/* Helper: copy text with Clipboard API + textarea fallback */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Lucide icons if CDN loaded
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 2. Hydrate code panels from APWEBX_SNIPPETS
  document.querySelectorAll('.component-card[data-snippet]').forEach((card) => {
    const key = card.getAttribute('data-snippet');
    const snippet = APWEBX_SNIPPETS[key];
    if (!snippet) return;

    const htmlCode = card.querySelector('[data-code="html"]');
    const cssCode = card.querySelector('[data-code="css"]');
    if (htmlCode) htmlCode.innerHTML = escapeHtml(snippet.html);
    if (cssCode) cssCode.innerHTML = escapeHtml(snippet.css);
  });

  // 3. Tab switching (Preview / HTML / CSS)
  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.view-tab');
    if (!tab) return;

    const card = tab.closest('.component-card');
    const targetPanel = tab.getAttribute('data-tab');
    if (!card || !targetPanel) return;

    card.querySelectorAll('.view-tab').forEach((t) => {
      const isMatch = t === tab;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });

    card.querySelectorAll('.component-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.getAttribute('data-panel') === targetPanel);
    });
  });

  // 4. Copy HTML / Copy CSS buttons
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-btn[data-copy]');
    if (!btn) return;

    const card = btn.closest('.component-card');
    const key = card ? card.getAttribute('data-snippet') : null;
    const type = btn.getAttribute('data-copy');
    if (!key || !APWEBX_SNIPPETS[key] || !APWEBX_SNIPPETS[key][type]) return;

    try {
      await copyText(APWEBX_SNIPPETS[key][type]);
      const original = btn.innerHTML;
      btn.classList.add('is-copied');
      btn.textContent = type.toUpperCase() + ' Copied!';
      if (window.APWEBX && window.APWEBX.toast) {
        window.APWEBX.toast('Copied ' + type.toUpperCase(), 'Ready to paste into your project.', 'success', 2200);
      }
      window.setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.innerHTML = original;
      }, 1800);
    } catch {
      if (window.APWEBX && window.APWEBX.toast) {
        window.APWEBX.toast('Copy Failed', 'Please select and copy from the code tab.', 'error');
      }
    }
  });

  // 5. Color swatch copy
  document.querySelectorAll('.swatch[data-hex]').forEach((swatch) => {
    swatch.addEventListener('click', async () => {
      const hex = swatch.getAttribute('data-hex');
      try {
        await copyText(hex);
        if (window.APWEBX && window.APWEBX.toast) {
          window.APWEBX.toast('Color Copied', hex + ' copied to clipboard.', 'success', 1800);
        }
      } catch {
        // Silent fallback
      }
    });
  });

  // 6. Search & Category Filter
  const searchInput = document.getElementById('component-search');
  const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  const componentCards = document.querySelectorAll('.component-card[data-category]');
  const emptyState = document.getElementById('empty-search');
  let activeFilter = 'all';

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visibleCount = 0;

    componentCards.forEach((card) => {
      const category = card.getAttribute('data-category') || '';
      const haystack = (card.getAttribute('data-keywords') || '') + ' ' + card.textContent.toLowerCase();
      const matchesCat = activeFilter === 'all' || category === activeFilter;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCat && matchesQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle('is-visible', visibleCount === 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.getAttribute('data-filter') || 'all';
      filterPills.forEach((p) => p.classList.toggle('active', p === pill));
      applyFilters();
    });
  });

  // Keyboard shortcut Ctrl/Cmd + K to focus component search
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && searchInput) {
      e.preventDefault();
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // 7. Mobile Navigation Drawer
  const mobileToggle = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
