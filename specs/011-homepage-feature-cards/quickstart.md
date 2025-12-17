# Quickstart: Homepage Feature Cards

## Overview
This guide helps developers quickly implement the responsive, modern card-based feature section for the Docusaurus homepage about Physical AI & Humanoid Robotics.

## Implementation Steps

### 1. Create the Feature Card Component
Create a new file `src/components/HomepageFeatures/index.js`:
```javascript
import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Foundations of Physical AI',
    icon: '🤖',
    description: 'Explore the fundamental concepts of physical AI and embodied intelligence. Learn how AI and robotics converge to create intelligent systems.',
  },
  {
    title: 'Humanoid Robotics Engineering',
    icon: '⚙️',
    description: 'Delve into the engineering principles of humanoid robot design and control. Understand kinematics, dynamics, and locomotion.',
  },
  {
    title: 'Intelligence & Learning',
    icon: '🧠',
    description: 'Explore AI for robotic learning, decision-making, and human-robot interaction. Discover how robots learn and adapt.',
  },
];

function FeatureCard({icon, title, description}) {
  return (
    <div className={clsx('col col--4', styles.featureCardCol)}>
      <div className={styles.featureCard}>
        <div className={styles.iconContainer}>
          <span className={styles.icon}>{icon}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <FeatureCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
```

### 2. Create Styles for the Component
Create a new file `src/components/HomepageFeatures/styles.module.css`:
```css
.features {
  display: flex;
  align-items: center;
  padding: 4rem 0;
  width: 100%;
}

.featureCard {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.featureCard:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 24px rgba(0, 0, 150, 0.15);
}

.featureCard::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: transparent;
  transition: background 0.3s ease;
  z-index: 10;
}

.featureCard:hover::before {
  background: #2e8555; /* Docusaurus primary color */
}

.iconContainer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background-color: #2e8555; /* Docusaurus primary color */
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  color: white;
  font-size: 24px;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.featureCard h3 {
  margin-bottom: 1rem;
}

.featureCard p {
  margin: 0;
  color: #5c6a79;
}

/* Responsive behavior */
@media screen and (max-width: 996px) {
  .features {
    padding: 2rem 0;
  }
  
  .featureCard {
    margin-bottom: 1.5rem;
  }
}

/* Mobile adjustments */
@media screen and (max-width: 768px) {
  .featureCardCol {
    margin-bottom: 1rem;
  }
}
```

### 3. Integrate into Homepage
Edit the homepage file `src/pages/index.js` (or the appropriate MDX file) and add the import and component:
```javascript
import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

export default function Home() {
  // existing code...

  return (
    <Layout
      title={`Hello`}
      description="Description of your site">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        {/* other content */}
      </main>
    </Layout>
  );
}
```

### 4. Run and Test
1. Start the Docusaurus development server: `npm run start`
2. Navigate to the homepage to verify the feature cards appear
3. Test hover effects on desktop and responsiveness on mobile devices

## Key Features
- Responsive layout (3 cards on desktop, stacked on mobile)
- Smooth hover animations (movement, blue top line, subtle glow)
- White cards with rounded corners and soft shadows
- Circular blue containers for icons
- Clean, professional educational design

## Troubleshooting
- If hover effects don't work, ensure CSS transitions are enabled in the browser
- If layout breaks on mobile, check media queries in styles.module.css
- For accessibility issues, ensure proper ARIA attributes are present