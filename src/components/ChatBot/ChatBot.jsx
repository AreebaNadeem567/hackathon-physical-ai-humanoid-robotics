import React, { useState, useEffect, useRef } from 'react';
import { useThemeContext } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import './ChatBot.css';

const ChatBot = ({ initialMessages = [] }) => {
  const [messages, setMessages] = useState([
    ...initialMessages,
    { 
      id: 'intro', 
      text: 'Hello! I\'m your Physical AI & Humanoid Robotics assistant. How can I help you with the textbook content today?', 
      sender: 'bot' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { siteConfig } = useDocusaurusContext();
  const { colorMode } = useThemeContext();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // In a real implementation, this would call the backend API
      // For now, we'll simulate a response based on the textbook content
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call delay

      // For demonstration, create a more sophisticated response based on keywords
      let responseText = '';
      const inputLower = inputValue.toLowerCase();

      if (inputLower.includes('ros') || inputLower.includes('robot operating system')) {
        responseText = `ROS 2 (Robot Operating System 2) serves as the communication backbone for robotic systems, acting as a flexible framework that provides services for hardware abstraction, device drivers, libraries, and more. It uses a publish-subscribe pattern for communication between nodes. The middleware architecture connects sensors to AI algorithms to actuators, forming the "nervous system" of the robot. Common communication patterns include topics for real-time data streaming, services for request-response interactions, and actions for long-running tasks with feedback and cancellation capabilities.`;
      } else if (inputLower.includes('digital twin') || inputLower.includes('simulation') || inputLower.includes('gazebo')) {
        responseText = `Digital twins in robotics are virtual replicas of physical robots that simulate their behavior, characteristics, and responses in a virtual environment. This simulation-first approach allows for safe and efficient testing of robotic systems before physical deployment. Gazebo provides accurate physics simulation with multiple engine options (ODE, Bullet, DART), high-quality graphics, and convenient programmatic interfaces. Sensor simulation is crucial for creating realistic environments, including LiDAR, depth cameras, and IMU simulation with proper noise modeling.`;
      } else if (inputLower.includes('isaac') || inputLower.includes('nvidia') || inputLower.includes('navigation')) {
        responseText = `NVIDIA Isaac is a comprehensive robotics platform combining hardware (Jetson), software (Isaac ROS, Isaac Sim), and AI tools. Isaac ROS provides hardware-accelerated packages for perception and navigation, while Isaac Sim offers photorealistic simulation for training AI models. The platform enables Visual SLAM (VSLAM) for simultaneous localization and mapping, with hardware-accelerated processing. Nav2 integration provides enhanced navigation capabilities with GPU acceleration for optimal path planning.`;
      } else if (inputLower.includes('vla') || inputLower.includes('vision-language') || inputLower.includes('llm')) {
        responseText = `Vision-Language-Action (VLA) systems integrate visual perception, natural language understanding, and physical action in a unified architecture. These multimodal AI systems enable robots to interact naturally with humans using speech commands. The voice-to-action pipeline processes speech through acoustic processing, ASR, NLU, and semantic parsing before action planning. Large Language Models (LLMs) enhance cognitive planning, translating natural language into executable action sequences while maintaining safety constraints.`;
      } else {
        responseText = `I received your question: "${inputValue}". In a full implementation, this would connect to a RAG system that retrieves relevant content from the Physical AI & Humanoid Robotics textbook and generates a contextual response based on the course material. The RAG system would search through all four modules (ROS 2, Digital Twins, Isaac AI, and VLA) to provide accurate, contextual answers.`;
      }

      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'bot'
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error processing your request. Please try again.',
        sender: 'bot'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`chatbot-container ${colorMode}`}>
      <div className="chatbot-header">
        <h3>Physical AI & Humanoid Robotics Assistant</h3>
      </div>
      <div className="chatbot-messages">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-content">
              {message.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="chatbot-input-form" onSubmit={handleSubmit}>
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about Physical AI & Humanoid Robotics..."
          className="chatbot-input"
          rows="1"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="chatbot-send-button"
          disabled={isLoading || !inputValue.trim()}
        >
          {isLoading ? 'Sending...' : '→'}
        </button>
      </form>
    </div>
  );
};

export default ChatBot;