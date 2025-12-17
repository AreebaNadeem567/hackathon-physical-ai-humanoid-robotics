# Quickstart Guide: Docusaurus UI Upgrade

## Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm package manager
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
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run start
   # or
   yarn start
   # or
   pnpm start
   ```

   This command starts a local development server and opens the documentation site in your default browser. Most changes are reflected live without requiring a restart.

## Key Files to Modify

1. **Custom Styling** (`src/css/custom.css`)
   - Add custom CSS to implement the new color palette
   - Define CSS custom properties for theme switching
   - Implement responsive design adjustments

2. **Docusaurus Configuration** (`docusaurus.config.js`)
   - Update theme configuration to support custom styling
   - Configure theme switcher if needed

3. **Custom Components** (`src/theme/`)
   - Create or modify custom theme components if needed
   - Override default Docusaurus components to implement specific UI changes

## Implementation Steps

1. **Implement Color Palette**
   - Define CSS custom properties for the specified color values
   - Ensure both light and dark mode colors are properly defined
   - Test all color combinations for accessibility

2. **Implement Responsive Design**
   - Verify layout works on mobile, tablet, and desktop
   - Test navigation on small screens
   - Ensure readability across all device sizes

3. **Implement Typography Changes**
   - Apply 95% font size for code blocks
   - Add background for highlighted code lines
   - Ensure all typography changes are responsive

4. **Apply Footer Styling**
   - Set background to #000 (pure black)
   - Set text, links, and titles to #fff (white)
   - Set link hover to #60a5fa
   - Set copyright text to #9ca3af (gray)

5. **Apply Navbar Styling for Dark Mode**
   - Set brand container and logo background to #000
   - Add appropriate padding and border-radius
   - Set navbar background to #000

6. **Apply Hero Section Gradient**
   - Light mode: linear-gradient(135deg, #2563eb, #1e40af)
   - Dark mode: linear-gradient(135deg, #1e3a8a, #2563eb)

7. **Test Theme Switching**
   - Verify toggle between light and dark themes works
   - Ensure theme preference is preserved across page navigations
   - Test all UI elements render correctly in both themes

## Development Commands

- `npm run start` - Start local development server
- `npm run build` - Build static website for production
- `npm run serve` - Serve built website locally
- `npm run deploy` - Deploy to GitHub Pages (if configured)

## Testing

1. **Visual Testing**
   - Verify all specified colors are correctly applied
   - Ensure responsive design works across different screen sizes
   - Check that theme switching works properly

2. **Accessibility Testing**
   - Verify color contrast ratios meet accessibility standards
   - Ensure navigation is still functional in new UI
   - Test keyboard navigation in both themes

3. **Performance Testing**
   - Ensure page load times remain within acceptable range
   - Verify no performance degradation from new CSS/JS