import React from 'react'
import { Link } from "react-router-dom";

const SignupRibbon = () => {
  return (
<footer id="get-started">
        <h2>Get Started Today</h2>
        <p>Join thousands of users improving their well-being with our AI-powered system.</p>

        <Link to="/signup" className="cta-button">
          Sign Up Now
        </Link>

        <p className="footer-text">
          Prepared by Group Name: Real-Time AI Stress &amp; Fatigue. Date: 28th Nov 2025.
        </p>
      </footer>
  )
}

export default SignupRibbon
