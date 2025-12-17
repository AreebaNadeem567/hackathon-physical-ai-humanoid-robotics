# Component Interface Contract: HomepageFeatures

## Component: HomepageFeatures

### Purpose
A reusable Docusaurus-compatible React component that displays a section of feature cards on the homepage, showcasing different aspects of Physical AI & Humanoid Robotics.

### Props Interface

#### FeatureCard Component Props
```
type FeatureCardProps = {
  icon: string,        // Required: Emoji character or SVG path representing the card's icon
  title: string,       // Required: Title text for the card (max 100 chars)
  description: string, // Required: Description text for the card (max 300 chars)
  position?: number,   // Optional: Position in layout (used for ordering)
}
```

#### HomepageFeatures Component Props
```
type HomepageFeaturesProps = {
  title?: string,              // Optional: Section title
  cards: FeatureCardProps[],   // Required: Array of exactly 3 card objects
  layout?: 'row' | 'column',   // Optional: Layout strategy (default: 'row' on desktop)
}
```

### Visual Requirements
- Cards must have white background with 12px border radius
- Cards must have soft shadow (box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08))
- Icons must be centered in a circular blue container (60x60px)
- Hover effect: card moves up by 10px with smooth transition (0.3s)
- Hover effect: blue line (4px height) appears at top edge
- Hover effect: subtle blue glow using enhanced box-shadow
- Responsive: 3 cards in row on desktop, stacked on mobile

### Behavior Requirements
- Smooth hover transitions taking no more than 300ms
- Cards must be keyboard navigable
- Screen reader compatible with proper ARIA attributes
- Component must render without JavaScript errors
- Component must maintain layout integrity across supported browsers

### Dependencies
- React (>=16.8.0)
- Docusaurus (>=3.1.0)
- clsx (for CSS class concatenation)

### CSS Class Contract
The component will use CSS modules with the following class names:
- `.features` - Container for the entire feature section
- `.featureCard` - Individual card element
- `.iconContainer` - Circular container for the icon
- `.icon` - The icon element itself
- `.featureCardCol` - Column wrapper for responsive layout

### Integration Contract
This component is designed to be imported into Docusaurus layout files:
```
import HomepageFeatures from '@site/src/components/HomepageFeatures';
```