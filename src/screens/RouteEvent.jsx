import { useMemo, useState } from "react";

const eventContent = {
  route_a: {
    kicker: "Industrial Zone Hazard",
    title: "Smoke Plume Crossing the Route",
    body: "An industrial building has exploded ahead. Wind is pushing dense smoke across the direct path.",
    choices: [
      { id: "continue", label: "Continue on the current route", result: "You cross the smoke plume quickly, but exposure leaves you in poor condition.", seconds: 0, healthLoss: 35, risk: 2 },
      { id: "trail", label: "Take the outer trail around the industrial area", result: "The rough trail avoids the densest smoke but costs valuable time.", seconds: 25, healthLoss: 8, risk: 0 },
      { id: "wait", label: "Stop and wait for visibility to improve", result: "The smoke continues to build. You leave late with significant exposure.", seconds: 45, healthLoss: 25, risk: 2 }
    ]
  },
  route_b: {
    kicker: "Fire Edge Hazard",
    title: "Fire Advancing Along the Right Flank",
    body: "The fire line is moving closer through the trees. The direct trail remains open for now.",
    choices: [
      { id: "continue", label: "Continue on the current route", result: "You move through the exposed section before the fire closes in.", seconds: 0, healthLoss: 22, risk: 1 },
      { id: "trail", label: "Take the longer trail away from the fire edge", result: "The detour reduces exposure but uses more of the remaining evacuation time.", seconds: 25, healthLoss: 5, risk: 0 },
      { id: "wait", label: "Stop and wait for conditions to improve", result: "The fire advances while you wait, forcing a late departure under worse conditions.", seconds: 45, healthLoss: 18, risk: 2 }
    ]
  },
  route_c: {
    kicker: "Outer Detour Conditions",
    title: "Wind and Smoke Reduce Visibility",
    body: "The wildfire remains roughly two miles to the left, but smoke haze makes the trail harder to follow.",
    choices: [
      { id: "continue", label: "Continue quickly on the current route", result: "You preserve time but accept reduced visibility and minor exposure.", seconds: 0, healthLoss: 8, risk: 1 },
      { id: "trail", label: "Slow down and follow the marked trail carefully", result: "You stay oriented and avoid unnecessary exposure.", seconds: 15, healthLoss: 2, risk: 0 },
      { id: "wait", label: "Stop and wait for the wind to weaken", result: "The wind does not ease quickly. You continue with less time remaining.", seconds: 35, healthLoss: 5, risk: 1 }
    ]
  }
};

function applyEquipment(routeId, choice, equipment) {
  let seconds = choice.seconds;
  let healthLoss = choice.healthLoss;
  let risk = choice.risk;
  let note = "No equipment modifier applied.";

  if (!equipment) return { seconds, healthLoss, risk, note };

  if (equipment.id === "mask") {
    const multiplier = routeId === "route_a" ? 0.5 : routeId === "route_b" ? 0.6 : 0.7;
    healthLoss = Math.round(healthLoss * multiplier);
    if (routeId === "route_a" && choice.id === "continue") risk = Math.max(0, risk - 1);
    note = "Mask and goggles reduce smoke exposure.";
  } else if (equipment.id === "radio" && choice.id === "trail" && routeId !== "route_c") {
    seconds = Math.max(0, seconds - 10);
    note = "The radio confirms the detour early, reducing decision time.";
  } else if (equipment.id === "radio" && routeId === "route_c" && choice.id === "wait") {
    seconds = Math.max(0, seconds - 15);
    note = "The radio update confirms the wind will not ease soon.";
  } else if (equipment.id === "compass" && routeId === "route_c") {
    if (choice.id === "continue") risk = Math.max(0, risk - 1);
    if (choice.id === "trail") seconds = Math.max(0, seconds - 10);
    note = "The compass helps you maintain direction in low visibility.";
  } else if (equipment.id === "flashlight" && routeId === "route_c") {
    if (choice.id === "trail") seconds = Math.max(0, seconds - 7);
    healthLoss = Math.max(0, healthLoss - 1);
    note = "The flashlight improves visibility along the dark trail.";
  } else if (equipment.id === "water") {
    healthLoss = Math.max(0, healthLoss - 5);
    note = "Water supports recovery during the final evacuation push.";
  } else if (equipment.id === "protective_suit" && routeId !== "route_c") {
    healthLoss = Math.max(0, healthLoss - 5);
    note = "Protective clothing provides limited coverage from ash and heat.";
  } else if (equipment.id === "gloves" && choice.id === "trail") {
    healthLoss = Math.max(0, healthLoss - 3);
    note = "Work gloves help on the rough outer trail.";
  } else if (equipment.id === "energy_bar") {
    healthLoss = Math.max(0, healthLoss - 3);
    note = "The energy bar provides a small endurance benefit.";
  }

  return { seconds, healthLoss, risk, note };
}

export default function RouteEvent({ selectedRoute, selectedItems, onResolveRouteEvent }) {
  const [phase, setPhase] = useState("equipment");
  const [equipment, setEquipment] = useState(null);
  const [result, setResult] = useState(null);
  const content = eventContent[selectedRoute.id];

  const resolved = useMemo(
    () => result ? applyEquipment(selectedRoute.id, result, equipment) : null,
    [selectedRoute.id, result, equipment]
  );

  const finish = () => onResolveRouteEvent({
    choice: result.id,
    equipment: equipment?.id ?? "none",
    seconds: resolved.seconds,
    healthLoss: resolved.healthLoss,
    risk: resolved.risk
  });

  return (
    <main className="game-page">
      <section className="game-frame route-event-scene">
        <img className="scene-bg" src={selectedRoute.videoImage} alt="" />
        <div className="route-event-shade" />
        <section className="route-event-panel">
          <p>{content.kicker}</p>
          <h1>{phase === "result" ? "Decision Recorded" : content.title}</h1>
          <span>{phase === "result" ? result.result : content.body}</span>

          {phase === "equipment" ? (
            <div className="equipment-check">
              <div className="equipment-check-heading">
                <img src="/images/ui/to-go-bag.png" alt="" />
                <div><strong>Equipment Check</strong><span>Select one carried item to prepare.</span></div>
              </div>
              <div className="equipment-options">
                {selectedItems.map((item) => (
                  <button key={item.id} className={equipment?.id === item.id ? "is-selected" : ""} onClick={() => setEquipment(item)}>
                    <img src={item.image} alt="" /><span>{item.name}</span>
                  </button>
                ))}
              </div>
              <button className="equipment-continue" onClick={() => setPhase("decision")}>{equipment ? "Prepare Item" : "Continue Without Equipment"}</button>
            </div>
          ) : null}

          {phase === "decision" ? (
            <div className="route-event-options">
              {equipment ? <small>Prepared: {equipment.name}</small> : <small>No equipment prepared</small>}
              {content.choices.map((choice) => <button key={choice.id} onClick={() => { setResult(choice); setPhase("result"); }}>{choice.label}</button>)}
            </div>
          ) : null}

          {phase === "result" ? (
            <div className="route-event-result">
              <small>{resolved.note}</small>
              <div><span>Time</span><strong>−{resolved.seconds}s</strong></div>
              <div><span>Health</span><strong>−{resolved.healthLoss}</strong></div>
              <div><span>Risk</span><strong>+{resolved.risk}</strong></div>
              <button className="route-event-continue" onClick={finish}>Resolve Evacuation</button>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}
