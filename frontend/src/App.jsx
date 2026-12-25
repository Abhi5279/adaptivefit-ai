import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import Workout from "./pages/Workout";
import Readiness from "./pages/Readiness";
import Nutrition from "./pages/Nutrition";
import APS from "./pages/APS";
import HR from "./pages/HearRate";
import APSHistory from "./pages/Apshistory";
import WaterTracker from "./pages/Watertracker";
import Analyzer from "./pages/Analyzer";
import FunctionalTest from "./pages/Functionaltest";
import TrainingAnalysis from "./pages/TrainingAnalysis";
import PainAnalysis from "./pages/Painanalysis";

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html, body, #root {
    min-height: 100vh;
    font-family: 'Outfit', sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 8px; }
  ::-webkit-scrollbar-track { background: #f1f5f9; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #3b82f6, #6366f1); border-radius: 10px; }
  ::-webkit-scrollbar-thumb:hover { background: linear-gradient(to bottom, #2563eb, #4f46e5); }

  ::selection { background: rgba(99,102,241,0.15); color: #0f172a; }
`;

function AppLayout({ children }) {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #eef2ff 100%)",
    }}>

      {/* ── Navbar spans full width at top ── */}
      <Navbar />

      {/* ── Below navbar: sidebar + page content ── */}
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <Sidebar />
        <main style={{ flex: 1, minWidth: 0, overflowY: "auto" }}>
          {children}
        </main>
      </div>

    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <BrowserRouter>
        <Routes>

          {/* Public */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected — all get Navbar + Sidebar + content */}
          <Route path="/dashboard"        element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/onboarding"       element={<ProtectedRoute><AppLayout><Onboarding /></AppLayout></ProtectedRoute>} />
          <Route path="/workout"          element={<ProtectedRoute><AppLayout><Workout /></AppLayout></ProtectedRoute>} />
          <Route path="/readiness"        element={<ProtectedRoute><AppLayout><Readiness /></AppLayout></ProtectedRoute>} />
          <Route path="/nutrition"        element={<ProtectedRoute><AppLayout><Nutrition /></AppLayout></ProtectedRoute>} />
          <Route path="/aps"              element={<ProtectedRoute><AppLayout><APS /></AppLayout></ProtectedRoute>} />
          <Route path="/aps-history"      element={<ProtectedRoute><AppLayout><APSHistory /></AppLayout></ProtectedRoute>} />
          <Route path="/heartrate"        element={<ProtectedRoute><AppLayout><HR /></AppLayout></ProtectedRoute>} />
          <Route path="/water-tracker"    element={<ProtectedRoute><AppLayout><WaterTracker /></AppLayout></ProtectedRoute>} />
          <Route path="/analyzer"         element={<ProtectedRoute><AppLayout><Analyzer /></AppLayout></ProtectedRoute>} />
          <Route path="/functional-tests" element={<ProtectedRoute><AppLayout><FunctionalTest /></AppLayout></ProtectedRoute>} />
          <Route path="/training-analysis" element={<ProtectedRoute><AppLayout><TrainingAnalysis /></AppLayout></ProtectedRoute>} />
          <Route path="/pain-analysis"     element={<ProtectedRoute><AppLayout><PainAnalysis /></AppLayout></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </BrowserRouter>
    </>
  );
}