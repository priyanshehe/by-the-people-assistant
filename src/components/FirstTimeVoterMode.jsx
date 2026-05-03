import React, { useState } from 'react';
import { Target, CheckCircle2, ChevronRight, X, UserPlus, Search, MapPin, CheckSquare } from 'lucide-react';

const FirstTimeVoterMode = ({ onClose, language }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const stepsData = {
    en: [
      {
        icon: <UserPlus size={32} className="text-blue-500" />,
        title: "Step 1: Voter Registration",
        desc: "You need to fill out Form 6 online or via the Voter Helpline App. You just need proof of age (18+) and address. It's totally free!"
      },
      {
        icon: <Search size={32} className="text-green-500" />,
        title: "Step 2: Check Your Name",
        desc: "Even if you registered, make sure your name is actually on the Electoral Roll. You can check this instantly on electorsummary.eci.gov.in."
      },
      {
        icon: <MapPin size={32} className="text-orange-500" />,
        title: "Step 3: Find Polling Booth",
        desc: "Your designated polling booth will be assigned to you based on your address. You can look it up online before election day so you know exactly where to go."
      },
      {
        icon: <CheckSquare size={32} className="text-purple-500" />,
        title: "Step 4: Voting Day",
        desc: "Take your Voter ID (or Aadhar). The officer will check it, ink your finger, and you simply press the blue button next to your candidate on the EVM machine! 🎉"
      }
    ],
    hi: [
      {
        icon: <UserPlus size={32} className="text-blue-500" />,
        title: "कदम 1: वोटर पंजीकरण",
        desc: "आपको ऑनलाइन या वोटर हेल्पलाइन ऐप के माध्यम से फॉर्म 6 भरना होगा। आपको केवल आयु (18+) और पते के प्रमाण की आवश्यकता है। यह बिल्कुल मुफ्त है!"
      },
      {
        icon: <Search size={32} className="text-green-500" />,
        title: "कदम 2: अपना नाम जांचें",
        desc: "भले ही आपने पंजीकरण कराया हो, सुनिश्चित करें कि आपका नाम वास्तव में मतदाता सूची में है। आप इसे electorsummary.eci.gov.in पर तुरंत देख सकते हैं।"
      },
      {
        icon: <MapPin size={32} className="text-orange-500" />,
        title: "कदम 3: मतदान केंद्र खोजें",
        desc: "आपका मतदान केंद्र आपके पते के आधार पर आपको सौंपा जाएगा। आप चुनाव के दिन से पहले इसे ऑनलाइन देख सकते हैं ताकि आपको पता चले कि कहाँ जाना है।"
      },
      {
        icon: <CheckSquare size={32} className="text-purple-500" />,
        title: "कदम 4: मतदान का दिन",
        desc: "अपना वोटर आईडी (या आधार) लें। अधिकारी इसकी जांच करेगा, आपकी उंगली पर स्याही लगाएगा, और आप ईवीएम मशीन पर अपने उम्मीदवार के बगल में नीला बटन दबाएंगे! 🎉"
      }
    ]
  };

  const steps = stepsData[language] || stepsData['en'];
  const isHi = language === 'hi';

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const step = steps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full relative overflow-hidden flex flex-col min-h-[400px]">
        
        {/* Header */}
        <div className="bg-primary text-white p-6 rounded-t-2xl relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors">
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target size={24} />
            {isHi ? "पहली बार वोटर गाइड" : "First-Time Voter Guide"}
          </h2>
          <p className="text-primary-light text-sm mt-1">
            {isHi ? "मतदान के 4 आसान कदम" : "4 simple steps to voting"}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-1.5">
          <div 
            className="bg-accent h-1.5 transition-all duration-300" 
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center text-center flex-1 justify-center animate-fade-in">
          <div className="bg-gray-50 p-6 rounded-full mb-6 border-4 border-white shadow-md">
            {step.icon}
          </div>
          <h3 className="text-2xl font-bold text-text mb-4">{step.title}</h3>
          <p className="text-lg text-secondary leading-relaxed">
            {step.desc}
          </p>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-gray-50 flex justify-between items-center rounded-b-2xl">
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === currentStep ? 'w-6 bg-primary' : 'w-2 bg-gray-300'}`}></div>
            ))}
          </div>
          <button 
            onClick={handleNext}
            className="bg-primary text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-primary-hover hover:shadow-lg transition-all flex items-center gap-2"
          >
            {currentStep === steps.length - 1 ? (isHi ? "तैयार!" : "I'm Ready!") : (isHi ? "अगला कदम" : "Next Step")}
            {currentStep === steps.length - 1 ? <CheckCircle2 size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>

      </div>
    </div>
  );
};

export default FirstTimeVoterMode;
