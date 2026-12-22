import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import useDeviceProfile from '../hooks/useDeviceProfile';
import { canUseWebGL } from './webgl';

const Canvas = lazy(() => import('@react-three/fiber').then((mod) => ({ default: mod.Canvas })));

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export default function SceneCanvas({
  children,
  className = '',
  camera = { position: [0, 0.2, 6.2], fov: 42 },
  fallback = null,
  eventSource,
  dpr,
  antialias,
  allowReducedMotion = false,
}) {
  const profile = useDeviceProfile();
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [webgl] = useState(() => canUseWebGL());
  const [contextEpoch, setContextEpoch] = useState(0);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node || !webgl) return undefined;

    const onLost = (event) => {
      const canvas = node.querySelector('canvas');
      if (event.target !== canvas) return;
      event.preventDefault();
      setContextLost(true);
    };
    const onRestored = (event) => {
      const canvas = node.querySelector('canvas');
      if (event.target !== canvas) return;
      setContextLost(false);
      setContextEpoch((value) => value + 1);
    };

    node.addEventListener('webglcontextlost', onLost, true);
    node.addEventListener('webglcontextrestored', onRestored, true);
    return () => {
      node.removeEventListener('webglcontextlost', onLost, true);
      node.removeEventListener('webglcontextrestored', onRestored, true);
    };
  }, [webgl]);

  if (!webgl || (profile.reducedMotion && !allowReducedMotion)) {
    return (
      <div ref={wrapRef} className={className}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={className}>
      {contextLost ? fallback : null}
      <SceneErrorBoundary fallback={fallback}>
        <Suspense fallback={null}>
          <Canvas
            key={contextEpoch}
            dpr={dpr || [1, profile.dpr]}
            camera={camera}
            frameloop={visible && !contextLost ? 'always' : 'never'}
            gl={{ antialias: antialias ?? profile.tier === 'high', alpha: true, powerPreference: 'default' }}
            eventSource={eventSource}
            style={{ width: '100%', height: '100%', visibility: contextLost ? 'hidden' : 'visible' }}
          >
            {children}
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}
