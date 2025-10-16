import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { questions } from './questions';

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userCode, setUserCode] = useState(questions[0].initialCode);
  const [output, setOutput] = useState([]);
  const [expectedOutput, setExpectedOutput] = useState([]);
  const [points, setPoints] = useState(0);
  const [completed, setCompleted] = useState(new Set());
  const [showHints, setShowHints] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const outputRef = useRef([]);
  const expectedRef = useRef([]);

  useEffect(() => {
    setUserCode(questions[currentQuestion].initialCode);
    setOutput([]);
    setExpectedOutput([]);
    setShowHints(false);
    setShowAnswer(false);
    setIsCorrect(null);
    
    // Run solution to get expected output
    expectedRef.current = [];
    const originalLog = console.log;
    console.log = (...args) => {
      const message = args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ');
      expectedRef.current.push(message);
    };
    try {
      // eslint-disable-next-line no-eval
      eval(questions[currentQuestion].solution);
      setExpectedOutput([...expectedRef.current]);
    } catch (error) {
      console.error(error);
    } finally {
      console.log = originalLog;
    }
  }, [currentQuestion]);

  const captureConsoleLog = (...args) => {
    const message = args.map(arg => 
      typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
    ).join(' ');
    outputRef.current.push(message);
  };

  const runCode = () => {
    outputRef.current = [];
    const originalLog = console.log;
    console.log = captureConsoleLog;

    try {
      // eslint-disable-next-line no-eval
      eval(userCode);
      const userOutput = [...outputRef.current];
      setOutput(userOutput);
      
      // Compare outputs
      const outputsMatch = JSON.stringify(userOutput) === JSON.stringify(expectedOutput);
      setIsCorrect(outputsMatch);
      
      if (outputsMatch && !completed.has(currentQuestion)) {
        setCompleted(new Set([...completed, currentQuestion]));
        setPoints(points + 10);
      }
    } catch (error) {
      setOutput([`Error: ${error.message}`]);
      setIsCorrect(false);
    } finally {
      console.log = originalLog;
    }
  };

  const resetCode = () => {
    setUserCode(questions[currentQuestion].initialCode);
    setOutput([]);
    setShowAnswer(false);
    setIsCorrect(null);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress = Math.round((completed.size / questions.length) * 100);

  return (
    <div className="App">
      <div className="header">
        <h1>🧠 JavaScript Loop Challenges</h1>
        <p className="subtitle">Complete the code and master loops!</p>
        
        <div className="stats">
          <div className="stat-badge points">
            🏆 {points} Points
          </div>
          <div className="stat-badge completed">
            ✅ {completed.size}/{questions.length} Completed
          </div>
        </div>

        <div className="progress-container">
          <div className="progress-label">
            Challenge {currentQuestion + 1} of {questions.length}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="progress-percent">{progress}%</div>
        </div>
      </div>

      <div className="challenge-container">
        <div className="challenge-header">
          <h2>Challenge {currentQuestion + 1} – {questions[currentQuestion].title}</h2>
          <p className="description">{questions[currentQuestion].description}</p>
        </div>

        <div className="code-editor-container">
          <div className="editor-header">
            <span>✏️ Your Code</span>
            <button className="reset-btn" onClick={resetCode}>Reset Code</button>
          </div>
          <textarea
            className="code-editor"
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            spellCheck="false"
          />
        </div>

        <div className="button-group">
          <button className="btn btn-run" onClick={runCode}>
            ▶ Run & Submit
          </button>
          <button className="btn btn-hints" onClick={() => setShowHints(!showHints)}>
            💡 Show Hints
          </button>
          <button className="btn btn-answer" onClick={() => setShowAnswer(!showAnswer)}>
            👁️ Show Answer
          </button>
        </div>

        {showHints && (
          <div className="hints-box">
            <h3>💡 Hints:</h3>
            <ul>
              {questions[currentQuestion].hints.map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ul>
          </div>
        )}

        {showAnswer && (
          <div className="answer-box">
            <h3>✅ Solution:</h3>
            <pre>{questions[currentQuestion].solution}</pre>
          </div>
        )}

        {isCorrect !== null && (
          <div className={`result-message ${isCorrect ? 'success' : 'error'}`}>
            {isCorrect ? '🎉 Perfect! You got it right!' : '❌ Not quite right. Try again!'}
          </div>
        )}

        {output.length > 0 && (
          <div className="output-comparison">
            <div className="output-box expected">
              <h3>Expected Output:</h3>
              <pre>{expectedOutput.join('\n')}</pre>
            </div>
            <div className="output-box user">
              <h3>Your Output:</h3>
              <pre>{output.join('\n')}</pre>
            </div>
          </div>
        )}

        <div className="navigation">
          <button 
            className="nav-btn prev" 
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>
          <button 
            className="nav-btn next" 
            onClick={nextQuestion}
            disabled={currentQuestion === questions.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
