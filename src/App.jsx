import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

import Welcome from "./pages/Welcome";
import Quiz from "./pages/Quiz";
import Loading from "./pages/Loading";
import ProfileResult from "./pages/ProfileResult";
import Dashboard from "./pages/Dashboard";
import DailyRoutine from "./pages/DailyRoutine";
import DailyTracking from "./pages/DailyTracking";
import Progress from "./pages/Progress";
import FoodGuide from "./pages/FoodGuide";
import Bonuses from "./pages/Bonuses";
import BonusDetail from "./pages/BonusDetail";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/analyse" element={<Loading />} />
          <Route path="/profil" element={<ProfileResult />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/routine" element={<DailyRoutine />} />
          <Route path="/suivi" element={<DailyTracking />} />
          <Route path="/progres" element={<Progress />} />
          <Route path="/guide" element={<FoodGuide />} />
          <Route path="/bonus" element={<Bonuses />} />
          <Route path="/bonus/:id" element={<BonusDetail />} />
          <Route path="/parametres" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
