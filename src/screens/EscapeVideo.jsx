export default function EscapeVideo({ selectedRoute, health, onNext }) {
  const smoke = selectedRoute.risk >= 70 ? "High" : selectedRoute.risk >= 40 ? "Moderate" : "Low";
  return (
    <main className="game-page">
      <section className="game-frame escape-scene">
        <img className="scene-bg" src={selectedRoute.approachImage} alt={selectedRoute.videoLabel} />
        <div className="escape-ui-left">
          <strong>Health {health}%</strong>
          <strong>Smoke {smoke}</strong>
          <strong>Route Progress 53%</strong>
        </div>
        <div className="mini-map route-mini">
          <img src="/images/maps/route_planning_map_base.png" alt="" />
          <svg viewBox="0 0 1024 768" preserveAspectRatio="none" aria-hidden="true">
            <path d={selectedRoute.overlay} />
          </svg>
        </div>
        <div className="escape-alert">Alert: wind shifting. stay aware.</div>
        <img className="escape-bag-icon" src="/images/ui/to-go-bag.png" alt="Go bag" />
        <button className="escape-continue" onClick={onNext}>Continue</button>
      </section>
    </main>
  );
}
