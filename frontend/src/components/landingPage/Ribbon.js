import "./ribbon.css";

export default function Ribbon() {
  return (
    <section className="ribbon">
      <div className="ribbon-container">
        <div className="ribbon-item">
          <h3>AI-Powered Detection</h3>
          <p>
            Advanced facial analysis detects stress and fatigue signals in
            real time using your webcam.
          </p>
        </div>

        <div className="ribbon-item">
          <h3>Personalized Wellness</h3>
          <p>
            Baseline calibration ensures results are tailored specifically
            to your natural facial behavior.
          </p>
        </div>

        <div className="ribbon-item">
          <h3>Instant Guidance</h3>
          <p>
            Receive gentle alerts and wellness tips exactly when you need
            them—without disruption.
          </p>
        </div>
      </div>
    </section>
  );
}
