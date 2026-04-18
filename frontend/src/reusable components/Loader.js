import React from "react";

const Loader = () => {
  return (
    <div className="wrapper">
    <div className="loader">
      <div className="loader_cube loader_cube--color"></div>
      <div className="loader_cube loader_cube--glowing"></div>
    </div>

      <style jsx>{`
      .wrapper {
        width: 100vw;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 9999;
      }
        .loader {
          width: 150px;
          height: 150px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loader_cube {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 30px;
        }

        .loader_cube--glowing {
          z-index: 2;
          background-color: rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .loader_cube--color {
          z-index: 1;
          filter: blur(2px);
          background: linear-gradient(135deg, #1afbf0, #da00ff);
          animation: loadtwo 2.5s ease-in-out infinite;
        }

        @keyframes loadtwo {
          50% {
            transform: rotate(-80deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
