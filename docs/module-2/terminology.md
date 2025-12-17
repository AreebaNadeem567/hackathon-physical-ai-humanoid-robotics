# Terminology for Module 2: The Digital Twin (Gazebo & Unity)

## Core Concepts

- **Digital Twin**: A virtual replica of a physical robot or system that simulates its behavior, characteristics, and responses in a virtual environment. In robotics, it allows for testing and validation before physical deployment.

- **Simulation-First Development**: A development approach where robotic systems are designed, tested, and validated in virtual environments before being deployed on physical hardware.

- **Gazebo**: An open-source 3D robotics simulator that provides accurate physics simulation, high-quality graphics, and convenient programmatic interfaces for robotic systems.

- **Physics Engine**: Software that simulates the behavior of physical objects, including gravity, collisions, and forces. Gazebo supports multiple engines including ODE, Bullet, and DART.

- **Rigid Body Dynamics**: The simulation of objects that maintain their shape and do not deform under applied forces, a fundamental aspect of most robot simulation.

## Simulation Components

- **Scene**: The virtual environment in which the robot operates, containing objects, terrain, lighting, and other environmental elements.

- **Model**: A representation of a physical object in the simulation, including its geometry, mass, material properties, and other physical characteristics.

- **Joint**: A connection between two bodies that constrains their relative movement, simulating real-world mechanical joints like hinges, ball joints, or sliders.

- **Link**: A rigid component of a robot model that has mass and inertial properties.

- **Plugin**: Custom code that adds functionality to the simulation, such as custom controllers, sensors, or physics behaviors.

## Physics Simulation Concepts

- **ODE (Open Dynamics Engine)**: A physics engine focused on simulating rigid body dynamics with good performance characteristics.

- **Bullet Physics**: A professional 3D collision detection and multi-physics simulation library.

- **DART (Dynamic Animation and Robotics Toolkit)**: A physics engine specializing in dynamics and motion planning for robotics and computer animation.

- **Collision Detection**: The computational process of determining when two or more objects in a simulation come into contact.

- **Contact Forces**: The forces that arise when two objects in the simulation make contact, simulating the physical interaction.

- **Gravity Simulation**: The modeling of gravitational forces acting on objects in the simulation environment.

## Sensor Simulation

- **LiDAR Simulation**: The virtual simulation of Light Detection and Ranging sensors, producing measurements of distances to surrounding objects.

- **Depth Camera Simulation**: The virtual simulation of cameras that capture both color and depth information for 3D scene understanding.

- **IMU Simulation**: The virtual simulation of Inertial Measurement Units that measure acceleration and angular velocity.

- **Sensor Noise Modeling**: The addition of realistic noise patterns to simulated sensor data to match the characteristics of real sensors.

- **Sensor Latency**: The intentional delay added to simulated sensor data to reflect the processing delays present in real sensors.

## Humanoid Robotics Specific Terms

- **Humanoid Robot**: A robot with a human-like body structure, typically featuring a head, torso, two arms, and two legs.

- **Balance Control**: The control algorithms that maintain the robot's center of mass within its support polygon to prevent falling.

- **Forward Kinematics**: Calculating the position of the robot's end-effectors based on joint angles.

- **Inverse Kinematics**: Calculating joint angles required to position the robot's end-effectors at specific locations.

- **Center of Mass (CoM)**: The point where the mass of the robot is considered to be concentrated for balance calculations.

## Simulation Benefits and Limitations

- **Safety Testing**: The ability to test robotic behaviors in potentially dangerous scenarios without risk of physical damage.

- **Cost Reduction**: Reduced expenses associated with hardware testing, damage repair, and prototyping.

- **Repeatability**: The ability to run identical tests multiple times to validate results and debug issues.

- **Simulation-to-Reality Gap**: The differences between simulated and real-world behavior that can affect the validity of simulation results.

## Unity-Specific Terms (Conceptual)

- **Unity**: A 3D game development engine that can be used for robot simulation and visualization.

- **URDF (Unified Robot Description Format)**: An XML format for representing robot models, supported by both Gazebo and Unity.

- **Asset**: A component in Unity such as a 3D model, texture, script, or animation that can be used in a simulation.