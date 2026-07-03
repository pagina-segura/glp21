import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { ProgressBar } from "../components/ProgressBar";
import { useApp } from "../context/AppContext";
import { quizQuestions } from "../lib/quiz";

export default function Quiz() {
  const navigate = useNavigate();
  const { setProfileAnswer } = useApp();
  const [step, setStep] = useState(0);
  const question = quizQuestions[step];
  const progress = Math.round(((step + 1) / quizQuestions.length) * 100);

  const handleSelect = (optionIndex) => {
    setProfileAnswer(question.id, optionIndex);
    if (step + 1 < quizQuestions.length) {
      setStep(step + 1);
    } else {
      navigate("/analyse");
    }
  };

  const handleBack = () => {
    if (step === 0) {
      navigate("/");
    } else {
      setStep(step - 1);
    }
  };

  return (
    <Shell>
      <TopBar onBack={handleBack} />

      <div className="mb-8">
        <ProgressBar
          value={progress}
          sublabel={`${step + 1} / ${quizQuestions.length}`}
        />
      </div>

      <div key={question.id} className="animate-fade-in">
        <p className="text-xs font-semibold tracking-widest text-forest uppercase mb-3">
          Question {step + 1}
        </p>
        <h2 className="text-[21px] font-bold text-forest-dark leading-snug mb-8">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, i) => (
            <button
              key={option}
              onClick={() => handleSelect(i)}
              className="w-full text-left bg-white border border-sand-dark rounded-2xl px-5 py-4 text-[15px] font-medium text-forest-dark shadow-soft hover:border-sage hover:bg-sage-soft active:scale-[0.98] transition-all"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  );
}
