export default function QuizHeader({ currentIndex, totalQuestions }) {
  return (
    <div className="quiz-top-counter">
      Question {currentIndex + 1} of {totalQuestions}
    </div>
  );
}