import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/Card";
import { IconSparkles, IconBook, IconLeaf, IconMoon, IconChevronRight } from "../components/Icons";
import { bonuses } from "../lib/bonuses";
import { useApp } from "../context/AppContext";

const iconMap = {
  sparkles: IconSparkles,
  book: IconBook,
  leaf: IconLeaf,
  moon: IconMoon,
};

export default function Bonuses() {
  const navigate = useNavigate();
  const { state } = useApp();

  return (
    <Shell withNav>
      <TopBar title="Bonus GLP21" onBack={() => navigate("/dashboard")} />

      <div className="space-y-3 animate-fade-in">
        {bonuses.map((bonus) => {
          const Icon = iconMap[bonus.icon];
          const progress = state.bonusProgress[bonus.id] || [];
          const done = progress.length === bonus.checklist.length;
          return (
            <Card
              key={bonus.id}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => navigate(`/bonus/${bonus.id}`)}
            >
              <span className="shrink-0 w-11 h-11 rounded-2xl bg-sage-soft text-forest flex items-center justify-center">
                <Icon width={20} height={20} />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-forest-dark text-[14.5px] mb-0.5">
                  {bonus.title}
                </p>
                <p className="text-[12.5px] text-stone line-clamp-2 leading-snug">
                  {bonus.description}
                </p>
                {done && (
                  <p className="text-[11.5px] font-semibold text-forest mt-1">
                    Terminé ✓
                  </p>
                )}
              </div>
              <IconChevronRight width={18} height={18} className="text-stone shrink-0" />
            </Card>
          );
        })}
      </div>

      <BottomNav />
    </Shell>
  );
}
