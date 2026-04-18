import React from "react";
import "../styles/landingpage.css";
import Hero from "../components/landingPage/Hero";
import Scope from "../components/landingPage/scope";
import Functionality from "../components/landingPage/Functionality";
import Characteristics from "../components/landingPage/Characteristics";
import Environment from "../components/landingPage/OperatingEnvironment";
import SignupRibbon from "../components/landingPage/SignupRibbon";
import Ribbon from "../components/landingPage/Ribbon";





export default function LandingPage() {
  return (
    <>
     <Hero />
     <Scope />
     <Functionality />
     <Ribbon />
     <Characteristics />
     <Environment/>
     {/* <SignupRibbon /> */}
      

      
    </>
  );
}
