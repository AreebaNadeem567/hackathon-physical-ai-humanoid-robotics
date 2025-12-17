// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
const sidebars = {
  // Manual sidebar configuration for the textbook
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Physical AI & Humanoid Robotics',
      items: [
        'intro', // This will be our main introduction page
        {
          type: 'category',
          label: 'Module 1 - The Robotic Nervous System (ROS 2)',
          items: [
            'module1/index',
            {
              type: 'category',
              label: 'Chapter 1: Understanding ROS 2 Fundamentals',
              items: [
                'module1/chapter1/introduction',
                'module1/chapter1/middleware',
                'module1/chapter1/nervous-system',
                'module1/chapter1/comparison',
                'module1/chapter1/diagrams',
                'module1/chapter1/references',
                'module1/chapter1/assessment',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 2: Learning ROS 2 Communication Patterns',
              items: [
                'module1/chapter2/nodes',
                'module1/chapter2/topics',
                'module1/chapter2/services',
                'module1/chapter2/actions',
                'module1/chapter2/coordinations',
                'module1/chapter2/diagrams',
                'module1/chapter2/references',
                'module1/chapter2/assessment',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 3: Implementing Python-Based Robot Control',
              items: [
                'module1/chapter3/python-nodes',
                'module1/chapter3/rclpy-integration',
                'module1/chapter3/python-agents',
                'module1/chapter3/examples',
                'module1/chapter3/diagrams',
                'module1/chapter3/references',
                'module1/chapter3/assessment',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Module 2 - The Digital Twin (Gazebo & Unity)',
          items: [
            {
              type: 'category',
              label: 'Chapter 1: Digital Twins and Robot Simulation Fundamentals',
              items: [
                'module-2/digital-twins-fundamentals',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 2: Physics, Gravity, and Collisions in Gazebo',
              items: [
                'module-2/physics-gravity-collisions',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 3: Simulating Sensors for Humanoid Robots',
              items: [
                'module-2/sensor-simulation',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Module 3 - The AI-Robot Brain (NVIDIA Isaac™)',
          items: [
            {
              type: 'category',
              label: 'Chapter 1: NVIDIA Isaac Platform Overview',
              items: [
                'module3/chapter-1-platform-overview',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 2: Isaac Sim and Synthetic Data Generation',
              items: [
                'module3/chapter-2-simulation-data-generation',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 3: Isaac ROS and AI-Based Navigation',
              items: [
                'module3/chapter-3-navigation-perception-pipelines',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Module 4 - Vision-Language-Action (VLA)',
          items: [
            {
              type: 'category',
              label: 'Chapter 1: Vision-Language-Action (VLA) Fundamentals',
              items: [
                'module4/chapter1-vla-fundamentals',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 2: Voice-to-Action Pipeline',
              items: [
                'module4/chapter2-voice-action-pipeline',
              ],
            },
            {
              type: 'category',
              label: 'Chapter 3: LLM-Based Cognitive Planning for Robots',
              items: [
                'module4/chapter3-llm-cognitive-planning',
              ],
            },
          ],
        },
        {
          type: 'category',
          label: 'Appendices',
          items: [
            'chatbot-integration',
            'validation-check',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
