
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

// Sacred Timeline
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

// Create an arched branch
function createBranch() {
  const x = canvas.width * (0.15 + Math.random() * 0.7);
  const y = canvas.height / 2;

  branches.push({
    x,
    y,

    width: 100 + Math.random() * 130,
    height: 100 + Math.random() * 150,

    direction: Math.random() > 0.5 ? -1 : 1,

    progress: 0,
    phase: "growing",

    holdTime: 0,
    eraseProgress: 0,

    year: Math.floor(1000 + Math.random() * 1026),

    location: events[
      Math.floor(Math.random() * events.length)
    ]
  });

  status.textContent = "TIMELINE DEVIATION DETECTED";
}

// Quadratic Bezier curve
function getPoint(b, t) {
  const controlX = b.x + b.width / 2;
  const controlY = b.y + b.direction * b.height * 2;

  const endX = b.x + b.width;
  const endY = b.y;

  const px =
    Math.pow(1 - t, 2) * b.x +
    2 * (1 - t) * t * controlX +
    Math.pow(t, 2) * endX;

  const py =
    Math.pow(1 - t, 2) * b.y +
    2 * (1 - t) * t * controlY +
    Math.pow(t, 2) * endY;

  return { x: px, y: py };
}

// Draw a partial branch
function drawBranch(b) {
  const visibleProgress =
    b.phase === "erasing"
      ? 1 - b.eraseProgress
      : b.progress;

  const steps = 100;
  const end = Math.floor(steps * visibleProgress);

  ctx.beginPath();

  for (let i = 0; i <= end; i++) {
    const p = getPoint(b, i / steps);

    if (i === 0) {
      ctx.moveTo(p.x, p.y);
    } else {
      ctx.lineTo(p.x, p.y);
    }
  }

  ctx.strokeStyle = "#ffb84d";
  ctx.lineWidth = 2;
  ctx.shadowBlur = 18;
  ctx.shadowColor = "#ff8c20";
  ctx.stroke();

  ctx.shadowBlur = 0;

  // Event label
  if (b.phase === "holding" && visibleProgress >= 1) {
    ctx.fillStyle = "#ffe0a0";
    ctx.font = "12px Georgia";

    const label = getPoint(b, 0.5);

    ctx.fillText(
      `${b.year} — ${b.location}`,
      label.x - 50,
      label.y + b.direction * 25
    );
  }
}

// Spawn particles at the disappearing end
function spawnParticles(b) {
  const p = getPoint(b, 1 - b.eraseProgress);

  for (let i = 0; i < 2; i++) {
    particles.push({
      x: p.x,
      y: p.y,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      life: 1,
      size: Math.random() * 2 + 1
    });
  }
}

// Animate particles
function drawParticles() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    p.life -= 0.006;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fillStyle =
      `rgba(255, 150, 45, ${p.life})`;

    ctx.shadowBlur = 10;
    ctx.shadowColor = "#ff8c20";
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  particles = particles.filter(p => p.life > 0);
}

// Update branches
function updateBranches() {
  branches.forEach(b => {

    if (b.phase === "growing") {
      b.progress += 0.0015;

      if (b.progress >= 1) {
        b.progress = 1;
        b.phase = "holding";
      }
    }

    else if (b.phase === "holding") {
      b.holdTime++;

      if (b.holdTime > 240) {
        b.phase = "erasing";
      }
    }

    else if (b.phase === "erasing") {
      b.eraseProgress += 0.0015;

      spawnParticles(b);

      if (b.eraseProgress >= 1) {
        b.phase = "finished";
      }
    }
  });

  branches = branches.filter(
    b => b.phase !== "finished"
  );
}

// Main animation
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawMainLine();

  updateBranches();

  branches.forEach(drawBranch);

  drawParticles();

  requestAnimationFrame(animate);
}

animate();

// Random branch intervals
function scheduleBranch() {
  setTimeout(() => {
    createBranch();
    scheduleBranch();
  }, 10000 + Math.random() * 12000);
}

scheduleBranch();
