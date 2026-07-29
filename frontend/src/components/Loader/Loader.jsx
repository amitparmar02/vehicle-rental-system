import React from "react";
import "./Loader.css";

/**
 * Reusable loading spinner.
 * size: "sm" | "md" | "lg"
 * fullscreen: renders centered over the whole viewport (for page-level loads)
 */
const Loader = ({ size = "md", fullscreen = false, label = "Loading..." }) => {
  const spinner = (
    <div className={`vr-loader vr-loader--${size}`} role="status" aria-label={label}>
      <span className="vr-loader-ring" />
    </div>
  );

  if (fullscreen) {
    return <div className="vr-loader-fullscreen">{spinner}</div>;
  }

  return spinner;
};

export default Loader;
