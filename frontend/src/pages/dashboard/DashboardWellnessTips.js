import BlogCard from "../../reusable components/BlogCard";
import HistoryCard from "../../reusable components/HistoryCard";
import "../../styles/DashboardWellnessTips.css"

export default function DashboardWellnessTips() {
  return (
    <div className="well-wrap">
      {/* Header */}
      <div className="dash-card well-header">
        <div>
          <h2 className="dash-h2">Wellness Assistant</h2>
          <p className="dash-p">
            Personalized wellness recommendations.
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="dash-card">
        <div className="card-head">
          <div>
            <h3 className="dash-h3">Quick Wellness Actions</h3>
          </div>
        </div>

        <div className="quick-grid">
          <button className="quick-card quick-breathe">
            <div className="quick-icon">🫁</div>
            <div className="quick-title">Breathing</div>
            <div className="quick-sub">30 seconds</div>
          </button>

          <button className="quick-card quick-water">
            <div className="quick-icon">💧</div>
            <div className="quick-title">Hydration</div>
            <div className="quick-sub">Drink water</div>
          </button>

          <button className="quick-card quick-stretch">
            <div className="quick-icon">🧘</div>
            <div className="quick-title">Stretch</div>
            <div className="quick-sub">1 minute</div>
          </button>

          <button className="quick-card quick-eyes">
            <div className="quick-icon">👀</div>
            <div className="quick-title">Eye Rest</div>
            <div className="quick-sub">20–20–20 rule</div>
          </button>
        </div>
      </div>

      {/* Alerts + Recommendations */}
      <div className="well-grid">
        {/* Left: Recommendations */}
        <div className="dash-card">
          <div className="card-head">
            <div>
              <h3 className="dash-h3">Recommended </h3>
              <p className="dash-p">Based on recent signals.</p>
            </div>
          </div>

          <div className="blog-card-list">
            <BlogCard
            title="Breathing Exercise"
            description="5 min breathing exercise"
            />
                        <BlogCard
            title="Meditation Exercise"
            description="15 min meditation exercise"
            />
                        <BlogCard
            title="Yoga Exercise"
            description="5 min yoga exercise"
            />
                
          </div>
        </div>

        {/* Right: Alert history */}

      </div>       
       <div className="dash-card">
          <div className="card-head">
            <div>
              <h3 className="dash-h3"> History</h3>
              {/* <p className="dash-p">Recent alerts and tips sent by the system.</p> */}
            </div>
            <button className="link-like">Clear</button>
          </div>

          <HistoryCard
          title="Eye strain warning"
          description="Try 20–20–20 rule"
          status = "info"
          />

             <HistoryCard
          title="Fatigue increasing"
          description="Take a short break"
          status = "fatigue"
          />

            <HistoryCard
          title="Stress spike"
          description="Try 30 seconds breathing"
          status = "stress"
          />

          <HistoryCard
          title="Hydration reminder"
          description="Drink water"
          status = "info"
          />
        </div>
    </div>
  );
}
