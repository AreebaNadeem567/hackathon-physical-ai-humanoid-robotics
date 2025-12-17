---
sidebar_position: 4
---

# Comparing ROS 2 to Traditional Software Systems

## Traditional Software Applications

Traditional software applications typically follow a centralized architecture:

### **Architecture Characteristics**
- **Single Process**: Most computation happens within a single process or tightly coupled processes
- **Direct Function Calls**: Components communicate through direct function calls or method invocations
- **Shared Memory**: Components often share memory spaces for efficient data exchange
- **Synchronous Execution**: Operations typically follow a synchronous, sequential execution model
- **Deterministic Environment**: The software environment is controlled and predictable

### **Development Approach**
- All components developed as part of a single application
- Deployment to a single machine or controlled environment
- Testing done in isolation from physical systems
- Performance concerns focused on CPU and memory optimization

## Robotic Software Systems with ROS 2

Robotic software systems using ROS 2 follow a distributed architecture:

### **Architecture Characteristics**
- **Distributed Processes**: Computation happens across multiple processes, potentially on different machines
- **Message Passing**: Components communicate through published messages, services, and actions
- **Network Communication**: Even on the same robot, components often communicate over network protocols
- **Asynchronous Execution**: Components operate independently and asynchronously
- **Dynamic Environment**: The system must adapt to changing physical conditions

### **Development Approach**
- Components developed as independent nodes that can be reused across different robots
- Deployment across distributed hardware (computers, microcontrollers, etc.)
- Testing with both simulation and real hardware
- Performance concerns include real-time constraints and safety

## Detailed Comparison

### **Component Communication**

| Traditional Software | ROS 2-Based Robotics |
|----------------------|----------------------|
| Direct function calls: `result = processData(input)` | Message passing: Publisher posts to topic, subscriber receives asynchronously |
| Synchronous execution | Asynchronous, event-driven execution |
| Tightly coupled components | Loosely coupled, independent components |
| Shared memory access | Data passed through middleware |

### **System Design Philosophy**

| Traditional Software | ROS 2-Based Robotics |
|----------------------|----------------------|
| Monolithic or layered architecture | Component-based, modular architecture |
| All functionality in one application | Distributed across multiple nodes |
| Static system structure | Dynamic system with nodes starting/stopping |
| Single failure point possible | Fault-tolerant through distributed design |

### **Development and Testing**

| Traditional Software | ROS 2-Based Robotics |
|----------------------|----------------------|
| Can test in isolation | Often requires simulation or real hardware |
| Unit testing of functions/methods | Integration testing of node communication |
| Static inputs and outputs | Dynamic inputs from sensors, outputs to actuators |
| Deterministic behavior | Non-deterministic due to timing and environment |

## Example: Image Processing

### **Traditional Software Approach**
```python
def process_camera_image(raw_data):
    # Process the image directly
    processed_image = apply_filters(raw_data)
    features = detect_features(processed_image)
    return features

# Called directly from main application
raw_camera_data = get_camera_data()
features = process_camera_image(raw_camera_data)
```

### **ROS 2 Approach**
```python
# Image processing node
class ImageProcessor(Node):
    def __init__(self):
        super().__init__('image_processor')
        self.subscription = self.create_subscription(
            Image,
            'camera/image_raw',
            self.listener_callback,
            10)
        self.publisher = self.create_publisher(ImageFeatures, 'image/features', 10)

    def listener_callback(self, msg):
        # Process image when received
        processed_features = self.process_image(msg)
        # Publish results to other nodes
        self.publisher.publish(processed_features)
```

## Implications for Humanoid Robotics

The distributed nature of ROS 2 is especially important for humanoid robotics:

### **Physical Distribution**
- Sensors distributed across the robot body
- Different computing units for different tasks (e.g., GPUs for vision on one computer, real-time control on another)
- Wireless communication between robot and base station

### **Real-Time Requirements**
- Balance control requires very fast response times
- Vision processing can tolerate more delay
- Different QoS requirements for different types of data

### **Safety Considerations**
- Multiple redundant systems for safety-critical functions
- Isolation of safety-critical from non-critical components
- Graceful degradation when components fail

## Benefits of the ROS 2 Approach

### **Flexibility**
- Easy to add or remove components
- Different teams can work on different nodes independently
- Code reuse across different robotic platforms

### **Maintainability**
- Clear separation of concerns
- Independent testing of components
- Easier debugging (can isolate problematic nodes)

### **Scalability**
- Can distribute computation across multiple computers
- Can add more sensors or processing power as needed
- Supports multi-robot systems

## Summary

While traditional software systems prioritize efficiency and simplicity through centralized design, robotic systems using ROS 2 prioritize flexibility, modularity, and robustness through distributed design. This design choice is essential for the complex, dynamic, and safety-critical nature of robotic systems, particularly humanoid robots with their complex sensorimotor integration requirements.