export default function Hook({ onNext }) {
  return (
    <main className="hook-page">
      <img className="hook-bg" src="/images/backgrounds/hook_background.png" alt="" />
      <section className="hook-copy">
        <h1>Firebreak: A Wildfire Evacuation Learning Game</h1>
        <button onClick={onNext}>Start Briefing</button>
        <p>
          Wildfire evacuation is not just about knowing what to do. It is about making decisions when everything is changing.
        </p>
      </section>
    </main>
  );
}
