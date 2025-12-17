---
sidebar_position: 1
---

# Writing ROS 2 Nodes Using Python

## Introduction to Python in ROS 2

Python is one of the most popular languages for robotics development, particularly in research and prototyping environments. ROS 2 provides `rclpy`, the Python client library, which enables developers to create ROS 2 nodes using Python. This allows for rapid development and testing of robotic algorithms while maintaining compatibility with the broader ROS 2 ecosystem.

## Setting Up Python Environment for ROS 2

### **ROS 2 Installation**
Before creating Python-based ROS 2 nodes, ensure you have:
- ROS 2 installed (Humble Hawksbill or later recommended)
- Python 3.8 or later
- The appropriate ROS 2 environment sourced

### **Project Structure**
A typical Python-based ROS 2 package follows this structure:
```
my_robot_package/
├── package.xml
├── setup.py
├── setup.cfg
└── my_robot_package/
    ├── __init__.py
    └── nodes/
        ├── __init__.py
        └── my_node.py
```

## Creating Your First Python Node

### **Basic Node Structure**
Every ROS 2 Python node requires these essential components:

1. **Imports**: Import ROS 2 Python libraries
2. **Node Class**: Inherit from `rclpy.node.Node`
3. **Initialization**: Call the parent class constructor
4. **Main Function**: Initialize ROS 2 and spin the node

### **Example Basic Node**
```python
import rclpy
from rclpy.node import Node

class MinimalNode(Node):
    def __init__(self):
        super().__init__('minimal_node')
        self.get_logger().info('Minimal node started')

def main(args=None):
    rclpy.init(args=args)
    node = MinimalNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Node Lifecycle in Python

### **Initialization Phase**
When creating a Python node:
1. Call `rclpy.init(args=args)` to initialize ROS 2
2. Create an instance of your node class
3. The node class constructor sets up the node name and internal structures

### **Execution Phase**
During execution:
- The node processes incoming messages and runs callbacks
- Timers trigger periodic tasks
- Services respond to requests
- Actions handle goal requests

### **Shutdown Phase**
When shutting down:
- Call `rclpy.shutdown()` to clean up resources
- Node's destroy method cleans up publishers, subscribers, and other resources

## Communication Interfaces in Python Nodes

### **Publishers**
Creating a publisher in Python:
```python
from std_msgs.msg import String

class PublisherNode(Node):
    def __init__(self):
        super().__init__('publisher_node')
        self.publisher = self.create_publisher(String, 'topic_name', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
    
    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World'
        self.publisher.publish(msg)
```

### **Subscribers**
Creating a subscriber in Python:
```python
from std_msgs.msg import String

class SubscriberNode(Node):
    def __init__(self):
        super().__init__('subscriber_node')
        self.subscription = self.create_subscription(
            String,
            'topic_name',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning
    
    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: {msg.data}')
```

### **Services**
Creating a service server in Python:
```python
from example_interfaces.srv import AddTwoInts

class ServiceServerNode(Node):
    def __init__(self):
        super().__init__('service_server')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)
    
    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning {response.sum}')
        return response
```

## Advanced Node Features

### **Parameters**
Python nodes can accept parameters for configuration:
```python
class ParameterNode(Node):
    def __init__(self):
        super().__init__('parameter_node')
        self.declare_parameter('my_param', 'default_value')
        param_value = self.get_parameter('my_param').value
        self.get_logger().info(f'Parameter value: {param_value}')
```

### **Timers**
Timers allow periodic execution of functions:
```python
class TimedNode(Node):
    def __init__(self):
        super().__init__('timed_node')
        self.timer = self.create_timer(0.1, self.timer_callback)  # Every 0.1 seconds
    
    def timer_callback(self):
        self.get_logger().info('Timer callback executed')
```

## Best Practices for Python Nodes

### **Error Handling**
Always implement proper error handling:
```python
def main(args=None):
    try:
        rclpy.init(args=args)
        node = MyNode()
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    except Exception as e:
        print(f'Error: {e}')
    finally:
        node.destroy_node()
        rclpy.shutdown()
```

### **Naming Conventions**
- Use descriptive node names that indicate functionality
- Follow ROS 2 naming conventions (lowercase with underscores)
- Use consistent naming across related nodes

### **Resource Management**
- Always properly destroy nodes in the finally block
- Use appropriate queue sizes for publishers/subscribers
- Consider memory usage in long-running nodes

## Python-Specific Advantages

### **Rapid Prototyping**
- Python's concise syntax enables quick development
- Rich ecosystem of libraries for AI, computer vision, and data processing
- Interactive development possible with ROS 2

### **AI Integration**
- Easy integration with popular AI/ML libraries (TensorFlow, PyTorch, scikit-learn)
- Scientific computing libraries (NumPy, SciPy) readily available
- Jupyter notebook integration for development and debugging

### **Cross-Platform Compatibility**
- Python code can run on various platforms
- ROS 2 Python packages are generally portable across different ROS 2 installations

## Common Patterns in Python Node Development

### **Modular Design**
- Separate ROS 2 interface code from business logic
- Create Python classes that can be tested independently
- Use composition rather than inheritance where appropriate

### **Logging and Debugging**
- Use the built-in logger: `self.get_logger().info()`
- Implement appropriate log levels (info, warn, error)
- Consider adding debug information in separate publishers when needed

### **Testing**
- Write unit tests for business logic separately from ROS 2 interfaces
- Use `launch_testing` for integration tests
- Consider creating mock classes for testing without ROS 2 runtime

## Example: Complete Python Node for Robot Control

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import Float64MultiArray
from sensor_msgs.msg import JointState
import math

class JointController(Node):
    def __init__(self):
        super().__init__('joint_controller')
        
        # Subscribe to desired joint positions
        self.subscription = self.create_subscription(
            Float64MultiArray,
            'joint_position_commands',
            self.joint_command_callback,
            10)
        
        # Publish to joint trajectory controller
        self.publisher = self.create_publisher(
            JointState,
            'joint_trajectory_commands',
            10)
        
        # Timer for control loop
        self.timer = self.create_timer(0.05, self.control_loop)  # 20Hz
        
        # Internal state
        self.current_positions = [0.0, 0.0, 0.0]
        self.target_positions = [0.0, 0.0, 0.0]
        
        self.get_logger().info('Joint Controller initialized')
    
    def joint_command_callback(self, msg):
        self.target_positions = list(msg.data)
    
    def control_loop(self):
        # Simple proportional control
        command = JointState()
        command.position = [
            pos + 0.1 * (target - pos)
            for pos, target in zip(self.current_positions, self.target_positions)
        ]
        command.name = ['joint1', 'joint2', 'joint3']
        
        self.publisher.publish(command)
        self.current_positions = command.position

def main(args=None):
    rclpy.init(args=args)
    node = JointController()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Summary

Python provides an excellent environment for developing ROS 2 nodes, combining the power of the ROS 2 ecosystem with Python's ease of use and rich library ecosystem. With `rclpy`, developers can create sophisticated robotic applications that integrate seamlessly with other ROS 2 components. Understanding how to properly structure Python nodes with appropriate communication interfaces, error handling, and resource management is essential for building robust robotic systems.