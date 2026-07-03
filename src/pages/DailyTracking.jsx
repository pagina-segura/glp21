import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shell, TopBar } from "../components/Shell";
import { BottomNav } from "../components/BottomNav";
import { Card, PrimaryButton } from "../components/Card";
import { useApp } from "../context/AppContext";

function ScaleSelect({ label, value, onChange }) {
  return (
    <div>
      <p className="text-[13.5px] font-medium text-forest-dark mb-2">{label}</p>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`flex-1 h-11 rounded-xl font-semibold text-[14px] transition-all ${
              value === n
                ? "bg-forest text-white shadow-card"
                : "bg-sage-soft text-forest"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

const initialForm = {
  weight: "",
  waist: "",
  hunger: 3,
  energy: 3,
  bloating: 3,
  sleep: 3,
  notes: "",
};

export default function DailyTracking() {
  const navigate = useNavigate();
  const { addTrackingEntry } = useApp();
  const [form, setForm] = useState(initialForm);
  const [saved, setSaved] = useState(false);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    addTrackingEntry({
      weight: form.weight ? parseFloat(form.weight) : null,
      waist: form.waist ? parseFloat(form.waist) : null,
      hunger: form.hunger,
      energy: form.energy,
      bloating: form.bloating,
      sleep: form.sleep,
      notes: form.notes,
    });
    setSaved(true);
    setForm(initialForm);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Shell withNav>
      <TopBar title="Mon suivi quotidien" onBack={() => navigate("/dashboard")} />

      {saved && (
        <div className="animate-fade-in mb-4 bg-sage-soft text-forest text-[14px] font-medium rounded-2xl px-4 py-3 text-center">
          Suivi enregistré avec succès.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
        <Card className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[13.5px] font-medium text-forest-dark mb-2 block">
                Poids du jour (kg)
              </span>
              <input
                type="number"
                step="0.1"
                inputMode="decimal"
                value={form.weight}
                onChange={(e) => set("weight")(e.target.value)}
                placeholder="ex. 68.5"
                className="w-full rounded-xl border border-sand-dark px-3 py-3 text-[15px] text-forest-dark focus:outline-none focus:border-sage"
              />
            </label>
            <label className="block">
              <span className="text-[13.5px] font-medium text-forest-dark mb-2 block">
                Tour de taille (cm)
              </span>
              <input
                type="number"
                step="0.1"
                inputMode="decimal"
                value={form.waist}
                onChange={(e) => set("waist")(e.target.value)}
                placeholder="ex. 88"
                className="w-full rounded-xl border border-sand-dark px-3 py-3 text-[15px] text-forest-dark focus:outline-none focus:border-sage"
              />
            </label>
          </div>
        </Card>

        <Card className="space-y-5">
          <ScaleSelect label="Niveau de faim (1 à 5)" value={form.hunger} onChange={set("hunger")} />
          <ScaleSelect label="Niveau d'énergie (1 à 5)" value={form.energy} onChange={set("energy")} />
          <ScaleSelect label="Ventre gonflé (1 à 5)" value={form.bloating} onChange={set("bloating")} />
          <ScaleSelect label="Qualité du sommeil (1 à 5)" value={form.sleep} onChange={set("sleep")} />
        </Card>

        <Card>
          <label className="block">
            <span className="text-[13.5px] font-medium text-forest-dark mb-2 block">
              Notes personnelles
            </span>
            <textarea
              value={form.notes}
              onChange={(e) => set("notes")(e.target.value)}
              rows={3}
              placeholder="Comment vous sentez-vous aujourd'hui ?"
              className="w-full rounded-xl border border-sand-dark px-3 py-3 text-[14.5px] text-forest-dark focus:outline-none focus:border-sage resize-none"
            />
          </label>
        </Card>

        <PrimaryButton type="submit">Enregistrer mon suivi</PrimaryButton>
      </form>

      <BottomNav />
    </Shell>
  );
}
