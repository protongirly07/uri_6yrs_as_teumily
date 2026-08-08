/**
 * TREASURE 6th Anniversary - Fast Transition & Realistic Star Particles
 */

const STATE = { INTRO: 0, WAITING: 1, OPENING: 2, ENVELOPE_READY: 3 };
let currentState = STATE.INTRO;
let currentLang = 'en';
let typewriterTimeout = null;

const TRANSLATIONS = {
  en: {
    hud1: "A special moment",
    hud2: "Created with love", // or whatever text you want here
    hud3: "FOR TREASURE",
    hud4: "Happy 6th Anniversary",
    btn: "Open Your Gift",
    dear: "Dear TREASURE,",
    letter: `Six years of glowing together in this beautiful Treasure Blue Universe.

Thank you for your music, passion, and endless light. 

We will continue to shine with you forever. 💎`
  },
  ko: {
    hud1: "작은 마음을 담아...",
    hud2: "사랑으로 만든",
    hud3: "TREASURE를 위하여",
    hud4: "데뷔 6주년을 축하합니다",
    btn: "선물 열어보기",
    dear: "Dear TREASURE,",
    letter: `푸른 빛으로 가득 찬 공간에서 함께 한 6년.

모든 순간, 모든 음악에 감사하며 영원히 함께 빛나겠습니다. 💎`
  }
};

const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

const canvas = document.getElementById('webgl-canvas');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 9.2);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- Realistic 4-Point Star Particle Texture ---
function createRealisticStarTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const cx = 64, cy = 64;

  ctx.clearRect(0, 0, 128, 128);

  // Soft Outer Glow
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.15, 'rgba(200, 240, 255, 0.9)');
  grad.addColorStop(0.4, 'rgba(0, 180, 255, 0.3)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // Cross Star Flares (Sparkle Lens Effect)
  ctx.save();
  ctx.translate(cx, cy);

  for (let angle = 0; angle < Math.PI; angle += Math.PI / 2) {
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, -58);
    ctx.quadraticCurveTo(0, 0, 3, 0);
    ctx.quadraticCurveTo(0, 0, 0, 58);
    ctx.quadraticCurveTo(0, 0, -3, 0);
    ctx.quadraticCurveTo(0, 0, 0, -58);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  ctx.restore();

  const texture = new THREE.Texture(c);
  texture.needsUpdate = true;
  return texture;
}

const starSparkleTexture = createRealisticStarTexture();

// --- Deep Space Background Shader ---
const bgShaderMat = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f*f*(3.0-2.0*f);
      return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
                 mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
    }

    void main() {
      vec2 st = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
      
      float angle = 0.65;
      mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
      vec2 rotSt = rot * st;

      float band = exp(-pow(rotSt.x * 2.5, 2.0));
      float n = noise(rotSt * 3.5 + vec2(0.0, uTime * 0.015));
      float dust = noise(rotSt * 10.0);

      vec3 deepSpace = vec3(0.001, 0.003, 0.015);
      vec3 galaxyBlue = vec3(0.01, 0.1, 0.3);
      vec3 coreCyan = vec3(0.15, 0.45, 0.7);

      vec3 col = deepSpace;
      col += galaxyBlue * band * (n * 0.7 + 0.2);
      col += coreCyan * pow(band, 3.5) * (dust * 0.4 + 0.4) * 0.4;

      gl_FragColor = vec4(col, 1.0);
    }
  `,
  depthWrite: false, depthTest: false
});

scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgShaderMat));

// --- Lighting ---
scene.add(new THREE.AmbientLight(0x102040, 2.5));

const topLight = new THREE.PointLight(0xffffff, 4.5, 15);
topLight.position.set(2, 5, 5);
scene.add(topLight);

const blueLight = new THREE.PointLight(0x0055ff, 4, 12);
blueLight.position.set(-3, -2, 4);
scene.add(blueLight);

// Interior Box Burst Light
const burstLight = new THREE.PointLight(0x70d8ff, 0, 20);
burstLight.position.set(0, 0, 0);
scene.add(burstLight);

// --- Materials ---
const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: 0x0a3866,
  metalness: 0.1,
  roughness: 0.15,
  transmission: 0.6,
  opacity: 0.85,
  transparent: true,
  reflectivity: 0.9,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  ior: 1.52,
  side: THREE.DoubleSide
});

const goldMaterial = new THREE.MeshStandardMaterial({
  color: 0xe6ca65,
  metalness: 0.9,
  roughness: 0.25,
  envMapIntensity: 1.0
});

// --- 3D Gift Construction ---
const giftGroup = new THREE.Group();
scene.add(giftGroup);

// Box Base
const boxGeo = new THREE.BoxGeometry(2, 1.6, 2);
const boxMesh = new THREE.Mesh(boxGeo, glassMaterial);
giftGroup.add(boxMesh);

// Interior Sealed 3D Envelope Mesh inside Box
const innerEnvelopeGeo = new THREE.BoxGeometry(1.4, 0.9, 0.05);
const innerEnvelopeMat = new THREE.MeshStandardMaterial({
  color: 0x031d44,
  emissive: 0x00a8ff,
  roughness: 0.3
});
const innerEnvelopeMesh = new THREE.Mesh(innerEnvelopeGeo, innerEnvelopeMat);
innerEnvelopeMesh.position.set(0, -0.1, 0);
giftGroup.add(innerEnvelopeMesh);

// Box Lid Group (for animation)
const lidGroup = new THREE.Group();
lidGroup.position.set(0, 0.8, 0);
giftGroup.add(lidGroup);

const lidGeo = new THREE.BoxGeometry(2.08, 0.35, 2.08);
const lidMesh = new THREE.Mesh(lidGeo, glassMaterial);
lidMesh.position.set(0, 0.175, 0);
lidGroup.add(lidMesh);

// Ribbons
const vRibbonGeo = new THREE.BoxGeometry(2.02, 1.62, 0.25);
const vRibbon = new THREE.Mesh(vRibbonGeo, goldMaterial);
giftGroup.add(vRibbon);

const hRibbonGeo = new THREE.BoxGeometry(0.25, 1.62, 2.02);
const hRibbon = new THREE.Mesh(hRibbonGeo, goldMaterial);
giftGroup.add(hRibbon);

const vLidRibbonGeo = new THREE.BoxGeometry(2.1, 0.37, 0.26);
const vLidRibbon = new THREE.Mesh(vLidRibbonGeo, goldMaterial);
vLidRibbon.position.set(0, 0.175, 0);
lidGroup.add(vLidRibbon);

const hLidRibbonGeo = new THREE.BoxGeometry(0.26, 0.37, 2.1);
const hLidRibbon = new THREE.Mesh(hLidRibbonGeo, goldMaterial);
hLidRibbon.position.set(0, 0.175, 0);
lidGroup.add(hLidRibbon);

// Bow Knot
const bowKnotGeo = new THREE.SphereGeometry(0.2, 16, 16);
const bowKnot = new THREE.Mesh(bowKnotGeo, goldMaterial);
bowKnot.position.set(0, 0.4, 0);
bowKnot.scale.set(1, 0.6, 1);
lidGroup.add(bowKnot);

// Bow Loops
const createLoop = (rotY) => {
  const loopGeo = new THREE.TorusGeometry(0.25, 0.06, 16, 32);
  const loop = new THREE.Mesh(loopGeo, goldMaterial);
  loop.position.set(0, 0.48, 0);
  loop.rotation.x = Math.PI / 3;
  loop.rotation.y = rotY;
  return loop;
};

const loop1 = createLoop(0);
const loop2 = createLoop(Math.PI);
lidGroup.add(loop1);
lidGroup.add(loop2);

// --- Realistic Star Particle System ---
const particleCount = 1200;
const particleGeo = new THREE.BufferGeometry();
const particlePos = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  particlePos[i * 3] = (Math.random() - 0.5) * 16;
  particlePos[i * 3 + 1] = (Math.random() - 0.5) * 16;
  particlePos[i * 3 + 2] = (Math.random() - 0.5) * 16;
}

particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

const particleMat = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.38,
  map: starSparkleTexture,
  transparent: true,
  opacity: 0.95,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

const particleSystem = new THREE.Points(particleGeo, particleMat);
scene.add(particleSystem);

// --- Event Handlers & Actions ---
window.addEventListener('resize', onWindowResize);
window.addEventListener('mousemove', onMouseMove);

document.getElementById('open-btn').addEventListener('click', openGiftBoxSequence);
document.getElementById('wax-seal').addEventListener('click', openEnvelope);

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', (e) => switchLanguage(e.target.getAttribute('data-lang')));
});

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  bgShaderMat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
}

function onMouseMove(e) {
  mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
}

function switchLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === lang));

  const t = TRANSLATIONS[lang];
  document.getElementById('hud-line-1').innerText = t.hud1;
  document.getElementById('hud-line-2').innerText = t.hud2;
  document.getElementById('hud-line-3').innerText = t.hud3;
  document.getElementById('hud-line-4').innerText = t.hud4;
  document.getElementById('open-btn').innerText = t.btn;
  document.getElementById('card-dear').innerText = t.dear;

  if (document.getElementById('envelope').classList.contains('open')) {
    startTypewriter(t.letter);
  }
}

// Faster Intro Timings
setTimeout(() => document.getElementById('hud-line-1').classList.add('show'), 200);
setTimeout(() => document.getElementById('hud-line-2').classList.add('show'), 500);
setTimeout(() => document.getElementById('hud-line-3').classList.add('show'), 800);
setTimeout(() => document.getElementById('hud-line-4').classList.add('show'), 1100);
setTimeout(() => {
  document.getElementById('open-btn').classList.add('show');
  currentState = STATE.WAITING;
}, 1400);

// Fast Box Opening & Envelope Rising Animation
function openGiftBoxSequence() {
  if (currentState !== STATE.WAITING) return;
  currentState = STATE.OPENING;

  document.getElementById('cinematic-hud').style.opacity = '0';
  document.getElementById('cinematic-hud').style.transition = 'opacity 0.3s ease';

  let startTime = performance.now();

  function animateBox(time) {
    let elapsed = (time - startTime) / 1000;

    // Fast camera zoom
    if (elapsed < 0.5) {
      camera.position.z = THREE.MathUtils.lerp(9.2, 5.0, elapsed / 0.5);
    }

    // Fast Lid opening animation
    if (elapsed >= 0.2 && elapsed < 0.7) {
      let p = (elapsed - 0.2) / 0.5;
      lidGroup.position.y = THREE.MathUtils.lerp(0.8, 3.5, p);
      lidGroup.rotation.x = THREE.MathUtils.lerp(0, -Math.PI / 2.5, p);
      
      // Envelope inside box rises up
      innerEnvelopeMesh.position.y = THREE.MathUtils.lerp(-0.1, 1.8, p);
      innerEnvelopeMesh.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.6, p));
    }

    // Light flash effect
    const flashEl = document.getElementById('flash-overlay');
    if (flashEl && elapsed >= 0.5 && elapsed < 0.8) {
      flashEl.style.opacity = (elapsed - 0.5) / 0.3;
    }

    // Fast transition to UI Envelope
    if (elapsed >= 0.8) {
      giftGroup.visible = false;
      if (flashEl) flashEl.style.opacity = '0';
      
      const wrapper = document.getElementById('envelope-wrapper');
      if (wrapper) {
        wrapper.classList.remove('hidden');
        setTimeout(() => wrapper.classList.add('visible'), 20);
      }
      return;
    }

    requestAnimationFrame(animateBox);
  }

  requestAnimationFrame(animateBox);
}

// Envelope Interaction
function openEnvelope() {
  const env = document.getElementById('envelope');
  if (env.classList.contains('open')) return;

  env.classList.add('open');
  
  setTimeout(() => {
    document.getElementById('postcard').classList.remove('letter-hidden');
    startTypewriter(TRANSLATIONS[currentLang].letter);
  }, 300);
}

function startTypewriter(text) {
  if (typewriterTimeout) clearTimeout(typewriterTimeout);
  const container = document.getElementById('typewriter-text');
  container.innerText = '';

  let i = 0;
  function typeChar() {
    if (i < text.length) {
      container.innerText += text.charAt(i);
      i++;
      typewriterTimeout = setTimeout(typeChar, 20);
    }
  }
  typeChar();
}

// Render Loop
let clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);

  let time = clock.getElapsedTime();
  bgShaderMat.uniforms.uTime.value = time;

  mouse.x += (mouse.targetX - mouse.x) * 0.05;
  mouse.y += (mouse.targetY - mouse.y) * 0.05;

  if (currentState !== STATE.OPENING) {
    giftGroup.position.y = -0.65 + Math.sin(time * 2.0) * 0.05;
    giftGroup.rotation.y = mouse.x * 0.3 + Math.sin(time * 0.6) * 0.08;
    giftGroup.rotation.x = -mouse.y * 0.2;
  }

  particleSystem.rotation.y = time * 0.03;
  particleSystem.rotation.x = time * 0.015;

  renderer.render(scene, camera);
}

animate();