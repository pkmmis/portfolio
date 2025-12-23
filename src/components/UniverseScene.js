import React, { Suspense, useState, useEffect } from 'react';

const UniverseScene = () => {
  const [useWebGL, setUseWebGL] = useState(false);
  const [Canvas, setCanvas] = useState(null);
  const [StarryBackground, setStarryBackground] = useState(null);

  useEffect(() => {
    // Dynamically import Three.js components
    const loadThreeJS = async () => {
      try {
        const { Canvas: CanvasComponent } = await import('@react-three/fiber');
        const StarryBg = (await import('./StarryBackground')).default;
        setCanvas(() => CanvasComponent);
        setStarryBackground(() => StarryBg);
        setUseWebGL(true);
      } catch (error) {
        console.log('Three.js not available, using CSS fallback');
        setUseWebGL(false);
      }
    };

    loadThreeJS();
  }, []);

  // Check if WebGL is supported
  const isWebGLSupported = () => {
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch (e) {
      return false;
    }
  };

  // Fallback: CSS-based starry background
  if (!useWebGL || !Canvas || !StarryBackground || !isWebGLSupported()) {
    return (
      <div className="universe-fallback">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>
    );
  }

  return (
    <div className="universe-scene">
      <Canvas
        camera={{ position: [0, 0, 500], fov: 75 }}
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true, alpha: true }}
        dpr={Math.min(window.devicePixelRatio, 2)}
      >
        <Suspense fallback={null}>
          <StarryBackground />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default UniverseScene;
