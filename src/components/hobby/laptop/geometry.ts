/**
 * Where the screen sits on the laptop picture, and the math that lays a flat page on it.
 *
 * Everything is measured in "world" units, a 1600 x 1040 box holding the picture, which the stylesheet scales to the
 * width it gets.
 */

export const SCREEN = { w: 1280, h: 832 };
export const WORLD = { w: 1600, h: 1040 };

export type Quad = [[number, number], [number, number], [number, number], [number, number]];

/** The screen's corners in world units, clockwise from the top left. */
export const QUAD: Quad = [[572.9, 107.8], [1568.7, 65.6], [1545.2, 857.8], [540.3, 830.1]];

/** A 3 x 3 projective matrix, row by row. */
type Matrix = number[];

/** The matrix that takes the flat screen onto four corners. */
function onto([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Quad): Matrix {
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let g = 0, h = 0;
  if (dx3 || dy3) {
    const den = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    h = (dx1 * dy3 - dx3 * dy1) / den;
  }
  const { w, h: height } = SCREEN;
  return [(x1 - x0 + g * x1) / w, (x3 - x0 + h * x3) / height, x0, (y1 - y0 + g * y1) / w, (y3 - y0 + h * y3) / height, y0, g / w, h / height, 1];
}

const multiply = (a: Matrix, b: Matrix) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => a[3 * r] * b[c] + a[3 * r + 1] * b[3 + c] + a[3 * r + 2] * b[6 + c]));

function invert([a, b, c, d, e, f, g, h, i]: Matrix): Matrix {
  const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map((v) => v / det);
}

const css = (m: Matrix) => `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,${m[8]})`;

const AT_REST = onto(QUAD);

/** The transform of the screen on the laptop. */
export const screenTransform = css(AT_REST);

/**
 * The transform for the whole picture, laptop and screen together, that moves the screen's corners from where they are
 * (t = 0) to where `full` puts them (t = 1): the camera turning to face the screen and getting close.
 */
export function cameraTransform(t: number, full: Quad) {
  if (!t) return "";
  const target = QUAD.map(([x, y], i) => [x + (full[i][0] - x) * t, y + (full[i][1] - y) * t]) as Quad;
  return css(multiply(onto(target), invert(AT_REST)));
}
