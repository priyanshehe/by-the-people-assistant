import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot } from 'lucide-react';

const ChatInterface = ({ messages, onSendMessage, isTyping, language, t }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  const renderMessage = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(/\*\*(.*?)\*\*/g);
    
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={`bold-${index}`}>{part}</strong>;
      }
      
      const linkParts = part.split(urlRegex);
      return linkParts.map((linkPart, linkIndex) => {
        if (linkPart.match(urlRegex)) {
          return <a key={`link-${index}-${linkIndex}`} href={linkPart} target="_blank" rel="noopener noreferrer" className="text-accent underline font-semibold hover:text-blue-800 break-all">{linkPart}</a>;
        }
        return linkPart;
      });
    });
  };

  return (
    <div className="chat-interface card flex flex-col h-[400px] animate-fade-in" style={{ animationDelay: '0.3s' }}>
      
      <div className="chat-header p-4 border-b border-border bg-surface rounded-t-lg flex items-center gap-6">
        <div className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-semibold text-lg">{t.chatHeader}</h3>
          <p className="text-xs text-secondary flex items-center gap-1 mt-1">
            <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span> {t.chatOnline}
          </p>
        </div>
      </div>

      <div className="chat-messages flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-background">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-2 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.sender === 'user' ? 'bg-accent text-white' : 'bg-primary text-white'}`}>
                {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              
              <div 
                className={`p-3 rounded-2xl whitespace-pre-wrap ${
                  msg.sender === 'user' 
                    ? 'bg-accent text-white rounded-tr-sm' 
                    : 'bg-white border border-border text-text rounded-tl-sm shadow-sm'
                }`}
              >
                {renderMessage(msg.text)}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="flex gap-2 max-w-[80%] flex-row">
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center bg-primary text-white">
                <Bot size={16} />
              </div>
              <div className="p-3 rounded-2xl bg-white border border-border flex items-center gap-1.5 h-10 shadow-sm rounded-tl-sm">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area p-4 border-t border-border bg-surface rounded-b-lg">
        <div className="flex flex-wrap gap-3 pb-1">
          <button type="button" onClick={() => onSendMessage(language === 'hi' ? "चुनाव की तारीखें दिखाएं" : "Show timeline")} className="text-xs font-semibold bg-white text-secondary border border-border hover:border-primary hover:text-primary hover:bg-primary-light hover:shadow-md px-4 py-2.5 rounded-full transition-all shadow-sm">
            {t.quickTimeline}
          </button>
          <button type="button" onClick={() => onSendMessage(language === 'hi' ? "पंजीकरण कैसे करें" : "How to register")} className="text-xs font-semibold bg-white text-secondary border border-border hover:border-primary hover:text-primary hover:bg-primary-light hover:shadow-md px-4 py-2.5 rounded-full transition-all shadow-sm">
            {t.quickRegister}
          </button>
          <button type="button" onClick={() => onSendMessage(language === 'hi' ? "मैं कहाँ वोट दूँ?" : "Where do I vote?")} className="text-xs font-semibold bg-white text-secondary border border-border hover:border-primary hover:text-primary hover:bg-primary-light hover:shadow-md px-4 py-2.5 rounded-full transition-all shadow-sm">
            {t.quickVote}
          </button>
        </div>
        <form onSubmit={handleSend} className="flex gap-3 mt-4">
          <input
            type="text"
            className="input-field py-3 px-5 flex-1"
            placeholder={t.chatPlaceholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </form>
      </div>

    </div>
  );
};

export default ChatInterface;
