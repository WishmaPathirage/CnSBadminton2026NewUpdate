import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const MotionBar = motion.div;
const MotionBtn = motion.button;

const CHAPTERS = [
    { id: 'home', label: '01 Home' },
    { id: 'booking', label: '02 Book' },
    { id: 'memberships', label: '03 Tiers' },
    { id: 'services', label: '04 Services' },
    { id: 'stringing', label: '05 Stringing' },
    { id: 'events', label: '06 Events' },
    { id: 'reviews', label: '07 Reviews' },
    { id: 'contact', label: '08 Visit' },
];

/**
 * 2027 Spatial & Afterlife-Inspired Atmospheric Chrome:
 * - Precision top scroll-progress bar
 * - Subtle 3D parallax floating dust/energy motes
 * - Interactive WebAudio ambient soundscape toggle (Sound On / Off)
 * - Editorial Chapter Rail on desktop
 * - Floating zoom-in Back-to-Top pill
 */
const ModernUIEffects = () => {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const isLandingPage = location.pathname === '/';
    const shouldReduceMotion = useReducedMotion();

    const particlesCanvasRef = useRef(null);
    const audioCtxRef = useRef(null);
    const gainNodeRef = useRef(null);

    const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
    const [showAurora, setShowAurora] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [activeChapter, setActiveChapter] = useState('home');
    const [soundEnabled, setSoundEnabled] = useState(false);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 28,
        restDelta: 0.001,
    });

    // Subtle atmospheric floating dust / energy motes
    useEffect(() => {
        if (isAdminRoute || shouldReduceMotion) return undefined;
        const canvas = particlesCanvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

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

        const count = width < 768 ? 22 : 42;
        const motes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.8 + Math.random() * 1.9,
            vx: (Math.random() - 0.5) * 14,
            vy: -8 - Math.random() * 14,
            alpha: 0.14 + Math.random() * 0.28,
            hue: Math.random() < 0.65 ? '120, 220, 202' : '251, 202, 63',
            phase: Math.random() * Math.PI * 2,
        }));

        let last = performance.now();
        const draw = (now) => {
            if (document.hidden) {
                rafId = null;
                return;
            }
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < motes.length; i += 1) {
                const m = motes[i];
                m.phase += dt * 1.2;
                m.x += (m.vx + Math.sin(m.phase) * 8) * dt;
                m.y += m.vy * dt;

                if (m.y < -12) {
                    m.y = height + 12;
                    m.x = Math.random() * width;
                }
                if (m.x > width + 12) m.x = -12;
                if (m.x < -12) m.x = width + 12;

                const pulse = m.alpha * (0.7 + 0.3 * Math.sin(m.phase * 1.6));
                ctx.fillStyle = `rgba(${m.hue}, ${pulse})`;
                ctx.beginPath();
                ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
                ctx.fill();
            }

            rafId = requestAnimationFrame(draw);
        };

        const onVis = () => {
            if (!document.hidden && rafId === null) {
                last = performance.now();
                rafId = requestAnimationFrame(draw);
            }
        };

        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', onVis);
        rafId = requestAnimationFrame(draw);

        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            document.removeEventListener('visibilitychange', onVis);
        };
    }, [isAdminRoute, shouldReduceMotion]);

    // Synthesized ambient soundscape toggle
    const toggleSound = async () => {
        if (!soundEnabled) {
            try {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return;

                if (!audioCtxRef.current) {
                    const ctx = new AudioContextClass();
                    const master = ctx.createGain();
                    master.gain.value = 0.001;
                    master.connect(ctx.destination);

                    const filter = ctx.createBiquadFilter();
                    filter.type = 'lowpass';
                    filter.frequency.value = 340;
                    filter.connect(master);

                    const osc1 = ctx.createOscillator();
                    osc1.type = 'sine';
                    osc1.frequency.value = 73.42;

                    const osc2 = ctx.createOscillator();
                    osc2.type = 'triangle';
                    osc2.frequency.value = 110.0;

                    const subGain = ctx.createGain();
                    subGain.gain.value = 0.35;
                    osc2.connect(subGain);
                    osc1.connect(filter);
                    subGain.connect(filter);

                    osc1.start();
                    osc2.start();

                    audioCtxRef.current = ctx;
                    gainNodeRef.current = master;
                }

                if (audioCtxRef.current.state === 'suspended') {
                    await audioCtxRef.current.resume();
                }

                const now = audioCtxRef.current.currentTime;
                gainNodeRef.current.gain.cancelScheduledValues(now);
                gainNodeRef.current.gain.linearRampToValueAtTime(0.055, now + 0.6);
                setSoundEnabled(true);
            } catch {
                // Ignore audio errors
            }
        } else if (audioCtxRef.current && gainNodeRef.current) {
            const now = audioCtxRef.current.currentTime;
            gainNodeRef.current.gain.cancelScheduledValues(now);
            gainNodeRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.4);
            setSoundEnabled(false);
        }
    };

    useEffect(() => {
        return () => {
            if (audioCtxRef.current) {
                audioCtxRef.current.close().catch(() => {});
            }
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 420);

            if (!isLandingPage) return;
            const probeY = window.innerHeight * 0.4;
            for (let i = CHAPTERS.length - 1; i >= 0; i -= 1) {
                const el = document.getElementById(CHAPTERS[i].id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= probeY) {
                        setActiveChapter(CHAPTERS[i].id);
                        break;
                    }
                }
            }
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isLandingPage]);

    useEffect(() => {
        if (isAdminRoute || shouldReduceMotion) return undefined;
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouch) return undefined;

        const handlePointerMove = (event) => {
            setMousePos({ x: event.clientX, y: event.clientY });
            setShowAurora(true);
        };

        const handleLeave = () => setShowAurora(false);

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.documentElement.addEventListener('mouseleave', handleLeave);

        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            document.documentElement.removeEventListener('mouseleave', handleLeave);
        };
    }, [isAdminRoute, shouldReduceMotion]);

    if (isAdminRoute) return null;

    return (
        <>
            {/* Atmospheric Floating Energy Motes */}
            {!shouldReduceMotion && (
                <canvas
                    ref={particlesCanvasRef}
                    aria-hidden="true"
                    style={{
                        position: 'fixed',
                        inset: 0,
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />
            )}

            {/* Precision top scroll-progress bar */}
            <MotionBar
                aria-hidden="true"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, var(--brand-teal), var(--brand-pink), var(--brand-yellow))',
                    transformOrigin: '0%',
                    scaleX,
                    zIndex: 9990,
                    pointerEvents: 'none',
                    boxShadow: '0 0 12px rgba(120, 220, 202, 0.55)',
                }}
            />

            {/* Editorial Chapter Rail (Desktop Landing Page) */}
            {isLandingPage && (
                <nav aria-label="Page chapters" className="chapter-rail">
                    {CHAPTERS.map((chapter) => {
                        const isActive = activeChapter === chapter.id;
                        return (
                            <button
                                key={chapter.id}
                                type="button"
                                className={`chapter-dot-btn ${isActive ? 'is-active' : ''}`}
                                onClick={() => {
                                    if (chapter.id === 'home') {
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    } else {
                                        document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                                aria-label={chapter.label}
                            >
                                <span className="chapter-label">{chapter.label}</span>
                                <span className="chapter-dot" />
                            </button>
                        );
                    })}
                </nav>
            )}

            {/* Interactive Atmospheric Sound Toggle (bottom-left pill) */}
            <MotionBtn
                type="button"
                onClick={toggleSound}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={soundEnabled ? 'Mute ambient audio' : 'Play ambient audio'}
                style={{
                    position: 'fixed',
                    bottom: '24px',
                    left: '24px',
                    zIndex: 2500,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 14px',
                    borderRadius: '999px',
                    background: 'rgba(10, 15, 22, 0.78)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    border: soundEnabled
                        ? '1px solid rgba(120, 220, 202, 0.5)'
                        : '1px solid rgba(255, 255, 255, 0.14)',
                    color: soundEnabled ? 'var(--brand-teal)' : 'rgba(255, 255, 255, 0.75)',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)',
                }}
            >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
                {soundEnabled && (
                    <span className="eq-bars" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </span>
                )}
            </MotionBtn>

            {/* Subtle desktop aurora ambient glow */}
            {showAurora && !shouldReduceMotion && (
                <div
                    aria-hidden="true"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '440px',
                        height: '440px',
                        borderRadius: '50%',
                        pointerEvents: 'none',
                        zIndex: 0,
                        transform: `translate3d(${mousePos.x - 220}px, ${mousePos.y - 220}px, 0)`,
                        background: 'radial-gradient(circle, rgba(120, 220, 202, 0.08) 0%, rgba(233, 78, 143, 0.04) 45%, transparent 72%)',
                        filter: 'blur(28px)',
                        transition: 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                />
            )}

            {/* Floating Back-to-Top zoom pill */}
            <AnimatePresence>
                {showBackToTop && (
                    <MotionBtn
                        type="button"
                        aria-label="Scroll back to top"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        initial={{ opacity: 0, scale: 0.65, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.65, y: 16 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        style={{
                            position: 'fixed',
                            bottom: '24px',
                            right: '24px',
                            zIndex: 2500,
                            width: '46px',
                            height: '46px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(12, 18, 24, 0.78)',
                            backdropFilter: 'blur(18px)',
                            WebkitBackdropFilter: 'blur(18px)',
                            border: '1px solid rgba(120, 220, 202, 0.4)',
                            color: 'var(--brand-teal)',
                            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px rgba(120, 220, 202, 0.18)',
                        }}
                    >
                        <ArrowUp size={20} />
                    </MotionBtn>
                )}
            </AnimatePresence>

            <style>{`
                .chapter-rail {
                    position: fixed;
                    right: 18px;
                    top: 50%;
                    transform: translateY(-50%);
                    z-index: 1900;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    gap: 10px;
                    padding: 10px 8px;
                    border-radius: 999px;
                    background: rgba(8, 12, 18, 0.45);
                    backdrop-filter: blur(14px);
                    -webkit-backdrop-filter: blur(14px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                }

                .chapter-dot-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: transparent;
                    padding: 3px 4px;
                    cursor: pointer;
                }

                .chapter-label {
                    font-size: 0.68rem;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: rgba(255, 255, 255, 0.85);
                    opacity: 0;
                    transform: translateX(6px);
                    transition: opacity 0.2s ease, transform 0.2s ease;
                    pointer-events: none;
                    white-space: nowrap;
                }

                .chapter-dot-btn:hover .chapter-label,
                .chapter-dot-btn.is-active .chapter-label {
                    opacity: 1;
                    transform: translateX(0);
                }

                .chapter-dot-btn:not(.is-active) .chapter-label {
                    display: none;
                }

                .chapter-dot-btn:hover .chapter-label {
                    display: inline-block;
                }

                .chapter-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.3);
                    transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
                }

                .chapter-dot-btn.is-active .chapter-dot {
                    width: 10px;
                    height: 18px;
                    background: var(--brand-teal);
                    box-shadow: 0 0 12px rgba(120, 220, 202, 0.75);
                }

                .chapter-dot-btn:hover .chapter-dot {
                    background: var(--brand-yellow);
                    transform: scale(1.25);
                }

                .eq-bars {
                    display: inline-flex;
                    align-items: flex-end;
                    gap: 2px;
                    height: 12px;
                }

                .eq-bars i {
                    display: block;
                    width: 2.5px;
                    background: var(--brand-teal);
                    border-radius: 2px;
                    animation: eqBounce 0.8s ease-in-out infinite alternate;
                }

                .eq-bars i:nth-child(2) { animation-delay: 0.2s; }
                .eq-bars i:nth-child(3) { animation-delay: 0.4s; }

                @keyframes eqBounce {
                    0% { height: 4px; }
                    100% { height: 12px; }
                }

                @media (max-width: 1024px) {
                    .chapter-rail {
                        display: none;
                    }
                }
            `}</style>
        </>
    );
};

export default ModernUIEffects;
