export default function ProgressBar({ totalQuestions, currentIndex, answersLog }) {
  return (
    <div className="progress-steps">
      {Array.from({ length: totalQuestions }, (_, index) => {
        const item = answersLog[index];
        let statusClass = "";
        let label = index + 1;

        if (item) {
          statusClass = item.isCorrect ? "correct" : "wrong";
          label = item.isCorrect ? "✓" : "✗";
        } else if (index === currentIndex) {
          statusClass = "active";
        }

        return (
          <div key={index} className={`progress-step ${statusClass}`}>
            {label}
          </div>
        );
      })}
    </div>
  );
}