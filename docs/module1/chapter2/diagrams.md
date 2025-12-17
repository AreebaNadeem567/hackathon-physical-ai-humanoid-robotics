---
sidebar_position: 6
---

# Diagrams and Visual Representations for Chapter 2

## 1. Node Communication Architecture

**Textual Description**:
This diagram shows the relationship between different nodes in a typical robotic system:
- Left side: "Camera Driver Node" with publisher icon publishing to "/camera/image_raw"
- Center: "Vision Processing Node" with subscriber icon receiving from "/camera/image_raw", and publisher icon publishing to "/object_detections"
- Right side: "Navigation Node" with subscriber icon receiving from "/object_detections"
- Arrows indicate the flow of data between nodes through ROS 2 topics
- The middleware layer sits below, handling the message distribution

## 2. Topic Communication Pattern

**Textual Description**:
Illustrates the publish-subscribe pattern:
- Top row: "Sensor Node" publishing messages to topic "/sensor_data"
- Middle row: ROS 2 middleware with topic "/sensor_data" in the center
- Bottom row: Multiple subscriber nodes ("Controller A", "Logger", "GUI") all receiving from the same topic
- Arrows show one-to-many communication where one publisher sends to multiple subscribers
- Time arrows indicate the continuous streaming nature of topics

## 3. Service Communication Pattern

**Textual Description**:
Shows the request-response pattern:
- "Service Client" on the left with a request arrow pointing to "Service Server" on the right
- Request arrow labeled "Request Data"
- Response arrow going back from server to client labeled "Response Data"
- Dashed arrows indicate the synchronous nature where client waits for response
- Timeline below shows client blocked during service call duration

## 4. Action Communication Pattern

**Textual Description**:
Illustrates the goal-feedback-result pattern:
- Top section: "Action Client" sends "Goal" to "Action Server"
- Center: Bidirectional communication channel with:
  - "Feedback" flowing from server to client (dashed arrow)
  - "Cancel/Preempt" flowing from client to server (dashed arrow)
- Bottom: "Result" flowing from server to client when complete
- Timeline shows stages: Goal received → Active execution with feedback → Result returned

## 5. Quality of Service Settings Impact

**Textual Description**:
Comparison of different QoS profiles:
- Top row: Reliable delivery with all messages reaching subscriber
- Middle row: Best effort delivery with some messages potentially lost
- Bottom row: Different history policies showing how many messages are kept in queue
- Each row has publisher on left, subscriber on right, with message flow arrows

## 6. Humanoid Robot Communication Architecture

**Textual Description**:
A humanoid robot with labeled communication patterns:
- Left: High-level mission planner using actions to control navigation
- Center: Mid-level controllers using services to configure robot modes
- Right: Low-level controllers using topics to share real-time sensor data
- Multiple arrows show the different communication patterns working together
- Labels indicate: Action arrows, Service arrows, Topic arrows

## 7. Coordination Hierarchy

**Textual Description**:
A hierarchical diagram showing levels of coordination:
- Top level: "Mission Planning" using Actions for long-term goals
- Middle level: "Behavior Control" using Services for mode changes and configuration
- Bottom level: "Real-time Control" using Topics for sensor/actuator communication
- Arrows indicate information flow between levels
- Each level labeled with its primary communication pattern

## 8. Example Task: Object Grasping

**Textual Description**:
A complete task breakdown using all communication patterns:
- Start: Action client sends "Grasp Object" goal
- Service call: Request to configure gripper for object type
- Topic streams: Continuous sensor data (camera, joint states, force sensors)
- Feedback: Action server provides progress updates
- Result: Final outcome of grasp operation
- Each phase clearly labeled with the communication pattern used

## 9. Safety Coordination System

**Textual Description**:
Diagram showing safety systems using multiple communication patterns:
- Continuous monitoring via topic subscriptions (joint limits, temperature, etc.)
- Immediate responses via service calls (emergency stop, safe position)
- Coordinated safety procedures via actions (fall recovery, shutdown sequence)
- Different colors or linestyles distinguishing safety-critical communications

## 10. Time Synchronization

**Textual Description**:
Timeline showing how all three patterns work together:
- Horizontal timeline with different time periods
- Action: Long-duration block representing a navigation action
- Services: Short vertical lines representing quick configuration calls
- Topics: Continuous data stream along the timeline
- Shows how different patterns operate at different time scales

These diagrams help visualize how topics, services, and actions work together in ROS 2-based robotic systems.