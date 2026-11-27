import { useLocation, useNavigate } from "react-router-dom";
import ResultCard from "../components/ResultCard";

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const score = state?.score ?? 0;
  const total = state?.total ?? 0;

  return (
    <div className="page result-page">
      <ResultCard
        score={score}
        total={total}
        onRetake={() => navigate("/quiz")}
        onHome={() => navigate("/")}
      />
    </div>
  );
}