import * as THREE from 'three';

function createSoftParticleTexture(): THREE.CanvasTexture | null {
  const size = 64;
  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = size;
  spriteCanvas.height = size;
  const ctx = spriteCanvas.getContext('2d');
  if (!ctx) return null;

  const center = size / 2;
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, 'rgba(248, 250, 252, 1)');
  gradient.addColorStop(0.32, 'rgba(129, 140, 248, 0.85)');
  gradient.addColorStop(0.7, 'rgba(99, 102, 241, 0.25)');
  gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(spriteCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function initHeroScene(): () => void {
  const canvas = document.getElementById('hero-webgl-canvas') as HTMLCanvasElement | null;
  const stage = document.getElementById('hero-section');
  const staticWireframe = document.getElementById('hero-static-wireframe');
  if (!canvas || !stage) return () => {};

  const isManuallyPaused = () => document.documentElement.dataset.motionPaused === 'true';
  if (isManuallyPaused() || canvas.getAttribute('data-loaded') === 'true') return () => {};
  canvas.setAttribute('data-loaded', 'true');
  const osReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idleRate = osReducedMotion ? 0.65 : 1.0;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x09090b, 0.042);

  const getSize = () => ({
    width: stage.clientWidth || window.innerWidth,
    height: stage.clientHeight || window.innerHeight,
  });

  const initial = getSize();
  const camera = new THREE.PerspectiveCamera(42, initial.width / initial.height, 0.1, 100);
  camera.position.set(0, 0, 8.1);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initial.width, initial.height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  // Studio 3-point + Indigo & Emerald rim lighting so facets catch bold specular highlights
  const ambientLight = new THREE.AmbientLight(0xeef2ff, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xf8fafc, 3.2);
  keyLight.position.set(4.5, 5.5, 6.5);
  scene.add(keyLight);

  const indigoRimLight = new THREE.PointLight(0x6366f1, 32, 22, 1.4);
  indigoRimLight.position.set(-3.4, 2.6, 4.2);
  scene.add(indigoRimLight);

  const emeraldRimLight = new THREE.PointLight(0x10b981, 22, 20, 1.4);
  emeraldRimLight.position.set(4.2, -2.5, 3.4);
  scene.add(emeraldRimLight);

  const backRimLight = new THREE.DirectionalLight(0x818cf8, 2.4);
  backRimLight.position.set(-2.5, -4.0, -3.5);
  scene.add(backRimLight);

  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  // 1. Tactile faceted glassmorphic / clearcoat polyhedron core
  const coreGeo = new THREE.IcosahedronGeometry(1.36, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x16162a,
    emissive: 0x312e81,
    emissiveIntensity: 0.45,
    metalness: 0.52,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.95,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sculptureGroup.add(coreMesh);

  // 2. Luminous crisp facet edge cage hugging the core
  const coreEdgeBase = new THREE.IcosahedronGeometry(1.375, 0);
  const coreEdgesGeo = new THREE.EdgesGeometry(coreEdgeBase);
  coreEdgeBase.dispose();
  const coreEdgesMat = new THREE.LineBasicMaterial({
    color: 0x818cf8,
    transparent: true,
    opacity: 0.95,
  });
  const coreEdgeCage = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
  sculptureGroup.add(coreEdgeCage);

  // 3. Sculptural twisted torus-knot metallic ribbon orbiting the core
  const ribbonGeo = new THREE.TorusKnotGeometry(1.88, 0.052, 160, 18, 2, 3);
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    emissive: 0x4338ca,
    emissiveIntensity: 0.55,
    metalness: 0.82,
    roughness: 0.18,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  sculptureGroup.add(ribbonMesh);

  // 4. Outer geodesic architectural lattice
  const outerBaseGeo = new THREE.IcosahedronGeometry(2.55, 1);
  const outerEdgesGeo = new THREE.EdgesGeometry(outerBaseGeo);
  outerBaseGeo.dispose();
  const outerMat = new THREE.LineBasicMaterial({
    color: 0x6366f1,
    transparent: true,
    opacity: 0.38,
  });
  const outerWire = new THREE.LineSegments(outerEdgesGeo, outerMat);
  sculptureGroup.add(outerWire);

  // 5. Emerald precision gimbal ring
  const ringPoints: THREE.Vector3[] = [];
  const ringSegments = 96;
  const ringRadius = 2.92;
  for (let i = 0; i <= ringSegments; i++) {
    const theta = (i / ringSegments) * Math.PI * 2;
    ringPoints.push(new THREE.Vector3(Math.cos(theta) * ringRadius, Math.sin(theta) * ringRadius, 0));
  }
  const ringGeo = new THREE.BufferGeometry().setFromPoints(ringPoints);
  const ringMat = new THREE.LineBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.55,
  });
  const orbitalRing = new THREE.Line(ringGeo, ringMat);
  orbitalRing.rotation.x = Math.PI * 0.36;
  orbitalRing.rotation.y = Math.PI * 0.18;
  sculptureGroup.add(orbitalRing);

  // 6. Kinetic Indigo / Emerald particle halo
  const isCompact = initial.width < 1024;
  const particleCount = isCompact ? 90 : 180;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const indigoBright = new THREE.Color(0x818cf8);
  const indigoCore = new THREE.Color(0x6366f1);
  const emeraldAccent = new THREE.Color(0x10b981);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = 1.95 + Math.random() * 2.15;
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    const pick = Math.random();
    const c = pick > 0.78 ? emeraldAccent : pick > 0.35 ? indigoBright : indigoCore;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleSprite = createSoftParticleTexture();
  const particlesMat = new THREE.PointsMaterial({
    size: isCompact ? 0.095 : 0.11,
    map: particleSprite,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particleCloud = new THREE.Points(particlesGeo, particlesMat);
  sculptureGroup.add(particleCloud);

  let baseX = 2.05;
  let baseY = 0.05;
  let baseZ = -0.15;
  let baseScale = 1.0;

  const applyLayoutPlacement = (width: number) => {
    if (width >= 1280) {
      baseX = 2.2;
      baseY = 0.05;
      baseZ = -0.1;
      baseScale = 1.04;
    } else if (width >= 1024) {
      baseX = 1.85;
      baseY = 0.05;
      baseZ = -0.3;
      baseScale = 0.94;
    } else if (width >= 640) {
      baseX = 1.2;
      baseY = -0.1;
      baseZ = -1.25;
      baseScale = 0.82;
    } else {
      baseX = 0.6;
      baseY = -0.35;
      baseZ = -2.2;
      baseScale = 0.72;
    }
  };
  applyLayoutPlacement(initial.width);

  let targetPointerX = 0;
  let targetPointerY = 0;
  let currentPointerX = 0;
  let currentPointerY = 0;

  let targetScroll = 0;
  let currentScroll = 0;

  const updateScrollTarget = () => {
    const heroHeight = Math.max(stage.offsetHeight, 1);
    targetScroll = Math.max(0, Math.min(1, window.scrollY / heroHeight));
  };
  updateScrollTarget();
  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    targetPointerX = (event.clientX / window.innerWidth) * 2 - 1;
    targetPointerY = -(event.clientY / window.innerHeight) * 2 + 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    const next = getSize();
    camera.aspect = next.width / next.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(next.width, next.height, false);
    applyLayoutPlacement(next.width);
    updateScrollTarget();
  };
  window.addEventListener('resize', onResize, { passive: true });

  let isInView = true;
  let isDocumentVisible = !document.hidden;
  let isDisposed = false;
  let hasRevealed = false;

  const timer = new THREE.Timer();

  const renderLoop = () => {
    if (isDisposed || !isInView || !isDocumentVisible) return;
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    const elapsed = timer.getElapsed();

    const damp = 1 - Math.exp(-5.0 * delta);
    currentPointerX += (targetPointerX - currentPointerX) * damp;
    currentPointerY += (targetPointerY - currentPointerY) * damp;
    currentScroll += (targetScroll - currentScroll) * damp;

    // Continuous idle precision motion (calm 0.65x when OS reduced-motion is set)
    const t = elapsed * idleRate;
    coreMesh.rotation.y = t * 0.22;
    coreMesh.rotation.x = t * 0.11;
    coreEdgeCage.rotation.copy(coreMesh.rotation);

    // Twisted ribbon counter-rotates with scroll momentum
    ribbonMesh.rotation.y = -t * 0.18 - currentScroll * Math.PI * 0.9;
    ribbonMesh.rotation.x = t * 0.12 + currentScroll * Math.PI * 0.55;

    outerWire.rotation.y = t * 0.09;
    outerWire.rotation.z = -t * 0.06;
    orbitalRing.rotation.z = t * 0.14 + currentScroll * 0.8;
    particleCloud.rotation.y = t * 0.05;

    // Combined Scroll-Linked 3D Choreography + Pointer Parallax
    sculptureGroup.rotation.y = currentPointerX * 0.36 + currentScroll * Math.PI * 1.15;
    sculptureGroup.rotation.x = currentPointerY * 0.24 + currentScroll * Math.PI * 0.72;

    sculptureGroup.position.set(
      baseX - currentScroll * 0.45,
      baseY - currentScroll * 0.9,
      baseZ - currentScroll * 0.65
    );

    const scrollScale = baseScale * (1 + Math.sin(currentScroll * Math.PI) * 0.08 - currentScroll * 0.15);
    sculptureGroup.scale.setScalar(scrollScale);

    // Fade sculpture cleanly as Hero hands off to Warm Alabaster #work section
    if (hasRevealed) {
      const fadeAlpha = 1 - smoothstep(0.58, 0.96, currentScroll);
      canvas.style.opacity = fadeAlpha.toFixed(3);
    }

    camera.position.x = currentPointerX * 0.35;
    camera.position.y = currentPointerY * 0.22;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  };

  const syncAnimationState = () => {
    if (isDisposed) return;
    if (isInView && isDocumentVisible && !isManuallyPaused()) {
      timer.reset();
      renderer.setAnimationLoop(renderLoop);
      if (hasRevealed) {
        const fadeAlpha = 1 - smoothstep(0.58, 0.96, targetScroll);
        canvas.style.opacity = fadeAlpha.toFixed(3);
      }
      staticWireframe?.classList.add('opacity-0');
    } else {
      renderer.setAnimationLoop(null);
      if (isManuallyPaused()) {
        canvas.style.opacity = '0';
        staticWireframe?.classList.remove('opacity-0');
      }
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      isInView = entries[0]?.isIntersecting ?? true;
      syncAnimationState();
    },
    { threshold: 0.01 }
  );
  observer.observe(stage);

  const onVisibilityChange = () => {
    isDocumentVisible = !document.hidden;
    syncAnimationState();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const onMotionToggle = () => {
    syncAnimationState();
  };
  window.addEventListener('ff:motion-toggle', onMotionToggle);

  const cleanup = () => {
    if (isDisposed) return;
    isDisposed = true;
    renderer.setAnimationLoop(null);
    observer.disconnect();
    window.removeEventListener('scroll', updateScrollTarget);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('ff:motion-toggle', onMotionToggle);
    document.removeEventListener('visibilitychange', onVisibilityChange);

    coreGeo.dispose();
    coreMat.dispose();
    coreEdgesGeo.dispose();
    coreEdgesMat.dispose();
    ribbonGeo.dispose();
    ribbonMat.dispose();
    outerEdgesGeo.dispose();
    outerMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
    particlesGeo.dispose();
    particlesMat.dispose();
    particleSprite?.dispose();
    renderer.dispose();
    canvas.style.opacity = '0';
  };

  syncAnimationState();
  requestAnimationFrame(() => {
    if (!isDisposed) {
      hasRevealed = true;
      const fadeAlpha = 1 - smoothstep(0.58, 0.96, targetScroll);
      canvas.style.opacity = fadeAlpha.toFixed(3);
      staticWireframe?.classList.add('opacity-0');
    }
  });

  return cleanup;
}
