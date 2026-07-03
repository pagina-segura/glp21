import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shell } from "../components/Shell";
import { ProgressBar } from "../components/ProgressBar";
import { useApp } from "../context/AppContext";
import { loadingSteps } from "../lib/quiz";
import { IllustrationAnalysis } from "../components/Illustrations";

export default function Loading() {
  const navigate = useNavigate();
  const { finishOnboarding } = useApp();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (stepIndex >= loadingSteps.length - 1) {
      const timeout = setTimeout(() => {
        finishOnboarding();
        navigate("/profil");
      }, 1100);
      return () => clearTimeout(timeout);
    }
    const timeout = setTimeout(() => setStepIndex((s) => s + 1), 1000);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex]);

  const progress = Math.round(((stepIndex + 1) / loadingSteps.length) * 100);

  return (
    <Shell>
      <div className="min-h-[88vh] flex flex-col items-center justify-center text-center gap-8">
        <IllustrationAnalysis className="w-44 h-44 animate-pulse-soft" />

        <div className="w-full max-w-[280px] space-y-6">
          <ProgressBar value={progress} />
          <p
            key={stepIndex}
            className="text-[15px] font-medium text-forest-dark animate-fade-in"
          >
            {loadingSteps[stepIndex]}
          </p>
        </div>
      </div>
    </Shell>
  );
}
