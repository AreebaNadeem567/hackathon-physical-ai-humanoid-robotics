import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

// Define the three feature cards with their content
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
      <div
        className={styles.featureCard}
        role="listitem"
        tabIndex="0"
        aria-label={`${title} - ${description}`}
      >
        <div className={styles.iconContainer} aria-hidden="true">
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