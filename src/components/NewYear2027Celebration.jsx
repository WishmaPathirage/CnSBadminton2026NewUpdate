import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Runs through the end of the opening weekend: Mon, Jan 4, 2027 00:00 AM (Asia/Colombo, UTC+05:30)
const FIREWORKS_END_MS = Date.parse('2027-01-04T00:00:00+05:30');

const isFireworksWindowActive = () => Date.now() < FIREWORKS_END_MS;

/**
 * Displays non-blocking, transparent Canvas fireworks across the site until
 * Monday, January 4, 2027 at 00:00 AM (Asia/Colombo), without any startup notice modal.
 */
const NewYear2027Celebration = () => {
    const canvasRef = useRef(null);
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const [active, setActive] = useState(() => isFireworksWindowActive());

    useEffect(() => {
        const updateStatus = () => {
            setActive(!isAdminRoute && isFireworksWindowActive());
        };

        updateStatus();
        const interval = setInterval(updateStatus, 15000);
        return () => clearInterval(interval);
    }, [isAdminRoute]);

    // Transparent Canvas Fireworks Engine
    useEffect(() => {
        if (!active) return undefined;
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return undefined;

        let width = window.innerWidth;
        let height = window.innerHeight;
        let rafId = null;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();

        const palette = ['#FBCA3F', '#78DCCA', '#E94E8F', '#FFFFFF', '#60A5FA', '#FDE68A'];
        const rockets = [];
        const sparks = [];

        const explode = (x, y, color) => {
            const count = 44;
            for (let i = 0; i < count; i += 1) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
                const speed = 80 + Math.random() * 190;
                sparks.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 0.9,
                    decay: 0.7 + Math.random() * 0.55,
                    radius: 1.4 + Math.random() * 1.9,
                    color,
                });
            }
        };

        const launchRocket = () => {
            rockets.push({
                x: width * (0.1 + Math.random() * 0.8),
                y: height + 10,
                vx: (Math.random() - 0.5) * 65,
                vy: -(410 + Math.random() * 210),
                targetY: height * (0.12 + Math.random() * 0.36),
                color: palette[Math.floor(Math.random() * palette.length)],
            });
        };

        // Initial celebratory volley
        launchRocket();
        launchRocket();

        let spawnCooldown = 0.75;
        let last = performance.now();

        const tick = (now) => {
            if (document.hidden) {
                last = now;
                rafId = requestAnimationFrame(tick);
                return;
            }
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;

            // Fade existing trails to transparent without darkening page content
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
            ctx.fillRect(0, 0, width, height);
            ctx.globalCompositeOperation = 'lighter';

            spawnCooldown -= dt;
            if (spawnCooldown <= 0) {
                launchRocket();
                spawnCooldown = 0.7 + Math.random() * 0.95;
            }

            for (let i = rockets.length - 1; i >= 0; i -= 1) {
                const r = rockets[i];
                r.x += r.vx * dt;
                r.y += r.vy * dt;
                r.vy += 120 * dt;

                ctx.fillStyle = r.color;
                ctx.beginPath();
                ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
                ctx.fill();

                if (r.y <= r.targetY || r.vy >= -40) {
                    explode(r.x, r.y, r.color);
                    rockets.splice(i, 1);
                }
            }

            for (let i = sparks.length - 1; i >= 0; i -= 1) {
                const s = sparks[i];
                s.x += s.vx * dt;
                s.y += s.vy * dt;
                s.vy += 165 * dt;
                s.vx *= 0.985;
                s.alpha -= s.decay * dt;

                if (s.alpha <= 0) {
                    sparks.splice(i, 1);
                    continue;
                }

                ctx.globalAlpha = Math.max(0, s.alpha);
                ctx.fillStyle = s.color;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = 'source-over';

            rafId = requestAnimationFrame(tick);
        };

        window.addEventListener('resize', resize);
        rafId = requestAnimationFrame(tick);

        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, [active]);

    if (!active) return null;

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                pointerEvents: 'none',
                zIndex: 9998,
            }}
        />
    );
};

export default NewYear2027Celebration;
