export default function EmergencyTV({ onNext }) {
  return (
    <main className="game-page">
      <section className="game-frame tv-frame">
        <img className="full-art" src="/images/backgrounds/tv-start.png" alt="Emergency television briefing" />
        <button className="tv-start-button" onClick={onNext}>
          Begin Evacuation Preparation
        </button>
      </section>
    </main>
  );
}
