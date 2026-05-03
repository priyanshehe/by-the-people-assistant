import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import ashok from "./assets/ashok.jpeg";
import LocationInput from './components/LocationInput';
import ChatInterface from './components/ChatInterface';
import QuickButtons from './components/QuickButtons';
import SidePanel from './components/SidePanel';
import FirstTimeVoterMode from './components/FirstTimeVoterMode';
import ReadinessCheck from './pages/ReadinessCheck';

import { generateAIResponse } from './utils/aiSystem';
import { Target, Globe } from 'lucide-react';
import { translations } from './utils/translations';
import './App.css';


// ---------------- HOME COMPONENT ----------------
function Home() {
  const [location, setLocation] = useState('');
  const [language, setLanguage] = useState('en');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: translations.en.greeting
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [showFirstTimeVoter, setShowFirstTimeVoter] = useState(false);
  const [toast, setToast] = useState("");

  const navigate = useNavigate();
  const t = translations[language];

  // 🔹 Language Toggle
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'hi' : 'en';
    setLanguage(newLang);

    // update initial greeting if no chat yet
    if (messages.length === 1 && messages[0].sender === 'bot') {
      setMessages([{ id: 1, sender: 'bot', text: translations[newLang].greeting }]);
    }
  };

  // 🔹 Chat handler
  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const aiText = await generateAIResponse(text, location, language);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: aiText }
      ]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <div className="app-container">

      {/* 🔹 TOAST */}
      {toast && <div className="toast">{toast}</div>}

      {/* 🔹 FIRST TIME VOTER MODAL */}
      {showFirstTimeVoter && (
        <FirstTimeVoterMode 
          onClose={() => setShowFirstTimeVoter(false)} 
          language={language} 
        />
      )}

      {/* 🔹 HEADER */}
      <header className="app-header">

        <div className="lang-btn">
          <button onClick={toggleLanguage}>
            <Globe size={16} />
            {language === 'en' ? 'हिंदी' : 'English'}
          </button>
        </div>

        <div className="container text-center">

          <div className="logo-title">
            <img src={ashok} alt="Ashoka Emblem" />
            <h1 className="tricolor-text">{t.appTitle}</h1>
          </div>

          <p className="subtitle">{t.appSubtitle}</p>
        </div>
      </header>

      {/* 🔹 MAIN */}
      <main className="main-content container">

        {/* Greeting */}
        <div className="greeting">
          <h2>{t.greeting}</h2>
          <p>{t.greetingDesc}</p>
        </div>

        {/* Location Status */}
        {location && (
          <div className="status-card">
            <strong>📍 {location}</strong>
            <p>{t.statusLine1}</p>
            <p>{t.statusLine2}</p>
          </div>
        )}

        {/* 🔹 ACTION BUTTONS */}
        <div className="action-buttons">

          <button 
            onClick={() => navigate("/readiness")} 
            className="main-btn"
          >
            <Target size={16}/> {t.checkReadinessBtn}
          </button>

          <button 
            onClick={() => {
              setToast(t.reminderToast);
              setTimeout(() => setToast(""), 2000);
            }} 
            className="main-btn"
          >
            {t.remindMeBtn}
          </button>

          <button 
            onClick={() => setShowFirstTimeVoter(true)} 
            className="main-btn"
          >
            {t.firstTimeModeBtn}
          </button>

        </div>

        {/* Location */}
        <LocationInput 
          location={location} 
          setLocation={setLocation} 
          language={language} 
          t={t} 
        />

        {/* 🔹 QUICK BUTTONS */}
        <QuickButtons 
          onActionClick={handleSendMessage} 
          t={t}
        />

        {/* 🔹 CHAT */}
        <ChatInterface 
          messages={messages} 
          setMessages={setMessages}
          onSendMessage={handleSendMessage} 
          isTyping={isTyping} 
          language={language} 
          t={t} 
        />

        {/* 🔹 SIDE PANEL */}
        <SidePanel t={t} />

      </main>

      {/* 🔹 FOOTER */}
      <footer className="footer">
        Built for PromptWars | Empowering Voters of India
      </footer>

    </div>
  );
}



// ---------------- ROUTER ----------------
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/readiness" element={<ReadinessCheck />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;