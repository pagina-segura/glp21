import { NavLink } from "react-router-dom";
import { IconHome, IconChecklist, IconChart, IconGift, IconBook } from "./Icons";

const items = [
  { to: "/dashboard", label: "Accueil", Icon: IconHome },
  { to: "/suivi", label: "Suivi", Icon: IconChecklist },
  { to: "/progres", label: "Progrès", Icon: IconChart },
  { to: "/guide", label: "Guide", Icon: IconBook },
  { to: "/bonus", label: "Bonus", Icon: IconGift },
];

export function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center pointer-events-none">
      <div className="w-full max-w-md pointer-events-auto">
        <nav className="mx-4 mb-4 bg-white rounded-2xl shadow-card border border-sand-dark/60 flex items-stretch px-1 py-1.5">
          {items.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center gap-1 py-2 rounded-xl text-[11px] font-medium transition-colors ${
                  isActive ? "text-forest bg-sage-soft" : "text-stone"
                }`
              }
            >
              <Icon width={20} height={20} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
