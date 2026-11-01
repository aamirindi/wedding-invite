"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, RotateCw, ZoomIn, ZoomOut } from "lucide-react";

interface PanoramaViewerProps {
  imageSrc: string;
  className?: string;
  isFullScreen?: boolean;
}

export default function PanoramaViewer({
  imageSrc,
  className = "",
  isFullScreen = false,
}: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  // References for camera, scene, and interaction state
  const stateRef = useRef({
    lon: 180,
    lat: 0,
    phi: 0,
    theta: 0,
    fov: 75,
    isPointerDown: false,
    pointerStartX: 0,
    pointerStartY: 0,
    lonOnPointerDown: 0,
    latOnPointerDown: 0,
    autoRotate: true,
  });

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1100);
    cameraRef.current = camera;

    // 3. Inverted Sphere Geometry for 360 Photo Sphere
    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    // 4. Texture Loader
    const textureLoader = new THREE.TextureLoader();
    let texture: THREE.Texture | null = null;
    let material: THREE.MeshBasicMaterial | null = null;
    let mesh: THREE.Mesh | null = null;

    texture = textureLoader.load(
      imageSrc,
      () => {
        setIsLoaded(true);
      },
      undefined,
      (err) => {
        console.error("Error loading 360 panorama texture:", err);
      }
    );

    material = new THREE.MeshBasicMaterial({ map: texture });
    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 5. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    rendererRef.current = renderer;

    // Clean container before appending
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 6. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const state = stateRef.current;

      // Gentle auto-rotation when user is not manually dragging
      if (state.autoRotate && !state.isPointerDown) {
        state.lon += 0.08;
      }

      state.lat = Math.max(-85, Math.min(85, state.lat));
      state.phi = THREE.MathUtils.degToRad(90 - state.lat);
      state.theta = THREE.MathUtils.degToRad(state.lon);

      const targetX = 500 * Math.sin(state.phi) * Math.cos(state.theta);
      const targetY = 500 * Math.cos(state.phi);
      const targetZ = 500 * Math.sin(state.phi) * Math.sin(state.theta);

      camera.lookAt(targetX, targetY, targetZ);
      renderer.render(scene, camera);
    };

    animate();

    // 7. Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      if (material) material.dispose();
      if (texture) texture.dispose();
    };
  }, [imageSrc]);

  // Pointer event handlers for intuitive drag look-around
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = stateRef.current;
    state.isPointerDown = true;
    state.pointerStartX = e.clientX;
    state.pointerStartY = e.clientY;
    state.lonOnPointerDown = state.lon;
    state.latOnPointerDown = state.lat;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = stateRef.current;
    if (!state.isPointerDown) return;

    const deltaX = e.clientX - state.pointerStartX;
    const deltaY = e.clientY - state.pointerStartY;

    state.lon = (state.lonOnPointerDown - deltaX * 0.18) % 360;
    state.lat = state.latOnPointerDown + deltaY * 0.18;
  };

  const handlePointerUp = () => {
    stateRef.current.isPointerDown = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!cameraRef.current) return;
    const state = stateRef.current;
    state.fov = Math.max(35, Math.min(95, state.fov + e.deltaY * 0.05));
    cameraRef.current.fov = state.fov;
    cameraRef.current.updateProjectionMatrix();
  };

  const zoomIn = () => {
    if (!cameraRef.current) return;
    const state = stateRef.current;
    state.fov = Math.max(35, state.fov - 10);
    cameraRef.current.fov = state.fov;
    cameraRef.current.updateProjectionMatrix();
  };

  const zoomOut = () => {
    if (!cameraRef.current) return;
    const state = stateRef.current;
    state.fov = Math.min(95, state.fov + 10);
    cameraRef.current.fov = state.fov;
    cameraRef.current.updateProjectionMatrix();
  };

  const toggleAutoRotate = () => {
    const nextState = !isAutoRotating;
    setIsAutoRotating(nextState);
    stateRef.current.autoRotate = nextState;
  };

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      style={{ touchAction: "none" }}
    >
      {/* 360 Three.js WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Loading Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#180407] z-10 text-invite-ivory">
          <Compass className="w-8 h-8 text-invite-gold animate-spin mb-2" />
          <p className="font-serif text-xs uppercase tracking-widest text-invite-gold">
            Loading 360° Virtual Tour...
          </p>
        </div>
      )}

      {/* Controls Overlay (Only in Full Screen Mode for Clean Preview) */}
      {isFullScreen && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={zoomIn}
            title="Zoom In"
            className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-invite-gold/50 text-invite-ivory hover:text-invite-gold flex items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={zoomOut}
            title="Zoom Out"
            className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-invite-gold/50 text-invite-ivory hover:text-invite-gold flex items-center justify-center transition-all cursor-pointer shadow-lg"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleAutoRotate}
            title={isAutoRotating ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
            className={`w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-invite-gold/50 flex items-center justify-center transition-all cursor-pointer shadow-lg ${
              isAutoRotating ? "text-invite-gold" : "text-invite-ivory/60"
            }`}
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
