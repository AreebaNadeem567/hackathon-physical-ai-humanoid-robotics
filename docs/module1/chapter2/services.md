---
sidebar_position: 3
---

# Services for Request-Response Interactions

## Understanding Services

In ROS 2, a **service** provides a request-response communication pattern between nodes. Unlike topics, which enable asynchronous, one-way communication, services allow a client node to send a request to a server node and receive a response. This pattern is ideal for operations that have a clear input, processing, and output, such as configuration changes, data queries, or blocking operations.

## Request-Response Pattern

### **Service Server and Client**
- **Service Server**: A node that provides a service, waiting for requests and sending responses
- **Service Client**: A node that calls a service, sending a request and waiting for a response
- One server can serve multiple clients simultaneously
- Communication is synchronous from the client's perspective (client waits for response)

### **Blocking Nature**
- When a client calls a service, it typically blocks until the response is received
- The server processes the request and sends back a response
- This ensures that the client receives a definitive answer to its request

## Service Structure

### **Service Definition**
Services are defined using `.srv` files that specify:
- **Request**: The data sent from client to server
- **Response**: The data sent from server to client
- **Separator**: A line with `---` separating request and response fields

Example service definition:
```
# Request: a goal position
geometry_msgs/Pose target_pose
---
# Response: success status
bool success
string message
```

### **Service Types**
ROS 2 provides common service types in packages like `std_srvs`:
- `std_srvs/Empty`: Simple service with no parameters
- `std_srvs/SetBool`: Service to set a boolean value
- `std_srvs/Trigger`: Service that performs an action and returns success/failure

Custom service types can be defined to match specific application needs.

## Characteristics of Services

### **Synchronous Communication**
- Client requests block execution until the response is received
- Server processes requests sequentially or in parallel depending on implementation
- This ensures that operations requiring a definitive response are completed before proceeding

### **Bidirectional Data Flow**
- Request data flows from client to server
- Response data flows from server to client
- This enables complex interactions with feedback

### **Named Communication**
- Services have string names (e.g., `/save_map`, `/set_mode`)
- Nodes communicate by agreeing on service names and message types
- Names follow a hierarchical convention similar to topics

## Common Use Cases for Services

### **Configuration and Control**
- `/set_parameters`: Change node parameters dynamically
- `/set_mode`: Set robot operational mode (e.g., autonomous, manual)
- `/enable_motors`: Enable or disable motor power

### **Data Queries**
- `/get_map`: Retrieve the current map from a mapping node
- `/get_plan`: Request a path from a planning node
- `/get_state`: Retrieve the current state of a system

### **One-Time Operations**
- `/save_calibration`: Save sensor calibration data
- `/reset_odometry`: Reset robot odometry
- `/trigger_camera`: Capture and return a single camera image

## Service Implementation Considerations

### **Timeout Handling**
- Service calls should include timeout values to avoid indefinite blocking
- Clients should handle cases where services are unavailable
- Proper error handling ensures robust system behavior

### **Service Reliability**
- Service servers should handle requests gracefully
- Error responses should provide meaningful diagnostic information
- Multiple servers for the same service are possible but complex to manage

## Example: Service Communication in Humanoid Robotics

Consider a humanoid robot with a calibration system:

### **Calibration Service Server**
- Service name: `/calibrate_robot`
- Request: Calibration parameters (joint ranges, precision, etc.)
- Response: Success status and calibration report

### **Calibration Service Client**
- Requests calibration with specific parameters
- Waits for the calibration to complete
- Receives confirmation and calibration data

This service pattern ensures that:
- The calibration process is completed before returning control
- The client receives detailed results about the calibration
- The process is encapsulated and can be called from different contexts

## Quality of Service for Services

### **Reliability**
- Services are typically configured for reliable communication
- Ensures requests and responses are delivered successfully

### **Durability**
- Less critical for services since communication is immediate
- Primarily important for service discovery

## Best Practices for Services

### **Service Design**
- Use services for operations that require a response
- Keep service operations relatively quick to avoid blocking clients for long periods
- Provide meaningful error messages in service responses

### **Client Implementation**
- Always implement timeout handling
- Gracefully handle service unavailability
- Consider implementing retry logic for critical services

### **Server Implementation**
- Handle multiple simultaneous requests appropriately
- Implement proper error handling and logging
- Ensure service operations are thread-safe if handling concurrent requests

## When to Use Services vs. Other Communication Patterns

### **Services vs. Topics**
- Use **services** for: Request-response interactions, configuration changes, one-time operations
- Use **topics** for: Continuous data streaming, status updates, sensor data distribution

### **Services vs. Actions**
- Use **services** for: Quick operations with immediate results
- Use **actions** for: Long-running operations that might be canceled or provide feedback

## Summary

Services provide the request-response communication pattern essential for operations that require a definitive answer or result. They are crucial for configuration, control, and query operations in robotic systems. Understanding when and how to use services appropriately is important for creating robust and responsive robotic applications, especially in systems like humanoid robots where specific operations (like calibration or mode changes) require synchronous execution and confirmation.