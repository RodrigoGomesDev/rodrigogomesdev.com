/** The math that lays the flat screen page on the glass of the 3D laptop. */

export const SCREEN = { w: 1280, h: 832 };

/** Four corners in the scene's pixels, clockwise from the top left. */
export type Quad = [[number, number], [number, number], [number, number], [number, number]];

/** The CSS transform that takes a SCREEN.w x SCREEN.h box at the corner of the scene onto those corners. */
export function onto([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Quad) {
  const { w, h: tall } = SCREEN;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den;
  const h = (dx1 * dy3 - dx3 * dy1) / den;
  return `matrix3d(${(x1 - x0 + g * x1) / w},${(y1 - y0 + g * y1) / w},0,${g / w},${(x3 - x0 + h * x3) / tall},${(y3 - y0 + h * y3) / tall},0,${h / tall},0,0,1,0,${x0},${y0},0,1)`;
}

/** Whether the glass is turned towards us: its corners still go round clockwise, with some height to them. */
export const facing = (q: Quad) => q.reduce((sum, [x, y], i) => sum + x * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * y, 0) > 2000;
