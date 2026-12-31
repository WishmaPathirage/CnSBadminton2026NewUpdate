import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const MotionOverlay = motion.div;
const MotionRing = motion.div;

/**
 * Ghostbusters Afterlife-inspired atmospheric preloader curtain:
 * displays a fast 0->100% boot sequence with glowing radar/court
 * geometry, then zooms cleanly out into the Hero experience.
 */
const CinematicPreloader = () => {
    const shouldReduceMotion = useReducedMotion();
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') return false;
        if (window.location.hash.includes('/admin')) return false;
        return !sessionStorage.getItem('cns_2027_preloader_seen');
    });
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!visible || shouldReduceMotion) return undefined;

        const start = performance.now();
        const duration = 1150;
        let rafId = null;

        const tick = (now) => {
            const elapsed = now - start;
            const ratio = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - ratio, 3);
            setProgress(Math.round(eased * 100));

            if (ratio < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                sessionStorage.setItem('cns_2027_preloader_seen', '1');
                setTimeout(() => setVisible(false), 180);
            }
        };

        rafId = requestAnimationFrame(tick);
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [visible, shouldReduceMotion]);

    const dismiss = () => {
        sessionStorage.setItem('cns_2027_preloader_seen', '1');
        setVisible(false);
    };

    return (
        <AnimatePresence>
            {visible && !shouldReduceMotion && (
                <MotionOverlay
                    initial={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.18 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 20000,
                        background: 'radial-gradient(circle at center, #0c141d 0%, #05070b 75%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem',
                        overflow: 'hidden',
                    }}
                >
                    <div style={{ position: 'relative', width: '150px', height: '150px', marginBottom: '2rem' }}>
                        <MotionRing
                            animate={{ rotate: 360 }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: '50%',
                                border: '1.5px dashed rgba(120, 220, 202, 0.45)',
                            }}
                        />
                        <MotionRing
                            animate={{ rotate: -360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                            style={{
                                position: 'absolute',
                                inset: '14px',
                                borderRadius: '50%',
                                border: '1px solid rgba(251, 202, 63, 0.35)',
                                borderTopColor: 'var(--brand-pink)',
                            }}
                        />
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: 900,
                                    fontSize: '1.75rem',
                                    letterSpacing: '-0.03em',
                                    color: '#ffffff',
                                }}
                            >
                                {String(progress).padStart(2, '0')}
                                <span style={{ fontSize: '0.85rem', color: 'var(--brand-teal)' }}>%</span>
                            </span>
                        </div>
                    </div>

                    <div
                        style={{
                            fontSize: '0.72rem',
                            letterSpacing: '0.26em',
                            textTransform: 'uppercase',
                            color: 'var(--brand-teal)',
                            fontWeight: 700,
                            marginBottom: '0.6rem',
                            textAlign: 'center',
                        }}
                    >
                        Initializing Complex // Galle 2027
                    </div>
                    <div
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.1rem, 3vw, 1.45rem)',
                            fontWeight: 800,
                            color: 'rgba(255, 255, 255, 0.92)',
                            letterSpacing: '0.06em',
                            textAlign: 'center',
                            marginBottom: '1.5rem',
                        }}
                    >
                        C &amp; S BADMINTON COMPLEX (PVT) LTD
                    </div>

                    <div
                        style={{
                            width: 'min(260px, 72vw)',
                            height: '2px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '999px',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                width: `${progress}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, var(--brand-teal), var(--brand-yellow), var(--brand-pink))',
                                transition: 'width 60ms linear',
                            }}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={dismiss}
                        style={{
                            marginTop: '2rem',
                            background: 'transparent',
                            border: '1px solid rgba(255, 255, 255, 0.16)',
                            color: 'rgba(255, 255, 255, 0.6)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.16em',
                            textTransform: 'uppercase',
                            padding: '6px 14px',
                            borderRadius: '999px',
                        }}
                    >
                        Skip Intro
                    </button>
                </MotionOverlay>
            )}
        </AnimatePresence>
    );
};

export default CinematicPreloader;
