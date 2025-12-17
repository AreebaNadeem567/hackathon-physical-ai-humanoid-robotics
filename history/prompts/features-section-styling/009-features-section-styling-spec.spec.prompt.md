---
id: 9
title: "Features Section Styling Spec"
stage: spec
date_iso: "2025-01-08"
surface: "agent"
model: "default"
feature: "features-section-styling"
branch: "010-features-section-styling"
user: "user"
command: "/sp.specify"
labels: ["ui", "css", "features", "styling", "frontend"]
links:
  spec: "../specs/010-features-section-styling/spec.md"
  ticket: null
  adr: null
  pr: null
files_yaml:
  - "specs/010-features-section-styling/spec.md"
  - "specs/010-features-section-styling/checklists/requirements.md"
tests_yaml: []
prompt_text: |
  Design and style the Features section on the front page with these specifications: Layout & Container (.features): Display cards in a flexible row with wrapping (flex-wrap: wrap). Center cards horizontally (justify-content: center). Gap between cards: 2rem. Padding around the section: 3rem top-bottom, 1rem sides. Cards (.features :global(.col)): Background: white (#ffffff) in light mode, dark navy #0f172a in dark mode. Border radius: 20px rounded corners. Padding: 2.5rem top-bottom, 2rem sides. Box shadow: subtle shadow (rgba(0, 0, 0, 0.08)) in light mode, stronger in dark mode (rgba(0, 0, 0, 0.6)). Border: solid blue (#1e40af) in light, darker blue (#1e3a8a) in dark mode. Transition on hover: card moves up by 10px and shadow intensifies with subtle blue glow. Flex layout column, center aligned horizontally. Flexible width: flex: 1 1 300px, max width 350px. Margin around each card: 1rem. Hover states: Light mode: translateY(-10px), shadow: rgba(30, 64, 175, 0.25) subtle blue glow. Dark mode: translateY(-10px), shadow with blue outline and glow (0 0 0 1px #2563eb, 0 20px 45px rgba(37, 99, 235, 0.35)). Card Content: .featureSvg: image/icon sized 120x120 px, contain object-fit, margin-bottom 1rem. Heading (h3): blue color #1e40af light mode, light blue #60a5fa dark mode. Paragraph (p): dark grey #374151 light mode, light grey #e5e7eb dark mode. Dark Mode Theming: Use [data-theme='dark'] attribute for dark mode styling overrides. Image Generation Request (image_gen.text2im): Generate a clean, modern illustration of 3 horizontal feature cards on a light background. Each card should have: A distinct, simple icon (e.g., robot for robotics, AI brain, network nodes). Icon sized about 120x120 px at the top center of the card. Below the icon, a bold heading text. Below the heading, a short description in smaller font. Cards should have rounded corners, subtle shadows, minimalistic flat design style. The layout is balanced and symmetrical, suitable for a tech/AI themed website. Card Text Content (placed below each image): Physical AI & Humanoid Robotics Building intelligent embodied robots for real-world interaction. Artificial Intelligence Systems Advanced AI algorithms enabling autonomous decision-making. Networked Intelligent Systems Connected systems working collaboratively for smart solutions.
response_text: |
  Created specification for features section styling. The spec details requirements for a responsive features section with interactive cards, proper dark/light mode support, and detailed visual design specifications.
outcome: "SUCCESS - Spec created and validated"
evaluation: "The specification comprehensively covers the user scenarios, functional requirements, and success criteria for the features section styling."
---
