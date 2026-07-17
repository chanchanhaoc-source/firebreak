export const scoring = {
  itemCapBonus: 10,
  maskEventBonus: 12,
  neighbor: {
    help: 22,
    remain: 8
  },
  time: {
    excellentUnder: 42,
    cautionUnder: 55,
    excellentScore: 18,
    cautionScore: 8,
    delayedScore: -10
  }
};

const evaluationTips = {
  final: "This score combines timing, preparedness, route judgment, and community response. It is intentionally revealed only after the simulation ends.",
  health: "Health is affected by evacuation delay, smoke exposure implied by route risk, and whether respiratory protection became available.",
  time: "Longer delays can reduce evacuation options. Shorter is not always better if the route is unverified or exposed.",
  route: "Route quality weighs official monitoring, visibility, and exposure more than raw travel time.",
  preparedness: "Preparedness reflects whether your selected bag supports identity, hydration, medical continuity, and smoke protection.",
  community: "Community response considers whether you helped, reported, or bypassed the injured neighbor while still managing evacuation risk."
};

export function evaluateRun({ selectedItems, selectedRoute, criticalEventChoice, timeUsed, hasEmergencyMask, mistakes = 0, unsafeActions = 0 }) {
  const itemScore = selectedItems.reduce((total, item) => total + item.score, 0);
  const routeScore = selectedRoute?.score ?? 0;
  const neighborScore = scoring.neighbor[criticalEventChoice] ?? 0;
  const timeScore =
    timeUsed <= scoring.time.excellentUnder
      ? scoring.time.excellentScore
      : timeUsed <= scoring.time.cautionUnder
        ? scoring.time.cautionScore
        : scoring.time.delayedScore;
  const readinessScore = selectedItems.length >= 3 ? scoring.itemCapBonus : 0;
  const healthRemaining = Math.max(
    0,
    Math.min(100, 94 - Math.round((selectedRoute?.risk ?? 50) / 3.5) - Math.max(0, timeUsed - 42) + (hasEmergencyMask ? 8 : -6) + (selectedItems.some((item) => item.id === "water") ? 4 : -3) - unsafeActions * 2)
  );
  const total = Math.max(0, itemScore + routeScore + neighborScore + timeScore + readinessScore - mistakes);

  return [
    {
      label: "Final Assessment Score",
      value: total,
      max: 165,
      detail: "Composite evacuation decision score revealed after the scenario.",
      tip: evaluationTips.final
    },
    {
      label: "Health Remaining",
      value: healthRemaining,
      max: 100,
      detail: "Estimated condition after smoke exposure, route pressure, and delays.",
      tip: evaluationTips.health
    },
    {
      label: "Time Used",
      value: timeUsed,
      max: 75,
      detail: "Total simulated minutes used from packing through safe-zone arrival.",
      tip: evaluationTips.time
    },
    {
      label: "Route Choice & Decision",
      value: routeScore,
      max: 30,
      detail: `${selectedRoute?.name ?? "No route"} ${selectedRoute?.label ? `- ${selectedRoute.label}` : ""}`,
      tip: evaluationTips.route
    },
    {
      label: "Preparedness Variables",
      value: itemScore + readinessScore,
      max: 90,
      detail: "Essential supplies, document access, respiratory readiness, and retrieval discipline.",
      tip: evaluationTips.preparedness
    },
    {
      label: "Community Response",
      value: neighborScore,
      max: 25,
      detail: "Response to the injured neighbor event under evacuation pressure.",
      tip: evaluationTips.community
    }
  ];
}
