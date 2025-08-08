
import React, { useState, useEffect, useRef } from "react";
import TypingBox from "./components/TypingBox";
import Timer from "./components/Timer";
import Results from "./components/Results";
import Leaderboard from "./components/Leaderboard";
import axios from "axios";

const sampleParagraph =
  "The quick brown fox jumps over the lazy dog. Practice improves performance.";

export default function App() {
  const [text] = useState(sampleParagraph);
  const [input, setInput] = useState("");
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [name, setName] = useState("");
  const [scores, setScores] = useState([]);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (value) => {
  // Start timer on first keystroke
  if (!isRunning && value.length === 1) {
    setIsRunning(true);
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      setTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
  }

  // Prevent backspace or editing previous characters
  if (
    value.length <= input.length || // Disallow backspacing
    value.slice(0, input.length) !== input // Disallow editing past characters
  ) {
    return;
  }

  // Append only the next character
  const nextChar = value.charAt(input.length);
  if (input.length < text.length) {
    setInput((prev) => prev + nextChar);
  }
};


  const handleDone = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);

    const wordsTyped = input.trim().split(/\s+/).length;
    const correctChars = input
      .split("")
      .filter((char, i) => char === text[i]).length;
    const acc = (correctChars / input.length) * 100 || 0;
    const wpmVal = Math.round(wordsTyped / (time / 60) || 0);

    setWpm(wpmVal);
    setAccuracy(Number(acc.toFixed(2)));
  };

  const handleSubmit = async () => {
    if (!name || !wpm || submitted) return;

    await axios.post("http://localhost:5000/api/scores", {
      name,
      wpm,
      accuracy,
    });
    setSubmitted(false);
    setInput("");
    setTime(0);
    setWpm(0);
    setAccuracy(0);

    fetchScores();
  };

  const fetchScores = async () => {
    const res = await axios.get("http://localhost:5000/api/scores");
    setScores(res.data);
  };

  useEffect(() => {
    fetchScores();
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex flex-col items-center justify-center py-8 px-2">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-6 md:p-10 flex flex-col gap-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-purple-700 drop-shadow">
          Typing Speed Test
        </h1>
        <TypingBox
          text={text}
          input={input}
          handleChange={handleChange}
          isRunning={isRunning}
          handleDone={handleDone}
        />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Timer time={time} isRunning={isRunning} />
          <Results
            wpm={wpm}
            accuracy={accuracy}
            name={name}
            setName={setName}
            handleSubmit={handleSubmit}
            isRunning={isRunning}
            submitted={submitted}
          />
        </div>
        <Leaderboard scores={scores} />
      </div>
      <footer className="mt-8 text-gray-500 text-sm text-center">
        &copy; {new Date().getFullYear()} Typing Speed Test. All rights reserved.
      </footer>
    </div>
  );
}