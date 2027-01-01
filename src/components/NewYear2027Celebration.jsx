import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X, Calendar, CreditCard, Phone, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const STORAGE_KEY = 'cns_ny_2027_notice_seen';

const isJanFirst2027Colombo = () => {
    try {
        const colomboDate = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Colombo',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }).format(new Date());
        return colomboDate === '2027-01-01';
    } catch {
        const now = new Date();
        return now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 1;
    }
};

/**
 * Displays live Canvas fireworks and the 2027 Special Notice ONLY on
 * January 1, 2027 (Asia/Colombo) during a user's first visit/login.
 */
const NewYear2027Celebration = () => {
    const canvasRef = useRef(null);
    const { currentUser, loadingAuth } = useAuth();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (loadingAuth) return undefined;
        if (window.location.hash.includes('/admin')) return undefined;

        const evaluateVisibility = () => {
            if (!isJanFirst2027Colombo()) {
                setVisible(false);
                return;
            }
            try {
                const userKey = currentUser?.uid ? `${STORAGE_KEY}_${currentUser.uid}` : STORAGE_KEY;
                const alreadySeen =
                    localStorage.getItem(userKey) === '1' ||
                    localStorage.getItem(STORAGE_KEY) === '1';
                if (!alreadySeen) {
                    setVisible(true);
                }
            } catch {
                setVisible(true);
            }
        };

        evaluateVisibility();
        const interval = setInterval(evaluateVisibility, 15000);
        return () => clearInterval(interval);
    }, [currentUser, loadingAuth]);

    // Canvas Fireworks Engine
    useEffect(() => {
        if (!visible) return undefined;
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
            const count = 56;
            for (let i = 0; i < count; i += 1) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
                const speed = 90 + Math.random() * 210;
                sparks.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    decay: 0.65 + Math.random() * 0.55,
                    radius: 1.5 + Math.random() * 2.1,
                    color,
                });
            }
        };

        const launchRocket = () => {
            rockets.push({
                x: width * (0.12 + Math.random() * 0.76),
                y: height + 10,
                vx: (Math.random() - 0.5) * 70,
                vy: -(420 + Math.random() * 220),
                targetY: height * (0.14 + Math.random() * 0.34),
                color: palette[Math.floor(Math.random() * palette.length)],
            });
        };

        // Initial celebratory volley
        launchRocket();
        launchRocket();

        let spawnCooldown = 0.45;
        let last = performance.now();

        const tick = (now) => {
            if (document.hidden) {
                last = now;
                rafId = requestAnimationFrame(tick);
                return;
            }
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;

            ctx.fillStyle = 'rgba(4, 7, 12, 0.22)';
            ctx.fillRect(0, 0, width, height);

            spawnCooldown -= dt;
            if (spawnCooldown <= 0) {
                launchRocket();
                spawnCooldown = 0.45 + Math.random() * 0.55;
            }

            for (let i = rockets.length - 1; i >= 0; i -= 1) {
                const r = rockets[i];
                r.x += r.vx * dt;
                r.y += r.vy * dt;
                r.vy += 120 * dt;

                ctx.fillStyle = r.color;
                ctx.beginPath();
                ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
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
                s.vy += 165 * dt; // gravity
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

            rafId = requestAnimationFrame(tick);
        };

        window.addEventListener('resize', resize);
        rafId = requestAnimationFrame(tick);

        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, [visible]);

    const handleDismiss = (scrollToId = null) => {
        try {
            localStorage.setItem(STORAGE_KEY, '1');
            if (currentUser?.uid) {
                localStorage.setItem(`${STORAGE_KEY}_${currentUser.uid}`, '1');
            }
        } catch {
            // ignore storage errors
        }
        setVisible(false);
        if (scrollToId) {
            setTimeout(() => {
                document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth' });
            }, 150);
        }
    };

    if (!visible) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ny-2027-title"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 19500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.25rem',
                background: 'rgba(4, 7, 12, 0.72)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
            }}
        >
            {/* Live Fireworks Canvas */}
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                style={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {/* Special Jan 1, 2027 Notice Card */}
            <div
                className="glass-panel"
                style={{
                    position: 'relative',
                    zIndex: 2,
                    maxWidth: '580px',
                    width: '100%',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                    border: '1.5px solid rgba(251, 202, 63, 0.5)',
                    background: 'linear-gradient(155deg, rgba(12, 20, 28, 0.92), rgba(18, 12, 24, 0.94))',
                    boxShadow: '0 28px 80px rgba(0, 0, 0, 0.75), 0 0 42px rgba(251, 202, 63, 0.2)',
                }}
            >
                <button
                    type="button"
                    aria-label="Close New Year notice"
                    onClick={() => handleDismiss()}
                    style={{
                        position: 'absolute',
                        top: '14px',
                        right: '14px',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.16)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <X size={18} />
                </button>

                <div style={{ textAlign: 'center', marginBottom: '1.4rem' }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '5px 14px',
                            borderRadius: '999px',
                            background: 'rgba(251, 202, 63, 0.14)',
                            border: '1px solid rgba(251, 202, 63, 0.45)',
                            color: '#FBCA3F',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            marginBottom: '0.85rem',
                        }}
                    >
                        <Sparkles size={14} />
                        January 1, 2027 • Special Notice
                    </div>

                    <h2
                        id="ny-2027-title"
                        className="text-gradient"
                        style={{ fontSize: 'clamp(1.75rem, 4.5vw, 2.35rem)', marginBottom: '0.45rem' }}
                    >
                        Happy New Year 2027!
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.94rem', lineHeight: 1.55 }}>
                        Wishing all players and families a healthy, joyful, and victorious year ahead from{' '}
                        <strong>C &amp; S Badminton Complex (PVT) Ltd, Galle</strong>.
                    </p>
                </div>

                {/* 2027 Official Updates Summary */}
                <div
                    style={{
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(120, 220, 202, 0.25)',
                        borderRadius: '16px',
                        padding: '1.15rem 1.25rem',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-teal)', fontWeight: 700, fontSize: '0.9rem' }}>
                        <Calendar size={16} />
                        <span>Effective Today — January 1, 2027</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#fff' }}>
                        <CheckCircle2 size={16} color="#2ecc71" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>
                            <strong>Court Hourly Fee:</strong> Standard rate updated to{' '}
                            <strong style={{ color: 'var(--brand-yellow)' }}>LKR 1,000 / Hour</strong>.
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem', color: '#fff' }}>
                        <CreditCard size={16} color="var(--brand-teal)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <div>
                            <strong>New 2027 Monthly Memberships (PayHere Online):</strong>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0 0', display: 'flex', flexDirection: 'column', gap: '4px', color: 'rgba(255,255,255,0.82)', fontSize: '0.84rem' }}>
                                <li>• <strong>Silver</strong>: 2 Days/wk (16 hrs/mo) — Rs. 900/hr — <strong>Rs. 14,400/mo</strong></li>
                                <li>• <strong>Gold</strong>: 3 Days/wk (24 hrs/mo) — Rs. 850/hr — <strong>Rs. 20,400/mo</strong></li>
                                <li>• <strong>Platinum</strong>: 4 Days/wk (32 hrs/mo) — Rs. 800/hr — <strong>Rs. 25,600/mo</strong></li>
                            </ul>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)' }}>
                        <Phone size={15} color="#FBCA3F" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>
                            After paying for a membership via PayHere, call management on{' '}
                            <strong style={{ color: '#fff' }}>+94 77 798 3264</strong> to finalize your playing dates.
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                    <button
                        type="button"
                        onClick={() => handleDismiss()}
                        className="btn-gradient"
                        style={{
                            padding: '0.85rem 1.75rem',
                            borderRadius: '999px',
                            fontWeight: 800,
                            fontSize: '0.92rem',
                        }}
                    >
                        Continue to Site
                    </button>
                    <button
                        type="button"
                        onClick={() => handleDismiss('memberships')}
                        style={{
                            padding: '0.85rem 1.5rem',
                            borderRadius: '999px',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            color: 'var(--brand-teal)',
                            background: 'rgba(120, 220, 202, 0.1)',
                            border: '1px solid rgba(120, 220, 202, 0.45)',
                        }}
                    >
                        View Monthly Plans
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewYear2027Celebration;
