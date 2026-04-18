from flask import Flask, Response, request, jsonify
from flask_cors import CORS
import cv2
import json
import time
import pika
from ultralytics import YOLO

app = Flask(__name__)
CORS(app)

model = YOLO('best.pt') 
camera = None
data = None
current_user_id = None

eye_closed_start_time = None
yawn_start_time = None
blink_timestamps = []
yawn_timestamps = []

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


@app.route("/start", methods=["POST"])
def start():
    global camera, data, blink_timestamps, yawn_timestamps, current_user_id

    body = request.get_json()

    user_id = body.get("user_id")
    baseline = body.get("baseline")

    if not user_id or not baseline:
        return jsonify({"error": "user_id and baseline required"}), 400

    current_user_id = user_id
    data = {"baseline": baseline}

    blink_timestamps = []
    yawn_timestamps = []

    if camera is None:
        camera = cv2.VideoCapture(0)
        if camera.isOpened():
            return jsonify({"message": f"Camera started for {user_id}"})
        else:
            camera = None
            return jsonify({"error": "Failed to start camera"}), 500

    return jsonify({"message": "Camera already running"})

# @app.route('/start/<user_id>')
# def start(user_id):
#     global camera, data, blink_timestamps, yawn_timestamps, current_user_id
#     current_user_id = user_id
#     person_profile_json = f'.../user_profiles/{user_id}_profile.json'
    
#     try:
#         with open(person_profile_json, 'r') as file:
#             data = json.load(file)
#             blink_timestamps = []
#             yawn_timestamps = []
#     except FileNotFoundError:
#         return f"Profile for {user_id} not found", 404

#     if camera is None:
#         camera = cv2.VideoCapture(0)
#         if camera.isOpened():
#             return f"Camera started for {user_id}"
#         else:
#             camera = None
#             return "Failed to start camera", 500
#     return "Camera already running"

@app.route('/stop')
def stop():
    global camera, eye_closed_start_time
    if camera:
        camera.release()
        camera = None
    eye_closed_start_time = None
    return "Camera stopped"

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
        
        results = model(frame, stream=True, verbose=False)
        
        eyes_currently_closed = False
        currently_yawning = False
        annotated_frame = frame

        for r in results:
            for box in r.boxes:
                label = model.names[int(box.cls[0])]
                if label == '2Eyes - Closed':
                    eyes_currently_closed = True
                if label == '1Mouth - Yawning': 
                    currently_yawning = True
            annotated_frame = r.plot()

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

        if current_time - last_alert_time > 5:
            if current_bpm > bpm_baseline or current_ypm > ypm_threshold:
                alert_payload = {
                    "user_id": current_user_id,
                    "timestamp": time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(current_time)),
                    "stats": {
                        "bpm": current_bpm,
                        "ypm": current_ypm,
                        "bpm_baseline": bpm_baseline,
                        "ypm_baseline": ypm_threshold
                    },
                    "alerts": {
                        "high_bpm": current_bpm > bpm_baseline,
                        "high_ypm": current_ypm > ypm_threshold
                    }
                }
                publish_event(alert_payload)
                last_alert_time = current_time

        y_offset = 50
        if current_bpm > bpm_baseline:
            cv2.putText(annotated_frame, f"ALARM: High BPM ({current_bpm})", (30, y_offset), 
                        cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
            y_offset += 40
        
        if current_ypm > ypm_threshold:
            cv2.putText(annotated_frame, f"ALARM: High Yawning ({current_ypm})", (30, y_offset), 
                        cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)

        cv2.putText(annotated_frame, f"BPM: {current_bpm} | YPM: {current_ypm}", (30, 450), 
                    cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

        ret, buffer = cv2.imencode('.jpg', annotated_frame)
        if not ret: continue
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')

@app.route('/stream')
def stream():
    global camera, data
    if data is None: return "No user profile loaded.", 400
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)