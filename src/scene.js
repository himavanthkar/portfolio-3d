import * as THREE from "three";

/**
 * A bright, blocky "Roblox-style" world used as the portfolio backdrop.
 * The camera flies up and forward over the world as you scroll (progress 0..1).
 * Returns a controller: { setScroll(p), setMouse(x, y), dispose() }.
 */
export function createScene(canvas) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 720px)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const SKY = new THREE.Color(0x8fd6ff);
  scene.background = SKY;
  scene.fog = new THREE.FogExp2(0x9fdcff, 0.014);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.position.set(0, 3.4, 13);

  // --- Lighting -------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0xbfe6ff, 0x6f8f45, 0.95));
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const sun = new THREE.DirectionalLight(0xfff3d6, 1.15);
  sun.position.set(12, 20, 8);
  scene.add(sun);

  // --- Helpers --------------------------------------------------------------
  const mat = (color, opts = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, flatShading: true, ...opts });

  function box(w, h, d, color, opts) {
    return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts));
  }
  // flat dark disc used as a cheap contact shadow
  function blob(radius, x, z) {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 24),
      new THREE.MeshBasicMaterial({ color: 0x123018, transparent: true, opacity: 0.16 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    return m;
  }

  // --- Ground (studded baseplate) ------------------------------------------
  function groundTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#6cc24a";
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = "rgba(0,0,0,0.10)";
    g.lineWidth = 6;
    g.strokeRect(0, 0, 128, 128);
    g.fillStyle = "rgba(255,255,255,0.14)";
    g.beginPath(); g.arc(64, 64, 24, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.08)"; g.lineWidth = 4;
    g.beginPath(); g.arc(64, 64, 24, 0, Math.PI * 2); g.stroke();
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(60, 60);
    t.magFilter = THREE.NearestFilter;
    return t;
  }
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({ map: groundTexture(), roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // A grey road strip leading into the distance (a nice leading line)
  const road = box(4.6, 0.05, 90, 0x9a9a9a);
  road.position.set(0, 0.03, -33);
  scene.add(road);

  // --- Clouds ---------------------------------------------------------------
  const clouds = [];
  function makeCloud(x, y, z, s) {
    const g = new THREE.Group();
    const white = 0xffffff;
    [[0, 0, 0, 3], [2, -0.2, 0.4, 2.2], [-2, -0.2, -0.3, 2.4], [0.6, 0.6, -0.4, 2]].forEach(([dx, dy, dz, w]) => {
      const b = box(w * s, 1.1 * s, 1.6 * s, white, { roughness: 1, fog: true });
      b.position.set(dx * s, dy * s, dz * s);
      g.add(b);
    });
    g.position.set(x, y, z);
    scene.add(g);
    clouds.push(g);
    return g;
  }
  makeCloud(-14, 16, -10, 1.1);
  makeCloud(15, 19, -22, 1.3);
  makeCloud(-8, 21, -34, 1.0);
  makeCloud(10, 15, 2, 0.9);

  // --- Trees ----------------------------------------------------------------
  function makeTree(x, z, s = 1) {
    const g = new THREE.Group();
    const trunk = box(0.7 * s, 2.2 * s, 0.7 * s, 0x8a5a2b);
    trunk.position.y = 1.1 * s;
    const leaf = box(2.4 * s, 2.2 * s, 2.4 * s, 0x4e9f3d);
    leaf.position.y = 3.1 * s;
    const leaf2 = box(1.6 * s, 1.4 * s, 1.6 * s, 0x5cb946);
    leaf2.position.y = 4.3 * s;
    g.add(trunk, leaf, leaf2);
    g.position.set(x, 0, z);
    scene.add(g);
    scene.add(blob(1.6 * s, x, z));
  }
  [[-9, -3, 1], [11, -6, 1.1], [-13, -15, 1], [13, -13, 0.9], [-8, -25, 1.1],
   [10, -27, 1], [-15, -34, 1], [15, -33, 1.2], [6, 4, 0.8]].forEach(([x, z, s]) => makeTree(x, z, s));

  // --- Buildings ------------------------------------------------------------
  const palette = [0xe1413b, 0xf2a31e, 0x37a5dc, 0x7bc043, 0xb063c7, 0x2e77d0];
  function studTop(mesh, w, d, top, color) {
    // scatter a few cylinders on top for the classic Roblox stud look
    const cols = Math.max(2, Math.round(w));
    const rows = Math.max(2, Math.round(d));
    const geo = new THREE.CylinderGeometry(0.16, 0.16, 0.16, 10);
    const m = mat(color);
    const inst = new THREE.InstancedMesh(geo, m, cols * rows);
    const dummy = new THREE.Object3D();
    let i = 0;
    for (let a = 0; a < cols; a++) {
      for (let b = 0; b < rows; b++) {
        dummy.position.set(
          -w / 2 + (a + 0.5) * (w / cols),
          top + 0.08,
          -d / 2 + (b + 0.5) * (d / rows)
        );
        dummy.updateMatrix();
        inst.setMatrixAt(i++, dummy.matrix);
      }
    }
    mesh.add(inst);
  }
  function makeBuilding(x, z, w, h, d, color, roof) {
    const g = new THREE.Group();
    const body = box(w, h, d, color);
    body.position.y = h / 2;
    g.add(body);
    studTop(body, w, d, h / 2, color);
    // roof
    const r = box(w + 0.6, 0.8, d + 0.6, roof);
    r.position.y = h + 0.4;
    g.add(r);
    // door
    const door = box(1.2, 2, 0.15, 0x3a2a1a);
    door.position.set(0, 1, d / 2 + 0.02);
    g.add(door);
    // windows
    for (const sx of [-1, 1]) {
      const win = box(1, 1, 0.15, 0xcfeefe, { emissive: 0x88bbdd, emissiveIntensity: 0.3 });
      win.position.set(sx * (w / 3), h * 0.6, d / 2 + 0.02);
      g.add(win);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    scene.add(blob(Math.max(w, d) * 0.7, x, z));
    return g;
  }
  makeBuilding(-8, -8, 6, 5, 6, palette[2], palette[0]);   // about house
  makeBuilding(9, -14, 5, 6, 5, palette[3], palette[4]);   // project
  makeBuilding(13, -19, 4, 8.5, 4, palette[1], palette[0]); // project tower
  makeBuilding(7, -24, 5, 5, 5, palette[4], palette[1]);   // project
  makeBuilding(-9, -22, 5, 11, 5, palette[0], palette[2]); // skills tower
  makeBuilding(-13, -32, 6, 6, 6, palette[1], palette[3]); // far building

  // --- Coins (spinning collectibles) ---------------------------------------
  const coins = [];
  function makeCoin(x, y, z) {
    const g = new THREE.Group();
    const c = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.14, 20),
      mat(0xffd23a, { metalness: 0.3, roughness: 0.4, emissive: 0xffcc22, emissiveIntensity: 0.25 })
    );
    c.rotation.x = Math.PI / 2;
    g.add(c);
    g.position.set(x, y, z);
    g.userData.baseY = y;
    g.userData.phase = Math.random() * Math.PI * 2;
    scene.add(g);
    coins.push(g);
  }
  [[0, 2.2, -4], [-3, 2.6, -12], [3, 2.2, -20], [-2, 3, -28], [2, 2.6, -35]]
    .forEach(([x, y, z]) => makeCoin(x, y, z));

  // --- Spawn pad ------------------------------------------------------------
  // Avatar stands off to the right so the hero copy (left) has clear space.
  const AVATAR_X = 3.2;
  const padOuter = box(4.6, 0.3, 4.6, 0x2e77d0);
  padOuter.position.set(AVATAR_X, 0.15, 0.5);
  const padInner = box(4, 0.34, 4, 0xe8eef4);
  padInner.position.set(AVATAR_X, 0.18, 0.5);
  scene.add(padOuter, padInner);

  // --- Noob avatar ----------------------------------------------------------
  const YELLOW = 0xf4c842, BLUE = 0x2e77d0, GREEN = 0x57a639;
  function faceTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#f4c842"; g.fillRect(0, 0, 128, 128);
    g.fillStyle = "#20140a";
    g.beginPath(); g.ellipse(45, 52, 8, 12, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(83, 52, 8, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#20140a"; g.lineWidth = 7; g.lineCap = "round";
    g.beginPath(); g.moveTo(40, 78); g.quadraticCurveTo(64, 98, 88, 78); g.stroke();
    return new THREE.CanvasTexture(c);
  }
  function makeNoob() {
    const g = new THREE.Group();
    const yel = mat(YELLOW);
    // legs
    const legGeo = new THREE.BoxGeometry(0.9, 1.9, 0.9);
    const legMat = mat(GREEN);
    const legL = new THREE.Mesh(legGeo, legMat); legL.position.set(-0.5, 0.95, 0);
    const legR = new THREE.Mesh(legGeo, legMat); legR.position.set(0.5, 0.95, 0);
    // torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 1), mat(BLUE));
    torso.position.y = 2.9;
    // head with face on the +Z side
    const faceMat = new THREE.MeshStandardMaterial({ map: faceTexture(), roughness: 0.9, flatShading: true });
    const headMats = [yel, yel, yel, yel, faceMat, yel];
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), headMats);
    head.position.y = 4.55;
    // arms on shoulder pivots so they can swing
    const armGeo = new THREE.BoxGeometry(0.85, 2, 0.85);
    const shoulderL = new THREE.Group(); shoulderL.position.set(-1.45, 3.9, 0);
    const armL = new THREE.Mesh(armGeo, yel); armL.position.y = -1; shoulderL.add(armL);
    const shoulderR = new THREE.Group(); shoulderR.position.set(1.45, 3.9, 0);
    const armR = new THREE.Mesh(armGeo, yel); armR.position.y = -1; shoulderR.add(armR);
    g.add(legL, legR, torso, head, shoulderL, shoulderR);
    g.userData = { shoulderL, shoulderR, head };
    return g;
  }
  const noob = makeNoob();
  noob.position.set(AVATAR_X, 0.32, 0.5);
  scene.add(noob);
  scene.add(blob(1.7, AVATAR_X, 0.5));

  // --- State + interaction --------------------------------------------------
  let scroll = 0, scrollEased = 0;
  const mouse = { x: 0, y: 0 }, mouseEased = { x: 0, y: 0 };
  const clock = new THREE.Clock();
  const look = new THREE.Vector3();
  let raf = 0, running = true;

  const setScroll = (p) => { scroll = Math.max(0, Math.min(1, p)); };
  const setMouse = (x, y) => { mouse.x = x; mouse.y = y; };

  // Render one deterministic frame at scroll position `p` and return a PNG data
  // URL (used for generating README screenshots).
  function snapshot(p = 0) {
    camera.position.x = Math.sin(p * Math.PI) * -5.5;
    camera.position.y = 3.2 + p * 4.2;
    camera.position.z = 13 - p * 40;
    look.set(camera.position.x * 0.25, 1.2 + p * 0.7, camera.position.z - 12);
    camera.lookAt(look);
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL("image/jpeg", 0.86);
  }

  function animate() {
    if (!running) return;
    raf = requestAnimationFrame(animate);
    const t = clock.elapsedTime;
    const dt = Math.min(clock.getDelta(), 0.05);

    scrollEased += (scroll - scrollEased) * 0.07;
    mouseEased.x += (mouse.x - mouseEased.x) * 0.05;
    mouseEased.y += (mouse.y - mouseEased.y) * 0.05;
    const p = scrollEased;

    // camera glides forward over the town, staying low enough that the world
    // (buildings, grass, coins) stays framed behind the content panels
    camera.position.x = Math.sin(p * Math.PI) * -5.5 + mouseEased.x * 1.4;
    camera.position.y = 3.2 + p * 4.2 + mouseEased.y * 0.6;
    camera.position.z = 13 - p * 40;
    look.set(camera.position.x * 0.25, 1.2 + p * 0.7, camera.position.z - 12);
    camera.lookAt(look);

    if (!reduceMotion) {
      // avatar idle
      noob.position.y = 0.32 + Math.sin(t * 2) * 0.07;
      noob.userData.shoulderL.rotation.x = Math.sin(t * 2) * 0.35;
      noob.userData.shoulderR.rotation.x = -Math.sin(t * 2) * 0.35;
      noob.userData.head.rotation.y = Math.sin(t * 0.8) * 0.25;
      // coins spin + bob
      for (const c of coins) {
        c.rotation.y = t * 2 + c.userData.phase;
        c.position.y = c.userData.baseY + Math.sin(t * 1.6 + c.userData.phase) * 0.18;
      }
      // clouds drift
      for (const cl of clouds) {
        cl.position.x += dt * 0.4;
        if (cl.position.x > 26) cl.position.x = -26;
      }
    }

    renderer.render(scene, camera);
  }
  animate();

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
  window.addEventListener("resize", onResize);

  function onVisibility() {
    running = !document.hidden;
    if (running) { clock.getDelta(); animate(); } else cancelAnimationFrame(raf);
  }
  document.addEventListener("visibilitychange", onVisibility);

  function dispose() {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    renderer.dispose();
  }

  return { setScroll, setMouse, dispose, snapshot };
}
