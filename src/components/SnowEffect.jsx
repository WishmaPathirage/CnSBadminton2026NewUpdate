import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const MAX_DPR = 2;

/**
 * Generates a single snowflake particle across 3 depth layers
 * for realistic parallax speed, size, opacity, and sway.
 */
function createSnowflake(width, height, randomY = false) {
    const layerRoll = Math.random();
    // 0: far background, 1: midground, 2: soft foreground bokeh
    const layer = layerRoll < 0.55 ? 0 : layerRoll < 0.88 ? 1 : 2;

    const radiusByLayer = [
        0.8 + Math.random() * 1.1,
        1.8 + Math.random() * 1.5,
        3.2 + Math.random() * 2.2,
    ];
    const speedByLayer = [
        18 + Math.random() * 16,
        34 + Math.random() * 22,
        52 + Math.random() * 28,
    ];
    const opacityByLayer = [
        0.25 + Math.random() * 0.25,
        0.48 + Math.random() * 0.3,
        0.55 + Math.random() * 0.3,
    ];

    // Occasional icy-teal shimmer to subtly harmonize with brand palette
    const isIcyAccent = Math.random() < 0.12;

    return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius: radiusByLayer[layer],
        speedY: speedByLayer[layer],
        opacity: opacityByLayer[layer],
        swayAmplitude: (0.4 + Math.random() * 1.1) * (layer + 0.8),
        swayFrequency: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        vxOffset: 0,
        layer,
        color: isIcyAccent ? '210, 248, 242' : '255, 255, 255',
    };
}

function getTargetFlakeCount(viewportWidth) {
    if (viewportWidth < 640) return 55;
    if (viewportWidth < 1024) return 85;
    return 120;
}

const SnowEffect = () => {
    const canvasRef = useRef(null);
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');

    useEffect(() => {
        if (isAdminRoute) return undefined;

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
        let windTime = 0;

        const pointer = {
            x: -9999,
            y: -9999,
            vx: 0,
            active: false,
        };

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

        resizeCanvas();

        let flakes = Array.from({ length: getTargetFlakeCount(width) }, () =>
            createSnowflake(width, height, true)
        );

        const handleResize = () => {
            const prevWidth = width;
            resizeCanvas();
            const targetCount = getTargetFlakeCount(width);

            if (flakes.length < targetCount) {
                const extra = targetCount - flakes.length;
                for (let i = 0; i < extra; i += 1) {
                    flakes.push(createSnowflake(width, height, true));
                }
            } else if (flakes.length > targetCount) {
                flakes = flakes.slice(0, targetCount);
            }

            if (prevWidth > 0) {
                const scaleX = width / prevWidth;
                for (const flake of flakes) {
                    flake.x *= scaleX;
                }
            }
        };

        const handlePointerMove = (event) => {
            if (pointer.active) {
                pointer.vx = Math.max(-18, Math.min(18, (event.clientX - pointer.x) * 0.35));
            }
            pointer.x = event.clientX;
            pointer.y = event.clientY;
            pointer.active = true;
        };

        const handlePointerLeave = () => {
            pointer.active = false;
            pointer.vx = 0;
        };

        const drawFlake = (flake) => {
            if (flake.layer === 2) {
                const gradient = ctx.createRadialGradient(
                    flake.x,
                    flake.y,
                    0,
                    flake.x,
                    flake.y,
                    flake.radius * 1.9
                );
                gradient.addColorStop(0, `rgba(${flake.color}, ${flake.opacity})`);
                gradient.addColorStop(0.55, `rgba(${flake.color}, ${flake.opacity * 0.45})`);
                gradient.addColorStop(1, `rgba(${flake.color}, 0)`);
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius * 1.9, 0, Math.PI * 2);
                ctx.fill();
                return;
            }

            ctx.fillStyle = `rgba(${flake.color}, ${flake.opacity})`;
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fill();
        };

        const renderFrame = (now) => {
            if (document.hidden) {
                animationFrameId = null;
                return;
            }

            // Cap delta time so tab switches or frame stalls do not jump flakes
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            windTime += dt;

            // Gentle oscillating ambient wind
            const globalWind = Math.sin(windTime * 0.25) * 10 + Math.cos(windTime * 0.11) * 5;
            pointer.vx *= 0.92;

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < flakes.length; i += 1) {
                const flake = flakes[i];
                const sway =
                    Math.sin(windTime * flake.swayFrequency + flake.phase) * flake.swayAmplitude * 18;

                // Subtle interactive breeze near the pointer
                if (pointer.active) {
                    const dx = flake.x - pointer.x;
                    const dy = flake.y - pointer.y;
                    const distSq = dx * dx + dy * dy;
                    const influenceRadius = 110;
                    if (distSq < influenceRadius * influenceRadius && distSq > 1) {
                        const dist = Math.sqrt(distSq);
                        const falloff = 1 - dist / influenceRadius;
                        flake.vxOffset += ((dx / dist) * 28 + pointer.vx * 3) * falloff * dt;
                    }
                }

                flake.vxOffset *= 0.96;

                flake.y += flake.speedY * dt;
                flake.x += (globalWind * (0.45 + flake.layer * 0.25) + sway) * dt + flake.vxOffset;

                // Wrap horizontally
                if (flake.x > width + 16) {
                    flake.x = -16;
                } else if (flake.x < -16) {
                    flake.x = width + 16;
                }

                // Respawn at top when reaching bottom
                if (flake.y > height + 16) {
                    flakes[i] = createSnowflake(width, height, false);
                }

                drawFlake(flake);
            }

            animationFrameId = requestAnimationFrame(renderFrame);
        };

        const handleVisibilityChange = () => {
            if (!document.hidden && animationFrameId === null) {
                lastTime = performance.now();
                animationFrameId = requestAnimationFrame(renderFrame);
            }
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', handlePointerLeave);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        animationFrameId = requestAnimationFrame(renderFrame);

        return () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
            }
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('pointermove', handlePointerMove);
            document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [isAdminRoute]);

    if (isAdminRoute) {
        return null;
    }

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 1500,
            }}
        />
    );
};

export default SnowEffect;
