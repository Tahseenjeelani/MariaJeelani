'use client';

import { useEffect, useRef } from 'react';

export function Sculpture({
  active,
  onReady,
  onUnavailable,
}: {
  active: boolean;
  onReady: () => void;
  onUnavailable: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const callbacks = useRef({ onReady, onUnavailable });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    callbacks.current = { onReady, onUnavailable };
  }, [onReady, onUnavailable]);

  useEffect(() => {
    if (!host.current) return;
    let disposed = false;
    let frame = 0;
    let cleanup = () => {};

    async function init() {
      try {
        const THREE = await import('three');
        if (disposed || !host.current) return;
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        host.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
        camera.position.set(0, 0, 8.8);
        const geometry = new THREE.TorusKnotGeometry(1.3, 0.43, 240, 36, 2, 3);
        const material = new THREE.MeshPhysicalMaterial({
          color: 0xe8eaff,
          metalness: 1,
          roughness: 0.12,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
          iridescence: 0.65,
          iridescenceIOR: 1.4,
          iridescenceThicknessRange: [100, 400],
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.set(0.3, -0.4, -0.25);
        scene.add(mesh);

        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x11121c);
        const panel = (
          color: number,
          x: number,
          y: number,
          z: number,
          width: number,
          height: number,
        ) => {
          const plane = new THREE.Mesh(
            new THREE.PlaneGeometry(width, height),
            new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
          );
          plane.position.set(x, y, z);
          plane.lookAt(0, 0, 0);
          envScene.add(plane);
        };
        panel(0xffffff, -4, 3, 4, 3, 8);
        panel(0x8c64ff, 4, 1, 2, 3, 7);
        panel(0x83edff, 0, -4, 3, 6, 2);
        panel(0xffffff, 0, 5, -2, 6, 2);
        panel(0x39216b, -4, -2, -2, 4, 5);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const environment = pmrem.fromScene(envScene, 0.04);
        scene.environment = environment.texture;
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const light = new THREE.DirectionalLight(0xffffff, 3);
        light.position.set(-3, 4, 5);
        scene.add(light);

        const resize = () => {
          if (!host.current) return;
          const { width, height } = host.current.getBoundingClientRect();
          if (!width || !height) return;
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(host.current);
        resize();

        let visible = true;
        const intersection = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
          },
          { rootMargin: '100px' },
        );
        intersection.observe(host.current);
        let pointerX = 0;
        let pointerY = 0;
        const move = (event: PointerEvent) => {
          if (!activeRef.current || event.pointerType !== 'mouse') return;
          const rect = host.current?.getBoundingClientRect();
          if (!rect) return;
          pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.6;
          pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
        };
        const leave = () => {
          pointerX = 0;
          pointerY = 0;
        };
        host.current.addEventListener('pointermove', move);
        host.current.addEventListener('pointerleave', leave);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const start = performance.now();
        let last = 0;
        const render = (now: number) => {
          if (disposed) return;
          frame = requestAnimationFrame(render);
          if (!visible || document.hidden || now - last < 30) return;
          last = now;
          if (activeRef.current && !reduced) {
            const elapsed = (now - start) / 1000;
            mesh.rotation.y += 0.0025;
            mesh.rotation.x += (0.3 + pointerY - mesh.rotation.x) * 0.035;
            mesh.rotation.z = -0.25 + Math.sin(elapsed * 0.35) * 0.08;
            mesh.position.y = Math.sin(elapsed * 0.65) * 0.08;
            mesh.rotation.y += (pointerX - (mesh.rotation.y % (Math.PI * 2)) * 0.01) * 0.005;
          }
          renderer.render(scene, camera);
        };
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
        callbacks.current.onReady();
        cleanup = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          intersection.disconnect();
          host.current?.removeEventListener('pointermove', move);
          host.current?.removeEventListener('pointerleave', leave);
          geometry.dispose();
          material.dispose();
          environment.dispose();
          pmrem.dispose();
          envScene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose();
              (object.material as import('three').Material).dispose();
            }
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) callbacks.current.onUnavailable();
      }
    }
    void init();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={host}
      className={`sculpture-canvas ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    />
  );
}
