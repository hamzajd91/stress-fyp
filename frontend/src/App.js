import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TopNav from "./components/TopNav/TopNav";
import Footer from "./components/Footer/Footer";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import DashboardCalibration from "./pages/dashboard/DashboardCalibration";
import DashboardAnalytics from "./pages/dashboard/DashboardAnalytics";
import DashboardWellnessTips from "./pages/dashboard/DashboardWellnessTips";
import DashboardSettings from "./pages/dashboard/DashboardSettings";
import LiveMonitoring from "./pages/dashboard/LiveMonitoring";
import DashboardProfile from "./pages/dashboard/DashboardProfile";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <TopNav />
                <LandingPage />
                <Footer />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<DashboardOverview />} />
            <Route path="live" element={<LiveMonitoring />} />
            <Route path="calibration" element={<DashboardCalibration />} />
            <Route path="analytics" element={<DashboardAnalytics />} />
            <Route path="wellness" element={<DashboardWellnessTips />} />
            <Route path="settings" element={<DashboardSettings />} />
            <Route path="profile" element={<DashboardProfile />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
