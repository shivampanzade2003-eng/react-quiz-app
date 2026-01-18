import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    correctAnswer: 2
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Django"],
    correctAnswer: 3
  },
  {
    question: "Which hook is used for state in React?",
    options: ["useEffect", "useState", "useRef", "useContext"],
    correctAnswer: 1
  },
  {
    question: "React is developed by?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    correctAnswer: 2
  }
];

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selected === questions[currentQ].correctAnswer) {
      setScore(score + 1);
    }

    setSelected(null);

    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>

      {showResult ? (
        <div className="result">
          <h2>Final Score</h2>
          <p>{score} / {questions.length}</p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz">
          <h3>Question {currentQ + 1} / {questions.length}</h3>
          <p>{questions[currentQ].question}</p>

          {questions[currentQ].options.map((opt, index) => (
            <label key={index} className="option">
              <input
                type="radio"
                name="option"
                checked={selected === index}
                onChange={() => setSelected(index)}
              />
              {opt}
            </label>
          ))}

          <button disabled={selected === null} onClick={handleNext}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;