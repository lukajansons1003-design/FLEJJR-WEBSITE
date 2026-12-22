
const canvas = document.getElementById("timeline");
const ctx = canvas.getContext("2d");
const status = document.getElementById("status");

let branches = [];
let particles = [];

const events = [
  "RIGA, LATVIA",
  "NEW YORK, USA",
  "TOKYO, JAPAN",
  "ROME, ITALY",
  "CAIRO, EGYPT",
  "LONDON, UK",
  "PARIS, FRANCE"
];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

// Main timeline
function drawMainLine() {
  const y = canvas.height / 2;

  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(canvas.width, y);

  ctx.strokeStyle = "#d6a94f";
  ctx.lineWidth = 2;
  ctx.shadowBlur = 15;
  ctx.shadowColor = "#ffb52e";
  ctx.stroke();

  ctx.shadowBlur = 0;
}

// Create a new timeline branch
function createBranch() {
  const x = Math.random() * canvas.width;
  const y = canvas.height / 2;

  const direction = Math.random() > 0.5 ? -1 : 1;

  branches.push({
    x,
    y,
    length: 0,
    maxLength: 80 + Math.random() * 150,
    direction,
    life: 1,
    burning: false,
    year: Math.floor(1000 + Math.random() * 1026),
    location: events[
      Math.floor(Math.random() * events.length)
    ]
  });

  status.textContent = "TIMELINE DEVIATION DETECTED";
}

// Draw branches
function drawBranches() {
  branches.forEach((b, index) => {
    b.length += b.burning ? 0 : 1.5;

    if (b.length >= b.maxLength) {
      b.burning = true;
    }

    if (b.burning) {
      b.life -= 0.012;
      createSparks(b);
    }

    const endX = b.x + b.length * 0.6;
    const endY = b.y + b.direction * b.length;

    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(endX, endY);

    ctx.strokeStyle = `rgba(255, 170, 55, ${b.life})`;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff8c20";
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Event label
    if (b.life > 0.7 && b.length > 40) {
      ctx.fillStyle = `rgba(255, 220, 160, ${b.life})`;
      ctx.font = "12px Georgia";

      ctx.fillText(
        `${b.year} — ${b.location}`,
        endX + 10,
        endY
      );
    }
  });

  branches = branches.filter(b => b.life > 0);
}

// Burning particles
function createSparks(b) {
  if (Math.random() > 0.6) {
    particles.push({
      x: b.x + b.length * 0.6,
      y: b.y + b.direction * b.length,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3,
      life: 1
    });
  }
}

function drawParticles() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.025;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255, 120, 20, ${p.life})`;
    ctx.fill();
  });

  particles = particles.filter(p => p.life > 0);
}

// Animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawMainLine();
  drawBranches();
  drawParticles();

  requestAnimationFrame(animate);
}

animate();

// Random deviations
function scheduleBranch() {
  const delay = 2000 + Math.random() * 6000;

  setTimeout(() => {
    createBranch();
    scheduleBranch();
  }, delay);
}

scheduleBranch();
