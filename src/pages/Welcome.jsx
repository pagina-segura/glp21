import { useNavigate } from "react-router-dom";
import { Shell } from "../components/Shell";
import { PrimaryButton } from "../components/Card";
import { useApp } from "../context/AppContext";
import { IllustrationSunrise } from "../components/Illustrations";

export default function Welcome() {
  const navigate = useNavigate();
  const { state } = useApp();
  const isReturning = state.protocolStarted;

  const handleStart = () => {
    if (state.protocolStarted) {
      navigate("/dashboard");
    } else if (state.onboardingDone) {
      navigate("/profil");
    } else {
      navigate("/quiz");
    }
  };

  return (
    <Shell>
      <div className="min-h-[88vh] flex flex-col justify-between animate-fade-in">
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-8">
          <IllustrationSunrise className="w-full max-w-[280px] h-auto rounded-3xl shadow-card" />

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-forest uppercase">
              GLP21
            </p>
            <h1 className="text-[26px] leading-tight font-bold text-forest-dark">
              {isReturning ? "Bon retour sur GLP21" : "Bienvenue sur GLP21"}
            </h1>
            <p className="text-[15px] font-medium text-forest">
              Votre protocole métabolique personnalisé de 21 jours
            </p>
          </div>

          <p className="text-[14.5px] text-stone leading-relaxed max-w-[320px]">
            {isReturning ? (
              <>
                Votre routine vous attend. Jour{" "}
                <span className="font-semibold text-forest-dark">
                  {state.currentDay}
                </span>{" "}
                sur 21, série de{" "}
                <span className="font-semibold text-forest-dark">
                  {state.streak}
                </span>{" "}
                jour{state.streak > 1 ? "s" : ""}.
              </>
            ) : (
              "Avant de commencer, répondez à quelques questions simples pour générer votre profil métabolique et organiser votre routine matinale."
            )}
          </p>
        </div>

        <div className="space-y-3">
          <PrimaryButton onClick={handleStart}>
            {isReturning ? "Continuer mon protocole" : "Commencer mon analyse"}
          </PrimaryButton>
          <p className="text-center text-[11px] text-stone px-4">
            GLP21 est un programme d'accompagnement de routine et de
            bien-être, sans engagement médical.
          </p>
        </div>
      </div>
    </Shell>
  );
}
