import { Link } from "react-router-dom";
import "../../styles/dashboardLiveMonitoring.css";
import { useEffect, useState } from "react";

export default function LiveMonitoring() {
  const [running, setRunning] = useState(false);
  const [streamUrl, setStreamUrl] = useState("");
  const [liveData, setLiveData] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;
  const storedBaselineData = user.moduleData?.baseline
  const baseline =user.moduleData?.baseline
    // storedBaselineData?.moduleData?.baseline?.baseline ||
    // storedBaselineData?.baseline;
    

  

  useEffect(() => {
    let interval;
    console.log("baseline in LiveMonitoring:", baseline);
    console.log("storedBaselineData:", storedBaselineData);

    if (running && userId) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(
            `http://localhost:5000/api/live/status/${userId}`,
          );
          const data = await res.json();
          console.log("Live status data:", data);
          setLiveData(data);
        } catch (err) {
          console.error("Live status polling error:", err);
        }
      }, 2000);
    }

    return () => clearInterval(interval);
  }, [running, userId]);

const handleStart = async () => {
  try {
    if (!userId) {
      alert("User not found in localStorage");
      return;
    }

        console.log("baseline in LiveMonitoring:", baseline);
    console.log("storedBaselineData:", storedBaselineData);
    if (!baseline) {
      // alert("Baseline not found. Please calibrate first 1.");
      return;
    }

    console.log("Live start userId:", userId);

    const res = await fetch("http://localhost:5000/api/live/start", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        baseline,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      setStreamUrl(data.streamUrl);
      setRunning(true);
      console.log("Live start response:", data);
    } else {
      alert(data.error);
    }
  } catch (err) {
    console.error(err);
  }
};

  const handleStop = async () => {
    try {
      await fetch("http://localhost:5000/api/live/stop", {
        method: "POST",
      });

      setRunning(false);
      setStreamUrl("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="live-wrap">
      <div className="dash-card live-head">
        <div>
          <h2 className="dash-h2">Live Monitoring</h2>

          {running && (
            <img
              className="dash-p"
              src={streamUrl}
              alt="Live Feed"
              style={{
                width: "100%",
                borderRadius: "12px",
              }}
            />
          )}
        </div>

        <div className="live-actions">
          <button
            className="btn btn-primary"
            onClick={running ? handleStop : handleStart}
          >
            {running ? "Stop Detection" : "Start Detection"}
          </button>
          <Link
            to="/dashboard/calibration"
            className="btn btn-outline link-btn"
          >
            Calibrate
          </Link>
          <Link to="/dashboard/overview" className="btn btn-soft link-btn">
            Back to Overview
          </Link>
        </div>
      </div>

      <div className="dash-card live-cam-card">
        <div className="live-cam">
          <div className="live-cam-overlay">
            {/* <div className="camera-dot" />
            <span>Webcam Feed Placeholder</span> */}

            {liveData?.metrics ? (
              <div>
                <p>BPM: {liveData.metrics.bpm ?? 0}</p>
                <p>YPM: {liveData.metrics.ypm ?? 0}</p>
                <p>
                  Hand-Face Distance: {liveData.metrics.hand_face_dist ?? "N/A"}
                </p>
                <p>
                  Stress: {liveData.stress_detected ? "Detected" : "Normal"}
                </p>
                <p>
                  Blink Trigger:{" "}
                  {liveData.reasons?.high_blink_rate ? "Yes" : "No"}
                </p>
                <p>
                  Yawn Trigger:{" "}
                  {liveData.reasons?.excessive_yawning ? "Yes" : "No"}
                </p>
                <p>
                  Hand on Face:{" "}
                  {liveData.reasons?.hand_to_face_contact ? "Yes" : "No"}
                </p>
              </div>
            ) : (
              <p>Waiting for live metrics...</p>
            )}
            <div className="live-hud">
              <div className="hud-chip">Stress: Normal</div>
              <div className="hud-chip">Fatigue: Low</div>
              <div className="hud-chip">Blink: 18/min</div>
              <div className="hud-chip">Session: 00:12:35</div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional row under the camera */}
      <div className="live-bottom">
        <div className="score-card">
          <div className="score-title">Current Stress</div>
          <div className="score-value">38</div>
          <div className="score-sub">UI preview</div>
        </div>
        <div className="score-card">
          <div className="score-title">Current Fatigue</div>
          <div className="score-value">28</div>
          <div className="score-sub">UI preview</div>
        </div>
        <div className="score-card">
          <div className="score-title">Next Tip</div>
          <div className="score-value">Hydrate</div>
          <div className="score-sub">Suggested action</div>
        </div>
      </div>
    </div>
  );
}
