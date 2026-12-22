import { useEffect, useState } from "react";

const Loader = ({ isReady, onLoadComplete, minimumLoadTime = 1000, maxLoadTime = 5000 }) => {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isMinTimeComplete, setIsMinTimeComplete] = useState(false);

  // Minimum loading time, plus a safety fallback if the model never arrives
  useEffect(() => {
    const minTimer = setTimeout(() => setIsMinTimeComplete(true), minimumLoadTime);
    const maxTimer = setTimeout(onLoadComplete, maxLoadTime);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [minimumLoadTime, maxLoadTime, onLoadComplete]);

  // Ease towards 90%, then to 100% once the hero model is ready
  useEffect(() => {
    const target = isReady ? 100 : 90;
    const interval = setInterval(() => {
      setDisplayProgress((prev) => prev + (target - prev) * 0.15);
    }, 50);

    return () => clearInterval(interval);
  }, [isReady]);

  useEffect(() => {
    if (!isMinTimeComplete || !isReady) return;
    // Small delay for smooth transition
    const timeout = setTimeout(onLoadComplete, 300);
    return () => clearTimeout(timeout);
  }, [isMinTimeComplete, isReady, onLoadComplete]);

  return (
    <div className="loader-container">
      <div className="loader-content">
        {/* Logo or Brand */}
        <div className="loader-logo">
          <span className="loader-brand">Nikhil</span>
        </div>

        {/* Animated Loading Ring */}
        <div className="loader-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>

        {/* Progress Bar */}
        <div className="loader-progress-container">
          <div 
            className="loader-progress-bar"
            style={{ width: `${displayProgress}%` }}
          />
        </div>

        {/* Loading Text */}
        <p className="loader-text">
          Loading Experience<span className="loader-dots"></span>
        </p>
        <p className="loader-percentage">{Math.round(displayProgress)}%</p>
      </div>
    </div>
  );
};

export default Loader;
