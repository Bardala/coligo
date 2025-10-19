import { BrowserRouter, Routes, Route } from "react-router-dom";
import { requireAuth } from "./hoc/requireAuth";
import { ROUTES } from "./routes/paths";
import { Settings } from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import Quizzes from "./pages/Quizzes";
import Announcements from "./pages/Announcements";
import Home from "./pages/Home";

const ProtectedDashboard = requireAuth(Dashboard);
const ProtectedQuizzes = requireAuth(Quizzes);
const ProtectedAnnouncements = requireAuth(Announcements);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.DASHBOARD} element={<ProtectedDashboard />} />
        <Route path={ROUTES.QUIZZES} element={<ProtectedQuizzes />} />
        <Route path={ROUTES.SETTINGS} element={<Settings />} />
        <Route
          path={ROUTES.ANNOUNCEMENTS}
          element={<ProtectedAnnouncements />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
