import React from 'react';
import { FaRegClock } from 'react-icons/fa';

export default function Timer({ time, isRunning }) {
  return (
    <div className="flex items-center gap-3 md:gap-6 px-4 py-2 bg-white/80 backdrop-blur rounded-xl shadow border border-purple-100 transition-all duration-300 w-full md:w-auto">
      <FaRegClock className="text-2xl md:text-3xl text-purple-500" />
      <span className="text-base md:text-lg font-semibold text-blue-700">
        Time: <span className="font-mono">{time}s</span>
      </span>
      {isRunning ? (
        <span className="ml-2 animate-pulse text-green-600 text-xs md:text-base font-bold">
          ● Running
        </span>
      ) : (
        <span className="ml-2 text-xs md:text-base text-gray-500">
          Start typing to begin
        </span>
      )}
    </div>
  );
}