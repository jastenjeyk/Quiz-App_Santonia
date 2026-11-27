import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";
import QuizHeader from "../components/QuizHeader";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";

export default function QuizPage() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState([]);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleNext = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.answer;
    const updatedScore = isCorrect ? score + 1 : score;
    const updatedLog = [
      ...answersLog,
      {
        questionId: currentQuestion.id,
        selected: selectedAnswer,
        correctAnswer: currentQuestion.answer,
        isCorrect,
      },
    ];

    setScore(updatedScore);
    setAnswersLog(updatedLog);
    setSelectedAnswer("");

    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      navigate("/result", {
        state: {
          score: updatedScore,
          total: questions.length,
          answersLog: updatedLog,
        },
      });
    }
  };

  return (
    <div className="page">
      <div className="quiz-wrapper">
        <QuizHeader
          currentIndex={currentIndex}
          totalQuestions={questions.length}
        />
        <ProgressBar
          totalQuestions={questions.length}
          currentIndex={currentIndex}
          answersLog={answersLog}
        />
        <QuestionCard
          questionIndex={currentIndex}
          questionData={currentQuestion}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={setSelectedAnswer}
          onNext={handleNext}
          isLastQuestion={isLastQuestion}
        />
      </div>
    </div>
  );
}