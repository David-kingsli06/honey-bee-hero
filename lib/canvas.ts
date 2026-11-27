// Shared canvas helpers for the frame sequence.

// Native size of the frame files. A canvas denser than this adds cost, not detail.
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;

/**
 * Sizes the backing store to the element, capped at the frames' own detail.
 * Returns true if the size changed, which also clears the canvas.
 */
export function fitCanvas(canvas: HTMLCanvasElement): boolean {
  const { clientWidth, clientHeight } = canvas;
  if (!clientWidth || !clientHeight) return false;
  // Backing pixels per CSS pixel at which a covering frame is drawn 1:1.
  const sourceDensity =
    1 / Math.max(clientWidth / FRAME_WIDTH, clientHeight / FRAME_HEIGHT);
  const density = Math.min(window.devicePixelRatio || 1, sourceDensity);
  const width = Math.round(clientWidth * density);
  const height = Math.round(clientHeight * density);
  if (width === canvas.width && height === canvas.height) return false;
  canvas.width = width;
  canvas.height = height;
  return true;
}

export function drawCover(ctx: CanvasRenderingContext2D, bitmap: ImageBitmap) {
  const { canvas } = ctx;
  const ratio = Math.max(canvas.width / bitmap.width, canvas.height / bitmap.height);
  const width = bitmap.width * ratio;
  const height = bitmap.height * ratio;
  ctx.drawImage(
    bitmap,
    (canvas.width - width) / 2,
    (canvas.height - height) / 2,
    width,
    height
  );
}
