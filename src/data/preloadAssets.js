import { items } from "./items.js";
import { routes } from "./routes.js";

export const priorityImages = [
  "/images/backgrounds/hook_background.png",
  "/images/backgrounds/tv-start.png",
  "/images/backgrounds/go_bag_background.png",
  "/images/maps/route_planning_map_base.png",
  "/images/ui/to-go-bag.png",
  ...items.map((item) => item.image)
];

export const deferredImages = [
  ...routes.map((route) => route.approachImage),
  ...routes.map((route) => route.videoImage),
  "/images/backgrounds/critical-event-forest-empty.png",
  "/images/backgrounds/critical-event-forest-robert-v2.png",
  "/images/characters/robert-assess-front-v2.png",
  "/images/characters/robert-assess-side-v2.png",
  "/images/characters/robert-assess-back-v2.png",
  "/images/backgrounds/evaluation.png",
  "/images/outcomes/success.png"
];

export const allPreloadImages = [...new Set([...priorityImages, ...deferredImages])];
