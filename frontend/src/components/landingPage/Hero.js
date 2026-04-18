import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <header className="hero-section" id="hero">
      <div
        id="heroCarousel"
        className="carousel slide carousel-fade hero-carousel"
        data-bs-ride="carousel"
        data-bs-interval="4500"
        data-bs-pause="false"
        data-bs-touch="false"
        data-bs-wrap="true"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          />
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          />
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          />
        </div>

        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active hero-slide hero-slide-1">
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>Real-Time AI Stress &amp; Fatigue Detection</h1>

                <p>
                  Monitor your mental and physical well-being while using
                  desktop or mobile devices. Get instant awareness of fatigue
                  before it affects your performance.
                </p>

                <Link to="/signup" className="cta-button">
                  Get Started
                </Link>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item hero-slide hero-slide-2">
            <div className="hero-overlay">
              <div className="hero-content">
                <h2 className="hero-title">
                  Long Screen Time Builds Silent Stress
                </h2>

                <p>
                  Extended device usage leads to eye strain, mental exhaustion,
                  and burnout without clear early warnings. Our system helps you
                  detect problems before they grow.
                </p>

                <Link to="/signup" className="cta-button">
                  Explore Features
                </Link>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item hero-slide hero-slide-3">
            <div className="hero-overlay">
              <div className="hero-content">
                <h2 className="hero-title">
                  Smart Facial Analysis with Wellness Alerts
                </h2>

                <p>
                  Detects blinking, yawning, and facial tension using the device
                  camera and provides real-time wellness tips like rest,
                  hydration, and breathing exercises.
                </p>

                <Link to="/signup" className="cta-button">
                  Live Monitoring
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
