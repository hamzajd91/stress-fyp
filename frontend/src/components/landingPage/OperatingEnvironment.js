import React from 'react'

const OperatingEnvironment = () => {
  return (
<section className="operating-environment">
        <h2>Operating Environment</h2>
        <p>
          The Real-Time AI Stress &amp; Fatigue With Wellness Detection System
          will operate as a web-based solution, which means that the user can use
          the solution via any modern web-based browser without the need to
          install additional software. The device camera pretty much depends on
          the environment to have a secure webcam usage by the browser, and thus,
          it must be supported by the environment.
        </p>
        <p>
          The back-end part will be a server on which the AI models, video-frame
          processing, and wellness logic will be performed. User profiles, wellness
          logs and weekly trends are stored in the database i.e. MongoDB. The system
          is also optimized to operate with usual desktop and laptop environments
          provided that the browser has real-time video streaming and JavaScript-based
          AI processing capabilities.
        </p>
      </section>
  )
}

export default OperatingEnvironment
