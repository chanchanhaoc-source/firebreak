export default function SafeZoneArrival({ onNext }) {
  return (
    <main className="game-page">
      <section className="game-frame outcome-scene">
        <img className="full-art" src="/images/outcomes/success.png" alt="Evacuation successful" />
        <button className="corner-continue outcome-continue" onClick={onNext}>View Evaluation</button>
      </section>
    </main>
  );
}
