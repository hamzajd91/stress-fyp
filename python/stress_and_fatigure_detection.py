from flask import Flask, Response, request
from flask_cors import CORS
import cv2
import json
import time
import pika
import numpy as np
from ultralytics import YOLO
from collections import deque

app = Flask(__name__)
CORS(app)

object_model = YOLO('python/best.pt') 
pose_model = YOLO('yolov8n-pose.pt')

camera = None
data = None
current_user_id = None

eye_closed_start_time = None
yawn_start_time = None
blink_timestamps = []
yawn_timestamps = []

BUFFER_SIZE = 5
TOUCH_THRESHOLD = 200.0
buffers = {
    "nose": deque(maxlen=BUFFER_SIZE),
    "l_wrist": deque(maxlen=BUFFER_SIZE),
    "r_wrist": deque(maxlen=BUFFER_SIZE)
}

def get_smoothed_point(point_name, new_point):
    buffers[point_name].append(new_point)
    avg_x = int(np.mean([p[0] for p in buffers[point_name]]))
    avg_y = int(np.mean([p[1] for p in buffers[point_name]]))
    return (avg_x, avg_y)

def publish_event(event_data):
    try:
        connection = pika.BlockingConnection(pika.ConnectionParameters(host='localhost'))
        channel = connection.channel()
        channel.queue_declare(queue='stress_alerts', durable=True)
        message = json.dumps(event_data)
        channel.basic_publish(
            exchange='',
            routing_key='stress_alerts',
            body=message,
            properties=pika.BasicProperties(delivery_mode=2)
        )
        connection.close()
    except Exception as e:
        print(f"Failed to publish to RabbitMQ: {e}")

@app.route('/')
def health():
    return {"message": "Live detection API running"}

@app.route('/start/', methods=['POST'])
def start():
    global camera, data, blink_timestamps, yawn_timestamps, current_user_id
    global eye_closed_start_time, yawn_start_time, buffers

    body = request.get_json(silent=True) or {}
    print(body)

    user_id = body.get("user_id")
    baseline = body.get("baseline")

    if not user_id:
        return {"error": "user_id is required"}, 400

    if not baseline:
        return {"error": "baseline is required"}, 400

    current_user_id = user_id

    # keep full payload shape in memory
    data = {
        "baseline": baseline
    }

    blink_timestamps = []
    yawn_timestamps = []
    eye_closed_start_time = None
    yawn_start_time = None

    buffers = {
        "nose": deque(maxlen=BUFFER_SIZE),
        "l_wrist": deque(maxlen=BUFFER_SIZE),
        "r_wrist": deque(maxlen=BUFFER_SIZE)
    }

    if camera is None:
        camera = cv2.VideoCapture(0)
        if not camera.isOpened():
            camera = None
            return {"error": "Failed to start camera"}, 500

    return {
        "message": "Camera started",
        "user_id": user_id
    }
    
def generate_frames():
    global camera, data, eye_closed_start_time, yawn_start_time, blink_timestamps, yawn_timestamps, current_user_id
    
    baseline_metrics = data.get('baseline', {}).get('derived_metrics', {})
    thresholds = data.get('baseline', {}).get('thresholds', {})
    
    bpm_baseline = baseline_metrics.get('blinks_per_minute', 20.0)
    ypm_threshold = thresholds.get('yawn_rate_alert', 3.0)
    
    last_alert_time = 0

    while True:
        if camera is None: break
        success, frame = camera.read()
        if not success:
            time.sleep(0.1)
            continue

        obj_results = object_model(frame, stream=True, verbose=False)
        eyes_currently_closed = False
        currently_yawning = False
        
        for r in obj_results:
            for box in r.boxes:
                label = object_model.names[int(box.cls[0])]
                if label == '2Eyes - Closed': eyes_currently_closed = True
                if label == '1Mouth - Yawning': currently_yawning = True
            frame = r.plot()

        pose_results = pose_model(frame, stream=True, verbose=False, imgsz=640)
        hand_touching_face = False
        min_dist = 999

        for r in pose_results:
            if r.keypoints is not None:
                kpts = r.keypoints.data.cpu().numpy()
                for person in kpts:
                    if person[0][2] > 0.5:
                        nose_p = get_smoothed_point("nose", (person[0][0], person[0][1]))
                        
                        for i, (name, wrist_idx) in enumerate([("l_wrist", 9), ("r_wrist", 10)]):
                            if person[wrist_idx][2] > 0.5:
                                wrist_p = get_smoothed_point(name, (person[wrist_idx][0], person[wrist_idx][1]))
                                
                                dist = np.sqrt((wrist_p[0] - nose_p[0])**2 + (wrist_p[1] - nose_p[1])**2)
                                min_dist = min(min_dist, dist)
                                
                                if dist < TOUCH_THRESHOLD:
                                    hand_touching_face = True
                                
                                color = (0, 0, 255) if dist < TOUCH_THRESHOLD else (0, 255, 0)
                                cv2.line(frame, nose_p, wrist_p, color, 2)
                                cv2.putText(frame, f"{int(dist)}px", (wrist_p[0], wrist_p[1]-10), 
                                            cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 1)

        current_time = time.time()
        
        if eyes_currently_closed:
            if eye_closed_start_time is None: eye_closed_start_time = current_time
        else:
            if eye_closed_start_time is not None:
                blink_timestamps.append(current_time)
                eye_closed_start_time = None

        if currently_yawning:
            if yawn_start_time is None: yawn_start_time = current_time
        else:
            if yawn_start_time is not None:
                yawn_timestamps.append(current_time)
                yawn_start_time = None

        blink_timestamps = [t for t in blink_timestamps if current_time - t <= 60]
        yawn_timestamps = [t for t in yawn_timestamps if current_time - t <= 60]
        current_bpm = len(blink_timestamps)
        current_ypm = len(yawn_timestamps)

        stress_detected = (current_bpm > bpm_baseline) or (current_ypm > ypm_threshold) or hand_touching_face

        if current_time - last_alert_time > 5:
            if stress_detected:
                alert_payload = {
                    "user_id": current_user_id,
                    "stress_detected": True,
                    "timestamp": time.strftime('%Y-%m-%d %H:%M:%S'),
                    "metrics": {
                        "bpm": current_bpm,
                        "ypm": current_ypm,
                        "hand_face_dist": int(min_dist) if min_dist != 999 else None
                    },
                    "reasons": {
                        "high_blink_rate": current_bpm > bpm_baseline,
                        "excessive_yawning": current_ypm > ypm_threshold,
                        "hand_to_face_contact": hand_touching_face
                    }
                }
                publish_event(alert_payload)
                last_alert_time = current_time

        if stress_detected:
            cv2.putText(frame, "STRESS DETECTED", (frame.shape[1]-250, 50), 
                        cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)

        cv2.putText(frame, f"BPM: {current_bpm} | YPM: {current_ypm}", (30, frame.shape[0]-30), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

        ret, buffer = cv2.imencode('.jpg', frame)
        if not ret: continue
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')

@app.route('/stream')
def stream():
    global camera, data
    if data is None: return "No user profile loaded.", 400
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/stop')
def stop():
    global camera
    if camera:
        camera.release()
        camera = None
    return {"message": "Camera stopped"}

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)