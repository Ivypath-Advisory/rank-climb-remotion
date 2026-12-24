/** Panel geometry in design pixels. The panel's top-left corner is (0, 0). */
export const PANEL = {width: 1088, height: 1216, padX: 7};

export const HEADER = {y: 282.9, height: 64};
export const TABLE = {x: 7, width: 1067, y: 375, rowHeight: 74, rankWidth: 159.5};

export const COL = {
  rank: 87.8,
  glyph: 200.3,
  lab: 222.8,
  score: 559.5,
  modelRank: 849.5,
  spread: 995.8,
};

export const slotY = (slot: number) => TABLE.y + slot * TABLE.rowHeight;

/** Backing card. It sits slightly behind the plane that carries text and rows. */
export const CARD = {x: -24.7, y: -6.7, width: 1130.4, height: 1219.2, z: -14.3};
