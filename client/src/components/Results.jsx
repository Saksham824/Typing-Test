import React from 'react';
import { FaCheckCircle } from 'react-icons/fa'; 

export default function Results({
  wpm,
  accuracy,
  name,
  setName,
  handleSubmit,
  isRunning,
  submitted,
}) {
  if (isRunning || wpm === 0) return null;

  return (
    <div className="mt-6 w-full max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-green-100 p-5 md:p-8 flex flex-col items-center gap-4 transition-all duration-300">
      <div className="flex flex-col md:flex-row gap-4 w-full justify-center items-center">
        <div className="flex flex-col items-center md:items-end w-full">
          <span className="text-lg md:text-xl font-bold text-green-700">WPM</span>
          <span className="font-mono text-2xl md:text-3xl text-green-900">{wpm}</span>
        </div>
        <div className="flex flex-col items-center md:items-start w-full">
          <span className="text-lg md:text-xl font-bold text-green-700">Accuracy</span>
          <span className="font-mono text-2xl md:text-3xl text-green-900">{accuracy}%</span>
        </div>
      </div>
      <form
        className="flex flex-col md:flex-row gap-3 w-full justify-center items-center"
        onSubmit={e => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <input
          className="w-full md:w-auto px-4 py-2 border-2 border-green-200 rounded-xl font-medium focus:outline-none focus:border-green-500 transition-all duration-200 bg-white/70 shadow"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
          disabled={submitted}
          maxLength={24}
        />
        <button
          type="submit"
          className={`flex items-center gap-2 px-5 py-2 rounded-xl font-semibold shadow transition-all duration-200 ${
            submitted
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-500 to-green-700 text-white hover:scale-105 hover:from-green-600 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-400'
          }`}
          disabled={submitted}
        >
          {submitted ? (
            <>
              <FaCheckCircle className="text-green-600 animate-bounce" />
              Submitted
            </>
          ) : (
            'Submit Score'
          )}
        </button>
      </form>
    </div>
  );
}