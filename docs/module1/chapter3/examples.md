---
sidebar_position: 4
---

# Example Code Snippets: Python-ROS 2 Integration

## Introduction

This chapter provides practical code examples demonstrating how to implement Python-based nodes that bridge AI logic with robot controllers using ROS 2. These examples build upon the concepts discussed in the previous sections and showcase real-world implementations of Python agents in robotic systems.

## Basic Node Examples

### 1. Simple Publisher Node

A basic ROS 2 publisher node that demonstrates the fundamental structure:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import time

class SimplePublisher(Node):
    def __init__(self):
        super().__init__('simple_publisher')
        self.publisher = self.create_publisher(String, 'chatter', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello World: {self.i}'
        self.publisher.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    simple_publisher = SimplePublisher()
    
    try:
        rclpy.spin(simple_publisher)
    except KeyboardInterrupt:
        pass
    finally:
        simple_publisher.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 2. Simple Subscriber Node

A basic subscriber that receives and logs messages:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class SimpleSubscriber(Node):
    def __init__(self):
        super().__init__('simple_subscriber')
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: {msg.data}')

def main(args=None):
    rclpy.init(args=args)
    simple_subscriber = SimpleSubscriber()
    
    try:
        rclpy.spin(simple_subscriber)
    except KeyboardInterrupt:
        pass
    finally:
        simple_subscriber.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## AI-Integrated Examples

### 3. Image Processing Node with OpenCV

A node that subscribes to camera images, processes them with OpenCV, and publishes results:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import Image
from std_msgs.msg import String
from cv_bridge import CvBridge
import cv2
import numpy as np

class ImageProcessor(Node):
    def __init__(self):
        super().__init__('image_processor')
        
        # Create subscription to camera images
        self.subscription = self.create_subscription(
            Image,
            '/camera/image_raw',
            self.image_callback,
            10)
        
        # Create publisher for processed results
        self.result_publisher = self.create_publisher(String, 'image_processing_result', 10)
        
        # CV Bridge for converting ROS images to OpenCV format
        self.bridge = CvBridge()

    def image_callback(self, msg):
        try:
            # Convert ROS image message to OpenCV image
            cv_image = self.bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')
            
            # Example: Detect edges using Canny edge detection
            gray = cv2.cvtColor(cv_image, cv2.COLOR_BGR2GRAY)
            edges = cv2.Canny(gray, 50, 150)
            
            # Analyze the result (e.g., count edges as a measure of complexity)
            edge_density = np.count_nonzero(edges) / (edges.shape[0] * edges.shape[1])
            
            # Publish result
            result_msg = String()
            if edge_density > 0.1:  # Threshold for "complex" scene
                result_msg.data = "Complex scene detected"
            else:
                result_msg.data = "Simple scene detected"
                
            self.result_publisher.publish(result_msg)
            self.get_logger().info(f'Published result: {result_msg.data}')
            
        except Exception as e:
            self.get_logger().error(f'Error processing image: {e}')

def main(args=None):
    rclpy.init(args=args)
    image_processor = ImageProcessor()
    
    try:
        rclpy.spin(image_processor)
    except KeyboardInterrupt:
        pass
    finally:
        image_processor.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 4. AI-Based Navigation Node

A simple AI-based navigation node that uses sensor data to make navigation decisions:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist
from std_msgs.msg import String
import numpy as np

class AINavigationNode(Node):
    def __init__(self):
        super().__init__('ai_navigation_node')
        
        # Subscription to laser scan data
        self.scan_subscription = self.create_subscription(
            LaserScan,
            '/scan',
            self.scan_callback,
            10)
        
        # Publisher for velocity commands
        self.cmd_publisher = self.create_publisher(Twist, '/cmd_vel', 10)
        
        # Publisher for navigation status
        self.status_publisher = self.create_publisher(String, '/nav_status', 10)
        
        # Store latest scan data
        self.latest_scan = None
        
        # Timer for control loop
        self.control_timer = self.create_timer(0.1, self.control_loop)  # 10Hz
        
        self.get_logger().info('AI Navigation Node initialized')

    def scan_callback(self, msg):
        # Store the latest scan data
        self.latest_scan = msg

    def control_loop(self):
        if self.latest_scan is None:
            # No scan data yet, publish zero velocity
            cmd = Twist()
            self.cmd_publisher.publish(cmd)
            return
        
        # Extract ranges from scan
        ranges = np.array(self.latest_scan.ranges)
        
        # Filter out invalid measurements (inf or nan)
        valid_ranges = ranges[np.isfinite(ranges)]
        
        if len(valid_ranges) == 0:
            # All ranges invalid, stop
            cmd = Twist()
            self.cmd_publisher.publish(cmd)
            return
        
        # Simple AI decision making
        # Find closest obstacle in front (sector: -30° to +30°)
        angle_min = self.latest_scan.angle_min
        angle_increment = self.latest_scan.angle_increment
        
        # Calculate indices for front sector
        front_start_idx = int((-0.52 - angle_min) / angle_increment)  # -30 degrees
        front_end_idx = int((0.52 - angle_min) / angle_increment)     # +30 degrees
        
        # Ensure indices are within bounds
        front_start_idx = max(0, front_start_idx)
        front_end_idx = min(len(ranges), front_end_idx)
        
        front_ranges = ranges[front_start_idx:front_end_idx]
        front_valid = front_ranges[np.isfinite(front_ranges)]
        
        cmd = Twist()
        
        if len(front_valid) > 0:
            min_front_dist = np.min(front_valid)
            
            if min_front_dist < 0.5:  # Obstacle too close
                # Stop and turn
                cmd.linear.x = 0.0
                cmd.angular.z = 0.5
                status = "Turning to avoid obstacle"
            elif min_front_dist > 1.5:  # Clear path ahead
                # Move forward
                cmd.linear.x = 0.5
                cmd.angular.z = 0.0
                status = "Moving forward"
            else:  # Medium distance obstacle
                # Continue forward but slow down
                cmd.linear.x = 0.3
                cmd.angular.z = 0.0
                status = "Approaching obstacle"
        else:
            # No valid front measurements, move forward cautiously
            cmd.linear.x = 0.2
            cmd.angular.z = 0.0
            status = "Moving forward cautiously"
        
        # Publish command and status
        self.cmd_publisher.publish(cmd)
        status_msg = String()
        status_msg.data = status
        self.status_publisher.publish(status_msg)

def main(args=None):
    rclpy.init(args=args)
    ai_nav_node = AINavigationNode()
    
    try:
        rclpy.spin(ai_nav_node)
    except KeyboardInterrupt:
        # Stop robot on shutdown
        cmd = Twist()
        ai_nav_node.cmd_publisher.publish(cmd)
        pass
    finally:
        ai_nav_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Advanced Examples

### 5. Service-Based AI Node

A node that provides an AI service for object classification:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from example_interfaces.srv import Trigger
import time
import random

class AIObjectClassifier(Node):
    def __init__(self):
        super().__init__('ai_object_classifier')
        
        # Service server for object classification
        self.classify_service = self.create_service(
            Trigger, 
            'classify_object', 
            self.classify_object_callback)
        
        # Publisher for classification results
        self.result_publisher = self.create_publisher(String, 'object_classification', 10)
        
        self.get_logger().info('AI Object Classifier ready')

    def classify_object_callback(self, request, response):
        # Simulate AI processing time
        time.sleep(0.5)
        
        # Simulate AI classification (in a real system, this would use a trained model)
        possible_objects = ['person', 'chair', 'table', 'plant', 'door', 'unknown']
        classification = random.choice(possible_objects)
        
        # Log the classification
        self.get_logger().info(f'Classified object as: {classification}')
        
        # Publish result
        result_msg = String()
        result_msg.data = classification
        self.result_publisher.publish(result_msg)
        
        # Set service response
        response.success = True
        response.message = f'Object classified as: {classification}'
        
        return response

def main(args=None):
    rclpy.init(args=args)
    classifier = AIObjectClassifier()
    
    try:
        rclpy.spin(classifier)
    except KeyboardInterrupt:
        pass
    finally:
        classifier.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 6. Action-Based Manipulation Node

A node that implements an action server for robotic manipulation:

```python
import rclpy
from rclpy.node import Node
from rclpy.action import ActionServer, CancelResponse, GoalResponse
from rclpy.action.server import ServerGoalHandle
from example_interfaces.action import Fibonacci
import time

class ManipulationActionServer(Node):
    def __init__(self):
        super().__init__('manipulation_action_server')
        
        # Action server for manipulation tasks
        self._action_server = ActionServer(
            self,
            Fibonacci,  # Using Fibonacci as example action type
            'manipulation_sequence',
            execute_callback=self.execute_callback,
            goal_callback=self.goal_callback,
            cancel_callback=self.cancel_callback)
        
        self.get_logger().info('Manipulation Action Server initialized')

    def destroy(self):
        self._action_server.destroy()
        super().destroy_node()

    def goal_callback(self, goal_request):
        # Accept all goals
        self.get_logger().info('Received goal request')
        return GoalResponse.ACCEPT

    def cancel_callback(self, goal_handle):
        # Accept all cancel requests
        self.get_logger().info('Received cancel request')
        return CancelResponse.ACCEPT

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing manipulation sequence...')
        
        # Create feedback and result messages
        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]
        
        result_msg = Fibonacci.Result()
        
        # Simulate manipulation steps
        for i in range(1, goal_handle.request.order):
            # Check if there's a cancel request
            if goal_handle.is_cancel_requested:
                self.get_logger().info('Goal canceled')
                result_msg.sequence = feedback_msg.sequence
                goal_handle.canceled()
                return result_msg

            # Simulate manipulation action
            time.sleep(0.5)  # Simulate time for manipulation
            
            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])
            
            # Publish feedback
            goal_handle.publish_feedback(feedback_msg)
            self.get_logger().info(f'Feedback: {feedback_msg.sequence}')

        # Set result
        result_msg.sequence = feedback_msg.sequence
        
        # Check if goal was canceled before completion
        if goal_handle.is_cancel_requested:
            self.get_logger().info('Goal canceled')
            goal_handle.canceled()
            return result_msg

        # Succeed the goal
        goal_handle.succeed()
        self.get_logger().info('Goal succeeded')
        
        return result_msg

def main(args=None):
    rclpy.init(args=args)
    action_server = ManipulationActionServer()
    
    try:
        rclpy.spin(action_server)
    except KeyboardInterrupt:
        pass
    finally:
        action_server.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Complete AI-Robot Integration Example

### 7. Integrated AI-Controller Node

A complete example combining multiple AI techniques with robot control:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan, Image, JointState
from geometry_msgs.msg import Twist
from std_msgs.msg import String, Float64MultiArray
from cv_bridge import CvBridge
from std_msgs.msg import Bool
import numpy as np
import cv2
from sklearn.cluster import KMeans
import threading
import time

class IntegratedAIController(Node):
    def __init__(self):
        super().__init__('integrated_ai_controller')
        
        # Initialize CV Bridge
        self.bridge = CvBridge()
        
        # Sensor subscriptions
        self.scan_subscription = self.create_subscription(
            LaserScan, '/scan', self.scan_callback, 10)
        self.image_subscription = self.create_subscription(
            Image, '/camera/image_raw', self.image_callback, 10)
        self.joint_subscription = self.create_subscription(
            JointState, '/joint_states', self.joint_callback, 10)
        
        # Control publishers
        self.cmd_vel_publisher = self.create_publisher(Twist, '/cmd_vel', 10)
        self.joint_cmd_publisher = self.create_publisher(
            Float64MultiArray, '/joint_commands', 10)
        
        # Status publishers
        self.status_publisher = self.create_publisher(String, '/ai_status', 10)
        self.emergency_publisher = self.create_publisher(Bool, '/emergency_stop', 10)
        
        # Data storage
        self.scan_data = None
        self.image_data = None
        self.joint_data = None
        self.last_ai_update = time.time()
        
        # AI processing thread
        self.ai_thread = threading.Thread(target=self.ai_processing_loop)
        self.ai_thread.daemon = True
        self.ai_thread.start()
        
        # Control timer
        self.control_timer = self.create_timer(0.05, self.control_loop)  # 20Hz
        
        # Internal state
        self.current_behavior = 'EXPLORE'
        self.avoiding_obstacle = False
        self.go_to_location = None
        self.target_object = None
        
        self.get_logger().info('Integrated AI Controller initialized')

    def scan_callback(self, msg):
        self.scan_data = np.array(msg.ranges)

    def image_callback(self, msg):
        try:
            cv_image = self.bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')
            self.image_data = cv_image
        except Exception as e:
            self.get_logger().error(f'Image conversion error: {e}')

    def joint_callback(self, msg):
        self.joint_data = np.array(msg.position)

    def ai_processing_loop(self):
        """Run AI computations in a separate thread"""
        while rclpy.ok():
            if self.scan_data is not None and self.image_data is not None:
                # Run object detection on image
                detected_objects = self.detect_objects(self.image_data)
                
                # Analyze scan for obstacles
                obstacle_info = self.analyze_obstacles(self.scan_data)
                
                # Update internal state based on AI analysis
                self.update_behavior(detected_objects, obstacle_info)
            
            time.sleep(0.1)  # Process AI at 10Hz

    def detect_objects(self, image):
        """Simple object detection using color clustering"""
        # Resize image for faster processing
        small_img = cv2.resize(image, (64, 64))
        reshaped_img = small_img.reshape((-1, 3))
        
        # Apply K-means clustering to find dominant colors
        kmeans = KMeans(n_clusters=5, random_state=42)
        kmeans.fit(reshaped_img)
        
        # Return the dominant color values
        return kmeans.cluster_centers_

    def analyze_obstacles(self, scan_data):
        """Analyze scan to detect obstacles"""
        valid_ranges = scan_data[np.isfinite(scan_data)]
        
        if len(valid_ranges) == 0:
            return {'min_distance': float('inf'), 'has_obstacle': False}
        
        min_distance = np.min(valid_ranges)
        has_obstacle = min_distance < 0.8  # Threshold for obstacle detection
        
        return {
            'min_distance': min_distance,
            'has_obstacle': has_obstacle,
            'scan_stats': {
                'mean': np.mean(valid_ranges),
                'std': np.std(valid_ranges)
            }
        }

    def update_behavior(self, detected_objects, obstacle_info):
        """Update robot behavior based on AI analysis"""
        # Example AI logic for behavior selection
        if obstacle_info['has_obstacle']:
            self.current_behavior = 'AVOID_OBSTACLE'
            self.avoiding_obstacle = True
        elif len(detected_objects) > 0:
            # If we detect interesting objects, go explore them
            self.current_behavior = 'APPROACH_OBJECT'
            self.target_object = detected_objects[0]  # Target the first detected object
        else:
            self.current_behavior = 'EXPLORE'
            self.avoiding_obstacle = False

    def control_loop(self):
        """Main control loop running at 20Hz"""
        cmd_vel = Twist()
        
        if self.current_behavior == 'AVOID_OBSTACLE':
            # Simple obstacle avoidance
            cmd_vel = self.avoid_obstacle_behavior()
        elif self.current_behavior == 'APPROACH_OBJECT':
            # Move toward detected object
            cmd_vel = self.approach_object_behavior()
        else:  # EXPLORE
            # Random exploration with obstacle avoidance
            cmd_vel = self.explore_behavior()
        
        # Publish command
        self.cmd_vel_publisher.publish(cmd_vel)
        
        # Publish status
        status_msg = String()
        status_msg.data = f'Behavior: {self.current_behavior}'
        self.status_publisher.publish(status_msg)

    def avoid_obstacle_behavior(self):
        """Behavior for avoiding obstacles"""
        cmd = Twist()
        
        if self.scan_data is not None:
            # Find the direction with the most clearance
            valid_ranges = self.scan_data[np.isfinite(self.scan_data)]
            if len(valid_ranges) > 0:
                # Simple strategy: turn toward the clearest direction
                mid_idx = len(self.scan_data) // 2
                
                left_clearance = np.mean(self.scan_data[mid_idx-20:mid_idx])
                right_clearance = np.mean(self.scan_data[mid_idx:mid_idx+20])
                
                if left_clearance > right_clearance:
                    cmd.angular.z = 0.5  # Turn left
                else:
                    cmd.angular.z = -0.5  # Turn right
            else:
                cmd.angular.z = 0.5  # Turn if no valid data
        else:
            cmd.angular.z = 0.5  # Turn if no scan data
        
        return cmd

    def approach_object_behavior(self):
        """Behavior for approaching detected objects"""
        cmd = Twist()
        cmd.linear.x = 0.3  # Move forward slowly
        return cmd

    def explore_behavior(self):
        """Random exploration behavior"""
        cmd = Twist()
        cmd.linear.x = 0.5  # Move forward
        
        # Random gentle turns to explore
        if np.random.random() < 0.05:  # 5% chance per control cycle
            cmd.angular.z = (np.random.random() - 0.5) * 0.4
        
        return cmd

def main(args=None):
    rclpy.init(args=args)
    ai_controller = IntegratedAIController()
    
    try:
        rclpy.spin(ai_controller)
    except KeyboardInterrupt:
        # Emergency stop
        cmd = Twist()
        ai_controller.cmd_vel_publisher.publish(cmd)
        ai_controller.get_logger().info('Emergency stop activated')
        pass
    finally:
        ai_controller.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Setup and Launch Examples

### 8. Package Configuration Files

`setup.py` file for Python package:
```python
from setuptools import setup
import os
from glob import glob

package_name = 'my_robot_ai'

setup(
    name=package_name,
    version='0.0.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        # Include all launch files
        (os.path.join('share', package_name, 'launch'), glob('launch/*.py')),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='Your Name',
    maintainer_email='your.email@example.com',
    description='Python AI nodes for robotic control',
    license='Apache License 2.0',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'simple_publisher = my_robot_ai.simple_publisher:main',
            'ai_navigation = my_robot_ai.ai_navigation:main',
            'image_processor = my_robot_ai.image_processor:main',
        ],
    },
)
```

`package.xml` file:
```xml
<?xml version="1.0"?>
<?xml-model href="http://download.ros.org/schema/package_format3.xsd" schematypens="http://www.w3.org/2001/XMLSchema"?>
<package format="3">
  <name>my_robot_ai</name>
  <version>0.0.0</version>
  <description>Python AI nodes for robotic control</description>
  <maintainer email="your.email@example.com">Your Name</maintainer>
  <license>Apache License 2.0</license>

  <test_depend>ament_copyright</test_depend>
  <test_depend>ament_flake8</test_depend>
  <test_depend>ament_pep257</test_depend>
  <test_depend>python3-pytest</test_depend>

  <depend>rclpy</depend>
  <depend>std_msgs</depend>
  <depend>sensor_msgs</depend>
  <depend>geometry_msgs</depend>
  <depend>cv_bridge</depend>

  <export>
    <build_type>ament_python</build_type>
  </export>
</package>
```

## Running the Examples

To run these examples:

1. Create a ROS 2 package with the structure shown above
2. Add the Python files to the appropriate directories
3. Update setup.py with your console script entries
4. Build the package: `colcon build --packages-select my_robot_ai`
5. Source the workspace: `source install/setup.bash`
6. Run a node: `ros2 run my_robot_ai ai_navigation`

## Summary

These examples demonstrate practical implementations of Python-based AI nodes that integrate with ROS 2 for robotic control. From simple publishers and subscribers to complex AI-integrated controllers, these examples provide a foundation for building sophisticated embodied intelligence systems. The examples showcase how to handle sensor data, implement AI algorithms, and generate robot commands while maintaining proper ROS 2 patterns and best practices.