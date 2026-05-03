import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, RefreshCcw, X, ArrowRight, ChevronRight, Check } from 'lucide-react';

const questions = [
  { 
    id: 1, 
    title: "Age Eligibility", 
    text: "Are you 18 years of age or older?" 
  },
  { 
    id: 2, 
    title: "Voter Registration", 
    text: "Are you currently registered to vote? (Is your name on the electoral roll?)" 
  },
  { 
    id: 3, 
    title: "Identification", 
    text: "Do you have a valid Voter ID (EPIC) or an approved alternate ID?" 
  },
  { 
    id: 4, 
    title: "Polling Location", 
    text: "Do you know exactly where your designated polling booth is located?" 
  },
  { 
    id: 5, 
    title: "Election Date", 
    text: "Are you aware of the exact voting date for your specific constituency?" 
  }
];

const ReadinessScore = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const handleAnswer = (isYes) => {
    setIsTransitioning(true);
    setTimeout(() => {
      const newAnswers = [...answers, isYes];
      setAnswers(newAnswers);
      setCurrentStep(currentStep + 1);
      setIsTransitioning(false);
    }, 300); // Wait for transition
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
  };

  const renderContent = () => {
    // If Quiz is finished, show result
    if (currentStep >= questions.length) {
      const yesCount = answers.filter(a => a).length;
      const score = Math.round((yesCount / questions.length) * 100);
      
      let message = "";
      let colorClass = "text-primary";
      let bgClass = "bg-primary";
      let borderClass = "border-primary";
      
      if (score === 100) {
        message = "Amazing! You are fully prepared to vote.";
        colorClass = "text-green-600";
        bgClass = "bg-green-600";
        borderClass = "border-green-600";
      } else if (score >= 60) {
        message = "Almost there! Just a few things to sort out before Election Day.";
        colorClass = "text-yellow-600";
        bgClass = "bg-yellow-500";
        borderClass = "border-yellow-500";
      } else {
        message = "You've got some prep to do! Let's get you ready.";
        colorClass = "text-red-600";
        bgClass = "bg-red-500";
        borderClass = "border-red-500";
      }

      return (
        <div className="flex flex-col h-full animate-fade-in p-2 md:p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-text mb-4">Your Voting Readiness Score</h2>
            <div className={`text-6xl font-black ${colorClass} mb-4 flex items-center justify-center gap-2`}>
              {score}% <Target size={40} className="opacity-80" />
            </div>
            <p className="text-xl text-secondary">{message}</p>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-4 mb-10 overflow-hidden shadow-inner">
            <div className={`h-4 rounded-full ${bgClass} transition-all duration-1000 ease-out`} style={{ width: `${score}%` }}></div>
          </div>

          <div className="flex-1 bg-surface rounded-xl border border-border p-6 shadow-sm overflow-y-auto mb-8">
            <h3 className="font-bold text-lg mb-4 text-text border-b border-border pb-2">Your Checklist:</h3>
            <ul className="space-y-4">
              {questions.map((q, index) => {
                const isYes = answers[index];
                return (
                  <li key={q.id} className="flex gap-4 items-start">
                    <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white ${isYes ? 'bg-green-500' : 'bg-red-500'}`}>
                      {isYes ? <Check size={14} /> : <X size={14} />}
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">{q.title}</h4>
                      {isYes ? (
                        <p className="text-sm text-green-600">You are all set here.</p>
                      ) : (
                        <p className="text-sm text-red-500 flex items-center gap-1">
                          <ArrowRight size={14} /> Action Required: Use the assistant to learn more.
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          
          <div className="flex justify-between items-center mt-auto pt-4 border-t border-border">
            <button onClick={resetQuiz} className="px-6 py-3 font-semibold text-light hover:text-primary transition-colors flex items-center gap-2">
              <RefreshCcw size={18} /> Retake Quiz
            </button>
            <button onClick={onClose} className={`px-8 py-3 rounded-lg font-bold text-white shadow-md transition-transform hover:scale-105 ${bgClass}`}>
              Back to Assistant
            </button>
          </div>
        </div>
      );
    }

    // Active Quiz State
    const q = questions[currentStep];
    const progress = (currentStep / questions.length) * 100;

    return (
      <div className="flex flex-col h-full animate-fade-in p-2 md:p-8">
        
        {/* Header & Progress */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <h3 className="font-bold text-2xl text-text flex items-center gap-3">
              <Target size={28} className="text-primary" />
              Readiness Check
            </h3>
            <span className="text-sm text-light font-bold bg-background px-4 py-1.5 rounded-full border border-border shadow-sm">
              Question {currentStep + 1} of {questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        
        {/* Question Area */}
        <div className={`flex-1 flex flex-col justify-center transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
            {q.title}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-text mb-12 leading-tight">
            {q.text}
          </h2>
          
          <div className="flex flex-col md:flex-row gap-6">
            <button 
              onClick={() => handleAnswer(true)}
              className="flex-1 py-5 md:py-6 rounded-xl border-2 border-green-500 text-green-600 hover:bg-green-50 font-bold text-xl transition-all hover:shadow-lg flex items-center justify-center gap-3"
            >
              <CheckCircle2 size={24} /> Yes
            </button>
            <button 
              onClick={() => handleAnswer(false)}
              className="flex-1 py-5 md:py-6 rounded-xl border-2 border-red-500 text-red-600 hover:bg-red-50 font-bold text-xl transition-all hover:shadow-lg flex items-center justify-center gap-3"
            >
              <AlertCircle size={24} /> No
            </button>
          </div>
        </div>

        <div className="mt-auto pt-8 flex justify-end">
           <button onClick={onClose} className="text-light hover:text-text transition-colors font-semibold">
             Cancel Questionnaire
           </button>
        </div>

      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full min-h-[500px] md:min-h-[600px] relative overflow-hidden flex flex-col">
        {renderContent()}
      </div>
    </div>
  );
};

export default ReadinessScore;
