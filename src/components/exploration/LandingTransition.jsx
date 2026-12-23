import React from "react";

export default function LandingTransition({ style, onEnter }) {
  return (
    <div className="mission-landing" style={style}>
      <div className="mission-landing-zoom" aria-hidden="true" onAnimationEnd={onEnter} />
      <p role="status">착륙 중…</p>
      <button type="button" onClick={onEnter}>착륙 연출 건너뛰기</button>
    </div>
  );
}
