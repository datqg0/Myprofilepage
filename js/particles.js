/**
 * Particle Background System
 * Creates an interactive floating particle network on canvas
 */
class ParticleBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000 };
    this.animationId = null;
    this.dpr = window.devicePixelRatio || 1;
    
    this.config = {
      particleCount: this.getParticleCount(),
      maxDistance: 120,
      mouseRadius: 200,
      baseSpeed: 0.3,
      particleMinSize: 0.5,
      particleMaxSize: 2,
      lineOpacity: 0.12,
      particleOpacity: 0.6,
      colors: [
        'rgba(100, 120, 255,',    // soft blue
        'rgba(140, 100, 255,',    // purple
        'rgba(80, 180, 255,',     // cyan
        'rgba(200, 200, 255,',    // light
      ]
    };

    this.init();
    this.bindEvents();
    this.animate();
  }

  getParticleCount() {
    const width = window.innerWidth;
    if (width < 768) return 40;
    if (width < 1200) return 70;
    return 100;
  }

  init() {
    this.resize();
    this.particles = [];
    for (let i = 0; i < this.config.particleCount; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle() {
    const color = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
    return {
      x: Math.random() * this.canvas.width / this.dpr,
      y: Math.random() * this.canvas.height / this.dpr,
      vx: (Math.random() - 0.5) * this.config.baseSpeed,
      vy: (Math.random() - 0.5) * this.config.baseSpeed,
      size: this.config.particleMinSize + Math.random() * (this.config.particleMaxSize - this.config.particleMinSize),
      color: color,
      opacity: 0.3 + Math.random() * this.config.particleOpacity,
      pulseSpeed: 0.005 + Math.random() * 0.01,
      pulsePhase: Math.random() * Math.PI * 2,
    };
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * this.dpr;
    this.canvas.height = rect.height * this.dpr;
    this.ctx.scale(this.dpr, this.dpr);
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.config.particleCount = this.getParticleCount();
      while (this.particles.length < this.config.particleCount) {
        this.particles.push(this.createParticle());
      }
      while (this.particles.length > this.config.particleCount) {
        this.particles.pop();
      }
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });
  }

  drawParticle(p, time) {
    const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.3 + 0.7;
    const size = p.size * pulse;
    const opacity = p.opacity * pulse;

    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    this.ctx.fillStyle = p.color + opacity + ')';
    this.ctx.fill();
  }

  drawConnections() {
    const maxDist = this.config.maxDistance;
    
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDist) {
          const opacity = (1 - distance / maxDist) * this.config.lineOpacity;
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(120, 140, 255, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  updateParticle(p) {
    const w = this.canvas.width / this.dpr;
    const h = this.canvas.height / this.dpr;

    // Mouse repulsion
    const dx = p.x - this.mouse.x;
    const dy = p.y - this.mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < this.config.mouseRadius && dist > 0) {
      const force = (this.config.mouseRadius - dist) / this.config.mouseRadius;
      const angle = Math.atan2(dy, dx);
      p.vx += Math.cos(angle) * force * 0.02;
      p.vy += Math.sin(angle) * force * 0.02;
    }

    // Apply velocity with friction
    p.vx *= 0.99;
    p.vy *= 0.99;
    
    p.x += p.vx;
    p.y += p.vy;

    // Wrap around edges
    if (p.x < -10) p.x = w + 10;
    if (p.x > w + 10) p.x = -10;
    if (p.y < -10) p.y = h + 10;
    if (p.y > h + 10) p.y = -10;
  }

  animate() {
    const time = Date.now();
    const w = this.canvas.width / this.dpr;
    const h = this.canvas.height / this.dpr;

    this.ctx.clearRect(0, 0, w, h);

    // Update and draw particles
    for (const p of this.particles) {
      this.updateParticle(p);
      this.drawParticle(p, time);
    }

    // Draw connections
    this.drawConnections();

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
}

// Export for use
window.ParticleBackground = ParticleBackground;
