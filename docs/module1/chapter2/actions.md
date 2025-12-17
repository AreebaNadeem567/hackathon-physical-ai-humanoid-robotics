---
sidebar_position: 4
---

# Actions for Long-Running Robot Behaviors

## Understanding Actions

In ROS 2, an **action** is a communication pattern designed for long-running tasks that provide continuous feedback and can be preempted. Actions combine aspects of both services and topics, making them ideal for robot behaviors that take significant time to complete, might need to be canceled, and should provide progress updates. Examples include navigation to a goal, trajectory execution, or object manipulation tasks.

## Components of Actions

### **Goal**
- Sent from the client to the server to initiate a long-running task
- Contains parameters for the task (e.g., destination coordinates, manipulation plan)
- Triggers the start of the action execution

### **Feedback**
- Continuously sent from the server to the client during task execution
- Provides information about the current progress (e.g., distance to goal, percentage complete)
- Allows the client to monitor the task and make decisions based on progress

### **Result**
- Sent from the server to the client when the task completes
- Contains the final outcome of the action (e.g., final position, success/failure status)
- Signals that the task has finished execution

## Action Architecture

### **Action Server**
- Provides the action implementation
- Receives goals from clients
- Sends feedback during execution
- Sends results when tasks complete
- Handles goal preemption and cancellation requests

### **Action Client**
- Sends goals to the action server
- Receives feedback during execution
- Receives the final result when the task completes
- Can cancel or preempt running goals

## Characteristics of Actions

### **Long-Running Operations**
- Designed for tasks that take significant time (seconds to minutes)
- Examples: Navigation to distant locations, complex manipulation tasks, calibration procedures
- Unlike services, actions don't block the client indefinitely

### **Feedback Capability**
- Provides continuous updates on task progress
- Enables clients to monitor execution and react appropriately
- Critical for safety and user experience in robotic applications

### **Preemption and Cancellation**
- Goals can be canceled or preempted during execution
- Enables responsive behavior when priorities change
- Critical for safety in dynamic environments

### **Status Tracking**
- Clients can query the status of running goals
- Servers report execution states (active, succeeded, canceled, aborted)
- Enables sophisticated task management and coordination

## Action States

### **Goal States**
- **PENDING**: Goal is received but not yet executed
- **ACTIVE**: Goal is currently being processed
- **SUCCEEDED**: Goal completed successfully
- **ABORTED**: Goal terminated due to failure
- **CANCELED**: Goal was canceled by client

### **Client Capabilities**
- Send new goals
- Cancel currently active goals
- Request preemption (replace current goal with new one)
- Query status of goals

## Action Definition Structure

### **Action Definition File (.action)**
Actions are defined using `.action` files that specify three parts separated by `---`:

```
# Goal definition: parameters for the action
geometry_msgs/PoseStamped target_pose
float32 approach_speed
---
# Result definition: output when action completes
bool success
string message
geometry_msgs/PoseStamped final_pose
---
# Feedback definition: ongoing updates during execution
float32 distance_remaining
string status_message
float32 progress_percentage
```

## Common Use Cases in Robotics

### **Navigation Actions**
- **Goal**: Navigate to a specific location
- **Feedback**: Distance to goal, estimated time remaining, current status
- **Result**: Success status, final position, error message if failure

### **Manipulation Actions**
- **Goal**: Grasp an object at specific coordinates
- **Feedback**: Current joint positions, gripper status, object detection updates
- **Result**: Success of grasp, object properties, error information

### **Calibration Actions**
- **Goal**: Perform system calibration with specified parameters
- **Feedback**: Current calibration step, progress percentage
- **Result**: Calibration success, calibration parameters, error details

## Implementation Considerations

### **Server Responsibilities**
- Accept and validate goals
- Execute the long-running process
- Publish feedback at regular intervals
- Handle cancellation requests appropriately
- Report accurate status and results

### **Client Responsibilities**
- Construct and send appropriate goals
- Handle feedback for monitoring and decision-making
- Decide when to cancel or preempt actions
- Process results appropriately

### **Threading Considerations**
- Action servers typically run execution in separate threads
- Proper synchronization is needed when shared resources are accessed
- Feedback should not block the main execution thread

## Example: Navigation Action in Humanoid Robotics

Consider a humanoid robot performing navigation:

### **Action Server: Move Base Node**
- Accepts navigation goals via the `NavigateToPose` action
- Plans a path and executes it, controlling the robot's motion
- Sends feedback with distance remaining, current status, and progress
- Reports the final result when navigation completes or fails

### **Action Client: Mission Control Node**
- Sends navigation goals based on mission requirements
- Monitors feedback to track progress and detect issues
- Cancels navigation if higher-priority tasks arrive or safety concerns arise
- Processes the result to determine next steps in the mission

This action-based approach allows the mission control to:
- Send navigation commands without blocking other operations
- Monitor progress and respond to changes in the environment
- Cancel navigation if the situation changes (e.g., emergency, new priority)
- Receive detailed results to inform subsequent decisions

## Quality of Service for Actions

### **Reliability**
- Action communication typically uses reliable delivery
- Ensures goals, feedback, and results are delivered accurately

### **Real-time Considerations**
- Feedback rates can be configured based on application needs
- Action servers should handle preemption requests promptly for safety

## Best Practices for Actions

### **Action Design**
- Use actions for long-running tasks that benefit from feedback
- Design feedback messages to be informative but not excessive
- Implement proper cancellation handling for safety-critical operations

### **Client Implementation**
- Implement timeout handling for goal acceptance
- Monitor feedback to detect potential issues early
- Use preemption appropriately when goals need to be changed

### **Server Implementation**
- Provide meaningful feedback at regular intervals
- Handle cancellation requests gracefully
- Report accurate status and results for debugging and monitoring

## When to Use Actions vs. Other Communication Patterns

### **Actions vs. Services**
- Use **actions** for: Long-running operations with feedback and preemption
- Use **services** for: Quick operations with immediate results

### **Actions vs. Topics**
- Use **actions** for: Goal-oriented tasks with defined start and end
- Use **topics** for: Continuous data streaming without defined goal

## Summary

Actions are essential for long-running robot behaviors that require feedback, can be canceled, and have defined start and end states. They enable sophisticated robot behaviors in applications like navigation, manipulation, and calibration. Understanding actions is crucial for developing responsive and safe robotic systems, particularly in humanoid robots where complex, long-running tasks are common and safety considerations require the ability to interrupt operations.