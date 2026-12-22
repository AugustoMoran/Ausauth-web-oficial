let cached;

function releaseProbe(gl) {
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // The probe canvas is discarded right after the support check.
  }
}

export function canUseWebGL() {
  if (typeof window === 'undefined') return false;
  if (cached !== undefined) return cached;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cached = Boolean(gl);
    if (gl) releaseProbe(gl);
    return cached;
  } catch {
    cached = false;
    return false;
  }
}
