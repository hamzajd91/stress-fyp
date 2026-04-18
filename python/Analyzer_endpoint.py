from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
import cv2
from ultralytics import YOLO
import numpy as np
from datetime import datetime
import os
from collections import deque
import time
import json
from pathlib import Path
import uvicorn

app = FastAPI(title="Stress Detection endpoint", 
              description="Single endpoint for video analysis",
              version="1.0.0")

class VideoAnalysisRequest(BaseModel):
    video_path: str
    user_name: str
    confidence_threshold: Optional[float] = Field(0.5, description="Confidence threshold (default: 0.5)")
    max_duration: Optional[float] = Field(None, description="Maximum duration to analyze in seconds (optional)")

class DrowsinessAnalyzer:
    def __init__(self, model_path: str = "best.pt"):
        self.model = YOLO(model_path)
        
        self.class_names = {
            0: 'Eyes - Open',
            1: 'Mouth - Yawning',
            2: 'Eyes - Closed',
            3: 'Mouth - Closed',
            4: 'Sunglasses - Obfuscation'
        }
        
        self.reset()
    
    def reset(self):
        self.frame_count = 0
        self.fps = None
        self.eyes_closed = False
        self.eyes_closed_start = None
        self.yawning_active = False
        self.yawning_start = None
        self.eye_closure_events = []
        self.yawning_events = []
        self.blink_intervals = []
    
    def analyze_video(self, video_path: str, user_name: str, confidence_threshold: float = 0.5, max_duration: Optional[float] = None) -> Dict[str, Any]:

        self.reset()
        
        if not os.path.exists(video_path):
            raise HTTPException(status_code=404, detail=f"Video not found: {video_path}")
        
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            raise HTTPException(status_code=400, detail=f"Could not open video: {video_path}")
        
        self.fps = cap.get(cv2.CAP_PROP_FPS)
        if self.fps <= 0:
            self.fps = 30
        
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        video_duration = total_frames / self.fps
        
        if max_duration:
            analysis_frames = min(int(max_duration * self.fps), total_frames)
            analysis_duration = max_duration
        else:
            analysis_frames = total_frames
            analysis_duration = video_duration
        
        print(f"Analyzing video: {video_path}")
        print(f"FPS: {self.fps}, Total frames: {total_frames}, Duration: {video_duration:.2f}s")
        print(f"Using confidence threshold: {confidence_threshold}")
        
        self.frame_count = 0
        
        while self.frame_count < analysis_frames:
            ret, frame = cap.read()
            if not ret:
                break
                
            self.frame_count += 1
            current_time = self.frame_count / self.fps
            
            self._process_frame(frame, current_time, confidence_threshold)
            
            if self.frame_count % 100 == 0:
                progress = (self.frame_count / analysis_frames) * 100
                print(f"Progress: {progress:.1f}% ({self.frame_count}/{analysis_frames} frames)")
        
        cap.release()
        
        baseline_stats = self._calculate_baseline_statistics(user_name, video_duration)
        
        response = {
            "user_name": user_name,
            "profile_created": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "last_updated": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "calibration_source": video_path,
            "baseline": baseline_stats
        }
        
        return response
    
    def _process_frame(self, frame, current_time, confidence_threshold):
        
        results = self.model(frame, conf=confidence_threshold, verbose=False)
        
        current_eyes_closed = False
        current_eyes_open = False
        current_yawning = False
        current_mouth_closed = False
        
        if len(results) > 0 and results[0].boxes is not None:
            boxes = results[0].boxes
            
            for box in boxes:
                class_id = int(box.cls[0])
                
                if class_id == 0:
                    current_eyes_open = True
                elif class_id == 1:
                    current_yawning = True
                elif class_id == 2:
                    current_eyes_closed = True
                elif class_id == 3:
                    current_mouth_closed = True
        
        self._process_eye_state(current_eyes_closed, current_eyes_open, current_time)
        
        self._process_yawning_state(current_yawning, current_mouth_closed, current_time)
    
    def _process_eye_state(self, eyes_closed, eyes_open, current_time):
        if eyes_closed and not self.eyes_closed:
            self.eyes_closed = True
            self.eyes_closed_start = current_time
            
        elif eyes_open and self.eyes_closed:
            self.eyes_closed = False
            duration = current_time - self.eyes_closed_start
            
            if duration > 0.05:
                event = {
                    'start_time': self.eyes_closed_start,
                    'end_time': current_time,
                    'duration': duration
                }
                
                self.eye_closure_events.append(event)
                
                if len(self.eye_closure_events) > 1:
                    prev_blink = self.eye_closure_events[-2]
                    interval = self.eyes_closed_start - prev_blink['end_time']
                    if interval > 0:
                        self.blink_intervals.append(interval)
    
    def _process_yawning_state(self, yawning, mouth_closed, current_time):        
        if yawning and not self.yawning_active:
            self.yawning_active = True
            self.yawning_start = current_time
            
        elif (mouth_closed or not yawning) and self.yawning_active:
            self.yawning_active = False
            duration = current_time - self.yawning_start
            
            if duration > 0.5:
                event = {
                    'start_time': self.yawning_start,
                    'end_time': current_time,
                    'duration': duration
                }
                
                self.yawning_events.append(event)
    
    def _calculate_baseline_statistics(self, user_name, video_duration):        
        baseline = {
            'user_name': user_name,
            'calibration_date': datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            'calibration_video_duration': video_duration,
            'total_frames_analyzed': self.frame_count,
            'blink_statistics': {},
            'yawning_statistics': {},
            'derived_metrics': {},
            'raw_events': {
                'blinks': len(self.eye_closure_events),
                'yawns': len(self.yawning_events),
                'blink_durations': [round(e['duration'], 6) for e in self.eye_closure_events],
                'yawn_durations': [round(e['duration'], 6) for e in self.yawning_events],
                'blink_intervals': [round(i, 6) for i in self.blink_intervals]
            },
            'thresholds': {}
        }
        
        if len(self.eye_closure_events) > 0:
            blink_durations = [e['duration'] for e in self.eye_closure_events]
            baseline['blink_statistics'] = {
                'total_blinks': len(blink_durations),
                'avg_duration': float(np.mean(blink_durations)),
                'std_duration': float(np.std(blink_durations)),
                'min_duration': float(np.min(blink_durations)),
                'max_duration': float(np.max(blink_durations)),
                'median_duration': float(np.median(blink_durations)),
                'q1_duration': float(np.percentile(blink_durations, 25)),
                'q3_duration': float(np.percentile(blink_durations, 75))
            }
            
            baseline['derived_metrics']['blinks_per_minute'] = (len(blink_durations) / video_duration) * 60
            
            if len(self.blink_intervals) > 0:
                baseline['blink_statistics']['intervals'] = {
                    'avg_interval': float(np.mean(self.blink_intervals)),
                    'std_interval': float(np.std(self.blink_intervals)),
                    'min_interval': float(np.min(self.blink_intervals)),
                    'max_interval': float(np.max(self.blink_intervals)),
                    'median_interval': float(np.median(self.blink_intervals))
                }
                baseline['derived_metrics']['avg_blink_interval'] = float(np.mean(self.blink_intervals))
        else:
            baseline['blink_statistics'] = {
                'total_blinks': 0,
                'avg_duration': 0,
                'std_duration': 0,
                'min_duration': 0,
                'max_duration': 0,
                'median_duration': 0,
                'q1_duration': 0,
                'q3_duration': 0
            }
            baseline['derived_metrics']['blinks_per_minute'] = 0
            baseline['derived_metrics']['avg_blink_interval'] = 0
        
        if len(self.yawning_events) > 0:
            yawn_durations = [e['duration'] for e in self.yawning_events]
            baseline['yawning_statistics'] = {
                'total_yawns': len(yawn_durations),
                'avg_duration': float(np.mean(yawn_durations)),
                'std_duration': float(np.std(yawn_durations)) if len(yawn_durations) > 1 else 0.0,
                'min_duration': float(np.min(yawn_durations)),
                'max_duration': float(np.max(yawn_durations)),
                'median_duration': float(np.median(yawn_durations))
            }
            baseline['derived_metrics']['yawns_per_minute'] = (len(yawn_durations) / video_duration) * 60
        else:
            baseline['yawning_statistics'] = {
                'total_yawns': 0,
                'avg_duration': 0,
                'std_duration': 0,
                'min_duration': 0,
                'max_duration': 0,
                'median_duration': 0
            }
            baseline['derived_metrics']['yawns_per_minute'] = 0
        
        baseline['thresholds'] = {
            'blink_duration_alert': baseline['blink_statistics'].get('avg_duration', 0.2) + 
                                   2 * baseline['blink_statistics'].get('std_duration', 0.1),
            'blink_rate_low_alert': max(0.5, baseline['derived_metrics'].get('blinks_per_minute', 15) * 0.5),
            'blink_rate_high_alert': baseline['derived_metrics'].get('blinks_per_minute', 15) * 1.5,
            'yawn_rate_alert': baseline['derived_metrics'].get('yawns_per_minute', 0) + 1,
            'microsleep_threshold': baseline['blink_statistics'].get('avg_duration', 0.2) * 3
        }
        
        return baseline

analyzer = DrowsinessAnalyzer(model_path="best.pt")

@app.get("/")
async def root():
    return {
        "message": "Drowsiness Detection API",
        "endpoint": "POST /analyze - Send video path for analysis",
        "usage": {
            "required_fields": ["video_path", "user_name"],
            "optional_fields": {
                "confidence_threshold": "Defaults to 0.5 if not provided",
                "max_duration": "Analyzes full video if not provided"
            }
        }
    }

@app.post("/analyze")
async def analyze_video(request: VideoAnalysisRequest):
    try:
        results = analyzer.analyze_video(
            video_path=request.video_path,
            user_name=request.user_name,
            confidence_threshold=request.confidence_threshold,
            max_duration=request.max_duration
        )
        return results
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)