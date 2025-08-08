import React from 'react';
import { FaCrown } from 'react-icons/fa'; 

const rankColors = [
  "bg-gradient-to-r from-yellow-300 to-yellow-500 text-yellow-900",
  "bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800",
  "bg-gradient-to-r from-orange-300 to-orange-500 text-orange-900",
];

export default function Leaderboard({ scores }) {
  return (
    <div className="mt-8 w-full max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-extrabold mb-4 flex items-center gap-2 text-purple-700 drop-shadow">
        <FaCrown className="text-yellow-400 text-2xl md:text-3xl" />
        Leaderboard
      </h2>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-purple-100 p-4 md:p-8 transition-all duration-300">
        <div className="hidden md:grid grid-cols-3 font-bold text-purple-700 border-b pb-2 mb-2 text-lg">
          <span>Rank</span>
          <span>Name</span>
          <span className="text-right">WPM • Accuracy</span>
        </div>
        <div className="flex flex-col gap-1">
          {scores.length === 0 && (
            <div className="text-center text-gray-400 py-6">No scores yet.</div>
          )}
          {scores.slice(0, 10).map((s, i) => (
            <div
              key={s._id || i}
              className={`flex flex-col md:grid md:grid-cols-3 items-center md:items-stretch justify-between px-2 py-2 rounded-xl transition-all duration-200 ${
                i < 3
                  ? `${rankColors[i]} shadow-md`
                  : "hover:bg-purple-50"
              }`}
            >
              <span className="flex items-center gap-2 font-semibold md:justify-start justify-center">
                {i < 3 && <FaCrown className="inline text-lg" />}
                <span className="font-mono">{i + 1}</span>
              </span>
              <span className="truncate max-w-[8rem] md:max-w-[12rem] text-center md:text-left font-medium">
                {s.name}
              </span>
              <span className="md:text-right text-center font-mono">
                {s.wpm} WPM <span className="text-gray-400">•</span> {s.accuracy}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}