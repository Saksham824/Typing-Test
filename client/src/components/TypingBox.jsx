import React from "react";

export default function TypingBox({
  text,
  input,
  handleChange,
  isRunning,
  handleDone,
}) {
  const chars = text.split("");

  return (
    <div className="max-w-2xl w-full bg-white/80 backdrop-blur-md p-4 md:p-8 rounded-2xl shadow-xl border border-purple-100 transition-all duration-300">
      <div className="mb-4 text-lg md:text-xl font-mono flex flex-wrap gap-y-1 min-h-[48px]">
        {chars.map((char, i) => {
          let className = "transition-colors duration-200";
          if (i < input.length) {
            className += input[i] === char
              ? " text-green-600 font-bold"
              : " text-red-500 font-bold";
          } else {
            className += " text-gray-400";
          }
          const displayChar = char === " " ? "\u00A0" : char;

          return (
            <span key={i} className={className}>
              {displayChar}
            </span>
          );
        })}
      </div>

      <textarea
        className="w-full border-2 border-purple-200 focus:border-purple-500 bg-white/70 rounded-xl px-4 py-3 font-mono text-base md:text-lg resize-none outline-none transition-all duration-200 shadow focus:shadow-lg"
        rows={3}
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        disabled={!isRunning && input.length > 0}
        placeholder="Start typing here..."
        spellCheck={false}
        autoFocus
      />

      {input.length === text.length && (
        <button
          className="mt-4 w-full md:w-auto bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-2 rounded-xl font-semibold shadow hover:scale-105 hover:from-green-600 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-200"
          onClick={handleDone}
        >
          Done
        </button>
      )}
    </div>
  );
}