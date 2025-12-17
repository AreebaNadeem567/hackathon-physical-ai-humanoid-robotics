---
sidebar_position: 2
---

# Topics for Real-Time Data Streaming

## Understanding Topics

In ROS 2, a **topic** is a named bus over which nodes exchange messages. Topics use a publish-subscribe communication pattern where publishers send messages to a topic and subscribers receive messages from the topic. This pattern is ideal for real-time data streaming, such as sensor data, robot state information, or continuously updated perceptions.

## Publish-Subscribe Pattern

### **Publishers and Subscribers**
- **Publishers**: Nodes that send messages to a topic
- **Subscribers**: Nodes that receive messages from a topic
- Multiple publishers can send to the same topic (though not common)
- Multiple subscribers can receive from the same topic (common and powerful)

### **Decoupled Communication**
- Publishers do not need to know who the subscribers are
- Subscribers do not need to know who the publishers are
- The ROS 2 middleware handles message routing between publishers and subscribers
- This decouples the timing and development of different components

## Characteristics of Topics

### **Asynchronous Communication**
- Publishers and subscribers operate independently
- Publishers send messages without waiting for a response
- Subscribers process messages when they arrive
- This enables real-time streaming of data without blocking

### **Unidirectional Data Flow**
- Data flows in one direction: from publishers to subscribers
- Publishers do not receive feedback from subscribers (unlike services or actions)
- This makes topics optimal for sensor data streaming and status updates

### **Named Communication Channels**
- Topics have string names (e.g., `/camera/image_raw`, `/robot/joint_states`)
- Nodes communicate by agreeing on topic names and message types
- Names follow a hierarchical convention similar to file paths

## Quality of Service (QoS) for Topics

Topics support various QoS settings that define how messages are delivered:

### **Reliability**
- **Reliable**: Every message will be delivered if possible
- **Best Effort**: Messages may be lost, but delivery is faster

### **Durability**
- **Transient Local**: Late-joining subscribers receive the last message published
- **Volatile**: New subscribers only receive future messages

### **History Policy**
- **Keep Last**: Maintain a specific number of the most recent messages
- **Keep All**: Maintain all messages (use with caution due to memory)

### **Depth**
- Maximum number of messages to queue when publishing faster than consuming
- Helps manage memory usage during processing delays

## Message Types and Schemas

### **Standard Message Types**
ROS 2 provides common message types in the `std_msgs`, `sensor_msgs`, and `geometry_msgs` packages:
- `std_msgs/String`: Simple text messages
- `sensor_msgs/Image`: Camera images
- `sensor_msgs/JointState`: Joint positions, velocities, and efforts
- `geometry_msgs/Twist`: Linear and angular velocities

### **Custom Message Types**
- Users can define their own message types using `.msg` files
- Messages are automatically converted to language-specific data structures
- Custom messages enable domain-specific communication

## Real-Time Streaming Considerations

### **Frequency and Bandwidth**
- Sensor data can generate high-frequency, high-bandwidth streams
- Camera images, LIDAR scans, and IMU data are common high-data-rate topics
- QoS settings can be tuned for different data characteristics

### **Timing Requirements**
- Some real-time systems require strict timing guarantees
- DDS (the underlying middleware) supports real-time communication profiles
- Message deadlines can be specified to ensure timely delivery

### **Data Consistency**
- For some applications, message ordering is critical
- For others, the most recent data is more valuable than all historical data
- QoS settings can be configured to match these requirements

## Common Topic Patterns in Robotics

### **Sensor Data Streaming**
- `/camera/image_raw`: Raw camera images
- `/scan`: LIDAR scan data
- `/imu/data`: Inertial measurement unit data
- `/joint_states`: Current joint positions and velocities

### **Robot State Information**
- `/tf`: Coordinate transforms between robot frames
- `/odom`: Odometry information
- `/robot_status`: General robot operational state

### **Perception Outputs**
- `/detections`: Object detection results
- `/points`: Point cloud data
- `/map`: Occupancy grid maps

## Example: Topic Communication in Humanoid Robotics

Consider a humanoid robot with multiple sensors:

1. **Camera Driver Node** publishes to `/head_camera/image_raw`
2. **Multiple Subscriber Nodes** might receive this data:
   - Vision Processing Node: Detects objects and people
   - Navigation Node: Uses visual data for obstacle avoidance
   - User Interface Node: Displays camera feed to operator

3. **Joint State Publisher** publishes to `/joint_states` with current joint positions
4. **Multiple Subscriber Nodes** use this information:
   - Balance Controller: Maintains robot stability based on joint positions
   - Visualization Node: Updates robot model display
   - Logging Node: Records joint position history

This architecture allows multiple systems to access the same sensor data efficiently without requiring direct connections between every pair of nodes.

## Best Practices for Topics

### **Topic Naming Convention**
- Use descriptive, hierarchical names
- Follow ROS 2 conventions (e.g., `/namespace/component/data_type`)
- Use underscores for multi-word names

### **Message Design**
- Keep messages focused and efficient
- Include timestamps when timing is important
- Consider bandwidth requirements for message size

### **QoS Selection**
- Use `reliable` for critical data (e.g., safety-related information)
- Use `best_effort` for display data or high-frequency sensor data where occasional loss is acceptable
- Configure history and depth based on consumption patterns

## Summary

Topics enable real-time data streaming in ROS 2 through their publish-subscribe pattern. They are essential for distributing sensor data, robot state information, and perception outputs throughout a robotic system. Understanding how to effectively use topics, including their QoS settings, is crucial for building responsive and efficient robotic applications, particularly in real-time systems like humanoid robots where timely sensor data processing is critical for safety and performance.