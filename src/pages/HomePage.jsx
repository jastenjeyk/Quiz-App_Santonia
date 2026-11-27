import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="home-container">
        <h1 className="home-title">Welcome to Front End Quiz</h1>
        <p className="home-subtitle">
          Test your knowledge of frontend development.
        </p>
        <button
          type="button"
          className="purple-btn"
          onClick={() => navigate("/quiz")}
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}