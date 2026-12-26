# Contributing to APWEBX UI Kit

Thank you for your interest in contributing to **APWEBX UI Kit**!

## How to Contribute

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/apwebx-ui-kit.git
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/my-new-component
   ```
4. **Make your changes** following the coding and design guidelines below.
5. **Test locally** by opening `index.html` and the relevant page under `components/`.
6. **Commit & push** your changes, then open a **Pull Request**.

## Design & Coding Guidelines

- Use pure **HTML5, CSS3, and Vanilla JavaScript** — no build tools or frameworks.
- Prefix all reusable component classes with `.apx-`.
- Follow the official APWEBX color tokens defined in `assets/css/components.css`.
- Ensure components are responsive across mobile, tablet, and desktop viewports.
- Include accessible markup (`aria-label`, `role`, focus-visible styles).
- Add the component's HTML and CSS snippets to `APWEBX_SNIPPETS` in `assets/js/main.js` so copy-to-clipboard works seamlessly.
- Do not introduce console errors or broken relative links.

## Reporting Bugs or Suggesting Components

Use the GitHub issue templates in `.github/ISSUE_TEMPLATE/` for:
- Bug Reports
- Feature Requests
- New Component Submissions

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
