/* Cauce · hero 3D: the 290 model goes from pencil sketch to blue drawing to finished product, like the
 * Venair hero video but rendered live. Loads three.js (self-hosted in vendor/three) only when motion is
 * allowed, WebGL works and the visitor has not asked to save data. Until it is ready, and whenever it
 * cannot run, the SVG sketch -> drawing -> photo sequence in index.html stays in place. */
const plate = document.querySelector('[data-hero-anim]');
const canRun = () => {
  if (!plate || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
};

if (canRun()) start().catch((e) => { console.warn('hero3d:', e); /* keep the SVG fallback */ });

async function start() {
  const THREE = await import('three');
  const { GLTFLoader } = await import('./vendor/three/jsm/loaders/GLTFLoader.js');
  const { MeshoptDecoder } = await import('./vendor/three/jsm/libs/meshopt_decoder.module.js');
  const { RoomEnvironment } = await import('./vendor/three/jsm/environments/RoomEnvironment.js');

  const art = plate.querySelector('.plate__art');
  const canvas = document.createElement('canvas');
  canvas.className = 'plate__3d';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Modelo 3D de la manguera 290: aparece como boceto a lápiz, se pasa a plano azul y termina como producto real');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.25);
  key.position.set(-1.2, 3, 1.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -1, right: 1, top: 1, bottom: -1, near: 0.1, far: 8 });
  scene.add(key, new THREE.HemisphereLight(0xffffff, 0xc9d6e2, 0.5));

  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 20);

  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('img/3d/manguera-290.glb');
  const src = gltf.scene.getObjectByProperty('isMesh', true);
  const geo = src.geometry;
  geo.computeBoundingBox();
  src.updateWorldMatrix(true, false);
  const box = geo.boundingBox.clone().applyMatrix4(src.matrixWorld);
  const center = box.getCenter(new THREE.Vector3());
  const dims = box.getSize(new THREE.Vector3());
  const radius = Math.hypot(Math.max(dims.x, dims.z), dims.y) / 2;

  // Pivot rotates the coil; the model keeps its file transform and is recentred inside it.
  const pivot = new THREE.Group();
  scene.add(pivot);
  const offset = new THREE.Group();
  offset.position.copy(center).multiplyScalar(-1);
  pivot.add(offset);
  const holder = new THREE.Group();
  holder.matrixAutoUpdate = false;
  holder.matrix.copy(src.matrixWorld);
  offset.add(holder);

  // 1. Finished product: physical material from the model's own textures, a touch of clearcoat for wet silicone.
  const srcMat = src.material;
  const product = new THREE.MeshPhysicalMaterial({
    map: srcMat.map, normalMap: srcMat.normalMap, normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.32, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.25, sheen: 0.3, sheenColor: new THREE.Color(0xdfeaf3),
    clippingPlanes: [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0)], clipShadows: true,
  });

  // 2. Depth-only pass so the sketch never shows hidden lines.
  const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });

  // 3. Pencil / blue-drawing shader: silhouette contours plus hatching in the shaded side.
  const sketch = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthFunc: THREE.LessEqualDepth,
    uniforms: {
      uDraw: { value: -10 },    // world x up to which the sketch is drawn
      uFrom: { value: -10 },    // world x from which the sketch remains (render wipes it away)
      uHatch: { value: 0 },
      uInk: { value: 0 },       // 0 graphite, 1 Cauce blue
      uScan: { value: 0 },      // strength of the cyan scan line at uFrom
      uLight: { value: new THREE.Vector3(-0.5, 0.75, 0.45).normalize() },
      uPx: { value: 1 },
    },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vV; varying vec3 vW; varying vec3 vWN;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz;
        vWN = normalize(mat3(modelMatrix) * normal);
        vec4 mv = viewMatrix * w;
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform float uDraw, uFrom, uHatch, uInk, uScan, uPx; uniform vec3 uLight;
      varying vec3 vN; varying vec3 vV; varying vec3 vW; varying vec3 vWN;
      float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float stripes(float c, float w) { float d = abs(fract(c) - 0.5); return 1.0 - smoothstep(w * 0.5, w * 0.5 + 0.12, d); }
      void main() {
        float jitter = (h(floor(vW.yz * 90.0)) - 0.5) * 0.03;
        if (vW.x > uDraw + jitter || vW.x < uFrom) discard;
        vec3 n = normalize(vN);
        float rim = 1.0 - abs(dot(n, normalize(vV)));
        float contour = smoothstep(0.5, 0.78, rim);
        float shade = 1.0 - clamp(dot(normalize(vWN), uLight) * 0.5 + 0.5, 0.0, 1.0);
        vec2 fc = gl_FragCoord.xy / uPx;
        float grain = 0.75 + 0.25 * h(floor(fc * 0.7));
        float h1 = stripes((fc.x + fc.y) / 5.0, 0.22) * smoothstep(0.42, 0.62, shade);
        float h2 = stripes((fc.x - fc.y) / 5.0, 0.22) * smoothstep(0.62, 0.8, shade);
        float ink = max(contour, (h1 + h2 * 0.8) * 0.7 * uHatch) * grain;
        vec3 graphite = vec3(0.29, 0.345, 0.40);
        vec3 blue = vec3(0.043, 0.36, 0.68);
        vec3 col = mix(graphite, blue, uInk);
        float scan = uScan * (1.0 - smoothstep(0.0, 0.012, abs(vW.x - uFrom)));
        col = mix(col, vec3(0.075, 0.66, 0.86), scan);
        float a = clamp(max(ink * mix(0.85, 1.0, uInk), scan), 0.0, 1.0);
        if (a < 0.02) discard;
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
      }`,
  });

  const mk = (mat, order) => { const m = new THREE.Mesh(geo, mat); m.renderOrder = order; holder.add(m); return m; };
  const productMesh = mk(product, 0);
  productMesh.castShadow = true;
  // Soft contact shadow on the sheet
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.ShadowMaterial({ opacity: 0.14 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -dims.y / 2 - 0.002;
  ground.receiveShadow = true;
  scene.add(ground);
  mk(depthOnly, 1);
  mk(sketch, 2);

  // Framing: elevated three-quarter view, distance fitted to the bounding sphere.
  const fit = () => {
    const w = art.clientWidth, h = art.clientHeight;
    if (!w || !h) return;
    const px = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(px);
    renderer.setSize(w, h, false);
    sketch.uniforms.uPx.value = px;
    camera.aspect = w / h;
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const dist = (radius * 0.9) / Math.sin(Math.min(vfov, hfov) / 2);
    const el = THREE.MathUtils.degToRad(22);
    camera.position.set(0, Math.sin(el) * dist, Math.cos(el) * dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(fit).observe(art);

  // Timeline (seconds within an 11 s loop)
  const LOOP = 11;
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const seg = (t, a, b) => ease((t - a) / (b - a));
  const xMin = -radius, xMax = radius;
  const lerp = (a, b, k) => a + (b - a) * k;
  let stage = '';
  const setStage = (s) => {
    if (s === stage) return;
    stage = s;
    plate.classList.toggle('is-render', s === 'render');
    lbl.textContent = s === 'ink' ? 'Plano · vista 3D' : 'Boceto · vista 3D';
  };

  const frame = (t, spin) => {
    pivot.rotation.y = spin;
    const draw = seg(t, 0.2, 2.6), hatch = seg(t, 1.4, 3.0), inkK = seg(t, 3.0, 4.2), wipe = seg(t, 4.6, 6.9);
    sketch.uniforms.uDraw.value = lerp(xMin, xMax, draw);
    sketch.uniforms.uHatch.value = hatch * (1 - inkK * 0.55);
    sketch.uniforms.uInk.value = inkK;
    const wx = lerp(xMin - 0.02, xMax + 0.02, wipe);
    sketch.uniforms.uFrom.value = wipe > 0 ? wx : -10;
    sketch.uniforms.uScan.value = wipe > 0 && wipe < 1 ? 1 : 0;
    product.clippingPlanes[0].constant = wipe > 0 ? wx : -10; // keeps x < wx
    productMesh.visible = wipe > 0;
    canvas.style.opacity = String(Math.min(seg(t, 0, 0.4), 1 - seg(t, 10.3, 10.95)));
    setStage(t >= 5.8 ? 'render' : t >= 3.0 ? 'ink' : 'sketch');
    renderer.render(scene, camera);
  };

  // Swap in: hide the SVG sequence, keep it in the layout so the sheet keeps its size.
  const dd = plate.querySelector('.titleblock dd');
  const lbl = document.createElement('span');
  lbl.className = 'plate__lbl-3d';
  dd.prepend(lbl);
  art.append(canvas);
  fit();
  plate.dispatchEvent(new CustomEvent('hero3d:ready'));
  plate.classList.add('is-3d');

  const frozen = typeof window.HERO3D_T === 'number' ? window.HERO3D_T : null; // test hook
  if (frozen !== null) { frame(frozen, -0.5); canvas.dataset.ready = '1'; return; }

  let visible = true, raf = 0, t0 = 0, spin = -0.5, last = 0;
  const loop = (now) => {
    if (!t0) t0 = now;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    spin += dt * 0.14;
    frame(((now - t0) / 1000) % LOOP, spin);
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    const on = visible && !document.hidden;
    if (on && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.1 }).observe(plate);
  document.addEventListener('visibilitychange', sync);
  sync();
}
