# Quickstart: Navbar Hover Effect Enhancement

## Overview
This guide explains how to implement the hover effect for the "Physical AI & Humanoid Robotics" heading in the navigation bar. The effect will change the text color to blue (#2563eb) on hover/touch with a smooth transition.

## Implementation Steps

1. **Locate the CSS file**
   - Open `src/css/custom.css` in your code editor

2. **Add the hover effect CSS**
   - Add the following CSS to the file:
   
```css
/* Hover effect for navbar heading "Physical AI & Humanoid Robotics" */
.navbar__title:hover {
  color: #2563eb !important;
  transition: color 0.3s ease;
}

/* Touch feedback for mobile devices */
.navbar__title:active {
  color: #2563eb !important;
  transition: color 0.3s ease;
}

/* Respect user's reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  .navbar__title:hover,
  .navbar__title:active {
    transition: none;
  }
}
```

3. **Verify the implementation**
   - Run the development server:
     ```bash
     npm run start
     ```
   - Navigate to any page in the site
   - Hover over the "Physical AI & Humanoid Robotics" heading in the navbar
   - Verify the color changes to #2563eb with a smooth transition
   - Test on mobile using browser developer tools

## Testing

### Desktop Testing
1. Hover your mouse cursor over the navbar heading
2. Verify the color transitions smoothly to #2563eb
3. Move the cursor away and verify the color returns to original state

### Mobile Testing
1. Use browser developer tools to simulate touch devices
2. Tap on the navbar heading
3. Verify visual feedback is provided

### Accessibility Testing
1. Test with reduced motion settings enabled in browser/OS
2. Verify the transition is disabled when reduced motion is active
3. Confirm other navbar elements are not affected

## Troubleshooting

**Issue**: Color change not working
- Solution: Ensure the CSS selector is specific enough; try using `!important` if other styles override it

**Issue**: Transition is too fast or too slow
- Solution: Adjust the transition duration (0.2s to 0.5s range as required)

**Issue**: Effect applies to other navbar elements
- Solution: Refine the CSS selector to be more specific to the heading element only