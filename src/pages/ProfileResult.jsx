import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { Card, Badge, PrimaryButton } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { IllustrationBalance } from "../components/Illustrations";
import { useApp } from "../context/AppContext";

const metricDisplay = [
  { key: "blocageMetabolique", label: "Blocage métabolique" },
  { key: "inflammationIntestinale", label: "Inflammation intestinale" },
  { key: "reponseGLP1", label: "Réponse GLP-1" },
  { key: "reponseGIP", label: "Réponse GIP" },
  { key: "stabiliteFaim", label: "Stabilité de la faim" },
  { key: "niveauEnergie", label: "Niveau d'énergie" },
];

export default function ProfileResult() {
  const navigate = useNavigate();
  const { state, startProtocol } = useApp();

  useEffect(() => {
    if (!state.metrics) {
      navigate("/", { replace: true });
    }
  }, [state.metrics, navigate]);

  if (!state.metrics) return null;

  const handleStart = () => {
    startProtocol();
    navigate("/dashboard");
  };

  return (
    <Shell>
      <TopBar />

      <div className="animate-fade-in space-y-6">
        <div className="text-center space-y-3 mb-2">
          <IllustrationBalance className="w-40 h-auto mx-auto" />
          <p className="text-xs font-semibold tracking-widest text-forest uppercase">
            Résultat de votre analyse
          </p>
          <h1 className="text-[22px] font-bold text-forest-dark leading-snug">
            Votre Profil Métabolique GLP21
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {metricDisplay.map(({ key, label }) => {
            const m = state.metrics[key];
            return (
              <Card key={key} className="p-4 space-y-2">
                <p className="text-[12.5px] text-stone font-medium leading-tight">
                  {label}
                </p>
                <Badge tone={m.level}>{m.label}</Badge>
              </Card>
            );
          })}
        </div>

        <Card className="space-y-3">
          <ProgressBar
            value={0}
            label="Progression initiale du reset métabolique"
            sublabel="0%"
          />
        </Card>

        <p className="text-[14px] text-stone leading-relaxed">
          Votre profil indique que votre protocole doit commencer par une
          phase de stabilisation. Pendant les 21 prochains jours, GLP21 vous
          guidera chaque matin avec une routine simple, un suivi quotidien et
          des recommandations pratiques.
        </p>

        <PrimaryButton onClick={handleStart}>
          Démarrer mon protocole de 21 jours
        </PrimaryButton>
      </div>
    </Shell>
  );
}
