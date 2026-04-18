import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">SD</div>
        <div>
          <div className="sidebar-title">Realtime Stress and </div>
          <div className="sidebar-title"> Fatigue Detection</div>
          <div className="sidebar-tag"></div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard/overview" className="sidebar-link">
          Overview
        </NavLink>
        <NavLink to="/dashboard/live" className="sidebar-link">
          Live Monitoring
        </NavLink>
        <NavLink to="/dashboard/calibration" className="sidebar-link">
          Baseline Calibration
        </NavLink>
        <NavLink to="/dashboard/analytics" className="sidebar-link">
          Analytics
        </NavLink>
        <NavLink to="/dashboard/wellness" className="sidebar-link">
          Wellness Tips
        </NavLink>
        {/* <NavLink to="/dashboard/settings" className="sidebar-link">
          Settings
        </NavLink> */}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footnote">
          <NavLink to="/" className="sidebar-link">
            Logout
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
