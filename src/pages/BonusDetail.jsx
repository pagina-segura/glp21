import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { Shell, TopBar } from "../components/Shell";
import { Card } from "../components/Card";
import { IconCheck, IconSparkles, IconBook, IconLeaf, IconMoon } from "../components/Icons";
import {
  IllustrationActive,
  IllustrationPlate,
  IllustrationBalance,
  IllustrationNightRoutine,
} from "../components/Illustrations";
import { getBonus } from "../lib/bonuses";
import { useApp } from "../context/AppContext";

const iconMap = {
  sparkles: IconSparkles,
  book: IconBook,
  leaf: IconLeaf,
  moon: IconMoon,
};

const illustrationMap = {
  sparkles: IllustrationActive,
  book: IllustrationPlate,
  leaf: IllustrationBalance,
  moon: IllustrationNightRoutine,
};

export default function BonusDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state, toggleBonusItem } = useApp();
  const bonus = getBonus(id);

  useEffect(() => {
    if (!bonus) navigate("/bonus", { replace: true });
  }, [bonus, navigate]);

  if (!bonus) return null;

  const Icon = iconMap[bonus.icon];
  const Illustration = illustrationMap[bonus.icon];
  const progress = state.bonusProgress[bonus.id] || [];

  return (
    <Shell>
      <TopBar title={bonus.title} onBack={() => navigate("/bonus")} />

      <div className="animate-fade-in space-y-5">
        <div className="flex flex-col items-center text-center gap-3 py-1">
          <Illustration className="w-32 h-auto" />
          <span className="w-11 h-11 -mt-2 rounded-2xl bg-forest text-white flex items-center justify-center shadow-card">
            <Icon width={20} height={20} />
          </span>
          <p className="text-[14px] text-stone leading-relaxed max-w-[300px]">
            {bonus.intro || bonus.description}
          </p>
        </div>

        {bonus.program && (
          <Card className="space-y-0">
            <p className="text-[13px] font-semibold text-forest-dark mb-3">
              Le programme en bref
            </p>
            {bonus.program.map((step, i) => (
              <div
                key={step.title}
                className="flex gap-3 py-3 border-b border-sand-dark last:border-0"
              >
                <span className="shrink-0 w-6 h-6 rounded-full bg-sage-soft text-forest text-[12px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13.5px] font-semibold text-forest-dark">
                      {step.title}
                    </p>
                    <span className="shrink-0 text-[11px] text-forest bg-sage-soft px-2 py-0.5 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-stone leading-snug mt-0.5">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </Card>
        )}

        <Card>
          <p className="text-[13px] font-semibold text-forest-dark mb-3">
            {progress.length}/{bonus.checklist.length} complétées aujourd'hui
          </p>
          {bonus.checklist.map((item, i) => {
            const checked = progress.includes(i);
            return (
              <button
                key={i}
                onClick={() => toggleBonusItem(bonus.id, i)}
                className="w-full flex items-center gap-3 py-3 text-left border-b border-sand-dark last:border-0"
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-colors ${
                    checked
                      ? "bg-forest border-forest text-white"
                      : "border-sage-light text-transparent"
                  }`}
                >
                  <IconCheck width={13} height={13} />
                </span>
                <span
                  className={`text-[14.5px] ${
                    checked ? "text-forest-dark line-through decoration-sage" : "text-forest-dark"
                  }`}
                >
                  {item}
                </span>
              </button>
            );
          })}
        </Card>
      </div>
    </Shell>
  );
}
