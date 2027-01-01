import { useEffect, useRef } from 'react';
import { Phone, MessageCircle, Wrench, Sparkles, MapPin } from 'lucide-react';
import './MaintenanceNotice.css';

const PHONE_RAW = '+94777983264';
const PHONE_DISPLAY = '+94 77 798 3264';
const WHATSAPP_URL =
  'https://wa.me/94777983264?text=Hi%20C%20%26%20S%20Badminton%20Complex%2C%20I%27d%20like%20to%20inquire%20about%20a%20court%20booking.';

const MAX_DPR = 2;
const MAX_PARTICLES = 900;

const PALETTES = [
  ['#FBCA3F', '#FFE58F', '#FFF8DC', '#F59E0B'], // Gold & Champagne
  ['#78DCCA', '#A8F5E7', '#FFFFFF', '#2DD4BF'], // Brand Teal & Ice
  ['#E94E8F', '#FF85B8', '#FFD6E7', '#F43F5E'], // Brand Pink & Rose
  ['#FBCA3F', '#78DCCA', '#E94E8F', '#FFFFFF'], // Brand Tri-color Celebration
  ['#93C5FD', '#BAE6FD', '#FFFFFF', '#FDE68A'], // Midnight Silver & Sky
  ['#C084FC', '#F472B6', '#FDE047', '#FFFFFF'], // Festive Violet & Gold
];

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function pickPalette() {
  return PALETTES[Math.floor(Math.random() * PALETTES.length)];
}

const MaintenanceNotice = () => {
  const canvasRef = useRef(null);
  const launchRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      return undefined;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    let animationFrameId = null;
    let lastTime = performance.now();
    let launchTimer = 0.2;
    let nextLaunchDelay = 0.7;

    const rockets = [];
    const particles = [];

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (x, y, palette) => {
      const styleRoll = Math.random();
      const baseCount = width < 640 ? 52 : 82;

      const pushParticle = (p) => {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        particles.push(p);
      };

      // Central flash glow particle
      pushParticle({
        x,
        y,
        vx: 0,
        vy: 0,
        color: '#FFFFFF',
        size: width < 640 ? 22 : 30,
        alpha: 0.9,
        decay: 3.4,
        gravity: 0,
        drag: 0.9,
        twinkle: false,
        flash: true,
      });

      if (styleRoll < 0.22) {
        // Ring burst with inner sparkle core
        const ringCount = Math.floor(baseCount * 0.75);
        const speed = randomRange(150, 215);
        const ringColor = palette[0];
        const coreColor = palette[1] || '#FFFFFF';

        for (let i = 0; i < ringCount; i += 1) {
          const angle = (Math.PI * 2 * i) / ringCount + randomRange(-0.04, 0.04);
          const v = speed * randomRange(0.92, 1.06);
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * v,
            vy: Math.sin(angle) * v,
            color: i % 3 === 0 ? coreColor : ringColor,
            size: randomRange(1.8, 3.0),
            alpha: 1,
            decay: randomRange(0.55, 0.82),
            gravity: 55,
            drag: 0.965,
            twinkle: true,
          });
        }

        const innerCount = Math.floor(baseCount * 0.35);
        for (let i = 0; i < innerCount; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const v = randomRange(45, 115);
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * v,
            vy: Math.sin(angle) * v,
            color: palette[2] || '#FFFFFF',
            size: randomRange(1.3, 2.3),
            alpha: 1,
            decay: randomRange(0.75, 1.1),
            gravity: 48,
            drag: 0.955,
            twinkle: true,
          });
        }
      } else if (styleRoll < 0.45) {
        // Golden willow with long drooping trails
        const willowCount = Math.floor(baseCount * 0.85);
        const willowColor = Math.random() < 0.65 ? '#FBCA3F' : palette[0];
        for (let i = 0; i < willowCount; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const v = randomRange(65, 225);
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * v,
            vy: Math.sin(angle) * v,
            color: i % 4 === 0 ? '#FFF8DC' : willowColor,
            size: randomRange(1.4, 2.5),
            alpha: 1,
            decay: randomRange(0.38, 0.62),
            gravity: 95,
            drag: 0.962,
            twinkle: true,
          });
        }
      } else {
        // Classic chrysanthemum / peony multi-color burst
        const count = baseCount + Math.floor(Math.random() * 26);
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + randomRange(-0.08, 0.08);
          const layerSpeed = i % 2 === 0 ? randomRange(125, 250) : randomRange(65, 165);
          pushParticle({
            x,
            y,
            vx: Math.cos(angle) * layerSpeed,
            vy: Math.sin(angle) * layerSpeed,
            color: palette[i % palette.length],
            size: randomRange(1.6, 3.1),
            alpha: 1,
            decay: randomRange(0.52, 0.88),
            gravity: 68,
            drag: 0.964,
            twinkle: Math.random() < 0.6,
          });
        }
      }
    };

    const launchRocket = (targetX, targetY) => {
      const startX =
        typeof targetX === 'number'
          ? Math.max(40, Math.min(width - 40, targetX + randomRange(-55, 55)))
          : randomRange(width * 0.1, width * 0.9);
      const destX =
        typeof targetX === 'number'
          ? targetX
          : Math.max(40, Math.min(width - 40, startX + randomRange(-90, 90)));
      const destY =
        typeof targetY === 'number'
          ? Math.max(50, Math.min(height * 0.72, targetY))
          : randomRange(height * 0.12, height * 0.48);

      const flightTime = randomRange(0.68, 1.0);
      const gravity = 280;
      const vx = (destX - startX) / flightTime;
      const vy = (destY - (height + 16) - 0.5 * gravity * flightTime * flightTime) / flightTime;
      const palette = pickPalette();

      rockets.push({
        x: startX,
        y: height + 16,
        vx,
        vy,
        gravity,
        elapsed: 0,
        flightTime,
        color: palette[0],
        palette,
        trail: [],
      });
    };

    launchRef.current = launchRocket;
    resizeCanvas();

    // Opening celebratory salvo
    launchRocket(width * 0.22, height * 0.28);
    launchRocket(width * 0.78, height * 0.24);
    const introTimer = window.setTimeout(() => {
      launchRocket(width * 0.5, height * 0.18);
    }, 340);

    const renderFrame = (now) => {
      if (document.hidden) {
        animationFrameId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Softly erase previous frame while keeping background CSS sky visible
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(0.24, dt * 8.5)})`;
      ctx.fillRect(0, 0, width, height);

      // Additive blending for luminous fireworks glow
      ctx.globalCompositeOperation = 'lighter';

      launchTimer += dt;
      if (launchTimer >= nextLaunchDelay) {
        launchTimer = 0;
        nextLaunchDelay = randomRange(0.55, 1.35);
        launchRocket();
        if (Math.random() < 0.32) {
          launchRocket();
        }
      }

      // Update and draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.elapsed += dt;
        rocket.vy += rocket.gravity * dt;
        rocket.x += rocket.vx * dt;
        rocket.y += rocket.vy * dt;

        rocket.trail.push({ x: rocket.x, y: rocket.y });
        if (rocket.trail.length > 8) {
          rocket.trail.shift();
        }

        if (rocket.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(rocket.trail[0].x, rocket.trail[0].y);
          for (let t = 1; t < rocket.trail.length; t += 1) {
            ctx.lineTo(rocket.trail[t].x, rocket.trail[t].y);
          }
          ctx.strokeStyle = rocket.color;
          ctx.lineWidth = 2.4;
          ctx.globalAlpha = 0.72;
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (rocket.elapsed >= rocket.flightTime || rocket.vy >= -20) {
          spawnBurst(rocket.x, rocket.y, rocket.palette);
          rockets.splice(i, 1);
        }
      }

      // Update and draw burst sparks
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        if (p.flash) {
          p.alpha -= p.decay * dt;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.2);
          grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha * 0.75})`);
          grad.addColorStop(0.4, `rgba(251, 202, 63, ${p.alpha * 0.3})`);
          grad.addColorStop(1, 'rgba(251, 202, 63, 0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const dragFactor = Math.pow(p.drag, dt * 60);
        p.vx *= dragFactor;
        p.vy *= dragFactor;
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.02 || p.y > height + 20) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.62 + Math.random() * 0.38 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      animationFrameId = requestAnimationFrame(renderFrame);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && animationFrameId === null) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(introTimer);
      launchRef.current = null;
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleBackgroundClick = (event) => {
    if (event.target.closest('.maintenance-card')) return;
    if (launchRef.current) {
      launchRef.current(event.clientX, event.clientY);
    }
  };

  return (
    <div className="maintenance-wrapper" onClick={handleBackgroundClick}>
      <div className="maintenance-stars" aria-hidden="true" />
      <canvas ref={canvasRef} className="maintenance-canvas" aria-hidden="true" />

      <main className="maintenance-card" role="main" aria-labelledby="maintenance-heading">
        <div className="maintenance-logo-wrap">
          <img
            src="/logo-circle.png"
            alt="C & S Badminton Complex Logo"
            className="maintenance-logo"
          />
        </div>

        <div className="maintenance-badge">
          <Sparkles size={14} aria-hidden="true" />
          <span>Cheers to 2027</span>
          <Sparkles size={14} aria-hidden="true" />
        </div>

        <h1 id="maintenance-heading" className="maintenance-title">
          Happy New Year 2027!
        </h1>

        <p className="maintenance-subtitle">
          Wishing you a joyful, healthy, and smashing year ahead!
        </p>

        <div className="maintenance-status-pill">
          <span className="maintenance-status-dot" aria-hidden="true" />
          <Wrench size={14} aria-hidden="true" />
          <span>Site Under Temporary Maintenance</span>
        </div>

        <p className="maintenance-message">
          We are currently upgrading our website to serve you even better in 2027.
          We sincerely apologize for any inconvenience caused during this brief downtime
          — we&apos;ll be back online very soon!
        </p>

        <div className="maintenance-contact-box">
          <p className="maintenance-contact-label">
            For court bookings &amp; further information, please call or WhatsApp us:
          </p>
          <a href={`tel:${PHONE_RAW}`} className="maintenance-phone-link">
            {PHONE_DISPLAY}
          </a>

          <div className="maintenance-actions">
            <a href={`tel:${PHONE_RAW}`} className="maintenance-btn maintenance-btn-call">
              <Phone size={18} aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="maintenance-btn maintenance-btn-whatsapp"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        <div className="maintenance-footer">
          <div className="maintenance-location">
            <MapPin size={14} aria-hidden="true" />
            <span>C &amp; S Badminton Complex (PVT) Ltd • No:38/2 Godaduwa Rd, Galle</span>
          </div>
          <span className="maintenance-hint">Tap anywhere outside this card for more fireworks</span>
        </div>
      </main>
    </div>
  );
};

export default MaintenanceNotice;
