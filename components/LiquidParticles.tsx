
import React, { useRef, useEffect } from 'react';

const LiquidParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let celestialBodies: CelestialBody[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class CelestialBody {
      x: number;
      y: number;
      size: number;
      color: string;
      glowColor: string;
      vx: number;
      vy: number;
      type: 'sun' | 'planet';

      constructor(type: 'sun' | 'planet') {
        this.type = type;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        
        if (type === 'sun') {
          this.size = Math.random() * 80 + 200;
          this.color = 'rgba(255, 200, 80, 0.05)';
          this.glowColor = 'rgba(255, 180, 20, 0.1)';
        } else {
          this.size = Math.random() * 80 + 40;
          const planetColors = [
            'rgba(34, 211, 238, 0.04)', // Soft Cyan
            'rgba(192, 132, 252, 0.04)', // Soft Purple
            'rgba(56, 189, 248, 0.03)',  // Soft Blue
            'rgba(255, 255, 255, 0.02)'  // Faint White
          ];
          this.color = planetColors[Math.floor(Math.random() * planetColors.length)];
          this.glowColor = this.color.replace('0.0', '0.08');
        }
        
        this.vx = (Math.random() - 0.5) * 0.1;
        this.vy = (Math.random() - 0.5) * 0.1;
      }

      draw() {
        if (!ctx) return;
        const dx = mouse.current.x - this.x;
        const dy = mouse.current.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const interactionRange = 400;
        
        let currentOpacity = 1;
        if (dist < interactionRange) {
           currentOpacity = 1 + (1 - dist / interactionRange) * 0.4;
        }

        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, this.type === 'sun' && dist < 250 ? this.glowColor : this.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.save();
        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        const dx = mouse.current.x - this.x;
        const dy = mouse.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 500) {
          const force = (500 - distance) / 50000;
          this.vx += dx * force * 0.02;
          this.vy += dy * force * 0.02;
        }

        this.vx *= 0.995;
        this.vy *= 0.995;

        if (this.x < -this.size) this.x = canvas.width + this.size;
        if (this.x > canvas.width + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = canvas.height + this.size;
        if (this.y > canvas.height + this.size) this.y = -this.size;
      }
    }

    class Particle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      baseColor: string;
      glowColor: string;
      color: string;
      shadowBlur: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.shadowBlur = 0;
        
        const colors = [
          { base: 'rgba(34, 211, 238, 0.4)', glow: 'rgba(34, 211, 238, 0.8)' }, // Dimmer Cyan
          { base: 'rgba(192, 132, 252, 0.3)', glow: 'rgba(192, 132, 252, 0.7)' }, // Dimmer Purple
          { base: 'rgba(255, 255, 255, 0.4)', glow: 'rgba(255, 255, 255, 0.8)' }, // Dimmer White
          { base: 'rgba(255, 220, 100, 0.3)', glow: 'rgba(255, 220, 100, 0.7)' }  // Dimmer Gold
        ];
        const pick = colors[Math.floor(Math.random() * colors.length)];
        this.baseColor = pick.base;
        this.glowColor = pick.glow;
        this.color = this.baseColor;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (this.shadowBlur > 0) {
          ctx.save();
          ctx.shadowBlur = this.shadowBlur;
          ctx.shadowColor = this.color;
          ctx.fillStyle = this.color;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fillStyle = this.color;
          ctx.fill();
        }
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;

        const dx = mouse.current.x - this.x;
        const dy = mouse.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance;
          const directionX = dx / distance;
          const directionY = dy / distance;
          
          this.x -= directionX * force * 4;
          this.y -= directionY * force * 4;
          
          this.color = this.glowColor;
          this.shadowBlur = 10 * force;
        } else {
          this.color = this.baseColor;
          this.shadowBlur = 0;
        }
      }
    }

    const initParticles = () => {
      particles = [];
      celestialBodies = [];
      
      // Significantly reduced particle density for better performance
      const count = Math.floor((canvas.width * canvas.height) / 10000);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
      
      celestialBodies.push(new CelestialBody('sun'));
      
      for (let i = 0; i < 8; i++) {
        celestialBodies.push(new CelestialBody('planet'));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Removed additive blending for a more muted and performant render
      celestialBodies.forEach(b => {
        b.update();
        b.draw();
      });
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ filter: 'blur(0.5px)' }}
    />
  );
};

export default LiquidParticles;
