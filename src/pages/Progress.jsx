import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { IconFlame } from "../components/Icons";
import { useApp } from "../context/AppContext";

const quotes = [
  "Chaque journée complétée renforce votre nouvelle routine.",
  "La régularité est plus importante que la perfection.",
  "Continuez, votre protocole avance.",
];

export default function Progress() {
  const navigate = useNavigate();
  const { state } = useApp();

  const weightEntries = state.trackingEntries.filter((e) => e.weight != null);
  const initialWeight = weightEntries[0]?.weight ?? null;
  const currentWeight = weightEntries.length
    ? weightEntries[weightEntries.length - 1].weight
    : null;
  const diff =
    initialWeight != null && currentWeight != null
      ? +(currentWeight - initialWeight).toFixed(1)
      : null;

  const protocolProgress = Math.round((state.completedDays.length / 21) * 100);
  const chartEntries = weightEntries.slice(-7);
  const maxWeight = chartEntries.length ? Math.max(...chartEntries.map((e) => e.weight)) : 0;
  const minWeight = chartEntries.length ? Math.min(...chartEntries.map((e) => e.weight)) : 0;
  const quote = quotes[state.completedDays.length % quotes.length];

  return (
    <Shell withNav>
      <TopBar title="Mes progrès" onBack={() => navigate("/dashboard")} />

      <div className="space-y-5 animate-fade-in">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Poids initial</p>
            <p className="text-xl font-bold text-forest-dark">
              {initialWeight != null ? `${initialWeight} kg` : "—"}
            </p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Poids actuel</p>
            <p className="text-xl font-bold text-forest-dark">
              {currentWeight != null ? `${currentWeight} kg` : "—"}
            </p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Différence</p>
            <p className="text-xl font-bold text-forest-dark">
              {diff != null ? `${diff > 0 ? "+" : ""}${diff} kg` : "—"}
            </p>
          </Card>
          <Card className="p-4 space-y-1">
            <p className="text-[12px] text-stone font-medium">Jours complétés</p>
            <p className="text-xl font-bold text-forest-dark">
              {state.completedDays.length}/21
            </p>
          </Card>
        </div>

        <Card className="flex items-center justify-between">
          <div>
            <p className="text-[12px] text-stone font-medium mb-1">Série actuelle</p>
            <p className="text-xl font-bold text-forest-dark">
              {state.streak} jour{state.streak > 1 ? "s" : ""}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-sage-soft flex items-center justify-center text-forest">
            <IconFlame width={20} height={20} />
          </div>
        </Card>

        <Card className="space-y-5">
          <ProgressBar
            value={protocolProgress}
            label="Progression du protocole"
            sublabel={`${protocolProgress}%`}
          />
          <ProgressBar
            value={state.metabolicProgression}
            label="Progression métabolique"
            sublabel={`${state.metabolicProgression}%`}
          />
        </Card>

        {chartEntries.length > 1 && (
          <Card>
            <p className="text-[13px] font-semibold text-forest-dark mb-4">
              Évolution du poids
            </p>
            <div className="flex items-end gap-2 h-28">
              {chartEntries.map((e, i) => {
                const range = maxWeight - minWeight || 1;
                const heightPct = 25 + ((e.weight - minWeight) / range) * 75;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full bg-sage-soft rounded-t-lg flex items-end h-full overflow-hidden">
                      <div
                        className="w-full bg-forest rounded-t-lg transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-stone">{e.weight}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        <Card className="!bg-forest !text-white text-center py-6">
          <p className="text-[14.5px] font-medium leading-relaxed">"{quote}"</p>
        </Card>
      </div>

      <BottomNav />
    </Shell>
  );
}
