import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { BottomNav } from "../components/BottomNav";
import { Card } from "../components/Card";
import { IconLeaf, IconCheck } from "../components/Icons";
import { IllustrationPlate } from "../components/Illustrations";
import {
  favorableFoods,
  limitFoods,
  simpleTips,
  exampleDayMenu,
  platePrinciple,
} from "../lib/food";

export default function FoodGuide() {
  const navigate = useNavigate();

  return (
    <Shell withNav>
      <TopBar title="Guide alimentaire GLP21" onBack={() => navigate("/dashboard")} />

      <div className="space-y-5 animate-fade-in">
        <div className="flex flex-col items-center text-center gap-3 py-1">
          <IllustrationPlate className="w-36 h-auto" />
          <p className="text-[13.5px] text-stone leading-relaxed max-w-[300px]">
            Une assiette simple, pensée pour soutenir votre équilibre pendant
            les 21 jours.
          </p>
        </div>

        <Card>
          <p className="font-semibold text-forest-dark text-[15px] mb-3">
            Principe de l'assiette GLP21
          </p>
          <div className="flex gap-2">
            {platePrinciple.map((p) => (
              <div
                key={p.label}
                className="flex-1 bg-sage-soft rounded-xl py-3 text-center"
              >
                <p className="text-lg font-bold text-forest">{p.share}</p>
                <p className="text-[11.5px] text-forest-dark font-medium">
                  {p.label}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-full bg-sage-soft text-forest flex items-center justify-center">
              <IconLeaf width={16} height={16} />
            </span>
            <p className="font-semibold text-forest-dark text-[15px]">
              Aliments favorables
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {favorableFoods.map((f) => (
              <span
                key={f}
                className="px-3 py-1.5 rounded-full bg-sage-soft text-forest text-[13px] font-medium"
              >
                {f}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-full bg-sand-dark text-forest-dark flex items-center justify-center font-bold text-[15px]">
              !
            </span>
            <p className="font-semibold text-forest-dark text-[15px]">
              À limiter pendant le protocole
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {limitFoods.map((f) => (
              <span
                key={f}
                className="px-3 py-1.5 rounded-full bg-sand-dark text-forest-dark text-[13px] font-medium"
              >
                {f}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <p className="font-semibold text-forest-dark text-[15px] mb-1">
            Exemple de journée type
          </p>
          <p className="text-[12.5px] text-stone mb-4">
            Un repère simple, à adapter à votre rythme.
          </p>
          <div className="space-y-3">
            {exampleDayMenu.map((m) => (
              <div key={m.label} className="border-b border-sand-dark last:border-0 pb-3 last:pb-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[13.5px] font-semibold text-forest-dark">
                    {m.label}
                  </p>
                  <span className="text-[11.5px] text-forest bg-sage-soft px-2 py-0.5 rounded-full">
                    {m.time}
                  </span>
                </div>
                <p className="text-[13px] text-stone leading-snug">{m.items}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <p className="font-semibold text-forest-dark text-[15px] mb-4">
            Conseils simples
          </p>
          <div className="space-y-3">
            {simpleTips.map((t) => (
              <div key={t} className="flex items-center gap-3">
                <span className="shrink-0 w-6 h-6 rounded-full bg-forest text-white flex items-center justify-center">
                  <IconCheck width={13} height={13} />
                </span>
                <span className="text-[14.5px] text-forest-dark">{t}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <BottomNav />
    </Shell>
  );
}
