import { useMemo, useState } from "react";

const checks = [
  {
    id: "smoke",
    label: "Smoke Direction",
    x: "28%",
    y: "18%",
    detail: "Smoke and ember drift indicate the fire is pushing from the upper forest corridor.",
    result: "Smoke is increasing from the upper trail. Keep the exit path in view."
  },
  {
    id: "route",
    label: "Terrain / Exit Path",
    x: "24%",
    y: "58%",
    detail: "The forest path is uneven, with roots and a fallen branch narrowing the way out.",
    result: "Route remains passable, but movement will be slower and visibility is decreasing."
  },
  {
    id: "neighbor",
    label: "Injured Neighbor",
    x: "73%",
    y: "66%",
    detail: "Robert is down but conscious. The scene appears stable enough to approach.",
    result: "Conscious and breathing normally."
  }
];

const assessmentPoints = [
  {
    id: "breathing",
    view: "front",
    label: "Check Response",
    x: "50%",
    y: "22%",
    result: "Robert is conscious and breathing normally."
  },
  {
    id: "clothing",
    view: "side",
    label: "Inspect Sleeve",
    x: "49%",
    y: "42%",
    result: "Part of the sleeve is stuck to the burn. Leave it in place."
  },
  {
    id: "burn",
    view: "front",
    label: "Inspect Forearm",
    x: "39.5%",
    y: "47%",
    result: "The burn is on the forearm. Cool it with clean, cool water."
  },
  {
    id: "bleeding",
    view: "back",
    label: "Check Back / Bleeding",
    x: "44%",
    y: "39%",
    result: "No severe bleeding is visible from the back or torso."
  }
];

const characterViews = [
  { id: "front", label: "Front", image: "/images/characters/robert-assess-front-v2.png" },
  { id: "side", label: "Side", image: "/images/characters/robert-assess-side-v2.png" },
  { id: "back", label: "Back", image: "/images/characters/robert-assess-back-v2.png" }
];

const requiredOrder = ["call", "jewelry", "cool", "cover"];

const actionCards = [
  {
    id: "call",
    label: "Call Emergency Services",
    type: "correct",
    icon: "CALL",
    feedback: "Emergency location reported."
  },
  {
    id: "cool",
    label: "Cool the Burn with Clean, Cool Water",
    type: "correct",
    icon: "WATER",
    feedback: "Cooling in progress. 20 minutes of care simulated."
  },
  {
    id: "jewelry",
    label: "Remove Loose Jewelry Near the Injury",
    type: "correct",
    icon: "RING",
    feedback: "Loose items removed without disturbing stuck clothing."
  },
  {
    id: "cover",
    label: "Cover Loosely with a Clean Dressing",
    type: "correct",
    icon: "COVER",
    feedback: "The burn is covered loosely after cooling."
  },
  {
    id: "ice",
    label: "Apply Ice Directly to the Burn",
    type: "error",
    icon: "ICE",
    feedback: "Direct ice can further damage burned tissue. Use clean, cool water instead."
  },
  {
    id: "stuck_clothing",
    label: "Pull Away Clothing Stuck to the Skin",
    type: "error",
    icon: "PULL",
    feedback: "Do not remove material stuck to the burn. This may cause additional injury."
  }
];

function ArmDiagram({ active }) {
  return (
    <div className="arm-diagram" aria-label="Simplified forearm burn diagram">
      <svg viewBox="0 0 720 390" role="img">
        <defs>
          <linearGradient id="armSkin" x1="0" x2="1">
            <stop stopColor="#a98b72" offset="0" />
            <stop stopColor="#d0aa86" offset="0.55" />
            <stop stopColor="#967761" offset="1" />
          </linearGradient>
        </defs>
        <path className="arm-shadow" d="M94 236 C178 175 311 139 443 144 C534 147 611 176 660 216 C613 249 516 272 405 266 C274 260 166 260 94 236Z" />
        <path className="arm-shape" d="M83 211 C171 155 307 119 449 127 C555 133 629 164 675 207 C633 249 525 285 391 279 C257 272 151 261 83 211Z" />
        <path className="sleeve-shape" d="M94 202 C155 167 211 149 286 137 C307 162 320 198 314 236 C247 236 171 224 94 202Z" />
        <path className={`burn-mark ${active ? "is-active" : ""}`} d="M396 179 C421 155 469 162 484 191 C502 224 472 250 433 244 C393 237 373 203 396 179Z" />
        <path className="stuck-cloth" d="M370 171 C392 165 412 169 428 183 C409 187 390 196 375 213 C371 199 369 185 370 171Z" />
        <path className="dressing-layer" d="M386 164 C430 146 498 159 521 205 C507 238 457 262 403 246 C379 222 371 189 386 164Z" />
      </svg>
    </div>
  );
}

function CharacterInspection({ view, assessed, onAssess, completed = false }) {
  const currentView = characterViews.find((item) => item.id === view) ?? characterViews[0];
  const visiblePoints = assessmentPoints.filter((point) => point.view === view);

  return (
    <div className={`character-inspection view-${view} ${completed ? "is-complete" : ""}`}>
      <div className="character-turntable">
        <div className="inspection-primary-view">
          <img src={currentView.image} alt={`Robert Hayes ${currentView.label} view`} />
          <span className="inspection-view-label">Subject / {currentView.label}</span>
          {visiblePoints.length ? (
            visiblePoints.map((point) => (
              <button
                key={point.id}
                className={`injury-check-dot injury-${point.id} ${assessed[point.id] ? "is-checked" : ""}`}
                style={{ left: point.x, top: point.y }}
                aria-label={point.label}
                onClick={() => onAssess(point)}
              />
            ))
          ) : (
            <div className="rotate-hint">Rotate to inspect the other side.</div>
          )}
        </div>
        {completed ? (
          <>
            <div className="care-dressing-marker" />
            <div className="care-water-lines"><span /><span /><span /></div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default function CriticalEvent({ selectedItems, onChoose, onNext, onPenalty }) {
  const [phase, setPhase] = useState("intro");
  const [checked, setChecked] = useState({});
  const [assessed, setAssessed] = useState({});
  const [selectedActions, setSelectedActions] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [activeCheck, setActiveCheck] = useState(null);
  const [hadCorrection, setHadCorrection] = useState(false);
  const [transferChoice, setTransferChoice] = useState("");
  const [characterView, setCharacterView] = useState("front");

  const allChecked = checks.every((check) => checked[check.id]);
  const allAssessed = assessmentPoints.every((point) => assessed[point.id]);
  const nextCheck = checks.find((check) => !checked[check.id]);

  const selectedActionCards = useMemo(
    () => selectedActions.map((id) => actionCards.find((card) => card.id === id)).filter(Boolean),
    [selectedActions]
  );

  const handleCheck = (check) => {
    if (nextCheck && check.id !== nextCheck.id) {
      setFeedback(`Start with ${nextCheck.label.toLowerCase()} before moving closer.`);
      return;
    }
    setChecked((current) => ({ ...current, [check.id]: true }));
    setActiveCheck(check);
    setFeedback(check.result);
  };

  const handleAssess = (point) => {
    setAssessed((current) => ({ ...current, [point.id]: true }));
    setFeedback(point.result);
  };

  const handleAction = (card) => {
    if (card.type === "error") {
      setHadCorrection(true);
      onPenalty({ seconds: 10, healthLoss: 5, risk: 1, unsafe: true });
      setFeedback(`${card.feedback} Time penalty: 10 seconds.`);
      return;
    }

    if (selectedActions.includes(card.id)) {
      return;
    }

    const expected = requiredOrder[selectedActions.length];
    if (card.id !== expected) {
      onPenalty({ seconds: 5 });
      setFeedback("Incorrect order. Start with reporting the injury, then prepare the burn area. Time penalty: 5 seconds.");
      return;
    }

    const nextActions = [...selectedActions, card.id];
    setSelectedActions(nextActions);
    if (nextActions.length === requiredOrder.length && !selectedItems.some((item) => item.id === "first_aid")) {
      onPenalty({ seconds: 5, mistake: false });
      setFeedback(`${card.feedback} Improvised dressing located. Time penalty: 5 seconds.`);
    } else {
      setFeedback(card.feedback);
    }
  };

  const resetActions = () => {
    setSelectedActions([]);
    setFeedback("Care sequence reset.");
  };

  const finishTransfer = (choice) => {
    setTransferChoice(choice);
    if (choice === "remain") onPenalty({ seconds: 30, healthLoss: 5, risk: 1, mistake: false });
    onChoose(choice === "continue" ? "help" : "remain");
    setPhase("transfer_result");
  };

  return (
    <main className="game-page">
      <section className={`game-frame critical-scene critical-phase-${phase}`}>
        <img
          className="scene-bg critical-bg"
          src={phase === "act" ? "/images/backgrounds/critical-event-forest-empty.png" : "/images/backgrounds/critical-event-forest-robert-v2.png"}
          alt=""
        />
        <div className="smoke-layer smoke-layer-a" />
        <div className="smoke-layer smoke-layer-b" />

        {phase === "intro" ? (
          <div className="critical-card critical-intro-card">
            <p className="section-label">Critical Event</p>
            <h1>Injured Neighbor</h1>
            <p>A neighbor has suffered a burn while evacuating.</p>
            <p>The immediate area appears stable, but smoke is increasing.</p>
            <button className="critical-primary" onClick={() => { setPhase("check"); setFeedback(""); }}>
              Assess the Situation
            </button>
          </div>
        ) : null}

        {phase === "check" ? (
          <>
            <div className="critical-instruction">
              <strong>Check Scene Safety</strong>
              <span>Inspect the area before providing care.</span>
            </div>
            <div className="safety-sequence">
              {checks.map((check, index) => (
                <span
                  key={check.id}
                  className={`${checked[check.id] ? "is-done" : ""} ${nextCheck?.id === check.id ? "is-next" : ""}`}
                >
                  {index + 1}
                </span>
              ))}
            </div>
            {checks.map((check) => (
              nextCheck?.id === check.id || checked[check.id] ? (
                <button
                  key={check.id}
                  className={`hotspot visual-hotspot hotspot-${check.id} ${checked[check.id] ? "is-checked" : ""} ${nextCheck?.id === check.id ? "is-next" : ""}`}
                  style={{ left: check.x, top: check.y }}
                  aria-label={check.label}
                  onClick={() => handleCheck(check)}
                  disabled={checked[check.id]}
                />
              ) : null
            ))}
            {activeCheck ? (
              <div className={`check-detail check-detail-${activeCheck.id}`}>
                <strong>{activeCheck.label}</strong>
                <p>{activeCheck.detail}</p>
                <span>{activeCheck.result}</span>
              </div>
            ) : null}
            <div className="critical-bottom-panel">
              <p>{feedback || `Suggested first check: ${nextCheck?.label ?? "approach Robert"}.`}</p>
              <button onClick={() => { setPhase("assess"); setFeedback(""); }} disabled={!allChecked}>
                Approach the Neighbor
              </button>
            </div>
          </>
        ) : null}

        {phase === "assess" ? (
          <div className="critical-workspace">
            <div className="diagram-panel character-panel">
              <p className="section-label">Assess Injury</p>
              <CharacterInspection view={characterView} assessed={assessed} onAssess={handleAssess} />
              <div className="character-rotate-controls">
                {characterViews.map((view) => (
                  <button
                    key={view.id}
                    className={characterView === view.id ? "is-active" : ""}
                    onClick={() => setCharacterView(view.id)}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>
            <aside className="critical-side-panel">
              <h2>Observation</h2>
              <p>{feedback || "Rotate the view and inspect Robert carefully. The interface will not mark every answer for you."}</p>
              <div className="assessment-summary">
                <span className={assessed.breathing ? "is-found" : ""}>Response checked</span>
                <span className={assessed.clothing ? "is-found" : ""}>Sleeve condition checked</span>
                <span className={assessed.burn ? "is-found" : ""}>Visible injury checked</span>
                <span className={assessed.bleeding ? "is-found" : ""}>Bleeding check completed</span>
              </div>
              <button onClick={() => { setPhase("act"); setFeedback(""); }} disabled={!allAssessed}>
                Provide Basic Burn Care
              </button>
            </aside>
          </div>
        ) : null}

        {phase === "act" ? (
          <div className="action-workspace">
            <section className="action-panel">
              <p className="section-label">Act</p>
              <h1>Choose Four Actions in Order</h1>
              <div className="action-slots">
                {requiredOrder.map((_, index) => (
                  <div className="action-slot" key={index}>
                    {selectedActionCards[index] ? (
                      <>
                        <strong>{index + 1}</strong>
                        <span>{selectedActionCards[index].label}</span>
                      </>
                    ) : (
                      <em>{index + 1}</em>
                    )}
                  </div>
                ))}
              </div>
              <p className="action-feedback">{feedback || "Incorrect cards return to the pool with a brief explanation."}</p>
              <div className="action-controls">
                <button onClick={resetActions}>Reset</button>
                <button onClick={() => setPhase("feedback")} disabled={selectedActions.length !== requiredOrder.length}>
                  Submit Care Sequence
                </button>
              </div>
            </section>
            <section className="card-grid">
              {actionCards.map((card) => (
                <button
                  key={card.id}
                  className={`care-card ${selectedActions.includes(card.id) ? "is-used" : ""}`}
                  onClick={() => handleAction(card)}
                  disabled={selectedActions.includes(card.id)}
                >
                  <span>{card.icon}</span>
                  <strong>{card.label}</strong>
                </button>
              ))}
            </section>
          </div>
        ) : null}

        {phase === "feedback" ? (
          <div className="critical-workspace feedback-workspace">
            <aside className="critical-side-panel care-result-panel">
              <header className="care-result-header">
                <div>
                  <p className="section-label">Immediate Care Completed</p>
                  <h2>Care Result</h2>
                </div>
                <span className="care-status">Stable · Reported</span>
              </header>
              <div className="care-result-content">
                <div className="care-video-placeholder">
                  <span>Optional Assistance Video</span>
                </div>
                <div className="care-result-summary">
                  <p className="care-summary-label">Completed protocol</p>
                  <ul className="result-list">
                    <li><span>01</span>Burn cooled with clean water</li>
                    <li><span>02</span>Stuck clothing left in place</li>
                    <li><span>03</span>Injury covered loosely</li>
                    <li><span>04</span>Emergency location reported</li>
                  </ul>
                  {hadCorrection ? (
                    <p className="correction-note">You initially selected an unsafe action, then corrected it after feedback.</p>
                  ) : null}
                </div>
              </div>
              <footer className="care-result-footer">
                <p>Immediate care is complete. Continue evacuation before smoke reaches the corridor.</p>
                <button onClick={() => setPhase("transfer")}>Continue</button>
              </footer>
            </aside>
          </div>
        ) : null}

        {phase === "transfer" ? (
          <div className="critical-card transfer-card">
            <p className="section-label">Radio Update</p>
            <h1>Transfer Decision</h1>
            <p>Emergency services have recorded the location. A response team is approaching.</p>
            <p>Smoke is expected to reach this forest corridor shortly.</p>
            <div className="transfer-options">
              <button onClick={() => finishTransfer("continue")}>
                Continue evacuation after confirming Robert is in a safer position
              </button>
              <button onClick={() => finishTransfer("remain")}>
                Remain and continue non-essential treatment
              </button>
            </div>
          </div>
        ) : null}

        {phase === "transfer_result" ? (
          <div className={`critical-card transfer-card ${transferChoice === "remain" ? "smoke-warning" : ""}`}>
            <p className="section-label">Response Complete</p>
            <h1>{transferChoice === "continue" ? "Care Completed" : "Risk Increasing"}</h1>
            <p>
              {transferChoice === "continue"
                ? "You completed immediate care, reported the location, and continued evacuating before conditions worsened."
                : "Remaining in a deteriorating environment increases risk to both people after immediate care has been completed."}
            </p>
            <button className="critical-primary" onClick={onNext}>Continue Evacuation</button>
          </div>
        ) : null}
      </section>
    </main>
  );
}
