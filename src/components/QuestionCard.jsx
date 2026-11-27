import AnswerOption from "./AnswerOption";

export default function QuestionCard({
  questionIndex,
  questionData,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  isLastQuestion,
}) {
  return (
    <div className="quiz-card">
      <p className="question-label">Question {questionIndex + 1}</p>
      <h2 className="question-title">{questionData.question}</h2>

      <div className="options-list">
        {questionData.options.map((option) => (
          <AnswerOption
            key={option}
            option={option}
            isSelected={selectedAnswer === option}
            onSelect={onSelectAnswer}
          />
        ))}
      </div>

      <div className="quiz-card-footer">
        <button
          type="button"
          className="purple-btn"
          disabled={!selectedAnswer}
          onClick={onNext}
        >
          {isLastQuestion ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}