import { useEffect, useRef, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import Sidebar from "../components/Dashboard/Sidebar";
import DashboardNav from "../components/Dashboard/DashboardNav/DashboardNav";

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    function handleOutside(e) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Close on ESC
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  function go(path) {
    setOpen(false);
    navigate(path);
  }

  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        console.error("Invalid user in localStorage");
      }
    }
  }, []);

  const fullName = user?.name || "User";

  const firstName = fullName.split(" ")[0];

  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

    console.log("fullName:", fullName);
    console.log("initials:", initials);
    console.log("firstName:", firstName);

  return (
    <>
      <div className="dash">
        <Sidebar />

        <main className="dash-main">
          <div className="dash-topbar">
            <div>
              <h1 className="dash-title">Dashboard</h1>
              <p className="dash-subtitle"></p>
            </div>

            <div className="user-menu" ref={menuRef}>
              <button
                type="button"
                className="user-trigger"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={open}
              >
                <div className="dash-avatar">{initials}</div>
                <div className="dash-user-meta">
                  <div className="dash-user-name">{firstName}</div>
                  <div className="dash-user-role">User</div>
                </div>
                <div className={`chev ${open ? "chev-up" : ""}`}>▾</div>
              </button>

              {open && (
                <div className="user-dropdown" role="menu">
                  <button
                    className="menu-item"
                    onClick={() => go("/dashboard/profile")}
                  >
                    My Profile
                  </button>
                  <button
                    className="menu-item"
                    onClick={() => go("/dashboard/settings")}
                  >
                    Settings
                  </button>

                  <div className="menu-divider" />
                </div>
              )}
            </div>
          </div>

          <div className="dash-content">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}
