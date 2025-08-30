

import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { FaRobot,FaUser, FaPaperPlane, FaTimes } from 'react-icons/fa';
import './RasaBot.css';


const RasaBot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your medical assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5005/webhooks/rest/webhook', {
        sender: 'user',
        message: input
      });

      if (response.data && response.data.length > 0) {
        const botResponses = response.data.map(msg => ({
          text: msg.text,
          sender: 'bot'
        }));
        setMessages(prev => [...prev, ...botResponses]);
      } else {
        setMessages(prev => [...prev, { 
          text: "I'm sorry, I couldn't process your request at the moment.", 
          sender: 'bot' 
        }]);
      }
    } catch (error) {
      console.error('Error communicating with Rasa:', error);
      setMessages(prev => [...prev, { 
        text: "Sorry, I'm having trouble connecting to my brain. Please try again later.", 
        sender: 'bot' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Close button clicked in RasaBot");
    if (typeof onClose === 'function') {
      onClose();
    } else {
      console.warn("onClose prop is not a function");
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-title">
          <FaRobot />
          <h3>Medical Assistant</h3>
        </div>
        <button 
          onClick={handleCloseClick}
          className="close-button"
          type="button"
          aria-label="Close chat"
        >
          <FaTimes />
        </button>
      </div>

      {/* Messages Container */}
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`message ${msg.sender}`}
          >
            <div className="message-bubble">
              <div className="message-sender">
                {msg.sender === 'bot' ? <FaRobot /> : <FaUser />}
                <span>{msg.sender === 'user' ? 'You' : 'Assistant'}</span>
              </div>
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="typing-indicator">
            <div className="typing-bubble">
              <div className="message-sender">
                <FaRobot />
                <span>Assistant</span>
              </div>
              <p>Typing...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="message-input"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={isLoading}
        >
          <FaPaperPlane />
        </button>
      </form>
    </div>
  );
};

export default RasaBot;