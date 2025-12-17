# Terminology for Module 3: The AI-Robot Brain (NVIDIA Isaac™)

## NVIDIA Isaac Platform

- **NVIDIA Isaac**: NVIDIA's robotics platform combining hardware (Jetson, Drive), software (Isaac ROS, Isaac Sim), and AI tools for developing and deploying intelligent robots.

- **Isaac ROS**: Collection of hardware-accelerated ROS 2 packages that enable robots to perceive and navigate the world using NVIDIA AI and simulation technologies.

- **Isaac Sim**: NVIDIA's robotics simulator built on NVIDIA Omniverse, providing high-fidelity physics simulation and synthetic data generation for training AI models.

- **Isaac AI**: The cognitive component of the NVIDIA Isaac platform, encompassing perception, navigation, and decision-making algorithms optimized for NVIDIA hardware.

- **Jetson Platform**: NVIDIA's family of AI computers designed for autonomous machines, including Jetson Nano, Xavier NX, and AGX Orin.

## Perception and AI Concepts

- **Synthetic Data Generation**: Creating artificial training data in simulation that mimics real-world sensor data for training AI models.

- **Domain Randomization**: Technique of randomizing environmental properties in simulation to improve the transfer of AI models from simulation to reality.

- **Sim-to-Real Transfer**: The process of taking AI models trained in simulation and applying them effectively in real-world robotic systems.

- **Photorealistic Simulation**: Simulation that produces visual output indistinguishable from real-world camera images, essential for training vision-based AI systems.

- **Hardware-Accelerated Perception**: Using specialized hardware (like NVIDIA GPUs) to run perception algorithms faster than real-time.

## Navigation and Mapping

- **VSLAM (Visual Simultaneous Localization and Mapping)**: Algorithm that uses visual input to build a map of the environment while simultaneously determining the robot's location within that map.

- **SLAM (Simultaneous Localization and Mapping)**: Process of mapping an unknown environment while tracking the robot's location within it.

- **Nav2 (Navigation 2)**: The second-generation ROS navigation stack providing path planning, obstacle avoidance, and localization for mobile robots.

- **Path Planning**: Algorithm for finding optimal paths for robots to navigate from their current location to a goal location.

- **Trajectory Planning**: Process of creating smooth, dynamically feasible motion paths for robot actuators.

## Robotics Software Stack

- **Robot Middleware**: Communication layer (like ROS 2) that connects different software components of a robotic system.

- **Perception Pipeline**: Series of processing steps that transform raw sensor data into meaningful information for robot decision-making.

- **AI Inference**: Process of using a trained AI model to make predictions or decisions based on input data.

- **Reinforcement Learning**: Machine learning approach where an agent learns to make decisions by interacting with an environment and receiving rewards.

- **Cognitive Robotics**: Field of robotics focused on enabling robots to perform tasks requiring higher-level reasoning and decision-making.

## NVIDIA-Specific Technologies

- **CUDA**: Parallel computing platform and programming model created by NVIDIA for general computing on GPUs.

- **TensorRT**: High-performance deep learning inference optimizer and runtime for production deployment.

- **Omniverse**: NVIDIA's simulation and 3D design collaboration platform that powers Isaac Sim.

- **CUDA-Accelerated Libraries**: NVIDIA's collection of libraries (like cuDNN, cuBLAS) optimized for GPU computing.

- **Deep Learning Accelerator (DLA)**: Specialized processing core in NVIDIA Jetson platforms for efficient AI inference.

## Humanoid Robotics Concepts

- **Embodied Intelligence**: AI systems that interact with the physical world through robotic bodies, requiring integration of perception, reasoning, and action.

- **Locomotion Control**: Algorithms that enable robots to move in a stable and coordinated manner, especially critical for humanoid robots.

- **Multi-Sensor Fusion**: Combining information from multiple sensors to improve perception and decision-making accuracy.

- **Balance Control**: Algorithms that maintain a robot's center of mass to prevent falling, especially important for bipedal robots.

- **Human-Robot Interaction**: The design and implementation of robots that can safely and effectively interact with humans.

## Simulation Concepts

- **Physics Engine**: Software component that simulates physical interactions, forces, and motion in virtual environments.

- **Contact Materials**: Parameters that define how surfaces interact when they come into contact, including friction, restitution, and other physical properties.

- **SDF (Simulation Description Format)**: XML-based format for describing robot models and environments in Gazebo and Isaac Sim.

- **URDF (Unified Robot Description Format)**: XML format for representing robot models, including kinematics, dynamics, and visual properties.

- **Scene Graph**: Hierarchical representation of objects in a 3D environment, used in simulation engines.