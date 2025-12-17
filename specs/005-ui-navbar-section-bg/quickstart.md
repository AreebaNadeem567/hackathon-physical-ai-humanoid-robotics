# Quickstart: UI Navbar Section Background Upgrade

## Prerequisites

- Node.js and npm installed
- Docusaurus project set up and running
- Access to the project source files

## Setup

1. **Clone or navigate to your Docusaurus project directory**
   ```bash
   cd your-docusaurus-project
   ```

2. **Verify your development server works**
   ```bash
   npm start
   ```

## Implementation Steps

### Step 1: Customize the CSS

1. Open `src/css/custom.css` in your project
2. Add the following CSS to target the hero section below the navbar:
   ```css
   /* Custom background for the hero section below navbar */
   .hero--primary {
     background: linear-gradient(135deg, 
       #f0f4f8 0%, 
       #f6f9fc 60%, 
       #e9ecef 100%);
     background-color: #f0f4f8; /* Fallback */
     color: #212529;
   }

   /* Dark mode alternative */
   [data-theme='dark'] .hero--primary {
     background: linear-gradient(135deg, 
       #212529 0%, 
       #343a40 60%, 
       #3d444d 100%);
     background-color: #212529; /* Fallback */
     color: #e9ecef;
   }

   /* Ensure text readability */
   .hero--primary .hero__title {
     color: #1a1f24;
     text-shadow: 0 1px 2px rgba(255, 255, 255, 0.1);
   }

   [data-theme='dark'] .hero--primary .hero__title {
     color: #f8f9fa;
     text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
   }

   .hero--primary .hero__subtitle {
     color: #495057;
   }

   [data-theme='dark'] .hero--primary .hero__subtitle {
     color: #dee2e6;
   }
   ```

### Step 2: Verify Accessibility

1. Test the contrast ratio using a tool like [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
2. Ensure text meets WCAG AA standards (4.5:1 for normal text, 3:1 for large text)
3. Adjust colors if necessary to meet accessibility requirements

### Step 3: Test Responsiveness

1. Test on various screen sizes using browser dev tools
2. Verify the background adapts appropriately to mobile, tablet, and desktop views
3. Ensure text remains readable on all screen sizes

### Step 4: Validate No Side Effects

1. Navigate to other pages to ensure no unintended styling changes occurred
2. Verify navbar, footer, buttons, and other sections remain unchanged
3. Test both light and dark modes

## Testing Checklist

- [ ] Background change only affects section below navbar
- [ ] Text maintains proper contrast ratio (>4.5:1)
- [ ] Responsive design works on mobile, tablet, and desktop
- [ ] Both light and dark modes display correctly
- [ ] Other UI elements remain unchanged
- [ ] No performance degradation
- [ ] All links and interactive elements still work

## Troubleshooting

### If the background doesn't appear:
- Verify `src/css/custom.css` is included in your Docusaurus config
- Check that the `.hero--primary` class exists on the target element

### If accessibility contrast fails:
- Adjust the background or text colors to improve contrast ratio
- Consider adding a subtle text shadow for readability

### If responsiveness is broken:
- Check media queries in your CSS
- Verify the section has appropriate padding on small screens