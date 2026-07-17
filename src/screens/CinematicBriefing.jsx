import { useRef, useState } from "react";

export default function CinematicBriefing({ onNext }) {
  const videoRef = useRef(null);
  const [ended, setEnded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const replay = () => {
    setEnded(false);
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <main className="briefing-page">
      <section className="briefing-stage">
        <div className="briefing-kicker">Cinematic Briefing</div>
        <div className="briefing-video-shell">
          <video
            ref={videoRef}
            className="briefing-video"
            controls
            playsInline
            preload="metadata"
            onEnded={() => setEnded(true)}
            onError={() => setVideoError(true)}
          >
            <source src="/videos/briefing-video.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
          {videoError ? (
            <div className="briefing-end-card">
              <p>The briefing video could not be loaded.</p>
              <div className="briefing-actions">
                <button className="ghost-action" onClick={replay}>Try Again</button>
                <button className="soft-action" onClick={onNext}>Start Demo</button>
              </div>
            </div>
          ) : null}
          {ended && !videoError ? (
            <div className="briefing-end-card">
              <p>Briefing complete.</p>
              <div className="briefing-actions">
                <button className="ghost-action" onClick={replay}>Replay Video</button>
                <button className="soft-action" onClick={onNext}>Start Demo</button>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
