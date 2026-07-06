document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // PETAL CANVAS
  // ============================================
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const petalColors = ['#E88AA4', '#F497B5', '#E56E87', '#F7C8A0', '#A96BB3', '#C285D8', '#FCC1D3', '#F5C85C'];

  class Petal {
    constructor() {
      this.reset(true);
    }

    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : -20 - Math.random() * 80;
      this.size = 6 + Math.random() * 14;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.03;
      this.speedY = 0.4 + Math.random() * 1.0;
      this.drift = (Math.random() - 0.5) * 0.5;
      this.wobbleFreq = 0.01 + Math.random() * 0.02;
      this.wobbleOffset = Math.random() * Math.PI * 2;
      this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
      this.opacity = 0.35 + Math.random() * 0.45;
      this.shape = Math.random();
    }

    update() {
      this.x += this.drift + Math.sin(Date.now() * this.wobbleFreq + this.wobbleOffset) * 0.3;
      this.y += this.speedY;
      this.rotation += this.rotSpeed;

      if (Math.random() < 0.002) {
        this.drift += (Math.random() - 0.5) * 0.4;
        this.drift = Math.max(-1.2, Math.min(1.2, this.drift));
      }

      if (this.y > H + 30) this.reset();
      if (this.x < -40) this.x = W + 20;
      if (this.x > W + 40) this.x = -20;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.opacity;

      const s = this.size;
      ctx.beginPath();
      if (this.shape < 0.5) {
        ctx.ellipse(0, 0, s * 0.5, s, 0, 0, Math.PI * 2);
      } else {
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.8, -s * 0.4, s * 0.6, s * 0.6, 0, s);
        ctx.bezierCurveTo(-s * 0.6, s * 0.6, -s * 0.8, -s * 0.4, 0, -s);
      }
      ctx.closePath();

      ctx.fillStyle = this.color;
      ctx.fill();

      if (s > 10) {
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.6);
        ctx.lineTo(0, s * 0.6);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  const petals = [];
  for (let i = 0; i < 50; i++) {
    petals.push(new Petal());
  }

  // Mouse/touch interactivity
  function onMove(e) {
    const pt = e.touches ? e.touches[0] : e;
    const mx = pt.clientX;
    const my = pt.clientY;
    petals.forEach(p => {
      const dx = p.x - mx;
      const dy = p.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        p.drift += dx * 0.002;
        p.speedY -= dy * 0.002;
        p.speedY = Math.max(-1, Math.min(3, p.speedY));
      }
    });
  }

  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: true });

  // Click burst
  function onBurst(e) {
    const pt = e.touches ? e.touches[0] : e;
    const bx = pt.clientX;
    const by = pt.clientY;
    for (let i = 0; i < 8; i++) {
      const p = new Petal();
      p.x = bx;
      p.y = by;
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      p.drift = Math.cos(angle) * speed;
      p.speedY = Math.sin(angle) * speed - 1;
      p.opacity = 0.7 + Math.random() * 0.3;
      p.size = 5 + Math.random() * 10;
      petals.push(p);
    }
    if (petals.length > 120) petals.splice(0, 15);
  }

  window.addEventListener('click', onBurst);
  window.addEventListener('touchstart', onBurst, { passive: true });

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, W, H);
    petals.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  animate();
});
