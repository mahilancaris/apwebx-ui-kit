# APWEBX UI Kit

> **IDEAS • WEBSITES • SOLUTIONS**

A modern, premium, open-source UI component library crafted by **APWEBX** with a signature **Black & Red** SaaS aesthetic. Built purely with **HTML5, CSS3, and Vanilla JavaScript** — no React, Next.js, Node.js, npm, or build step required.

Open `index.html` directly in any browser or deploy straight to **GitHub Pages**.

---

## Screenshots

> Add your screenshots to `assets/images/` and update the links below after capturing them from the live site.

| Home & Hero | Component Showcase |
| :---: | :---: |
| *Coming soon — `assets/images/home-preview.png`* | *Coming soon — `assets/images/components-preview.png`* |

---

## Features

- **32 Production-Ready Components** — copy-paste HTML & CSS directly from the live documentation site
- **Zero Build Tools** — works directly by opening `index.html`
- **Signature APWEBX Theme** — Deep Black (`#080808`), Rich Black (`#101010`), Charcoal (`#191919`), Primary Red (`#E50914`), Neon Red (`#FF2020`), Dark Red (`#8B0000`)
- **Glassmorphism & Red Glow Effects** — crisp frosted panels, conic-gradient borders, and smooth transitions
- **Live Preview + HTML / CSS Tabs** — switch between live preview and source code for every component
- **One-Click Copy to Clipboard** — Copy HTML and Copy CSS buttons with visual confirmation & toast notifications
- **Live Search & Category Filtering** — instant filtering plus `Ctrl+K` / `Cmd+K` shortcut
- **Fully Responsive & Accessible** — mobile navigation drawer, semantic HTML, ARIA attributes, and keyboard focus rings
- **GitHub Pages Compatible** — clean relative paths ready for instant public hosting

---

## Installation

### Option 1: Open Locally
Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/mahilancaris/apwebx-ui-kit.git
cd apwebx-ui-kit
```

### Option 2: Include in Any Project
Copy `assets/css/components.css` (and `assets/js/components.js` for modals, dropdowns, and toasts) into your project:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Website</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/components.css">
</head>
<body style="background:#080808;color:#FFFFFF;font-family:'Inter',sans-serif;">

  <!-- Your APWEBX components go here -->

  <script src="https://unpkg.com/lucide@latest"></script>
  <script>lucide.createIcons();</script>
  <script src="assets/js/components.js"></script>
</body>
</html>
```

---

## Usage Examples

### Primary & Gradient Buttons
```html
<button class="apx-btn apx-btn-primary">Get Started</button>
<button class="apx-btn apx-btn-gradient apx-btn-pill">Upgrade Pro</button>
<button class="apx-btn apx-btn-outline">Learn More</button>
```

### Glassmorphism Card
```html
<div class="apx-glass-card">
  <h3 class="apx-card-title">Glassmorphism Surface</h3>
  <p class="apx-card-text">Translucent charcoal backdrop with red hover glow.</p>
</div>
```

### Toast Notification (JavaScript API)
```js
APWEBX.toast('Saved!', 'Your changes have been applied.', 'success');
```

---

## Component Documentation

| # | Component | Primary Class | Category | Page |
| :-: | :--- | :--- | :--- | :--- |
| 01 | Primary Buttons | `.apx-btn-primary` | Buttons | `components/buttons.html` |
| 02 | Secondary Buttons | `.apx-btn-secondary` | Buttons | `components/buttons.html` |
| 03 | Gradient Buttons | `.apx-btn-gradient` | Buttons | `components/buttons.html` |
| 04 | Glassmorphism Cards | `.apx-glass-card` | Cards | `components/cards.html` |
| 05 | Animated Cards | `.apx-animated-card` | Cards | `components/cards.html` |
| 06 | Navigation Bars | `.apx-navbar` | Effects | `components/effects.html` |
| 07 | Badges | `.apx-badge` | Forms | `components/forms.html` |
| 08 | Alerts | `.apx-alert` | Forms | `components/forms.html` |
| 09 | Modal Dialogs | `.apx-modal-overlay` | Effects | `components/effects.html` |
| 10 | Loading Spinners | `.apx-spinner` | Effects | `components/effects.html` |
| 11 | Progress Bars | `.apx-progress` | Effects | `components/effects.html` |
| 12 | Toggle Switches | `.apx-switch` | Forms | `components/forms.html` |
| 13 | Input Fields | `.apx-input` | Forms | `components/forms.html` |
| 14 | Search Bars | `.apx-search` | Forms | `components/forms.html` |
| 15 | Pricing Cards | `.apx-pricing-card` | Cards | `components/cards.html` |
| 16 | Profile Cards | `.apx-profile-card` | Cards | `components/cards.html` |
| 17 | Tooltips | `.apx-tooltip` | Effects | `components/effects.html` |
| 18 | Dropdown Menus | `.apx-dropdown` | Forms | `components/forms.html` |
| 19 | Toast Notifications | `.apx-toast` | Effects | `components/effects.html` |
| 20 | Animated Backgrounds | `.apx-bg-aurora` / `.apx-bg-grid` | Effects | `components/effects.html` |
| 21 | Icon, Group & Loading Buttons | `.apx-btn-icon` / `.apx-btn-group` | Buttons | `index.html` |
| 22 | Stat / KPI Cards | `.apx-stat-card` | Cards | `index.html` |
| 23 | Testimonial Cards | `.apx-testimonial-card` | Cards | `index.html` |
| 24 | Feature Timeline | `.apx-timeline` | Cards | `index.html` |
| 25 | Accordion / FAQ | `.apx-accordion` | Effects | `index.html` |
| 26 | Tabs Component | `.apx-tabs` | Effects | `index.html` |
| 27 | Breadcrumbs | `.apx-breadcrumbs` | Forms | `index.html` |
| 28 | Pagination | `.apx-pagination` | Forms | `index.html` |
| 29 | Select & Range Slider | `.apx-select` / `.apx-range` | Forms | `index.html` |
| 30 | Avatar Stack & Status | `.apx-avatar-group` | Cards | `index.html` |
| 31 | Skeleton Loaders | `.apx-skeleton` | Effects | `index.html` |
| 32 | Command / Code Copy Box | `.apx-cmd-box` | Effects | `index.html` |

---

## Project Structure

```text
apwebx-ui-kit/
├── index.html
├── README.md
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── components.css
│   ├── js/
│   │   ├── main.js
│   │   └── components.js
│   └── images/
├── components/
│   ├── buttons.html
│   ├── cards.html
│   ├── forms.html
│   └── effects.html
└── .github/
    └── ISSUE_TEMPLATE/
        ├── bug_report.md
        ├── feature_request.md
        └── component_submission.md
```

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request or submitting a new component.

---

## License

This project is open source and licensed under the [MIT License](LICENSE).

---

## Links

- **Website:** [https://apwebx.lk](https://apwebx.lk)
- **Repository:** [https://github.com/mahilancaris/apwebx-ui-kit](https://github.com/mahilancaris/apwebx-ui-kit)
- **Brand Tagline:** IDEAS • WEBSITES • SOLUTIONS
