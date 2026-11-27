export default function ResultCard({ score, total, onRetake, onHome }) {
  const correctCount = score;
  const incorrectCount = total - score;
  const percentage = Math.round((score / total) * 100);

  return (
    <div className="result-card">
      <p>Quiz Completed</p>
      <h2>Your score:</h2>
      <div className="score-box">{score} / {total}</div>
      <p>Percentage: {percentage}%</p>
      <p>Correct: {correctCount} | Incorrect: {incorrectCount}</p>
      <div className="result-actions">
        <button onClick={onRetake}>Retake Quiz</button>
        <button onClick={onHome}>Return Home</button>
      </div>
    </div>
  );
}