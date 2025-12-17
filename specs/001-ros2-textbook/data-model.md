# Data Model: ROS 2 AI-Native Textbook - Module 1

## Core Entities

### ROS 2
- **Description**: Flexible framework for developing robot applications that provides services such as hardware abstraction, device drivers, libraries, and message-passing functionality
- **Fields**:
  - name: string (e.g., "ROS 2 Humble Hawksbill")
  - version: string
  - architecture: string (DDS-based)
  - purpose: string ("Robot Operating System middleware")
- **Relationships**:
  - Contains: Nodes, Topics, Services, Actions
  - Connects: Sensors, AI, Actuators

### Middleware
- **Description**: Software infrastructure that enables communication and data management across distributed systems, serving as the "nervous system" of robotic systems
- **Fields**:
  - definition: string
  - role: string ("Communication coordinator")
  - characteristics: array<string>
- **Relationships**:
  - Implemented_by: ROS 2

### Node
- **Description**: Individual processes that perform computation in ROS 2, representing modular computational units that can communicate with other nodes
- **Fields**:
  - id: string (unique identifier)
  - name: string
  - functionality: string
  - status: enum (active, inactive, error)
- **Relationships**:
  - Publishes_to: Topic
  - Subscribes_to: Topic
  - Communicates_with: Node
  - Belongs_to: ROS 2

### Topic
- **Description**: Communication channels through which nodes send and receive data in a publish-subscribe pattern for real-time data streaming
- **Fields**:
  - name: string
  - data_type: string (message type)
  - qos_profile: object (quality of service settings)
  - direction: enum (publish, subscribe, bidirectional)
- **Relationships**:
  - Published_by: Node
  - Subscribed_by: Node
  - Part_of: ROS 2

### Service
- **Description**: Request-response communication pattern used for synchronous interactions between nodes
- **Fields**:
  - name: string
  - request_type: string (request message type)
  - response_type: string (response message type)
  - status: enum (available, busy, unavailable)
- **Relationships**:
  - Provided_by: Node
  - Used_by: Node
  - Part_of: ROS 2

### Action
- **Description**: Communication pattern for long-running robot behaviors that typically have goal, feedback, and result components
- **Fields**:
  - name: string
  - goal_type: string
  - feedback_type: string
  - result_type: string
  - status: enum (idle, active, succeeded, cancelled, aborted)
- **Relationships**:
  - Managed_by: Node
  - Invoked_by: Node
  - Part_of: ROS 2

### Python Agent
- **Description**: Software components written in Python that implement AI logic and connect to robot controllers via ROS 2 interfaces
- **Fields**:
  - name: string
  - purpose: string
  - implemented_with: string ("rclpy")
  - capabilities: array<string>
- **Relationships**:
  - Connects_to: ROS 2
  - Controls: Robot Components
  - Implements: AI Logic

### Embodied Intelligence System
- **Description**: AI systems that interact with the physical world through robotic bodies, requiring tight integration between software and hardware
- **Fields**:
  - name: string
  - description: string
  - components: array<string>
  - interaction_model: string
- **Relationships**:
  - Uses: ROS 2
  - Contains: Python Agents
  - Interacts_with: Physical Environment

### Humanoid Robot
- **Description**: Robots with human-like characteristics, requiring complex coordination between multiple subsystems
- **Fields**:
  - name: string
  - degrees_of_freedom: integer
  - sensors: array<string>
  - actuators: array<string>
- **Relationships**:
  - Controlled_by: ROS 2
  - Orchestrated_by: Nodes, Topics, Services, Actions

## Relationships Overview

- **ROS 2** contains and manages **Nodes**, **Topics**, **Services**, and **Actions**
- **Nodes** communicate through **Topics**, **Services**, and **Actions**
- **Python Agents** interface with **ROS 2** using **rclpy**
- **Embodied Intelligence Systems** utilize **ROS 2** as middleware
- **Humanoid Robots** depend on **ROS 2** for subsystem coordination

## State Transitions

### Node States:
- inactive → active (on activation)
- active → error (on failure)
- error → inactive (on recovery)

### Service States:
- unavailable → available (on service startup)
- available → busy (during request processing)
- busy → available (after response)
- busy → unavailable (on service failure)

### Action States:
- idle → active (when goal accepted)
- active → succeeded (when goal completed)
- active → cancelled (when goal cancelled)
- active → aborted (when goal fails)