---
sidebar_position: 5
---

# Diagrams and Visual Representations for Chapter 1

## 1. ROS 2 Architecture Overview

**Textual Description**: 
This diagram shows the layered architecture of ROS 2:
- Top Layer: Application nodes (written in various languages like Python, C++, etc.)
- Middle Layer: Client libraries (rclpy for Python, rclcpp for C++, etc.)
- Lower Layer: ROS Middleware (RMS) implementing DDS specification
- Bottom Layer: Network Protocol (e.g., UDP/IP, shared memory)

The arrows indicate how nodes communicate via topics, services, and actions through the middleware layer. Each client library (rcl) provides the same ROS concepts regardless of the programming language used.

## 2. Publish-Subscribe Communication Pattern

**Textual Description**:
This diagram illustrates the publish-subscribe pattern:
- A "Sensor Driver" node publishes messages to a topic named "/camera/image_raw"
- Multiple subscriber nodes ("Image Processor", "Object Detector") subscribe to the same topic
- Arrows show the flow of messages from publisher to subscribers
- The middleware handles message distribution, so publishers don't need to know about subscribers

## 3. ROS 2 as the Robotic Nervous System

**Textual Description**:
This diagram depicts ROS 2 as a nervous system:
- Left side: Various sensors (Camera, LiDAR, IMU, Force/Torque sensors)
- Center: The ROS 2 middleware layer (represented as a neural network-like structure)
- Right side: Various actuators (Joint Controllers, Grippers, Displays)
- Arrows show bidirectional communication between sensors and ROS 2, and between ROS 2 and actuators
- Intermediate processing nodes (Perception, Planning, Control) are shown between the middleware and various hardware

## 4. Comparison: Traditional vs. ROS 2 Architecture

**Textual Description**:
A split-screen diagram comparing architectures:
- Left side (Traditional): Centralized architecture with a single application block containing all functionality
- Arrows show direct function calls between components within the application
- Right side (ROS 2): Distributed architecture with multiple independent nodes
- Dashed lines indicate network connections between nodes
- Arrows show message passing via the ROS 2 middleware layer

## 5. Quality of Service (QoS) Profiles

**Textual Description**:
This diagram shows how different data types require different QoS settings:
- Top row: "Sensor Data" with Best Effort delivery (some packets can be lost for visual data)
- Middle row: "Control Commands" with Reliable delivery and Deadline QoS
- Bottom row: "Safety Messages" with Reliable delivery, High Priority, and Latched durability
- Each row shows example message flows with different reliability and timing characteristics

## 6. Real-World Humanoid Robot Example

**Textual Description**:
A humanoid robot with labeled communication pathways:
- Sensors distributed across the robot body (head camera, torso IMU, foot pressure sensors)
- Computing units in different locations (head, torso, backpack)
- Arrows represent ROS 2 communication channels between components
- Example nodes shown inside computing units: "Vision Node", "Balance Controller", "Path Planner", etc.
- Wireless connection to external base station for remote monitoring

## 7. Component Independence

**Textual Description**:
This diagram shows how components can be independently developed and tested:
- A development environment box with "Node A" being tested
- A simulator box with "Node B" being tested
- A real robot box with "Node C" being tested
- Each can operate independently during development, then integrated through ROS 2 topics/services

These diagrams help visualize the distributed, modular nature of ROS 2-based robotic systems and how components interact through the middleware layer.