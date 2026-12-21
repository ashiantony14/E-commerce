import { useEffect, useState } from "react";
import "./title.css";

function Title({ onComplete }) {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFinished(true);
    }, 3500);

    const exitTimer = setTimeout(() => {
      onComplete?.();
    }, 3900);

    return () => {
      clearTimeout(timer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div className={`title-screen ${finished ? "exit" : ""}`}>
      <div className="logo-container">

        <img
          src="/images/logo.png"
          alt="Scriblo Logo"
          className="scriblo-image"
        />

        <div className="drawing-pen">
          <svg viewBox="0 0 60 60" width="65" height="65">
            <g transform="rotate(40 30 30)">
              <path
                d="M30 5 L40 17 L25 47 L20 50 L15 45 Z"
                fill="#713B4B"
                stroke="#4A202C"
                strokeWidth="2"
              />
              <path
                d="M25 47 L20 50 L15 57 L15 45"
                fill="#E8C8C8"
                stroke="#4A202C"
                strokeWidth="2"
              />
              <path
                d="M25 13 L35 19"
                stroke="#F8EDE5"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

      </div>
    </div>
  );
}

export default Title;