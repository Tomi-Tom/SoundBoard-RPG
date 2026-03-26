export function isoToPixel(
  x: number,
  y: number,
  tileWidth = 160,
  tileHeight = 80,
): { px: number; py: number } {
  return {
    px: (x - y) * (tileWidth / 2),
    py: (x + y) * (tileHeight / 2),
  };
}
