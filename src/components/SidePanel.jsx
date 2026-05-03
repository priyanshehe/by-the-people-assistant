import React from 'react';
import { FileText, Fingerprint, Box } from 'lucide-react';

const SidePanel = ({ t }) => {
  const steps = [
    {
      id: 1,
      title: t.register,
      content: t.registerContent || "Ensure your name is on the electoral roll. Apply online via Form 6 if you are a new voter.",
      icon: <FileText size={24} />,
      color: 'bg-orange-100 text-orange-600',
      active: true
    },
    {
      id: 2,
      title: t.verification || "Verification",
      content: t.verificationContent || "Carry a valid ID (EPIC, Aadhaar, etc.) to the polling booth to verify your identity.",
      icon: <Fingerprint size={24} />,
      color: 'bg-blue-100 text-blue-600',
      active: false
    },
    {
      id: 3,
      title: t.vote,
      content: t.voteContent || "Press the button against your chosen candidate on the EVM. Verify the slip in the VVPAT.",
      icon: <Box size={24} />,
      color: 'bg-green-100 text-green-600',
      active: false
    }
  ];

  return (
    <div className="side-panel card p-6 animate-fade-in">

      {/* ✅ FIXED TITLE */}
      <h3 className="text-xl font-bold mb-6 text-accent">
        {t.voterGuide}
      </h3>

      <div className="flex flex-col gap-6">

        {steps.map((step, index) => (
          <div key={step.id} className="flex gap-4">

            {/* Step Number */}
            <div className="w-10 h-10 rounded-full border flex items-center justify-center">
              {index + 1}
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`p-1 rounded ${step.color}`}>
                  {step.icon}
                </span>
                <h4 className="font-semibold">
                  {step.title}
                </h4>
              </div>

              <p className="text-sm text-gray-600">
                {step.content}
              </p>
            </div>

          </div>
        ))}

      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <p style={{ fontSize: "14px", color: "#555" }}>
          {t.quote || "The power to change the future is in your hands."}
        </p>
      </div>

    </div>
  );
};

export default SidePanel;