# Data Model: Isaac AI-Native Textbook for Physical AI & Humanoid Robotics

## Key Entities

### Isaac Platform
- **Description**: NVIDIA's integrated robotics platform for developing AI-powered robots
- **Components**: 
  - Isaac Sim (simulation environment)
  - Isaac ROS (real-world operations)
  - Isaac ROS2 (ROS 2-based ecosystem)
- **Relationships**: Serves as the cognitive brain for Physical AI and humanoid robotics systems
- **Attributes**: 
  - Simulation capabilities
  - Real-world robot control
  - Perception and navigation tools

### Physical AI Systems
- **Description**: AI systems embodied in physical robots, particularly humanoid robots with cognitive capabilities
- **Attributes**:
  - Perception abilities
  - Navigation capabilities
  - Decision-making functions
- **Relationships**: Utilizes Isaac Platform as the cognitive brain

### Simulation Environment (Isaac Sim)
- **Description**: Photorealistic simulation environment for robot development and testing
- **Attributes**:
  - Synthetic data generation
  - Domain randomization capabilities
  - Sim-to-real transfer potential
- **Relationships**: Part of Isaac Platform, used for perception training

### Real-World Operations (Isaac ROS)
- **Description**: Components of Isaac Platform that interface with real robots
- **Attributes**:
  - Hardware-accelerated perception
  - Navigation systems
  - VSLAM capabilities
- **Relationships**: Part of Isaac Platform, integrates with Nav2

### Navigation System (Nav2 Integration)
- **Description**: Navigation system that serves as part of the robot's brain
- **Attributes**:
  - Path planning
  - Obstacle avoidance
  - Localization
- **Relationships**: Integrates with Isaac ROS for robot navigation

## State Transitions

### Learning Module State Transitions
1. **Initial State**: Isaac Platform Overview
   - Transition: Reader gains foundational knowledge
   - Trigger: Completion of Chapter 1
   - Next State: Isaac Sim and Synthetic Data Generation

2. **Simulation State**: Isaac Sim and Synthetic Data Generation
   - Transition: Reader understands simulation concepts and synthetic data
   - Trigger: Completion of Chapter 2
   - Next State: Isaac ROS and AI-Based Navigation

3. **Navigation State**: Isaac ROS and AI-Based Navigation
   - Transition: Reader comprehends perception and navigation
   - Trigger: Completion of Chapter 3
   - Next State: Complete understanding of Isaac as robot brain

## Validation Rules

1. Each chapter must provide clear learning objectives aligned with the success criteria
2. Content must maintain university-level academic clarity
3. All concepts must be explained without requiring deep code understanding
4. Diagrams must be described in text form rather than embedded
5. Content must follow simulation-first approach before real-world applications
6. Terminology must remain consistent across all chapters