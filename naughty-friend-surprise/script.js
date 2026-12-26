// Mission: Logan — scene navigation and interactive surprises
const scenes = [...document.querySelectorAll('.scene')];
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function showScene(id) {
  scenes.forEach(scene => scene.classList.toggle('active', scene.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', () => showScene(button.dataset.next)));
document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => showScene(button.dataset.back)));

document.querySelectorAll('.memory-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.memory-card').forEach(item => item.classList.remove('selected'));
    card.classList.add('selected');
    document.getElementById('memoryReveal').textContent = card.dataset.memory;
  });
});

const giftButton = document.getElementById('giftButton');
const giftMessage = document.getElementById('giftMessage');
giftButton.addEventListener('click', () => {
  if (giftButton.classList.contains('open')) return;
  giftButton.classList.add('open');
  giftMessage.classList.add('show');
  giftButton.setAttribute('aria-label', 'Surprise gift opened');
  showToast('Surprise unlocked, Logan! ✨');
});
document.getElementById('continueButton').addEventListener('click', () => showScene('final'));
document.getElementById('replayButton').addEventListener('click', () => {
  giftButton.classList.remove('open');
  giftMessage.classList.remove('show');
  document.querySelectorAll('.memory-card').forEach(item => item.classList.remove('selected'));
  document.getElementById('memoryReveal').textContent = 'Choose a memory to open its little message.';
  showScene('home');
});

// Decorative 3D star universe. If Three.js is unavailable, the CSS background remains.
(function createUniverse() {
  const canvas = document.getElementById('universe');
  if (!window.THREE || !canvas) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 17;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  const group = new THREE.Group();
  scene.add(group);
  const geometry = new THREE.BufferGeometry();
  const count = 650;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 42;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const stars = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xd9c4ff, size: 0.055, transparent: true, opacity: 0.8 }));
  group.add(stars);
  const orbGeometry = new THREE.IcosahedronGeometry(1.1, 2);
  const orbMaterial = new THREE.MeshStandardMaterial({ color: 0x9b72ff, roughness: 0.35, metalness: 0.18, emissive: 0x28104f, emissiveIntensity: 0.55, flatShading: true });
  const orb = new THREE.Mesh(orbGeometry, orbMaterial);
  orb.position.set(7, 2.5, -4);
  group.add(orb);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.035, 8, 90), new THREE.MeshBasicMaterial({ color: 0xf3b9ff, transparent: true, opacity: 0.65 }));
  ring.position.copy(orb.position);
  ring.rotation.x = 1.05;
  group.add(ring);
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const light = new THREE.PointLight(0xc99aff, 2.2, 30);
  light.position.set(4, 5, 7);
  scene.add(light);
  let pointerX = 0, pointerY = 0;
  window.addEventListener('pointermove', event => {
    pointerX = (event.clientX / window.innerWidth - 0.5) * 0.5;
    pointerY = (event.clientY / window.innerHeight - 0.5) * 0.35;
  }, { passive: true });
  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener('resize', resize);
  function animate() {
    requestAnimationFrame(animate);
    const time = performance.now() * 0.00025;
    stars.rotation.y = time * 0.22;
    orb.rotation.y += 0.003;
    orb.rotation.x += 0.001;
    ring.rotation.z -= 0.002;
    group.rotation.y += (pointerX - group.rotation.y) * 0.018;
    group.rotation.x += (-pointerY - group.rotation.x) * 0.018;
    renderer.render(scene, camera);
  }
  animate();
})();