import { useEffect, useState } from "react";
import { allPreloadImages } from "../data/preloadAssets.js";

const cachedImages = new Map();

function preloadImage(src, priority = "auto") {
  if (cachedImages.has(src)) return cachedImages.get(src);

  const request = new Promise((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.fetchPriority = priority;
    image.onload = resolve;
    image.onerror = resolve;
    image.src = src;
  });

  cachedImages.set(src, request);
  return request;
}

export default function AssetPreloader() {
  const [loadedCount, setLoadedCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all(
      allPreloadImages.map((src) =>
        preloadImage(src, "high").then(() => {
          if (active) setLoadedCount((count) => count + 1);
        })
      )
    ).then(() => {
      if (active) setReady(true);
    });

    return () => { active = false; };
  }, []);

  if (ready) return null;

  const progress = Math.round((loadedCount / allPreloadImages.length) * 100);

  return (
    <div className="asset-loader" role="status" aria-live="polite" aria-label={`Loading Firebreak assets: ${progress}%`}>
      <div className="asset-loader-mark">FIREBREAK</div>
      <div className="asset-loader-track"><span style={{ width: `${progress}%` }} /></div>
      <p>Preparing evacuation environment</p>
      <strong>{progress}%</strong>
    </div>
  );
}
