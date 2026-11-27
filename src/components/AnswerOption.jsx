export default function AnswerOption({ option, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`option-btn ${isSelected ? "selected" : ""}`}
      onClick={() => onSelect(option)}
    >
      {option}
    </button>
  );
}