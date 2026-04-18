import React from 'react'
import FeatureCard from './FeatureCard'

const Functionality = () => {
    const features = [
        {
            title: "User-friendly Login & Consent",
            desc: "This will allow the user to create their own profile, including personal preferences, and consent to use the camera in an easy and easy manner."
        },
        {
            title: "Webcam Capture",
            desc: "The system is safe and secure by accessing the webcam and then processing clean, aligned video frames to ensure that the AI can analyze facial expression correctly."
        },
        {
            title: "Personal Baseline Calibration",
            desc: "Captures the normal blink rate and natural facial relaxation of the user to enhance it with the detection of stress and fatigue."
        },
        {
            title: "Fatigue Detection",
            desc: "Fatigue Detection identifies the symptoms of tiredness, based on the frequency of blink and presence of yawns."
        },
        {
            title: "Stress Detection",
            desc: "Determine a real-time stress probability rate using facial muscle observables such as jaw tension and eyebrow movement."
        },
        {
            title: "Wellness Assistance",
            desc: "Help Instant alerts with customized wellness information like taking a break, drinking more water, or performing mini relaxation exercises."
        },
        {
            title: "Dashboard & Analytics",
            desc: "Displays the status and presents the daily and weekly stress/fatigue trend to the user in clear and easy-to-understand graphs."
        }
    ];

  return (
<section className="features">
        <h2>Product Functionality</h2>

        <div className="feature-grid">
          {
            features.map((feature, index) => {
                return(
                    <FeatureCard
                        key={index}
                        title={feature.title}
                        desc={feature.desc}
                    />
                )
            })
          }
        </div>
      </section>
  )
}

export default Functionality
