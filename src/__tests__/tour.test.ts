import { describe, it, expect } from "vitest";
import { placeCard } from "@/components/ProductTour";

const card = { w: 340, h: 200 };

describe("placeCard", () => {
  it("puts the card right of a sidebar item", () => {
    expect(placeCard({ top: 100, left: 10, width: 200, height: 40 }, "right", card, 1280, 800)).toEqual({ top: 100, left: 224 });
  });
  it("flips below when there is no room above", () => {
    const p = placeCard({ top: 20, left: 600, width: 300, height: 40 }, "top", card, 1280, 800);
    expect(p.top).toBe(20 + 40 + 14);
  });
  it("never leaves the screen", () => {
    const p = placeCard({ top: 10, left: 1250, width: 30, height: 30 }, "bottom", card, 1280, 800);
    expect(p.left + card.w).toBeLessThanOrEqual(1280 - 12);
  });
  it("puts the card left of the session rail", () => {
    expect(placeCard({ top: 60, left: 1000, width: 260, height: 400 }, "left", card, 1280, 800)).toEqual({ top: 60, left: 1000 - 14 - 340 });
  });
  it("centers when the target fills the screen", () => {
    expect(placeCard({ top: 0, left: 0, width: 1280, height: 800 }, "top", card, 1280, 800)).toEqual({ top: 300, left: 470 });
  });
});
