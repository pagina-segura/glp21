import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Shell, TopBar } from "../components/Shell";
import { BottomNav } from "../components/BottomNav";
import { Card, PrimaryButton, SecondaryButton } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { IconSettings, IconFlame, IconChecklist, IconGift, IconBook } from "../components/Icons";
import { IllustrationSunrise } from "../components/Illustrations";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { state } = useApp();

  useEffect(() => {
    if (!state.protocolStarted) navigate("/", { replace: true });
  }, [state.protocolStarted, navigate]);

  if (!state.protocolStarted) return null;

  const activeDay = state.currentDay;
  const isFinished = state.completedDays.length >= 21;
  const todayCompleted = state.completedDays.includes(activeDay);

  return (
    <Shell withNav>
      <TopBar
        right={
          <button
            onClick={() => navigate("/parametres")}
            aria-label="Paramètres"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-soft text-forest"
          >
            <IconSettings width={18} height={18} />
          </button>
        }
      />

      <div className="animate-fade-in space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-forest uppercase mb-1">
            GLP21
          </p>
          <h1 className="text-[21px] font-bold text-forest-dark leading-snug">
            {isFinished
              ? "Bonjour, votre protocole est terminé"
              : `Bonjour, votre Jour ${activeDay} commence aujourd'hui`}
          </h1>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-card">
          <IllustrationSunrise className="w-full h-28 object-cover" preserveAspectRatio="xMidYMid slice" />
          <div className="absolute inset-0 bg-forest/25 flex items-end p-4">
            <p className="text-white text-[13.5px] font-semibold drop-shadow">
              {isFinished
                ? "Votre parcours de 21 jours est complet."
                : "Chaque matin compte. Continuez votre routine."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Jour actuel</p>
            <p className="text-xl font-bold text-forest-dark">{activeDay}/21</p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">
              Routine complétée aujourd'hui
            </p>
            <p className="text-xl font-bold text-forest-dark">
              {todayCompleted ? "Oui" : "Non"}
            </p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Série actuelle</p>
            <p className="text-xl font-bold text-forest-dark flex items-center gap-1.5">
              {state.streak}
              <IconFlame width={16} height={16} className="text-forest" />
            </p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">
              Progression métabolique
            </p>
            <p className="text-xl font-bold text-forest-dark">
              {state.metabolicProgression}%
            </p>
          </Card>
        </div>

        <Card>
          <ProgressBar
            value={(state.completedDays.length / 21) * 100}
            label={`Jour ${activeDay} sur 21`}
          />
        </Card>

        <PrimaryButton onClick={() => navigate("/routine")}>
          Voir ma routine du jour
        </PrimaryButton>

        <div className="grid grid-cols-1 gap-3 pt-1">
          <SecondaryButton
            onClick={() => navigate("/suivi")}
            className="flex items-center justify-center gap-2"
          >
            <IconChecklist width={18} height={18} /> Mon suivi quotidien
          </SecondaryButton>
          <SecondaryButton
            onClick={() => navigate("/guide")}
            className="flex items-center justify-center gap-2"
          >
            <IconBook width={18} height={18} /> Guide alimentaire
          </SecondaryButton>
          <SecondaryButton
            onClick={() => navigate("/bonus")}
            className="flex items-center justify-center gap-2"
          >
            <IconGift width={18} height={18} /> Bonus
          </SecondaryButton>
        </div>
      </div>

      <BottomNav />
    </Shell>
  );
}
