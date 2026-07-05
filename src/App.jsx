import "./App.css";
import {useState} from "react";
function App(){
  const questions = [
    {
      question:"React is a ?",
      options:["Library","Framework","Language","Database"],
      answer:"Library",
    },
    {
      question:"HTML stands for ?",
      options:[
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "None",
      ],
      answer:"Hyper Text Markup Language",
    },
    {
      question:"CSS stands for ?",
      options:[
        "Cascading Style Sheets",
        "Computer Style Sheets",
        "Creative Style System",
        "None",
      ],
      answer:"Cascading Style Sheets",
    },
    {
      question:"Which hook is used for state in React ?",
      options:[
        "useState",
        "useEffect",
        "useRef",
        "useMemo",
      ],
      answer:"useState",
    },
    {
      question:"Which language is used for styling web pages ?",
      options:[
        "HTML",
        "CSS",
        "Python",
        "Java",
      ],
      answer:"CSS",
    },
    {
      question:"Which tag is used to create a hyperlink in HTML ? ",
      options:[
        "<a>",
        "<link>",
        "<h1>",
        "<img>",
      ],
      answer:"<a>",
    },
    {
      question:"Which Company developed React ?", 
      options:[
        "Google",
        "Facebook",
        "Microsoft",
        "Amazon",
      ],
      answer:"Facebook",
    },
    {
      question:"Which symbol is used for comments in JavaScript ?",
      options:[
        "//",
        "##",
        "<!-- -->",
        "**",
      ],
      answer:"//",
    },
  ];
  const [index,setIndex] = useState(0);
  const [score,setScore] = useState(0);
  const [quizFinished,setQuizFinished] = useState(false);
  function checkAnswer(option){
    let newScore = score;
    if(option === questions[index].answer) {
      newScore = score + 1;
      setScore(newScore);
    }
    if (index < questions.length - 1){
      setIndex(index + 1);
    } else{
      setQuizFinished(true);
    }
  }
  if (quizFinished) {
    return (
      <div className="quiz-container">
        <h1>Quiz Finished! 🎉</h1>
        <h2>Your Score:{score}/{questions.length}</h2>
        <p>Percentage:{Math.round((score / questions.length) * 100)} % </p>
        <p>{score === questions.length ?"Perfect!":score >= questions.length / 2 ? "Good Job!":"Keep Practicing!"}</p>
        <button onClick={() => {
          setIndex(0);
          setScore(0);
          setQuizFinished(false);
        }}>Restart Quiz</button>
      </div>
    );
  }
    return (
      <div className="quiz-container">
        <h1>Quiz App</h1>
        <h2>{questions[index].question}</h2>
        {questions[index].options.map((option) => (
          <button key = {option}
          onClick={() => checkAnswer(option)}>{option}</button>
        ))}
        <h3>Score:{score}</h3>
        <h3>Question {index + 1} of {questions.length}</h3>
      </div>
    );
}
export default App;