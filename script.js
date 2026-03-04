let currentPage = 1;

function startCelebration() {
  document.getElementById("bgMusic").play();
  nextPage(2);
}

function nextPage(pageNumber) {
  document.getElementById("page" + currentPage).classList.remove("active");
  document.getElementById("page" + pageNumber).classList.add("active");
  currentPage = pageNumber;

  createBubbles(); // Add bubbles on every page

  if (pageNumber !== 6) {
    createBubbles();
  }
}

/* Floating Color Bubbles Generator */
function createBubbles() {
  for (let i = 0; i < 15; i++) {
    let bubble = document.createElement("div");
    bubble.classList.add("bubble");

    let size = Math.random() * 80 + 20;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "vw";
    bubble.style.background = randomColor();
    bubble.style.animationDuration = (Math.random() * 10 + 5) + "s";

    document.body.appendChild(bubble);

    setTimeout(() => bubble.remove(), 15000);
  }
}

function randomColor() {
  const colors = ["#ff0000", "#ff9900", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff"];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* Confetti Final Page */
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  for (let i = 0; i < 250; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 200
    });
  }

  let angle = 0;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = randomColor();
    ctx.beginPath();
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      ctx.moveTo(p.x, p.y);
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
    }
    ctx.fill();
    update();
  }

  function update() {
    angle += 0.01;
    for (let i = 0; i < particles.length; i++) {
      let p = particles[i];
      p.y += Math.cos(angle + p.d) + 1 + p.r / 2;
      p.x += Math.sin(angle) * 2;

      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    }
  }

  setInterval(draw, 20);
}

/* Start bubbles on first load */
createBubbles();