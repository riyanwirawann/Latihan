const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let mouse = {
  x: canvas.width / 2,
  y: canvas.height / 2
};

let ship = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  speed: 0.05
};

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function drawShip(x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(-20, -15);
  ctx.lineTo(-10, 0);
  ctx.lineTo(-20, 15);
  ctx.closePath();

  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const dx = mouse.x - ship.x;
  const dy = mouse.y - ship.y;
  const angle = Math.atan2(dy, dx);

  ship.x += dx * ship.speed;
  ship.y += dy * ship.speed;

  drawShip(ship.x, ship.y, angle);

  requestAnimationFrame(animate);
}

animate();
