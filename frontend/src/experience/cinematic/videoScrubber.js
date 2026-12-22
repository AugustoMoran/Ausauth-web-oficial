export function createVideoScrubber(video) {
  let target = 0;
  let current = 0;
  let seeking = false;
  let seekTimer = 0;
  let frame = 0;
  let destroyed = false;

  const onSeeked = () => {
    seeking = false;
    if (seekTimer) window.clearTimeout(seekTimer);
    seekTimer = 0;
  };

  video.pause();
  video.muted = true;
  video.playsInline = true;
  video.addEventListener('seeked', onSeeked);

  const tick = () => {
    if (destroyed) return;
    const duration = video.duration;
    if (duration && Number.isFinite(duration)) {
      current += (target - current) * 0.22;
      if (Math.abs(target - current) < 0.0008) current = target;
      const nextTime = current * duration;
      if (!seeking && Math.abs(video.currentTime - nextTime) > 1 / 48) {
        seeking = true;
        try {
          video.currentTime = nextTime;
          seekTimer = window.setTimeout(() => {
            seeking = false;
            seekTimer = 0;
          }, 220);
        } catch {
          seeking = false;
        }
      }
    }
    frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);

  return {
    setProgress(progress) {
      target = Math.min(1, Math.max(0, progress));
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      if (seekTimer) window.clearTimeout(seekTimer);
      video.removeEventListener('seeked', onSeeked);
      video.pause();
    },
  };
}
