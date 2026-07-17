import { useMemo } from "react";

const statusLabels = {
  good: "Good Decision",
  warning: "Risk Increased",
  improve: "Needs Improvement"
};

export default function Evaluation({
  selectedItems,
  selectedRoute,
  criticalEventChoice,
  routeEventChoice,
  routeEventFailed,
  routeEventEquipment,
  failureReason,
  health,
  risk,
  timerSeconds,
  mistakes,
  unsafeActions,
  onReplay
}) {
  const itemIds = useMemo(() => new Set(selectedItems.map((item) => item.id)), [selectedItems]);
  const keyItemCount = selectedItems.filter((item) => item.keyItem).length;
  const remainingSeconds = Math.max(0, 600 - timerSeconds);
  const remainingTime = `${Math.floor(remainingSeconds / 60)}:${String(remainingSeconds % 60).padStart(2, "0")}`;

  const outcome = routeEventFailed
    ? "Evacuation Failed"
    : risk === 0 && health >= 70 && unsafeActions === 0
      ? "Safe Evacuation"
      : risk <= 2
        ? "Elevated-Risk Evacuation"
        : "High-Risk Evacuation";

  const outcomeSummary = routeEventFailed
    ? failureReason || "Accumulated hazards prevented you from reaching the safe zone."
    : outcome === "Safe Evacuation"
      ? "You reached safety with stable health, sufficient time, and limited exposure."
      : outcome === "Elevated-Risk Evacuation"
        ? "You reached safety, but one or more decisions increased your exposure."
        : "You reached safety after accumulating multiple avoidable risks."

  const reviews = useMemo(() => {
    const bagStatus = keyItemCount >= 2 ? "good" : keyItemCount === 1 ? "warning" : "improve";
    const bagDetail = keyItemCount >= 2
      ? `Your bag included ${keyItemCount} essential items. ${routeEventEquipment !== "none" ? "A carried item supported the route response." : "Your preparation helped preserve options."}`
      : `Only ${keyItemCount} of 3 core items were packed, increasing early evacuation risk.`;

    const careStatus = unsafeActions > 0 ? "improve" : mistakes > 0 ? "warning" : "good";
    const careDetail = unsafeActions > 0
      ? `${unsafeActions} unsafe care action${unsafeActions === 1 ? " was" : "s were"} corrected after feedback.`
      : mistakes > 0
        ? `${mistakes} care-sequence error${mistakes === 1 ? "" : "s"} cost additional evacuation time.`
        : "You checked the scene and completed burn care in the correct order.";

    const transferStatus = criticalEventChoice === "remain" ? "warning" : "good";
    const transferDetail = criticalEventChoice === "remain"
      ? "You remained after essential care was complete, increasing smoke exposure and delay."
      : "You completed immediate care, reported the location, and resumed evacuation.";

    const routeStatus = routeEventFailed || routeEventChoice === "wait"
      ? "improve"
      : routeEventChoice === "trail"
        ? "good"
        : "warning";
    const routeDetail = routeEventChoice === "trail"
      ? `You moved away from the immediate hazard${routeEventEquipment !== "none" ? ` using ${routeEventEquipment}` : ""}.`
      : routeEventChoice === "wait"
        ? "Waiting allowed active fire, smoke, or wind conditions to worsen."
        : "Continuing preserved time, but increased exposure on the current route.";

    return [
      { title: "To-Go Bag", status: bagStatus, detail: bagDetail },
      { title: "Critical Event", status: careStatus, detail: careDetail },
      { title: "Transfer Decision", status: transferStatus, detail: transferDetail },
      { title: "Route Event", status: routeStatus, detail: routeDetail }
    ];
  }, [criticalEventChoice, keyItemCount, mistakes, routeEventChoice, routeEventEquipment, routeEventFailed, unsafeActions]);

  const tips = useMemo(() => {
    const next = [];
    if (!itemIds.has("mask")) next.push("Pack a mask and goggles to reduce smoke exposure; they do not make a hazardous route fully safe.");
    if (!itemIds.has("water")) next.push("Carry water to support endurance during heat and the final evacuation push.");
    if (!itemIds.has("first_aid")) next.push("A first aid kit avoids time spent locating an improvised burn dressing.");
    if (unsafeActions > 0) next.push("Cool burns with clean, cool water—never use direct ice or pull away stuck clothing.");
    else if (mistakes > 0) next.push("Report the emergency first, then remove loose jewelry, cool the burn, and cover it loosely.");
    if (criticalEventChoice === "remain") next.push("Once immediate care is complete and help is notified, continue evacuating.");
    if (routeEventChoice === "wait") next.push("Do not wait when fire, smoke, toxic gas, or strong wind is actively approaching.");
    if (routeEventChoice === "continue") next.push("When conditions are worsening, compare the exposure cost of continuing with the time cost of a marked detour.");

    if (!next.length) {
      next.push("You connected preparation, first aid, and environmental judgment effectively.");
      next.push("Replay with another route to see how the same equipment performs under different hazards.");
    }
    return next.slice(0, 3);
  }, [criticalEventChoice, itemIds, mistakes, routeEventChoice, unsafeActions]);

  return (
    <main className="game-page">
      <section className="game-frame evaluation-scene">
        <img className="scene-bg" src="/images/backgrounds/evaluation.png" alt="" />
        <div className="evaluation-panel evaluation-learning-panel">
          <header className="evaluation-header">
            <div>
              <p>Evaluation Report</p>
              <strong className={`outcome-rating ${routeEventFailed || risk > 2 ? "is-warning" : ""}`}>{outcome}</strong>
              <small>{outcomeSummary}</small>
            </div>
            <span>{selectedRoute?.name ?? "Route"}</span>
          </header>

          <section className="evaluation-key-results" aria-label="Key results">
            <div><span>Health</span><strong>{health}%</strong></div>
            <div><span>Time Left</span><strong>{remainingTime}</strong></div>
            <div><span>Final Risk</span><strong>{risk} / 4</strong></div>
            <div><span>Unsafe Actions</span><strong>{unsafeActions}</strong></div>
          </section>

          <section className="decision-review">
            <h2>Decision Review</h2>
            <div className="decision-review-grid">
              {reviews.map((review) => (
                <article className={`decision-card is-${review.status}`} key={review.title}>
                  <div><span>{review.title}</span><strong>{statusLabels[review.status]}</strong></div>
                  <p>{review.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="evaluation-tips">
            <h2>Next-Time Tips</h2>
            <ol>{tips.map((tip) => <li key={tip}>{tip}</li>)}</ol>
          </section>

          <footer className="evaluation-footer">
            <span>Bag Items: {selectedItems.map((item) => item.name).join(", ") || "None"}</span>
            <button onClick={onReplay}>Retry</button>
          </footer>
        </div>
      </section>
    </main>
  );
}
