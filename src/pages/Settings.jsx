import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { Card } from "../components/Card";
import { IconChevronRight } from "../components/Icons";
import { useApp } from "../context/AppContext";

function Row({ label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-4 text-left"
    >
      <span
        className={`text-[14.5px] font-medium ${
          danger ? "text-forest-dark" : "text-forest-dark"
        }`}
      >
        {label}
      </span>
      <IconChevronRight width={17} height={17} className="text-stone" />
    </button>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const { restartProtocol, resetAll } = useApp();

  const handleRestart = () => {
    if (
      window.confirm(
        "Voulez-vous vraiment recommencer le protocole depuis le Jour 1 ? Votre progression, votre série et votre suivi seront réinitialisés."
      )
    ) {
      restartProtocol();
      navigate("/dashboard");
    }
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Voulez-vous vraiment réinitialiser toutes vos données GLP21 ? Cette action est définitive."
      )
    ) {
      resetAll();
      navigate("/");
    }
  };

  return (
    <Shell>
      <TopBar title="Paramètres" onBack={() => navigate("/dashboard")} />

      <div className="space-y-4 animate-fade-in">
        <Card className="divide-y divide-sand-dark py-0 px-5">
          <Row label="Modifier mon profil" onClick={() => navigate("/quiz")} />
          <Row label="Recommencer le protocole" onClick={handleRestart} />
          <Row label="Réinitialiser mes données" onClick={handleReset} />
        </Card>

        <Card>
          <p className="text-[13px] font-semibold text-forest-dark mb-2">
            Informations importantes
          </p>
          <p className="text-[12.5px] text-stone leading-relaxed">
            GLP21 est un programme d'information et de suivi de routine. Il ne
            remplace pas un avis médical. En cas de condition médicale, de
            grossesse, d'allaitement ou de traitement en cours, consultez un
            professionnel de santé.
          </p>
        </Card>
      </div>
    </Shell>
  );
}
