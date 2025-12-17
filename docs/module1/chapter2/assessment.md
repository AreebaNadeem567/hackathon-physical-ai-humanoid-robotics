---
sidebar_position: 8
---

# Assessment Questions for Chapter 2

## Comprehension Questions

1. **Define the three main communication patterns in ROS 2 and explain when each one is most appropriate.**
   - Answer: The three main communication patterns are:
     - **Topics**: For publish-subscribe, real-time data streaming (e.g., sensor data)
     - **Services**: For request-response interactions (e.g., configuration changes)
     - **Actions**: For long-running tasks with feedback and cancellation (e.g., navigation goals)

2. **Explain the publish-subscribe pattern and give an example of when it's appropriate in a robotic system.**
   - Answer: In the publish-subscribe pattern, publishers send messages to topics without knowing who subscribes, and subscribers receive messages from topics without knowing who publishes. It's appropriate for real-time data streaming, such as a camera driver publishing images that multiple nodes (vision processing, logging, visualization) consume simultaneously.

3. **What is Quality of Service (QoS) in ROS 2 topics and why is it important for robotic systems?**
   - Answer: QoS defines how messages are delivered in terms of reliability, durability, history, and depth. It's important for robotics because different data types have different requirements (e.g., safety-critical data needs reliable delivery while visual data might tolerate some loss).

4. **Describe the difference between services and actions in ROS 2.**
   - Answer: Services provide synchronous request-response communication for quick operations, while actions are designed for long-running tasks that require feedback and can be canceled. Services block the client until response, while actions allow the client to continue other operations while monitoring progress.

## Application Questions

5. **You're designing a humanoid robot system that needs to navigate to different locations based on user commands. Which communication pattern would you use for each of the following components and why?**
   a) Sending the navigation goal
   b) Receiving real-time position updates during navigation
   c) Checking if the robot is ready to receive a new navigation goal
   
   - Answer: 
     a) Actions - for sending navigation goals (long-running task with feedback and potential cancellation)
     b) Topics - for real-time position updates (continuous data streaming)
     c) Services - for checking readiness status (synchronous request-response)

6. **In a humanoid robot performing object manipulation, design the communication pattern for the following scenarios:**
   a) Streaming camera images to multiple processing nodes
   b) Requesting the robot to move its arm to a specific position
   c) Executing a complex grasping sequence that can take several seconds
   
   - Answer:
     a) Topics - for streaming camera images (real-time data distribution)
     b) Services - for single arm position request (synchronous result needed)
     c) Actions - for grasping sequence (long-running task with feedback/cancellation)

## Analysis Questions

7. **Analyze the trade-offs of using topics versus services for updating robot parameters in a humanoid robot system.**
   - Answer: Topics provide asynchronous, real-time updates and can be received by multiple nodes simultaneously, but don't provide confirmation of receipt. Services provide synchronous confirmation of parameter updates, but block the caller and don't allow multiple receivers. Topics are better for continuously changing parameters, while services are better for critical parameter updates that require confirmation.

8. **A humanoid robot has a complex task that could take several minutes to complete. During this task, you need to monitor progress and potentially cancel the operation if safety concerns arise. Which communication pattern should you use and why?**
   - Answer: Actions should be used because they're designed for long-running tasks. They provide continuous feedback for monitoring progress, can be canceled when safety concerns arise, and don't block the client indefinitely like a service might.

## Synthesis Questions

9. **Design a communication architecture for a humanoid robot performing a coordinated task (e.g., walking while waving). Identify at least 5 nodes and specify which communication patterns they would use to coordinate with each other.**
   - Answer: A possible architecture:
     - Walking Controller: Uses topics to receive sensor data and publish motor commands
     - Arm Controller: Uses topics for joint state updates and commands
     - Coordination Node: Uses services to check the status of other controllers
     - Task Manager: Uses actions to coordinate the overall walking+waving task
     - Safety Monitor: Uses topics to subscribe to all sensor and state data

10. **Consider a multi-robot system where humanoid robots collaborate on a task. How would you structure the communication between robots using ROS 2 patterns?**
    - Answer: The system might use:
      - Topics for broadcasting sensor data and status information between robots
      - Services for direct robot-to-robot requests (e.g., asking for specific data)
      - Actions for coordinated multi-robot tasks with progress feedback
      - Custom messages with timestamps and robot IDs to distinguish between sources

## Evaluation Questions

11. **Evaluate the appropriateness of using services for controlling the joints of a humanoid robot during real-time walking. What problems might arise and what would be a better approach?**
    - Answer: Using services would cause problems because:
      - Synchronous calls would block the controller, potentially missing timing constraints
      - Joint control requires high-frequency updates that services cannot efficiently handle
      - Multiple actuators need coordinated control, which services don't facilitate
      
      A better approach would be to use topics for publishing joint commands at high frequency, potentially with QoS settings tuned for real-time delivery.

12. **A robot's navigation action is taking longer than expected. What QoS or architectural considerations might you implement to better handle such situations?**
    - Answer: Considerations might include:
      - Using actions with appropriate feedback intervals to monitor progress
      - Implementing client-side timeouts for action calls
      - Configuring services for emergency stop capability
      - Using topics to continuously broadcast robot status for monitoring systems
      - Designing the action server to provide meaningful feedback about why navigation is taking longer

## Reflection Questions

13. **How do the three communication patterns in ROS 2 reflect different aspects of human communication?**
    - Answer: This is open-ended, but might include comparisons like:
      - Topics similar to broadcasting information to a group
      - Services similar to asking a specific person a question
      - Actions similar to assigning a complex task with progress updates

14. **Why might a humanoid robot system benefit from using all three communication patterns rather than standardizing on just one?**
    - Answer: Different patterns optimize for different requirements:
      - Topics for efficient data distribution and real-time streaming
      - Services for synchronous operations requiring confirmation
      - Actions for complex tasks that need progress monitoring and interruption capability
      - A single pattern would be suboptimal for at least some of these requirements