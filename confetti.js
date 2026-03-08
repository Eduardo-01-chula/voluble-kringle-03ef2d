function confetti() {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  document.body.appendChild(canvas);
  canvas.style.position = 'fixed';
  canvas.style.top = '0'; canvas.style.left = '0';
  canvas.style.width = '100vw'; canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;

  const particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height * 0.7,
      vx: (Math.random() - 0.5) * 20,
      vy: Math.random() * -15 - 5,
      radius: Math.random() * 6 + 2,
      color: ['rgb(255, 0, 47)', 'rgb(0, 0, 0)', '#000000ff','rgb(255, 0, 0)' ][Math.floor(Math.random() * 4)],
      opacity: 1
    });
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.6; p.opacity -= 0.01;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color; ctx.globalAlpha = p.opacity; ctx.fill();
      if (p.opacity <= 0) particles.splice(i, 1);
    });
    if (particles.length > 0) requestAnimationFrame(render);
    else canvas.remove();
  }
  render();
}

