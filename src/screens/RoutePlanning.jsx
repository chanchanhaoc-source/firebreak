import { routes } from "../data/routes.js";

export default function RoutePlanning({ selectedRoute, onSelectRoute, onNext }) {
  return (
    <main className="game-page">
      <section className="game-frame route-scene">
        <img className="scene-bg route-bg" src="/images/backgrounds/go_bag_background.png" alt="" />
        <div className="route-screen-label">Route Planning</div>
        <div className="route-map-wrap">
          <img src="/images/maps/route_planning_map_base.png" alt="Route planning map" />
          {selectedRoute ? (
            <svg className="route-svg" viewBox="0 0 1024 768" preserveAspectRatio="none" aria-hidden="true">
              <path className="route-glow" d={selectedRoute.overlay} />
              <path className="route-dash" d={selectedRoute.overlay} />
            </svg>
          ) : null}
        </div>
        <aside className="route-panel">
          <h1>Choose Route</h1>
          <div className="route-options">
            {routes.map((option) => (
              <button
                key={option.id}
                className={`route-option ${selectedRoute?.id === option.id ? "is-selected" : ""}`}
                onClick={() => onSelectRoute(option)}
              >
                <span className="route-head">
                  <strong>{option.name.replace("Route ", "")}</strong>
                </span>
                <span>{option.label}</span>
                <span>{option.distance}</span>
                <span>Travel Time: {option.eta}</span>
                <span>{option.riskLabel} Risk</span>
              </button>
            ))}
          </div>
          <button className="route-continue" onClick={onNext} disabled={!selectedRoute}>
            Continue
          </button>
        </aside>
      </section>
    </main>
  );
}
