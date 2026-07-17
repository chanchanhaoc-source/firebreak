import { bagLimit, items } from "../data/items.js";

export default function GoBagSelection({ selectedItems, bagTimeRemaining, onToggleItem, onNext }) {
  const full = selectedItems.length >= bagLimit;
  const timeExpired = bagTimeRemaining <= 0;
  const selected = (id) => selectedItems.some((item) => item.id === id);

  return (
    <main className="game-page">
      <section className="game-frame image-scene">
        <img className="scene-bg" src="/images/backgrounds/go_bag_background.png" alt="" />
        <div className="bag-screen-label">To-Go Bag</div>
        <div className="go-bag-layout">
          <img className="bag-art" src="/images/ui/to-go-bag.png" alt="To-go bag" />
          <div className="go-bag-panel">
            <h1>Select 3 Essential Items</h1>
            <p>{timeExpired ? "Preparation time ended" : `${selectedItems.length}/3 selected`}</p>
            <div className="item-grid">
              {items.map((item) => {
                const active = selected(item.id);
                return (
                  <button
                    className={`item-tile ${active ? "is-selected" : ""}`}
                    key={item.id}
                    onClick={() => onToggleItem(item)}
                    disabled={timeExpired || (!active && full)}
                    title={item.description}
                  >
                    <span className="item-icon-wrap">
                      <img src={item.image} alt="" />
                    </span>
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
            <button className="bag-continue" onClick={onNext} disabled={!timeExpired && selectedItems.length !== bagLimit}>
              Continue
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
