import { useEffect, useRef, useState } from "react";
import "../../styles/DashboardCalibration.css";

export default function DashboardCalibration() {
  const videoRef = useRef(null);

  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Idle");
  const [savedAs, setSavedAs] = useState("");
  const [user, setUser] = useState(null);

  const mediaStreamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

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

  const startCalibration = async () => {
    try {
      setSavedAs("");
      setStatus("Requesting camera...");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      mediaStreamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      chunksRef.current = [];

      const recorder = new MediaRecorder(stream, {
        mimeType: "video/webm;codecs=vp8,opus",
      });

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstart = () => {
        setIsRecording(true);
        setProgress(0);
        setStatus("Recording...");
      };

      recorder.onstop = async () => {
        setIsRecording(false);
        setStatus("Saving...");

        // build blob
        const blob = new Blob(chunksRef.current, { type: "video/webm" });

        // stop camera tracks
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
        }
        if (videoRef.current) videoRef.current.srcObject = null;

        // upload to backend to save in /public/assets/recordedVideos
        try {
          const fileName = `calibration_${Date.now()}.webm`;

          const formData = new FormData();
          formData.append("file", blob, fileName);
          formData.append("userId", user?._id || "");
          formData.append("userName", user?.name || "Unknown");

          console.log(" ---------------------- ");
          console.log("Uploading calibration video...", { fileName, user });
          console.log(" ---------------------- ");
          for (const [key, value] of formData.entries()) {
            console.log("FormData entry:", key, value);
          }
          console.log(" ---------------------- ");

          const res = await fetch(
            `${process.env.REACT_APP_API_BASE_URL}/api/recordings/calibration`,
            {
              method: "POST",
              body: formData,
            },
          );

          const data = await res.json();
          console.log("Saved:", data);

          if (!res.ok) throw new Error(data?.error || "Upload failed");

          setSavedAs(data.fileName);
          setStatus("Saved ✅");
        } catch (err) {
          console.error(err);
          setStatus("Save failed ❌ (check API route / permissions)");
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start(1000); // gather chunks every 1s

      // (Optional) fake progress for UI (e.g., 20s calibration)
      const totalMs = 20000;
      const start = Date.now();
      const timer = setInterval(() => {
        if (
          !mediaRecorderRef.current ||
          mediaRecorderRef.current.state !== "recording"
        ) {
          clearInterval(timer);
          return;
        }
        const p = Math.min(
          100,
          Math.round(((Date.now() - start) / totalMs) * 100),
        );
        setProgress(p);
      }, 250);
    } catch (err) {
      console.error(err);
      setStatus("Camera permission denied or not available ❌");
    }
  };

  const stopCalibration = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current = null;
    }
  };

  return (
    <div className="cal-wrap">
      <div className="dash-card cal-header">
        <div>
          <h2 className="dash-h2">Baseline Calibration</h2>
          <p className="dash-p">
            Capture your normal blink rate and relaxed facial state for more
            accurate detection.
          </p>
          <p className="dash-p" style={{ marginTop: 6 }}>
            <strong>Status:</strong> {status}
            {savedAs ? (
              <>
                {" "}
                — <strong>File:</strong> {savedAs}
              </>
            ) : null}
          </p>
        </div>

        <div className="cal-actions">
          {!isRecording ? (
            <button className="btn btn-primary" onClick={startCalibration}>
              Start Calibration
            </button>
          ) : (
            <button className="btn btn-primary" onClick={stopCalibration}>
              Stop & Save
            </button>
          )}
        </div>
      </div>

      <div className="cal-grid">
        {/* Webcam */}
        <div className="dash-card live-cam-card">
          <div className="live-cam" style={{ position: "relative" }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 12,
                objectFit: "cover",
                background: "#0b0f14",
              }}
            />
            {!isRecording && (
              <div className="live-cam-overlay">
                <div className="camera-dot" />
              </div>
            )}
          </div>
        </div>

        {/* Steps + progress */}
        <div className="dash-card cal-steps">
          <h3 className="dash-h3">Calibration Steps</h3>

          <ol className="step-list">
            <li>
              <span className="step-title">Sit comfortably</span>
              <span className="step-sub">
                Keep your face visible and centered.
              </span>
            </li>
            <li className={isRecording ? "active" : ""}>
              <span className="step-title">Relax naturally</span>
              <span className="step-sub">
                Blink normally and avoid sudden movement.
              </span>
            </li>
            <li>
              <span className="step-title">Complete & save</span>
              <span className="step-sub">
                Your baseline will be stored for future sessions.
              </span>
            </li>
          </ol>

          <div className="progress-block">
            <div className="progress-top">
              <span className="progress-label">Progress</span>
              <span className="progress-value">{progress}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="dash-p" style={{ marginTop: 10 }}>
              Tip: Make sure lighting is good and your face is clearly visible.
            </p>
          </div>

          <div className="cal-note">
            <strong>Privacy:</strong> Raw video is not stored. Only extracted
            signals are used.
          </div>
        </div>
      </div>
    </div>
  );
}
