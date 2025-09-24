import { useState, useEffect } from "react";
import "./word.css";

function Play() {
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  
  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

  useEffect(() => {
    fetch("words.txt")
      .then(res => res.text())
      .then(text => {
        const wordList = text.split("\n").map(w => w.trim()).filter(Boolean);
        setWords(shuffle(wordList)); 
        setCurrentWordIndex(0);      
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setSeconds(prev => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const handleStop = () => setRunning(false);

  const handleNext = () => {
    setSeconds(0);
    setRunning(true);
    setCurrentWordIndex(prev => {
      if (prev + 1 >= words.length) {
        setWords(shuffle(words));
        return 0;
      } else {
        return prev + 1;
      }
    });
  };

  const currentWord = words[currentWordIndex] || "";

  return (
    <div>
      <h2 className="current-word">{currentWord}</h2>
      <p className="time">Time: {seconds}s</p>
      {running ? (
        <button onClick={handleStop} className="stop-time">Stop</button>
      ) : (
        <button onClick={handleNext} className="next-word" disabled={words.length === 0}>Next Word</button>
      )}
    </div>
  );
}

export default Play;
