# Quickstart Guide: UI Style Upgrade

## Prerequisites
- Node.js 18.x or higher
- npm package manager
- Git for version control
- A modern web browser for testing

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run start
   ```
   
   This command starts a local development server and opens the documentation site in your default browser. Most changes are reflected live without requiring a restart.

## Implementation Steps

### Step 1: Update Interactive Elements (Hover/Focus Colors)

1. Open `src/css/custom.css`
2. Add CSS rules for interactive elements in navbar, footer, and Textbook/OT Blog sections:
   ```css
   /* Interactive elements hover/focus color change */
   .navbar__item a:hover,
   .navbar__item a:focus,
   .navbar__link:hover,
   .navbar__link:focus {
     color: #2563eb !important;
   }
   
   .footer__link:hover,
   .footer__link:focus,
   .footer__item a:hover,
   .footer__item a:focus {
     color: #2563eb !important;
   }
   
   /* For textbook and blog sections, target links */
   .theme-doc-markdown a:hover,
   .theme-doc-markdown a:focus,
   .markdown a:hover,
   .markdown a:focus {
     color: #2563eb !important;
   }
   ```

### Step 2: Update Textbook Heading Colors

1. In the same `src/css/custom.css` file, add rules for textbook headings:
   ```css
   /* Textbook section heading color change from green to black */
   .theme-doc-markdown h1,
   .theme-doc-markdown h2,
   .theme-doc-markdown h3,
   .theme-doc-markdown h4,
   .theme-doc-markdown h5,
   .theme-doc-markdown h6 {
     color: #000000 !important;
   }
   ```

### Step 3: Verify Accessibility

1. Use accessibility tools like the WAVE browser extension or axe-core to verify:
   - Contrast ratios are at least 4.5:1 for normal text
   - Interactive elements have visible focus indicators
   - No color-only indicators for important information

### Step 4: Test Responsiveness

1. Test the changes on various screen sizes using browser dev tools
2. Verify hover effects work appropriately on touch devices
3. Ensure no layout issues are introduced

## Testing

1. **Visual Testing**
   - Hover over links in navbar and verify they turn blue (#2563eb)
   - Focus on links using keyboard navigation and verify they turn blue
   - Check that textbook headings are now black (#000000)
   - Verify no other sections of the site are affected

2. **Accessibility Testing**
   - Use accessibility testing tools to verify contrast ratios
   - Test keyboard navigation to ensure focus states are visible
   - Verify no accessibility regressions were introduced

3. **Cross-browser Testing**
   - Test in Chrome, Firefox, Safari, and Edge
   - Verify consistent behavior across browsers

## Development Commands

- `npm run start` - Start local development server
- `npm run build` - Build static website for production
- `npm run serve` - Serve built website locally
- `npm run deploy` - Deploy to GitHub Pages (if configured)

## Troubleshooting

If changes don't appear:
1. Check that your selectors are specific enough to override Docusaurus defaults
2. Verify the CSS is being loaded (check browser dev tools)
3. Try using `!important` flag if styles are being overridden

If affecting unintended elements:
1. Refine CSS selectors to be more specific to target sections only
2. Review that selectors only target navbar, footer, and Textbook/OT Blog sections