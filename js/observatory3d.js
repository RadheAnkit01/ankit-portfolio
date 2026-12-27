/**
 * Signature 3D Visual — The Digital Observatory Equatorial Armillary Sphere.
 * Built with Three.js 0.188 using native ES modules.
 *
 * Features:
 * - Concentric brushed champagne-brass meridian & ecliptic rings
 * - 72 instanced precision degree ticks around the outer equatorial ring
 * - Faceted obsidian-brass geodesic core with warm internal core light
 * - Dynamic orbital project beacons synced to `projects.length`
 * - Custom GLSL starfield with soft circular falloff, spectral temperatures & twinkle
 * - Smooth damped scroll choreography & mouse parallax
 * - Full DPR capping, visibility pause, WebGL fallback, and reduced-motion compliance
 */
export async function initObservatory3D({ projectCount = 4, initialTheme = "dark" } = {}) {
  const canvas = document.getElementById("observatory-canvas");
  if (!canvas) return null;

  // Quick WebGL capability check
  const glCheck =
    canvas.getContext("webgl2", { antialias: true }) ||
    canvas.getContext("webgl", { antialias: true });
  if (!glCheck) {
    return null; // Leave pure CSS fallback rings visible
  }

  let THREE;
  try {
    THREE = await import("three");
  } catch (err) {
    console.warn("Three.js unavailable, keeping CSS observatory fallback.", err);
    return null;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isNarrow = () => window.innerWidth <= 920;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      context: glCheck,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    console.warn("WebGLRenderer failed, keeping CSS fallback.", err);
    return null;
  }

  const getDpr = () => Math.min(window.devicePixelRatio || 1, isNarrow() ? 1.5 : 2);
  renderer.setPixelRatio(getDpr());
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    42,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0, 12.5);

  // -------------------------------------------------------------------------
  // Lighting — Warm Brass Key + Cool Starlight Rim + Core Glow
  // -------------------------------------------------------------------------
  const hemiLight = new THREE.HemisphereLight(0xa6bedf, 0x0b0d16, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xf6dba1, 2.35);
  keyLight.position.set(6.5, 5.5, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x88b0e8, 1.35);
  rimLight.position.set(-7, -3.5, -5);
  scene.add(rimLight);

  const corePointLight = new THREE.PointLight(0xf0c97e, 3.6, 10, 1.5);
  corePointLight.position.set(0, 0, 0);

  // -------------------------------------------------------------------------
  // Materials
  // -------------------------------------------------------------------------
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xdab26c,
    metalness: 0.88,
    roughness: 0.28,
  });

  const brassDarkMat = new THREE.MeshStandardMaterial({
    color: 0x8f6f3b,
    metalness: 0.84,
    roughness: 0.36,
  });

  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xa6bedf,
    metalness: 0.72,
    roughness: 0.32,
  });

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d16,
    emissive: 0x241908,
    emissiveIntensity: 0.55,
    metalness: 0.88,
    roughness: 0.34,
    flatShading: false,
  });

  // -------------------------------------------------------------------------
  // Armillary Sphere Group (Signature Hero Object)
  // -------------------------------------------------------------------------
  const rig = new THREE.Group();
  scene.add(rig);

  // 1. Outer Meridian Ring + 72 Precision Degree Ticks
  const outerRingGroup = new THREE.Group();
  const outerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(3.25, 0.032, 18, 144),
    brassMat
  );
  outerRingGroup.add(outerTorus);

  // Delicate secondary flange
  const outerHairline = new THREE.Mesh(
    new THREE.TorusGeometry(3.48, 0.008, 10, 144),
    brassDarkMat
  );
  outerRingGroup.add(outerHairline);

  // 72 instanced degree ticks around outer ring
  const tickCount = 72;
  const tickGeo = new THREE.BoxGeometry(0.014, 0.14, 0.014);
  const tickMesh = new THREE.InstancedMesh(tickGeo, brassMat, tickCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const r = isMajor ? 3.36 : 3.33;
    dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
    dummy.rotation.set(0, 0, angle + Math.PI / 2);
    dummy.scale.set(isMajor ? 1.5 : 0.85, isMajor ? 1.45 : 0.72, 1);
    dummy.updateMatrix();
    tickMesh.setMatrixAt(i, dummy.matrix);
  }
  tickMesh.instanceMatrix.needsUpdate = true;
  outerRingGroup.add(tickMesh);
  rig.add(outerRingGroup);

  // 2. Ecliptic Ring (tilted at Earth's 23.4° axial obliquity)
  const eclipticGroup = new THREE.Group();
  eclipticGroup.rotation.set(THREE.MathUtils.degToRad(66.6), 0, THREE.MathUtils.degToRad(23.4));
  const eclipticRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.72, 0.026, 16, 128),
    silverMat
  );
  eclipticGroup.add(eclipticRing);

  // 24 tiny ecliptic nodes
  const eclipticNodes = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.032, 10, 10),
    brassMat,
    12
  );
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 2.72, Math.sin(a) * 2.72, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(i % 3 === 0 ? 1.45 : 0.8);
    dummy.updateMatrix();
    eclipticNodes.setMatrixAt(i, dummy.matrix);
  }
  eclipticNodes.instanceMatrix.needsUpdate = true;
  eclipticGroup.add(eclipticNodes);
  rig.add(eclipticGroup);

  // 3. Inner Equatorial Gimbal Ring
  const innerRingGroup = new THREE.Group();
  innerRingGroup.rotation.set(Math.PI * 0.25, Math.PI * 0.35, 0);
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.022, 16, 112),
    brassMat
  );
  innerRingGroup.add(innerRing);

  const crossRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.58, 0.015, 14, 96),
    brassDarkMat
  );
  crossRing.rotation.y = Math.PI / 2;
  innerRingGroup.add(crossRing);
  rig.add(innerRingGroup);

  // 4. Polar Axis Rod
  const axisRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.01, 7.6, 8),
    brassDarkMat
  );
  axisRod.rotation.z = THREE.MathUtils.degToRad(23.4);
  rig.add(axisRod);

  // 5. Central Geodesic Obsidian Core + Wireframe Lattice + Warm Solar Heart
  const coreGroup = new THREE.Group();
  const coreGeo = new THREE.IcosahedronGeometry(0.76, 1);
  const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
  coreGroup.add(coreMesh);

  const latticeGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.06, 1));
  const latticeMat = new THREE.LineBasicMaterial({
    color: 0xdab26c,
    transparent: true,
    opacity: 0.36,
  });
  coreGroup.add(new THREE.LineSegments(latticeGeo, latticeMat));

  const sunCoreMat = new THREE.MeshBasicMaterial({ color: 0xf6dca2 });
  const sunCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 24, 24),
    sunCoreMat
  );
  coreGroup.add(sunCore);
  coreGroup.add(corePointLight);
  rig.add(coreGroup);

  // 6. Dynamic Orbit Beacons matching featured projects
  const beaconCount = Math.max(1, projectCount);
  const beaconGroups = [];
  const beaconMaterials = [];

  for (let i = 0; i < beaconCount; i++) {
    const orbitGroup = new THREE.Group();
    const tiltX = THREE.MathUtils.degToRad(35 + i * 28);
    const tiltZ = THREE.MathUtils.degToRad(-24 + i * 32);
    const radius = 2.25 + (i % 3) * 0.68;
    orbitGroup.rotation.set(tiltX, 0, tiltZ);

    const bMat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0xf3d492 : 0xa6bedf,
    });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), bMat);
    beacon.position.set(radius, 0, 0);

    // Subtle halo ring around each beacon
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.11, 0.135, 24),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xdab26c : 0xa6bedf,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    beacon.add(halo);
    orbitGroup.add(beacon);

    rig.add(orbitGroup);
    beaconGroups.push({
      group: orbitGroup,
      halo,
      angle: (i / beaconCount) * Math.PI * 2,
      speed: 0.16 + i * 0.045,
      radius,
      beacon,
    });
    beaconMaterials.push(bMat);
  }

  // -------------------------------------------------------------------------
  // Custom GLSL Procedural Starfield
  // -------------------------------------------------------------------------
  const starCount = isNarrow() ? 580 : 1400;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starPhases = new Float32Array(starCount);

  const palette = [
    new THREE.Color(0xf6e6c4), // warm K-type
    new THREE.Color(0xf3efe6), // alabaster A-type
    new THREE.Color(0xa6bedf), // cool B-type
    new THREE.Color(0xdab26c), // rare amber gold
  ];

  for (let i = 0; i < starCount; i++) {
    // Cluster ~35% near a gentle diagonal ecliptic band
    const inBand = Math.random() < 0.35;
    const radius = 14 + Math.random() * 44;
    const theta = Math.random() * Math.PI * 2;
    const phi = inBand
      ? Math.PI / 2 + (Math.random() - 0.5) * 0.42
      : Math.acos(2 * Math.random() - 1);

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi) * (inBand ? 0.65 : 1);
    const z = radius * Math.sin(phi) * Math.sin(theta) - 8;

    starPositions[i * 3] = x;
    starPositions[i * 3 + 1] = y;
    starPositions[i * 3 + 2] = z;

    const c = palette[Math.random() < 0.16 ? 3 : Math.floor(Math.random() * 3)];
    const brightness = 0.55 + Math.random() * 0.45;
    starColors[i * 3] = c.r * brightness;
    starColors[i * 3 + 1] = c.g * brightness;
    starColors[i * 3 + 2] = c.b * brightness;

    starSizes[i] = Math.random() < 0.08 ? 3.4 + Math.random() * 2.2 : 1.0 + Math.random() * 1.9;
    starPhases[i] = Math.random() * Math.PI * 2;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute("aColor", new THREE.BufferAttribute(starColors, 3));
  starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
  starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));

  const starMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: getDpr() },
      uOpacity: { value: 0.85 },
      uUseOverride: { value: 0.0 },
      uOverrideColor: { value: new THREE.Color(0x6e5224) },
    },
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vColor = aColor;
        float twinkle = 0.72 + 0.28 * sin(uTime * 1.35 + aPhase * 6.2831);
        vAlpha = twinkle;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      uniform float uOpacity;
      uniform float uUseOverride;
      uniform vec3 uOverrideColor;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float strength = pow(1.0 - d * 2.0, 2.2);
        vec3 col = mix(vColor, uOverrideColor, uUseOverride);
        gl_FragColor = vec4(col, strength * vAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const starPoints = new THREE.Points(starGeo, starMat);
  scene.add(starPoints);

  let activeTheme = initialTheme === "light" ? "light" : "dark";
  const applySceneTheme = (mode) => {
    activeTheme = mode === "light" ? "light" : "dark";
    const isLight = activeTheme === "light";

    if (isLight) {
      hemiLight.color.setHex(0xffffff);
      hemiLight.groundColor.setHex(0xd8ccb4);
      hemiLight.intensity = 1.65;
      keyLight.color.setHex(0xfff1d4);
      keyLight.intensity = 2.6;
      rimLight.color.setHex(0x527dab);
      rimLight.intensity = 1.35;
      corePointLight.color.setHex(0xc8912f);
      corePointLight.intensity = 1.6;

      brassMat.color.setHex(0x9a6d22);
      brassMat.metalness = 0.62;
      brassMat.roughness = 0.34;
      brassDarkMat.color.setHex(0x6e4e18);
      brassDarkMat.metalness = 0.56;
      brassDarkMat.roughness = 0.42;
      silverMat.color.setHex(0x2f5a8a);
      silverMat.metalness = 0.52;
      silverMat.roughness = 0.36;
      obsidianMat.color.setHex(0xe8dfd0);
      obsidianMat.emissive.setHex(0x4a3512);
      obsidianMat.emissiveIntensity = 0.12;
      obsidianMat.metalness = 0.18;
      obsidianMat.roughness = 0.55;
      latticeMat.color.setHex(0x8f6523);
      latticeMat.opacity = 0.44;
      sunCoreMat.color.setHex(0xc28b2c);

      starMat.blending = THREE.NormalBlending;
      starMat.uniforms.uUseOverride.value = 1.0;
      starMat.uniforms.uOverrideColor.value.setHex(0x5e4a2b);
      starMat.uniforms.uOpacity.value = 0.36;
      starMat.needsUpdate = true;

      renderer.toneMappingExposure = 1.05;
    } else {
      hemiLight.color.setHex(0xa6bedf);
      hemiLight.groundColor.setHex(0x0b0d16);
      hemiLight.intensity = 0.72;
      keyLight.color.setHex(0xf6dba1);
      keyLight.intensity = 2.35;
      rimLight.color.setHex(0x88b0e8);
      rimLight.intensity = 1.35;
      corePointLight.color.setHex(0xf0c97e);
      corePointLight.intensity = 3.6;

      brassMat.color.setHex(0xdab26c);
      brassMat.metalness = 0.88;
      brassMat.roughness = 0.28;
      brassDarkMat.color.setHex(0x8f6f3b);
      brassDarkMat.metalness = 0.84;
      brassDarkMat.roughness = 0.36;
      silverMat.color.setHex(0xa6bedf);
      silverMat.metalness = 0.72;
      silverMat.roughness = 0.32;
      obsidianMat.color.setHex(0x0b0d16);
      obsidianMat.emissive.setHex(0x241908);
      obsidianMat.emissiveIntensity = 0.55;
      obsidianMat.metalness = 0.88;
      obsidianMat.roughness = 0.34;
      latticeMat.color.setHex(0xdab26c);
      latticeMat.opacity = 0.36;
      sunCoreMat.color.setHex(0xf6dca2);

      starMat.blending = THREE.AdditiveBlending;
      starMat.uniforms.uUseOverride.value = 0.0;
      starMat.uniforms.uOpacity.value = 0.85;
      starMat.needsUpdate = true;

      renderer.toneMappingExposure = 1.15;
    }

    beaconGroups.forEach((b, idx) => {
      const hex = isLight
        ? idx % 2 === 0
          ? 0x8f6523
          : 0x2b5482
        : idx % 2 === 0
        ? 0xf3d492
        : 0xa6bedf;
      beaconMaterials[idx].color.setHex(hex);
      b.halo.material.color.setHex(hex);
    });

    if (prefersReduced) {
      canvas.style.opacity = computeTargetOpacity(scrollProgress).toFixed(2);
      renderSingleFrame(0);
    }
  };

  // -------------------------------------------------------------------------
  // Interaction & Scroll Choreography State
  // -------------------------------------------------------------------------
  let scrollProgress = 0; // 0 (top) to 1 (bottom)
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let focusedProject = -1;
  let lastReadoutUpdate = 0;

  const readoutEl = document.getElementById("hero-orbit-readout");

  // Pose keyframes across page scroll [progress, x, y, z, scale, rotX, rotY]
  const computeRigTarget = (p) => {
    const narrow = isNarrow();
    if (narrow) {
      return {
        x: 0.45 - Math.sin(p * Math.PI) * 0.9,
        y: 1.45 - p * 2.2,
        z: -2.2 - p * 2.5,
        scale: 0.72 - p * 0.08,
        rotX: 0.35 + p * 1.15,
        rotY: p * Math.PI * 1.25,
      };
    }

    // Smooth cinematic desktop path keeping copy legible at every band
    const stops = [
      { p: 0.0, x: 3.15, y: 0.15, z: 0.0, s: 1.0, rx: 0.24, ry: -0.35 },
      { p: 0.16, x: -3.45, y: 0.2, z: -1.8, s: 0.82, rx: 0.55, ry: 0.5 },
      { p: 0.38, x: 3.55, y: -0.25, z: -2.6, s: 0.76, rx: 0.85, ry: 1.25 },
      { p: 0.62, x: 0.25, y: 0.5, z: -4.2, s: 0.92, rx: 1.22, ry: 2.0 },
      { p: 0.82, x: -3.1, y: -0.35, z: -2.8, s: 0.8, rx: 0.65, ry: 2.7 },
      { p: 1.0, x: 2.85, y: -0.5, z: -1.9, s: 0.86, rx: 0.32, ry: 3.25 },
    ];

    let a = stops[0];
    let b = stops[stops.length - 1];
    for (let i = 0; i < stops.length - 1; i++) {
      if (p >= stops[i].p && p <= stops[i + 1].p) {
        a = stops[i];
        b = stops[i + 1];
        break;
      }
    }
    const span = Math.max(b.p - a.p, 0.0001);
    const t = (p - a.p) / span;
    const ease = t * t * (3 - 2 * t); // smoothstep

    return {
      x: THREE.MathUtils.lerp(a.x, b.x, ease),
      y: THREE.MathUtils.lerp(a.y, b.y, ease),
      z: THREE.MathUtils.lerp(a.z, b.z, ease),
      scale: THREE.MathUtils.lerp(a.s, b.s, ease),
      rotX: THREE.MathUtils.lerp(a.rx, b.rx, ease),
      rotY: THREE.MathUtils.lerp(a.ry, b.ry, ease),
    };
  };

  // Set initial hero pose immediately so first frame is composed
  const initialTarget = computeRigTarget(0);
  rig.position.set(initialTarget.x, initialTarget.y, initialTarget.z);
  rig.scale.setScalar(initialTarget.scale);
  rig.rotation.set(initialTarget.rotX, initialTarget.rotY, 0);

  const onMouseMove = (e) => {
    targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  window.addEventListener("mousemove", onMouseMove, { passive: true });

  const computeTargetOpacity = (p) => {
    const heroOp = activeTheme === "light" ? 0.82 : 1.0;
    const midOp = activeTheme === "light" ? 0.2 : 0.26;
    const endOp = activeTheme === "light" ? 0.36 : 0.46;
    if (p <= 0.05) return heroOp;
    if (p <= 0.11) return THREE.MathUtils.lerp(heroOp, midOp, (p - 0.05) / 0.06);
    if (p <= 0.82) return midOp;
    if (p <= 0.94) return THREE.MathUtils.lerp(midOp, endOp, (p - 0.82) / 0.12);
    return endOp * 0.88;
  };

  let currentOpacity = 1;
  const onScroll = () => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    if (prefersReduced) {
      canvas.style.opacity = computeTargetOpacity(scrollProgress).toFixed(2);
      renderSingleFrame(0);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const onResize = () => {
    const dpr = getDpr();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    starMat.uniforms.uPixelRatio.value = dpr;
    if (prefersReduced) renderSingleFrame(0);
  };
  window.addEventListener("resize", onResize);

  const renderSingleFrame = (elapsedSec) => {
    const target = computeRigTarget(scrollProgress);
    rig.position.set(target.x, target.y, target.z);
    rig.scale.setScalar(target.scale);
    rig.rotation.set(target.rotX, target.rotY, 0);
    starMat.uniforms.uTime.value = elapsedSec;
    renderer.render(scene, camera);
  };

  let running = true;
  const clock = new THREE.Clock();

  const onVisibility = () => {
    if (document.hidden) {
      running = false;
      renderer.setAnimationLoop(null);
    } else if (!prefersReduced) {
      running = true;
      startLoop();
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    running = false;
    renderer.setAnimationLoop(null);
    document.documentElement.classList.remove("has-webgl");
  });

  const startLoop = () => {
    renderer.setAnimationLoop(() => {
      if (!running) return;
      const elapsed = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.045;
      mouseY += (targetMouseY - mouseY) * 0.045;

      const target = computeRigTarget(scrollProgress);
      const focusTilt = focusedProject >= 0 ? (focusedProject - 1.5) * 0.14 : 0;

      rig.position.x += (target.x + mouseX * 0.25 - rig.position.x) * 0.045;
      rig.position.y += (target.y + mouseY * 0.18 - rig.position.y) * 0.045;
      rig.position.z += (target.z - rig.position.z) * 0.045;

      const nextScale = rig.scale.x + (target.scale - rig.scale.x) * 0.05;
      rig.scale.setScalar(nextScale);

      rig.rotation.x += (target.rotX + mouseY * 0.18 - rig.rotation.x) * 0.05;
      rig.rotation.y += (target.rotY + mouseX * 0.28 + focusTilt - rig.rotation.y) * 0.05;

      // Internal instrument harmonics
      outerRingGroup.rotation.z = elapsed * 0.055;
      eclipticGroup.rotation.y = elapsed * 0.095;
      innerRingGroup.rotation.x = Math.PI * 0.25 + elapsed * 0.14;
      innerRingGroup.rotation.y = Math.PI * 0.35 - elapsed * 0.11;
      coreGroup.rotation.y = elapsed * 0.18;
      coreGroup.rotation.x = -elapsed * 0.12;

      beaconGroups.forEach((b, idx) => {
        const a = b.angle + elapsed * b.speed;
        b.beacon.position.set(Math.cos(a) * b.radius, Math.sin(a) * b.radius, 0);
        b.halo.lookAt(camera.position);
        const isFocused = idx === focusedProject;
        const targetS = isFocused ? 1.85 : 1.0;
        b.beacon.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), 0.1);
        beaconMaterials[idx].color.setHex(
          activeTheme === "light"
            ? isFocused
              ? 0x6f4c14
              : idx % 2 === 0
              ? 0x8f6523
              : 0x2b5482
            : isFocused
            ? 0xf6dca2
            : idx % 2 === 0
            ? 0xf3d492
            : 0xa6bedf
        );
      });

      // Subtle scroll-aware canvas opacity for clean reading contrast
      const targetOp = computeTargetOpacity(scrollProgress);
      currentOpacity += (targetOp - currentOpacity) * 0.08;
      canvas.style.opacity = currentOpacity.toFixed(3);

      // Subtle starfield drift
      starPoints.rotation.y = elapsed * 0.008 + scrollProgress * 0.22 + mouseX * 0.03;
      starPoints.rotation.x = mouseY * 0.025;
      starMat.uniforms.uTime.value = elapsed;

      // Throttled azimuth/elevation telemetry readout (purely mirrors live rig rotation)
      if (readoutEl && scrollProgress < 0.25 && elapsed - lastReadoutUpdate > 0.2) {
        lastReadoutUpdate = elapsed;
        const az = (((THREE.MathUtils.radToDeg(rig.rotation.y) % 360) + 360) % 360).toFixed(1);
        const el = THREE.MathUtils.radToDeg(rig.rotation.x).toFixed(1);
        readoutEl.textContent = `AZ ${az.padStart(5, "0")}° · EL ${Number(el) >= 0 ? "+" : ""}${el}°`;
      }

      renderer.render(scene, camera);
    });
  };

  applySceneTheme(activeTheme);
  document.documentElement.classList.add("has-webgl");
  canvas.classList.add("is-ready");
  canvas.style.transition = "none";
  canvas.style.opacity = computeTargetOpacity(scrollProgress).toFixed(2);

  if (prefersReduced) {
    renderSingleFrame(0);
  } else {
    startLoop();
  }

  return {
    focusProject(idx) {
      focusedProject = typeof idx === "number" ? idx : -1;
    },
    setTheme(mode) {
      applySceneTheme(mode);
    },
    destroy() {
      running = false;
      renderer.setAnimationLoop(null);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.dispose();
    },
  };
}
