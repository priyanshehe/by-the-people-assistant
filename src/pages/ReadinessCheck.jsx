import React, { useState } from "react";
import bgImage from "../assets/man.jpeg";

const questions = [
  "Are you 18 years or older?",
  "Do you have a Voter ID?",
  "Do you know your polling booth?",
  "Do you know your voting date?"
];

const ReadinessCheck = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (ans) => {
    setAnswers([...answers, ans]);
    setStep(step + 1);
  };

  const goBack = () => {
    window.history.back();
  };

  // RESULT
  const yesCount = answers.filter(a => a === true).length;
  const score = Math.round((yesCount / questions.length) * 100);

  let message = "";
  let color = "black";

  if (step >= questions.length) {
    if (score === 100) {
      message = "You are fully ready to vote";
      color = "green";
    } else if (score >= 50) {
      message = "You are partially ready. Some preparation needed";
      color = "orange";
    } else {
      message = "You are not ready to vote. Please complete the steps";
      color = "red";
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "contain", // ✅ FIXED (no zoom)
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#eaeaea", // ✅ fills empty space
        position: "relative"
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(255,255,255,0.35)" // ✅ softer overlay
        }}
      ></div>

      {/* Card */}
      <div
        style={{
          position: "relative",
          background: "white",
          padding: "35px",
          borderRadius: "14px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "420px"
        }}
      >
        <button
          onClick={goBack}
          style={{
            marginBottom: "20px",
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            cursor: "pointer"
          }}
        >
          Back
        </button>

        <h1 style={{ marginBottom: "10px" }}>
          Voter Readiness Check
        </h1>

        {step >= questions.length ? (
          <>
            <h2 style={{ color, marginTop: "20px" }}>{message}</h2>
            <p style={{ marginTop: "10px" }}>Score: {score}%</p>
          </>
        ) : (
          <>
            <p style={{ marginBottom: "10px" }}>
              Question {step + 1} of {questions.length}
            </p>

            <h2 style={{ marginBottom: "25px" }}>
              {questions[step]}
            </h2>

            <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
              <button
                onClick={() => handleAnswer(true)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "green",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Yes
              </button>

              <button
                onClick={() => handleAnswer(false)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "red",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                No
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReadinessCheck;