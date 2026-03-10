import { Route, Routes, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import AnalyticsPage from "./pages/AnalyticsPage";
import AppLayout from "./components/layout/AppLayout";

function App() {
  return (
    <div className="h-full">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/student"
          element={
            <AppLayout role="student">
              <StudentDashboard />
            </AppLayout>
          }
        />
        <Route
          path="/instructor"
          element={
            <AppLayout role="instructor">
              <InstructorDashboard />
            </AppLayout>
          }
        />
        <Route
          path="/analytics"
          element={
            <AppLayout role="instructor">
              <AnalyticsPage />
            </AppLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

