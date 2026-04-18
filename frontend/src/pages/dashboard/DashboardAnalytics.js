import "../../styles/DashboardAnalytics.css"
import "../../styles/dashboardOverview.css"

export default function DashboardAnalytics() {
  return (
    <div className="analytics-wrap">
      {/* Top row: controls + KPIs */}
      <div className="dash-card analytics-header">
        <div>
          <h2 className="dash-h2">Analytics</h2>
          <p className="dash-p">
            Daily & weekly trends for stress and fatigue (static UI preview).
          </p>
        </div>

        <div className="analytics-controls">
          <button className="chip chip-active">Today</button>
          <button className="chip">Week</button>
          <button className="chip">Month</button>
        </div>
      </div>

      {/* <div className="analytics-kpis">
        <div className="score-card kpi">
          <div className="kpi-label">Avg Stress</div>
          <div className="kpi-value">36</div>
          <div className="kpi-sub">Last 24 hours</div>
        </div>

        <div className="score-card kpi">
          <div className="kpi-label">Avg Fatigue</div>
          <div className="kpi-value">29</div>
          <div className="kpi-sub">Last 24 hours</div>
        </div>

        <div className="score-card kpi">
          <div className="kpi-label">Peak Events</div>
          <div className="kpi-value">3</div>
          <div className="kpi-sub">2 fatigue, 1 stress</div>
        </div>

        <div className="score-card kpi">
          <div className="kpi-label">Breaks Taken</div>
          <div className="kpi-value">4</div>
          <div className="kpi-sub">Guided reminders</div>
        </div>
      </div> */}

      <div className="stat-cards">
          <div className="stat-card stat-pink">
            <div className="stat-top">
              <div className="stat-label">Avg Stress</div>
            </div>
            <div className="stat-value">36</div>
            <div className="stat-sub">Last 24 hours</div>
            <div className="stat-wave" />
          </div>

          <div className="stat-card stat-purple">
            <div className="stat-top">
              <div className="stat-label">Avg Fatigue</div>
            </div>
            <div className="stat-value">29</div>
            <div className="stat-sub">Last 24 hours</div>
            <div className="stat-wave" />
          </div>

          <div className="stat-card stat-blue">
            <div className="stat-top">
              <div className="stat-label">Peak Events</div>
            </div>
            <div className="stat-value">3</div>
            <div className="stat-sub">2 fatigue, 1 stress</div>
            <div className="stat-wave" />
          </div>

          <div className="stat-card stat-orange">
            <div className="stat-top">
              <div className="stat-label">Breaks Taken</div>
            </div>
            <div className="stat-value">4</div>
            <div className="stat-sub">Guided reminders</div>
            <div className="stat-wave" />
          </div>
        </div>

      {/* Charts */}
      <div className="analytics-charts">
        <div className="dash-card chart-card">
          <div className="card-head">
            <div>
              <h3 className="dash-h3">Stress Trend</h3>
              <p className="dash-p">Hourly stress levels (UI placeholder).</p>
            </div>
            <span className="pill pill-info">Today</span>
          </div>

          <div className="chart-placeholder">
            <div className="chart-grid" />
            <div className="chart-line stress-line" />
            <div className="chart-legend">
              <span className="dot stress-dot" /> Stress
            </div>
          </div>
        </div>

        <div className="dash-card chart-card">
          <div className="card-head">
            <div>
              <h3 className="dash-h3">Fatigue Trend</h3>
              <p className="dash-p">Hourly fatigue levels (UI placeholder).</p>
            </div>
            <span className="pill pill-warn">Today</span>
          </div>

          <div className="chart-placeholder">
            <div className="chart-grid" />
            <div className="chart-line fatigue-line" />
            <div className="chart-legend">
              <span className="dot fatigue-dot" /> Fatigue
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="analytics-bottom">
        <div className="dash-card insights-card">
          <h3 className="dash-h3">Insights</h3>
          <ul className="insights-list">
            <li>Fatigue increased after 45+ minutes of continuous screen time.</li>
            <li>Stress spikes were detected near task-switching / multitasking periods.</li>
            <li>Short breaks reduced fatigue score in the next 15 minutes window.</li>
          </ul>
        </div>

        <div className="dash-card summary-card">
          <h3 className="dash-h3">Weekly Summary (Preview)</h3>
          <div className="summary-row">
            <span className="summary-label">Most stressful day</span>
            <span className="summary-value">Wednesday</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Most fatigued day</span>
            <span className="summary-value">Thursday</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Best recovery</span>
            <span className="summary-value">Saturday</span>
          </div>
        </div>
      </div>
    </div>
  );
}
