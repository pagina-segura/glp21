import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { Card, PrimaryButton } from "../components/Card";
import { IconCheck } from "../components/Icons";
import { IllustrationActive } from "../components/Illustrations";
import { useApp } from "../context/AppContext";
import { getDay, days } from "../lib/days";

export default function DailyRoutine() {
  const navigate = useNavigate();
  const { state, completeDay } = useApp();
  const activeDay = state.currentDay;
  const [viewedDay, setViewedDay] = useState(activeDay);
  const [checked, setChecked] = useState([]);

  const dayData = getDay(viewedDay);
  const isCompleted = state.completedDays.includes(viewedDay);
  const isActive = viewedDay === activeDay;
  const checkedCount = isCompleted ? dayData.checklist.length : checked.length;

  const toggleItem = (i) => {
    if (isCompleted) return;
    setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  };

  const selectDay = (d) => {
    if (d > activeDay) return;
    setViewedDay(d);
    setChecked([]);
  };

  const handleComplete = () => {
    completeDay(viewedDay);
    setChecked([]);
    navigate("/dashboard");
  };

  return (
    <Shell>
      <TopBar title="Routine du jour" onBack={() => navigate("/dashboard")} />

      <div className="flex gap-2 overflow-x-auto app-scroll pb-3 mb-5 -mx-5 px-5">
        {days.map((d) => {
          const done = state.completedDays.includes(d.day);
          const locked = d.day > activeDay;
          const selected = d.day === viewedDay;
          return (
            <button
              key={d.day}
              onClick={() => selectDay(d.day)}
              disabled={locked}
              className={`shrink-0 w-9 h-9 rounded-full text-[13px] font-semibold flex items-center justify-center transition-all ${
                selected
                  ? "bg-forest text-white shadow-card"
                  : done
                  ? "bg-sage-soft text-forest"
                  : locked
                  ? "bg-sand-dark/60 text-stone/50"
                  : "bg-white border border-sand-dark text-forest-dark"
              }`}
            >
              {done && !selected ? <IconCheck width={15} height={15} /> : d.day}
            </button>
          );
        })}
      </div>

      <div key={viewedDay} className="animate-fade-in space-y-5">
        <IllustrationActive className="w-28 h-auto mx-auto" />

        <div className="text-center">
          <p className="text-xs font-semibold tracking-widest text-forest uppercase mb-1">
            {isActive ? "Aujourd'hui" : isCompleted ? "Journée terminée" : "Aperçu"}
          </p>
          <h1 className="text-[21px] font-bold text-forest-dark leading-snug">
            {dayData.title}
          </h1>
        </div>

        <p className="text-[14px] text-stone leading-relaxed">{dayData.intro}</p>

        <Card className="space-y-1">
          <p className="text-[12.5px] font-semibold text-forest mb-2">
            {checkedCount}/{dayData.checklist.length} complétées
          </p>
          {dayData.checklist.map((item, i) => {
            const isChecked = isCompleted || checked.includes(i);
            return (
              <button
                key={i}
                onClick={() => toggleItem(i)}
                disabled={isCompleted}
                className="w-full flex items-center gap-3 py-3 text-left border-b border-sand-dark last:border-0"
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                    isChecked
                      ? "bg-forest border-forest text-white"
                      : "border-sage-light text-transparent"
                  }`}
                >
                  <IconCheck width={13} height={13} />
                </span>
                <span
                  className={`text-[14.5px] ${
                    isChecked ? "text-forest-dark line-through decoration-sage" : "text-forest-dark"
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}
        </Card>

        {isCompleted ? (
          <div className="w-full text-center bg-sage-soft text-forest font-semibold text-[15px] rounded-2xl py-4">
            Journée terminée ✓
          </div>
        ) : isActive ? (
          <PrimaryButton onClick={handleComplete}>
            Marquer comme terminé
          </PrimaryButton>
        ) : null}
      </div>
    </Shell>
  );
}
