import React, { useState } from "react";
import HtmlData from "../../Data/HtmlData";
import Timer from "./Timer";

const BrainSpark = ({ logout }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState(
    Array(HtmlData.length).fill(null)
  );
  const [timer, setTimer] = useState(600);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showRules, setShowRules] = useState(true);
  const [score, setScore] = useState(0);

  const handleOptionSelect = (option) => {
    const updated = [...selectedOptions];
    updated[currentQuestion] = option;
    setSelectedOptions(updated);
  };

  const handleNext = () => {
    if (currentQuestion < HtmlData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let newScore = 0;
    selectedOptions.forEach((opt, i) => {
      if (opt === HtmlData[i].answer) newScore++;
    });
    setScore(newScore);
    setIsSubmitted(true);
  };

  const handleRetest = () => {
    setSelectedOptions(Array(HtmlData.length).fill(null));
    setCurrentQuestion(0);
    setTimer(600);
    setIsSubmitted(false);
    setScore(0);
    setShowRules(true);
  };

  const handleStartQuiz = () => setShowRules(false);

  // -------- Result Screen ----------
  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0f172a] text-white">
        <div className="w-full max-w-md bg-[#1e293b] rounded-lg shadow-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Quiz Completed 🎉</h2>
          <p className="mb-4">
            Score: <span className="font-bold">{score}</span> / {HtmlData.length}
          </p>
          {score >= 10 ? (
            <p className="text-green-400 mb-6">Great job, you passed! ✅</p>
          ) : (
            <p className="text-red-400 mb-6">Keep practicing 💪</p>
          )}
          <div className="flex justify-center gap-4">
            <button
              onClick={handleRetest}
              className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg font-medium"
            >
              Retest
            </button>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------- Rules Screen ----------
  if (showRules) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0f172a] text-white">
        <div className="w-full max-w-lg bg-[#1e293b] rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-4">📘 Quiz Rules</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
            <li>Each question has 4 options. Select one.</li>
            <li>You can’t change answers after submission.</li>
            <li>You have 10 minutes to complete the quiz.</li>
            <li>Timer is visible at the bottom right.</li>
            <li>Submit before time runs out ⏳.</li>
          </ul>
          <button
            onClick={handleStartQuiz}
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg font-medium"
          >
            Start Quiz 🚀
          </button>
        </div>
      </div>
    );
  }

  // -------- Quiz Screen ----------
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0f172a] text-white p-4 relative">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-indigo-400">BrainSpark</h1>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium"
        >
          Logout
        </button>
      </div>

      {/* Quiz Card */}
      <div className="w-full max-w-2xl bg-[#1e293b] rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-center mb-2">
          Question {currentQuestion + 1} of {HtmlData.length}
        </h2>
        <p className="text-center text-lg mb-6">
          {HtmlData[currentQuestion].question}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {HtmlData[currentQuestion].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionSelect(opt)}
              className={`px-4 py-2 rounded-lg border transition ${
                selectedOptions[currentQuestion] === opt
                  ? "bg-indigo-600 text-white border-indigo-500"
                  : "bg-[#334155] hover:bg-indigo-500 hover:text-white border-gray-600"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-4 py-2 rounded-lg font-medium ${
              currentQuestion === 0
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            Previous
          </button>
          {currentQuestion < HtmlData.length - 1 ? (
            <button
              onClick={handleNext}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium"
            >
              Submit
            </button>
          )}
        </div>
      </div>

      {/* Timer */}
      <div className="absolute bottom-6 right-8 font-semibold">
        <Timer timer={timer} setTimer={setTimer} handleSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default BrainSpark;
