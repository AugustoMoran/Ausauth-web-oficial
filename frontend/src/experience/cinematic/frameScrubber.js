export const MOBILE_FRAME_COUNT = 180;

function frameUrl(index) {
  return `/cinematic/frames/${String(index).padStart(3, '0')}.webp`;
}

function drawCover(ctx, image, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
}

export function createFrameScrubber(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const images = new Array(MOBILE_FRAME_COUNT);
  let progress = 0;
  let drawn = -1;
  let next = 0;
  let inflight = 0;
  let destroyed = false;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      drawn = -1;
    }
  };

  const nearest = (index) => {
    const current = images[index];
    if (current?.complete && current.naturalWidth) return current;
    for (let distance = 1; distance < MOBILE_FRAME_COUNT; distance += 1) {
      const before = images[index - distance];
      const after = images[index + distance];
      if (before?.complete && before.naturalWidth) return before;
      if (after?.complete && after.naturalWidth) return after;
    }
    return null;
  };

  const draw = () => {
    if (destroyed) return;
    resize();
    const index = Math.round(progress * (MOBILE_FRAME_COUNT - 1));
    const image = nearest(index);
    if (!image) return;
    if (index === drawn && image === images[index]) return;
    drawCover(ctx, image, canvas.width, canvas.height);
    if (image === images[index]) drawn = index;
  };

  const order = [];
  for (let step = 12; step >= 1; step = Math.floor(step / 2)) {
    for (let index = 0; index < MOBILE_FRAME_COUNT; index += step) {
      if (!order.includes(index)) order.push(index);
    }
  }
  if (!order.includes(MOBILE_FRAME_COUNT - 1)) order.push(MOBILE_FRAME_COUNT - 1);

  const pump = () => {
    while (!destroyed && inflight < 4 && next < order.length) {
      const index = order[next];
      next += 1;
      inflight += 1;
      const image = new Image();
      images[index] = image;
      image.decoding = 'async';
      image.onload = image.onerror = () => {
        inflight -= 1;
        if (!destroyed) {
          draw();
          pump();
        }
      };
      image.src = frameUrl(index);
    }
  };

  const onResize = () => {
    drawn = -1;
    draw();
  };

  window.addEventListener('resize', onResize);
  pump();
  draw();

  return {
    setProgress(value) {
      progress = Math.min(1, Math.max(0, value));
      draw();
    },
    destroy() {
      destroyed = true;
      window.removeEventListener('resize', onResize);
    },
  };
}
