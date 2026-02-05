const canvas = document.getElementById("three-bg");

/* scene */
const scene = new THREE.Scene();

/* camera */
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 0, 160);

/* renderer */
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/* particles */
const particlesCount = 2000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 300;
}

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

/* material */
const material = new THREE.PointsMaterial({
  color: 0xe50914,
  size: 0.7,
  transparent: true,
  opacity: 0.8,
  depthWrite: false
});

/* points */
const particles = new THREE.Points(geometry, material);
scene.add(particles);

/* mouse interaction */
const mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", (e) => {
  mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
});

/* resize */
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* gsap sync */
gsap.registerPlugin(ScrollTrigger);

/* camera depth scroll */
gsap.to(camera.position, {
  z: 60,
  ease: "none",
  scrollTrigger: {
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: 1.5
  }
});

/* particle rotation scroll */
gsap.to(particles.rotation, {
  y: Math.PI * 2,
  ease: "none",
  scrollTrigger: {
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: 2
  }
});

/* animation loop */
const animate = () => {
  particles.rotation.x += 0.0003;

  camera.position.x += (mouse.x * 15 - camera.position.x) * 0.04;
  camera.position.y += (mouse.y * 15 - camera.position.y) * 0.04;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
};

animate();
