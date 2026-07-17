export const items = [
  {
    id: "water",
    name: "Water Bottle",
    image: "/images/items-cropped/water.png",
    keyItem: true,
    description: "Maintains endurance during heat and smoke exposure.",
    score: 15,
    timeCost: 0
  },
  {
    id: "mask",
    name: "Mask / Goggles",
    image: "/images/items-cropped/goggles.png",
    keyItem: true,
    description: "Protects against smoke, ash, dust, and reduced air quality.",
    score: 15,
    timeCost: 0
  },
  {
    id: "radio",
    name: "Portable Radio",
    image: "/images/items-cropped/radio.png",
    keyItem: false,
    description: "Keeps evacuation alerts available if cell service fails.",
    score: 0,
    timeCost: 0
  },
  {
    id: "first_aid",
    name: "First Aid Kit",
    image: "/images/items-cropped/first-aid.png",
    keyItem: true,
    description: "Treats minor injuries, burns, cuts, or scrapes.",
    score: 15,
    timeCost: 0
  },
  {
    id: "flashlight",
    name: "Flashlight",
    image: "/images/items-cropped/flashlight.png",
    keyItem: false,
    description: "Improves visibility in smoke, darkness, and outages.",
    score: 0,
    timeCost: 0
  },
  {
    id: "protective_suit",
    name: "Protective Suit",
    image: "/images/items-cropped/clothing.png",
    keyItem: false,
    description: "Adds basic coverage from ash and rough terrain.",
    score: 0,
    timeCost: 0
  },
  {
    id: "whistle",
    name: "Emergency Whistle",
    image: "/images/items-cropped/whistle.png",
    keyItem: false,
    description: "Can signal responders in low visibility.",
    score: 0,
    timeCost: 0
  },
  {
    id: "gloves",
    name: "Work Gloves",
    image: "/images/items-cropped/gloves.png",
    keyItem: false,
    description: "Protects hands while moving debris or opening hot surfaces.",
    score: 0,
    timeCost: 0
  },
  {
    id: "energy_bar",
    name: "Energy Bar",
    image: "/images/items-cropped/energy-bar.png",
    keyItem: false,
    description: "Provides quick calories during a long evacuation.",
    score: 0,
    timeCost: 0
  },
  {
    id: "compass",
    name: "Compass",
    image: "/images/items-cropped/compass.png",
    keyItem: false,
    description: "Supports orientation if familiar markers disappear.",
    score: 0,
    timeCost: 0
  },
  {
    id: "blanket",
    name: "Emergency Blanket",
    image: "/images/items-cropped/blanket.png",
    keyItem: false,
    description: "Helps retain warmth at the shelter or during delay.",
    score: 0,
    timeCost: 0
  },
  {
    id: "multi_tool",
    name: "Multi-tool",
    image: "/images/items-cropped/multi-tool.png",
    keyItem: false,
    description: "A compact tool for minor practical problems.",
    score: 0,
    timeCost: 0
  }
];

export const bagLimit = 3;

export function survivalChanceForItems(selectedItems) {
  const keyCount = selectedItems.filter((item) => item.keyItem).length;
  return Math.min(95, 50 + keyCount * 15);
}
