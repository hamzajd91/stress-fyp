export default function DashboardOverview() {
  return (
    <div className="overview-stack">
      {/* TOP: Pinterest-style tiles */}
      <div className="stat-cards">
        <div className="stat-card stat-pink">
          <div className="stat-top">
            <div className="stat-label">Blink Rate</div>
            {/* <div className="stat-icon">👁️</div> */}
          </div>
          <div className="stat-value">18 / min</div>
          <div className="stat-sub">Last 5 minutes</div>
          <div className="stat-wave" />
        </div>

        <div className="stat-card stat-purple">
          <div className="stat-top">
            <div className="stat-label">Yawns</div>
            {/* <div className="stat-icon">🥱</div> */}
          </div>
          <div className="stat-value">2</div>
          <div className="stat-sub">This session</div>
          <div className="stat-wave" />
        </div>

        <div className="stat-card stat-blue">
          <div className="stat-top">
            <div className="stat-label">Jaw Tension</div>
            {/* <div className="stat-icon">😬</div> */}
          </div>
          <div className="stat-value">Low</div>
          <div className="stat-sub">Relaxed state</div>
          <div className="stat-wave" />
        </div>

        <div className="stat-card stat-orange">
          <div className="stat-top">
            <div className="stat-label">Session</div>
            {/* <div className="stat-icon">⏱️</div> */}
          </div>
          <div className="stat-value">00:12:35</div>
          <div className="stat-sub">Time elapsed</div>
          <div className="stat-wave" />
        </div>
      </div>

      {/* BELOW: Status + Score tiles */}
      <div className="overview-grid-below">
        <section className="dash-card">
          <div className="card-head">
            <div>
              <h2 className="dash-h2">Current Status</h2>
              <p className="dash-p">Real-time scores (UI preview).</p>
            </div>
          </div>

          <div className="gauge">
            <div className="gauge-head">
              <h3 className="dash-h3">Stress Level</h3>
              <span className="pill pill-success">Normal</span>
            </div>
            <div className="bar">
              <div className="bar-fill stress" style={{ width: "38%" }} />
            </div>
            <div className="bar-meta">
              <span>0</span>
              <span>100</span>
            </div>
          </div>

          <div className="gauge">
            <div className="gauge-head">
              <h3 className="dash-h3">Fatigue Level</h3>
              <span className="pill pill-warn">Low</span>
            </div>
            <div className="bar">
              <div className="bar-fill fatigue" style={{ width: "28%" }} />
            </div>
            <div className="bar-meta">
              <span>0</span>
              <span>100</span>
            </div>
          </div>

          <div className="score-grid">
            <div className="score-card">
              <div className="score-title">Stress Score</div>
              <div className="score-value">38</div>
              <div className="score-sub">Last 5 min avg</div>
            </div>
            <div className="score-card">
              <div className="score-title">Fatigue Score</div>
              <div className="score-value">28</div>
              <div className="score-sub">Last 5 min avg</div>
            </div>
            <div className="score-card">
              <div className="score-title">Focus Trend</div>
              <div className="score-value">Stable</div>
              <div className="score-sub">No spikes detected</div>
            </div>
            <div className="score-card">
              <div className="score-title">Alerts Today</div>
              <div className="score-value">3</div>
              <div className="score-sub">2 fatigue, 1 stress</div>
            </div>
          </div>
        </section>

        {/* Alerts under it */}
        <section className="dash-card">
          <div className="card-head">
            <div>
              <h2 className="dash-h2">Recent Alerts</h2>
              <p className="dash-p">Latest system notifications (static).</p>
            </div>
            <button className="link-like">View all</button>
          </div>

          <div className="alert-item">
            <div className="alert-dot stress-dot" />
            <div className="alert-text">
              <div className="alert-title">Stress spike detected</div>
              <div className="alert-sub">Try 30 seconds breathing · 8:41 AM</div>
            </div>
            <span className="pill pill-danger">High</span>
          </div>

          <div className="alert-item">
            <div className="alert-dot fatigue-dot" />
            <div className="alert-text">
              <div className="alert-title">Fatigue increasing</div>
              <div className="alert-sub">Take a short break · 8:12 AM</div>
            </div>
            <span className="pill pill-warn">Medium</span>
          </div>

          <div className="alert-item">
            <div className="alert-dot fatigue-dot" />
            <div className="alert-text">
              <div className="alert-title">Hydration reminder</div>
              <div className="alert-sub">Drink water · 7:56 AM</div>
            </div>
            <span className="pill pill-info">Tip</span>
          </div>
        </section>
      </div>
    </div>
  );
}
