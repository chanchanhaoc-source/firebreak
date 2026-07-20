import { useEffect, useMemo, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import AssetPreloader from "./components/AssetPreloader.jsx";
import CinematicBriefing from "./screens/CinematicBriefing.jsx";
import CriticalEvent from "./screens/CriticalEvent.jsx";
import EmergencyTV from "./screens/EmergencyTV.jsx";
import EscapeVideo from "./screens/EscapeVideo.jsx";
import Evaluation from "./screens/Evaluation.jsx";
import GoBagSelection from "./screens/GoBagSelection.jsx";
import Hook from "./screens/Hook.jsx";
import RoutePlanning from "./screens/RoutePlanning.jsx";
import RouteEvent from "./screens/RouteEvent.jsx";
import SafeZoneArrival from "./screens/SafeZoneArrival.jsx";
import { bagLimit } from "./data/items.js";

const steps = [
  "tv",
  "bag",
  "route",
  "escape",
  "critical",
  "route_event",
  "arrival",
  "evaluation"
];

const demoDurationSeconds = 10 * 60;

function initialState() {
  return {
    currentStep: "tv",
    selectedItems: [],
    selectedRoute: null,
    criticalEventChoice: null,
    routeEventChoice: null,
    routeEventFailed: false,
    routeEventEquipment: null,
    failureReason: "",
    health: 100,
    risk: 0,
    hasEmergencyMask: false,
    timeUsed: 0,
    timerSeconds: 0,
    timerRunning: false,
    mistakes: 0,
    unsafeActions: 0,
    hidden: {
      readiness: 0,
      route: 0,
      community: 0
    }
  };
}

export default function App() {
  const [scenario, setScenario] = useState(initialState);
  const [showPreparationBrief, setShowPreparationBrief] = useState(false);
  const demoRef = useRef(null);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasEmergencyMask = useMemo(
    () => scenario.hasEmergencyMask || scenario.selectedItems.some((item) => item.id === "mask"),
    [scenario.hasEmergencyMask, scenario.selectedItems]
  );

  useEffect(() => {
    if (!scenario.timerRunning) return undefined;
    const timer = window.setInterval(() => {
      setScenario((current) => {
        const timerSeconds = Math.min(demoDurationSeconds, current.timerSeconds + 1);
        const expired = timerSeconds >= demoDurationSeconds;
        return {
          ...current,
          timerSeconds,
          timerRunning: !expired,
          currentStep: expired ? "evaluation" : current.currentStep,
          routeEventFailed: expired ? true : current.routeEventFailed,
          failureReason: expired ? "The evacuation window closed before you reached safety." : current.failureReason
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [scenario.timerRunning]);

  const formatClock = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  };

  const goToNext = () => {
    setScenario((current) => {
      const currentIndex = steps.indexOf(current.currentStep);
      const nextStep = steps[Math.min(currentIndex + 1, steps.length - 1)];
      const keyCount = current.selectedItems.filter((item) => item.keyItem).length;
      const bagRisk = keyCount >= 2 ? 0 : keyCount === 1 ? 1 : 2;
      const routeLoss = current.currentStep === "route"
        ? ({ route_a: 8, route_b: 5, route_c: 2 }[current.selectedRoute?.id] ?? 0)
        : 0;
      const maskMultiplier = current.selectedItems.some((item) => item.id === "mask") ? 0.62 : 1;

      return {
        ...current,
        currentStep: nextStep,
        hasEmergencyMask: current.hasEmergencyMask,
        risk: current.risk + (current.currentStep === "bag" ? bagRisk : 0),
        health: Math.max(0, current.health - Math.round(routeLoss * maskMultiplier)),
        timerRunning: nextStep === "arrival" ? false : current.timerRunning
      };
    });
  };

  const toggleItem = (item) => {
    setScenario((current) => {
      const exists = current.selectedItems.some((selected) => selected.id === item.id);
      const selectedItems = exists
        ? current.selectedItems.filter((selected) => selected.id !== item.id)
        : current.selectedItems.length < bagLimit
          ? [...current.selectedItems, item]
          : current.selectedItems;

      return {
        ...current,
        selectedItems,
        hidden: {
          ...current.hidden,
          readiness: selectedItems.reduce((total, selected) => total + selected.score, 0)
        }
      };
    });
  };

  const selectRoute = (route) => {
    setScenario((current) => ({
      ...current,
      selectedRoute: route,
      hidden: {
        ...current.hidden,
        route: route.score
      }
    }));
  };

  const chooseCriticalEvent = (choice) => {
    setScenario((current) => ({
      ...current,
      criticalEventChoice: choice,
      hidden: {
        ...current.hidden,
        community: 0
      }
    }));
  };

  const applyPenalty = ({ seconds = 0, healthLoss = 0, risk = 0, unsafe = false, mistake = true }) => {
    setScenario((current) => ({
      ...current,
      timerSeconds: Math.min(demoDurationSeconds, current.timerSeconds + seconds),
      health: Math.max(0, current.health - healthLoss),
      risk: current.risk + risk,
      mistakes: current.mistakes + (mistake ? 1 : 0),
      unsafeActions: current.unsafeActions + (unsafe ? 1 : 0)
    }));
  };

  const resolveRouteEvent = ({ choice, equipment, seconds = 0, healthLoss = 0, risk = 0 }) => {
    setScenario((current) => {
      const timerSeconds = Math.min(demoDurationSeconds, current.timerSeconds + seconds);
      const health = Math.max(0, current.health - healthLoss);
      const totalRisk = current.risk + risk;
      const failed = timerSeconds >= demoDurationSeconds || health <= 0 || totalRisk >= 4;
      const failureReason = timerSeconds >= demoDurationSeconds
        ? "The evacuation window closed before you reached safety."
        : health <= 0
          ? "Smoke exposure left you unable to continue."
          : totalRisk >= 4
            ? "Multiple evacuation risks accumulated beyond a safe limit."
            : "";
      return {
        ...current,
        routeEventChoice: choice,
        routeEventEquipment: equipment,
        routeEventFailed: failed,
        failureReason,
        timerSeconds,
        health,
        risk: totalRisk,
        timerRunning: false,
        currentStep: failed ? "evaluation" : "arrival"
      };
    });
  };

  const showEvacuationBrief = () => {
    setShowPreparationBrief(true);
  };

  const beginEvacuation = () => {
    setShowPreparationBrief(false);
    setScenario((current) => ({ ...current, timerRunning: true, currentStep: "bag" }));
  };

  const finishRun = () => {
    setScenario((current) => ({ ...current, timerRunning: false, currentStep: "evaluation" }));
  };

  const replayFromEmergency = () => setScenario({ ...initialState(), currentStep: "tv" });

  const toggleDemoFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await demoRef.current?.requestFullscreen();
  };

  const screenProps = {
    onNext: goToNext,
    selectedItems: scenario.selectedItems,
    selectedRoute: scenario.selectedRoute,
    criticalEventChoice: scenario.criticalEventChoice,
    routeEventChoice: scenario.routeEventChoice,
    routeEventFailed: scenario.routeEventFailed,
    routeEventEquipment: scenario.routeEventEquipment,
    failureReason: scenario.failureReason,
    health: scenario.health,
    risk: scenario.risk,
    hasEmergencyMask,
    timeUsed: Math.floor(scenario.timerSeconds / 60),
    timerSeconds: scenario.timerSeconds,
    bagTimeRemaining: Math.max(0, 45 - scenario.timerSeconds),
    mistakes: scenario.mistakes,
    unsafeActions: scenario.unsafeActions,
    onToggleItem: toggleItem,
    onSelectRoute: selectRoute,
    onChoose: chooseCriticalEvent,
    onPenalty: applyPenalty,
    onResolveRouteEvent: resolveRouteEvent,
    onReplay: replayFromEmergency
  };

  return (
    <div className="site-shell text-white">
      <AssetPreloader />
      <section id="hook" className="site-section">
        <Hook onNext={() => scrollToSection("briefing")} />
      </section>
      <section id="briefing" className="site-section compact-section">
        <CinematicBriefing onNext={() => scrollToSection("demo")} />
      </section>
      <section id="demo" className="site-section compact-section">
        <div className="demo-stage">
          <div className="demo-shell" ref={demoRef}>
          {scenario.currentStep === "tv" ? <EmergencyTV {...screenProps} onNext={showEvacuationBrief} /> : null}
          {scenario.currentStep === "bag" ? <GoBagSelection {...screenProps} /> : null}
          {scenario.currentStep === "route" ? <RoutePlanning {...screenProps} /> : null}
          {scenario.currentStep === "escape" && scenario.selectedRoute ? <EscapeVideo {...screenProps} /> : null}
          {scenario.currentStep === "critical" ? <CriticalEvent {...screenProps} /> : null}
          {scenario.currentStep === "route_event" ? <RouteEvent {...screenProps} /> : null}
          {scenario.currentStep === "arrival" ? <SafeZoneArrival {...screenProps} onNext={finishRun} /> : null}
          {scenario.currentStep === "evaluation" ? <Evaluation {...screenProps} /> : null}
          {scenario.timerRunning ? (
            <div className="evacuation-clock" aria-label="Evacuation timer">
              <strong>{formatClock(demoDurationSeconds - scenario.timerSeconds)}</strong>
              {scenario.currentStep === "bag" ? (
                <em>Pack within {formatClock(Math.max(0, 45 - scenario.timerSeconds))}</em>
              ) : null}
            </div>
          ) : null}
          {showPreparationBrief ? (
            <div className="preparation-brief-backdrop" role="dialog" aria-modal="true" aria-labelledby="preparation-title">
              <section className="preparation-brief">
                <p>Evacuation Preparation</p>
                <h2 id="preparation-title">You will not have unlimited time.</h2>
                <span>
                  In a wildfire evacuation, conditions can change quickly. Choose the three items you will carry within 45 seconds.
                </span>
                <button onClick={beginEvacuation}>Start</button>
              </section>
            </div>
          ) : null}
          </div>
          <button className="demo-fullscreen-button" onClick={toggleDemoFullscreen}>Fullscreen</button>
        </div>
      </section>
      <Analytics />
    </div>
  );
}
