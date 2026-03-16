import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Splash = () => {
  const navigate = useNavigate();
  const [fadeAway, setFadeAway] = React.useState(false);

  useEffect(() => {
    // Start exit animation slightly before redirect
    const fadeTimer = setTimeout(() => {
      setFadeAway(true);
    }, 2800);

    const redirectTimer = setTimeout(() => {
      navigate('/welcome');
    }, 3400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(redirectTimer);
    };
  }, [navigate]);

  return (
    <div className={`splash-container ${fadeAway ? 'fade-out' : ''}`}>
      {/* Abstract Background Elements */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="splash-content">
        {/* Glow pulsing ring behind logo */}
        <div className="icon-wrapper">
          <div className="pulse-ring"></div>
          <div className="pulse-ring delay-1"></div>
          <div className="splash-icon">⚡</div>
        </div>

        <h1 className="splash-title">
          <span className="word-1">Skill</span>
          <span className="word-2">Gap</span>
          <span className="word-3">Analysis</span>
        </h1>

        <p className="splash-subtitle">Empowering your tech career</p>

        <div className="loader-ring-wrapper">
          <svg className="loader-ring" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4"></circle>
          </svg>
        </div>
      </div>

      <style>{`
        .splash-container {
          height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          transition: opacity 0.6s cubic-bezier(0.8, 0, 0.2, 1), transform 0.6s cubic-bezier(0.8, 0, 0.2, 1);
        }

        .splash-container.fade-out {
          opacity: 0;
          transform: scale(1.05);
        }

        /* Abstract soft blobs */
        .blob {
          position: absolute;
          filter: blur(80px);
          border-radius: 50%;
          z-index: 0;
          opacity: 0.6;
          animation: float 10s ease-in-out infinite alternate;
        }
        .blob-1 {
          width: 40vw;
          height: 40vw;
          background: rgba(108, 99, 255, 0.15);
          top: -10%;
          left: -10%;
        }
        .blob-2 {
          width: 35vw;
          height: 35vw;
          background: rgba(0, 206, 201, 0.15);
          bottom: -10%;
          right: -10%;
          animation-direction: alternate-reverse;
          animation-duration: 12s;
        }

        .splash-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .icon-wrapper {
          position: relative;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          animation: scaleIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .splash-icon {
          font-size: 3rem;
          z-index: 2;
          background: linear-gradient(135deg, white, #f0f0f5);
          width: 80px;
          height: 80px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 25px rgba(108, 99, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.6);
        }

        .pulse-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 30px;
          background: rgba(108, 99, 255, 0.3);
          z-index: 1;
          animation: pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }
        .pulse-ring.delay-1 {
          animation-delay: 1s;
        }

        .splash-title {
          font-size: 3.5rem;
          font-weight: 800;
          letter-spacing: -0.04em;
          margin: 0;
          display: flex;
          gap: 0.5rem;
          line-height: 1.2;
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0% 100%);
        }

        .splash-title span {
          display: inline-block;
          opacity: 0;
          transform: translateY(40px);
          animation: slideUpFade 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        .splash-title .word-1 {
          color: #1b1b2f;
          animation-delay: 0.2s;
        }
        .splash-title .word-2 {
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation-delay: 0.35s;
        }
        .splash-title .word-3 {
          color: #1b1b2f;
          animation-delay: 0.5s;
        }

        .splash-subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
          font-weight: 500;
          margin-top: 0.5rem;
          margin-bottom: 3rem;
          opacity: 0;
          animation: slideUpFade 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.8s forwards;
        }

        /* SVG Loader Animation */
        .loader-ring-wrapper {
          width: 44px;
          height: 44px;
          opacity: 0;
          animation: fadeIn 0.5s ease 1.2s forwards;
        }
        
        .loader-ring {
          animation: svgSpin 2s linear infinite;
          transform-origin: center center;
          width: 100%;
          height: 100%;
        }
        
        .loader-ring circle {
          stroke: var(--primary);
          stroke-dasharray: 1, 200;
          stroke-dashoffset: 0;
          animation: svgDash 1.5s ease-in-out infinite;
          stroke-linecap: round;
        }

        @keyframes scaleIn {
          0% { transform: scale(0.6); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes pulseRing {
          0% { transform: scale(0.9); opacity: 1; }
          100% { transform: scale(1.8); opacity: 0; border-radius: 50%; }
        }

        @keyframes slideUpFade {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
          100% { transform: translate(-20px, 20px) scale(0.95); }
        }
        
        @keyframes fadeIn {
          to { opacity: 1; }
        }

        @keyframes svgSpin {
          100% { transform: rotate(360deg); }
        }

        @keyframes svgDash {
          0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
          }
          50% {
            stroke-dasharray: 90, 200;
            stroke-dashoffset: -35px;
          }
          100% {
            stroke-dasharray: 90, 200;
            stroke-dashoffset: -124px;
          }
        }
      `}</style>
    </div>
  );
};

export default Splash;
