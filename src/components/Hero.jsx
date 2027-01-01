import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import WeeklyBusyGraph from './WeeklyBusyGraph';
import SantaSleigh from './SantaSleigh';

const slideshowImages = [
    '/hero_slideshow/court1.jpg',
    '/hero_slideshow/court2.jpg',
    '/hero_slideshow/court3.jpg',
    '/hero_slideshow/court4.jpg'
];

const isChristmasDay2026 = () => {
    try {
        const colomboDate = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Colombo',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }).format(new Date());
        return colomboDate === '2026-12-25';
    } catch {
        const now = new Date();
        return now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 25;
    }
};

const Hero = () => {
    const heroTrackRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showChristmasSanta, setShowChristmasSanta] = useState(isChristmasDay2026);
    const [portalActive, setPortalActive] = useState(true);

    const { scrollYProgress } = useScroll({
        target: heroTrackRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.3,
    });

    // Plane 0: Deep court backdrop zooms continuously forward
    const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.35]);
    const bgBrightness = useTransform(smoothProgress, [0, 0.45, 1], [0.55, 0.85, 0.45]);

    // Plane 1: Foreground architectural court frame rushes past the camera lens
    const frameScale = useTransform(smoothProgress, [0, 0.45], [1, 3.4]);
    const frameOpacity = useTransform(smoothProgress, [0, 0.25, 0.44], [0.9, 0.65, 0]);

    // Plane 2: Monumental opening title portal zooms through the viewport
    const introScale = useTransform(smoothProgress, [0, 0.42], [1, 2.75]);
    const introOpacity = useTransform(smoothProgress, [0, 0.22, 0.4], [1, 0.7, 0]);
    const introY = useTransform(smoothProgress, [0, 0.42], [0, -30]);

    // Plane 3: Live Arena Command Hub (CTA + WeeklyBusyGraph) zooms in from depth and locks at 1:1
    const arenaScale = useTransform(smoothProgress, [0.22, 0.48, 0.86, 1], [0.68, 1, 1, 0.92]);
    const arenaOpacity = useTransform(smoothProgress, [0.24, 0.46, 0.88, 1], [0, 1, 1, 0.25]);
    const arenaY = useTransform(smoothProgress, [0.22, 0.48, 0.86, 1], [48, 0, 0, -28]);

    useEffect(() => {
        const unsubscribe = smoothProgress.on('change', (latest) => {
            setPortalActive(latest < 0.32);
        });
        return () => unsubscribe();
    }, [smoothProgress]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const dateTimer = setInterval(() => {
            setShowChristmasSanta(isChristmasDay2026());
        }, 60000);
        return () => clearInterval(dateTimer);
    }, []);

    const scrollIntoArena = () => {
        if (!heroTrackRef.current) return;
        const rect = heroTrackRef.current.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const scrollSpan = heroTrackRef.current.offsetHeight - window.innerHeight;
        window.scrollTo({
            top: trackTop + scrollSpan * 0.56,
            behavior: 'smooth',
        });
    };

    return (
        <section
            ref={heroTrackRef}
            id="home"
            className="hero-scroll-track"
            style={{
                position: 'relative',
                height: shouldReduceMotion ? '100vh' : '240vh',
                marginTop: 'var(--hero-margin-top, -115px)',
                boxSizing: 'border-box',
            }}
        >
            {/* Sticky 100vh Camera Stage */}
            <div
                className="hero-sticky-stage"
                style={{
                    position: shouldReduceMotion ? 'relative' : 'sticky',
                    top: 0,
                    height: '100vh',
                    minHeight: '640px',
                    width: '100%',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {/* Plane 0: Deep Background Court Slideshow */}
                <motion.div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 0,
                        scale: shouldReduceMotion ? 1 : bgScale,
                        opacity: shouldReduceMotion ? 0.75 : bgBrightness,
                        willChange: 'transform, opacity',
                    }}
                >
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0, scale: 1.08 }}
                            animate={{ opacity: 1, scale: 1.02 }}
                            exit={{ opacity: 0 }}
                            transition={{
                                opacity: { duration: 1.5, ease: 'easeInOut' },
                                scale: { duration: 6, ease: 'linear' },
                            }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: `url(${slideshowImages[currentImageIndex]})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                            }}
                        />
                    </AnimatePresence>
                </motion.div>

                {/* Atmospheric vignette */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'radial-gradient(circle at center, rgba(5, 7, 11, 0.25) 0%, rgba(5, 7, 11, 0.88) 85%)',
                        zIndex: 1,
                        pointerEvents: 'none',
                    }}
                />

                {showChristmasSanta && <SantaSleigh />}

                {/* Plane 1: Foreground Court Geometry Frame (zooms past camera lens) */}
                {!shouldReduceMotion && (
                    <motion.div
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            zIndex: 3,
                            pointerEvents: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            scale: frameScale,
                            opacity: frameOpacity,
                            willChange: 'transform, opacity',
                        }}
                    >
                        <svg
                            viewBox="0 0 1200 720"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ width: '92%', height: '86%', maxWidth: '1320px' }}
                        >
                            {/* Outer arena portal frame */}
                            <rect
                                x="24"
                                y="24"
                                width="1152"
                                height="672"
                                rx="28"
                                stroke="rgba(120, 220, 202, 0.28)"
                                strokeWidth="1.5"
                            />
                            {/* Corner target brackets */}
                            <path d="M24 94 V52 Q24 24 52 24 H94" stroke="#78DCCA" strokeWidth="3" strokeLinecap="round" />
                            <path d="M1106 24 H1148 Q1176 24 1176 52 V94" stroke="#78DCCA" strokeWidth="3" strokeLinecap="round" />
                            <path d="M24 626 V668 Q24 696 52 696 H94" stroke="#E94E8F" strokeWidth="3" strokeLinecap="round" />
                            <path d="M1106 696 H1148 Q1176 696 1176 668 V626" stroke="#E94E8F" strokeWidth="3" strokeLinecap="round" />
                            {/* Badminton court perspective lines */}
                            <line x1="160" y1="680" x2="400" y2="380" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                            <line x1="1040" y1="680" x2="800" y2="380" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                            <line x1="320" y1="480" x2="880" y2="480" stroke="rgba(120, 220, 202, 0.22)" strokeWidth="1.5" />
                        </svg>
                    </motion.div>
                )}

                {/* Plane 2: Monumental Opening Title Portal (zooms past camera on scroll) */}
                {!shouldReduceMotion && (
                    <motion.div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            zIndex: 4,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            padding: '82px 1.5rem 3.5rem',
                            scale: introScale,
                            opacity: introOpacity,
                            y: introY,
                            pointerEvents: portalActive ? 'auto' : 'none',
                            willChange: 'transform, opacity',
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                            style={{ maxWidth: '980px' }}
                        >
                            <div
                                style={{
                                    width: 'clamp(56px, 8vw, 74px)',
                                    height: 'clamp(56px, 8vw, 74px)',
                                    margin: '0 auto 0.9rem',
                                    borderRadius: '50%',
                                    padding: '3px',
                                    background: 'linear-gradient(135deg, rgba(114, 217, 196, 0.65), rgba(245, 200, 76, 0.45))',
                                    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.55), 0 0 22px rgba(114, 217, 196, 0.25)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                }}
                            >
                                <img
                                    src="/logo-circle.png"
                                    alt="C & S Badminton Complex Logo"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        borderRadius: '50%',
                                        background: '#ffffff',
                                    }}
                                />
                            </div>
                            <h1
                                style={{
                                    fontSize: 'clamp(2.2rem, 6.2vw, 4.6rem)',
                                    fontWeight: 900,
                                    lineHeight: 1.05,
                                    letterSpacing: '-0.025em',
                                    color: '#ffffff',
                                    marginBottom: '0.85rem',
                                    textShadow: '0 20px 50px rgba(0,0,0,0.65)',
                                }}
                            >
                                C &amp; S <span className="text-gradient">Badminton Complex</span>{' '}
                                <span
                                    style={{
                                        display: 'inline-block',
                                        fontSize: 'clamp(1.25rem, 3vw, 2.2rem)',
                                        fontWeight: 800,
                                        color: 'rgba(255,255,255,0.9)',
                                        verticalAlign: 'middle',
                                    }}
                                >
                                    (PVT) Ltd
                                </span>
                            </h1>

                            <p
                                style={{
                                    fontSize: 'clamp(1.05rem, 2.6vw, 1.55rem)',
                                    fontWeight: 700,
                                    letterSpacing: '0.06em',
                                    textTransform: 'uppercase',
                                    color: 'var(--brand-teal)',
                                    marginBottom: '0.65rem',
                                    textShadow: '0 4px 18px rgba(0,0,0,0.55)',
                                }}
                            >
                                Largest Badminton Complex in Galle
                            </p>

                            <p
                                style={{
                                    maxWidth: '580px',
                                    margin: '0 auto 1.65rem',
                                    color: 'rgba(255,255,255,0.78)',
                                    fontSize: 'clamp(0.9rem, 1.8vw, 1.05rem)',
                                }}
                            >
                                3 BWF-Standard Indoor Courts • Open 24/7 • Pro Stringing &amp; Cafe
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                                <motion.button
                                    type="button"
                                    onClick={scrollIntoArena}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-hero-cta"
                                    style={{
                                        padding: '0.85rem 2rem',
                                        borderRadius: '999px',
                                        fontSize: '0.92rem',
                                    }}
                                >
                                    Explore Live Courts ↓
                                </motion.button>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 1.6 }}
                            style={{
                                position: 'absolute',
                                bottom: '2.25rem',
                                color: 'rgba(255,255,255,0.65)',
                                fontSize: '0.8rem',
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                fontWeight: '600',
                            }}
                        >
                            Scroll to Zoom In ↓
                        </motion.div>
                    </motion.div>
                )}

                {/* Plane 3: Live Arena Command Hub (zooms in from depth on scroll) */}
                <motion.div
                    className="container hero-grid"
                    style={{
                        position: 'relative',
                        zIndex: 5,
                        width: '100%',
                        scale: shouldReduceMotion ? 1 : arenaScale,
                        opacity: shouldReduceMotion ? 1 : arenaOpacity,
                        y: shouldReduceMotion ? 0 : arenaY,
                        pointerEvents: shouldReduceMotion || !portalActive ? 'auto' : 'none',
                        willChange: 'transform, opacity',
                    }}
                >
                    <div>
                        <h2
                            className="text-gradient"
                            style={{
                                fontSize: 'clamp(0.8rem, 3vw, 1.15rem)',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                marginBottom: '0.85rem',
                                display: 'block',
                            }}
                        >
                            Welcome to C &amp; S Badminton Complex (PVT) Ltd, Galle, Sri Lanka
                        </h2>
                        <h2
                            style={{
                                fontSize: 'clamp(2.3rem, 8.5vw, 4.6rem)',
                                marginBottom: '1.25rem',
                                lineHeight: 1.08,
                                color: 'white',
                            }}
                        >
                            ELEVATE YOUR <br />
                            <span
                                style={{
                                    color: 'transparent',
                                    WebkitTextStroke: 'clamp(1px, 0.5vw, 2px) white',
                                    fontStyle: 'italic',
                                }}
                            >
                                GAME
                            </span>
                        </h2>
                        <p
                            style={{
                                maxWidth: '580px',
                                fontSize: 'clamp(0.9rem, 2.8vw, 1.08rem)',
                                color: 'var(--text-gray)',
                                marginBottom: '1.75rem',
                            }}
                        >
                            Experience Galle&apos;s premier 24/7 indoor badminton facility.
                            Professional courts, expert services, and a community of champions.
                        </p>

                        <motion.button
                            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn-hero-cta"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                display: 'inline-block',
                                padding: '0.85rem 2.1rem',
                                borderRadius: '50px',
                                fontSize: '1rem',
                                border: 'none',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                            }}
                        >
                            Book A Court
                        </motion.button>
                    </div>

                    {/* Real-time Weekly Busy Graph Widget */}
                    <div className="hero-graph-wrapper">
                        <WeeklyBusyGraph />
                    </div>
                </motion.div>

                {/* Slideshow Indicator Dots */}
                <div
                    style={{
                        position: 'absolute',
                        bottom: '1.75rem',
                        right: '4%',
                        display: 'flex',
                        gap: '8px',
                        zIndex: 6,
                    }}
                >
                    {slideshowImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                border: 'none',
                                background:
                                    currentImageIndex === index ? 'var(--brand-teal)' : 'rgba(255, 255, 255, 0.3)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                padding: 0,
                            }}
                            title={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            <style>{`
                :root {
                    --hero-margin-top: -115px;
                }
                @media (max-width: 768px) {
                    :root {
                        --hero-margin-top: -120px;
                    }
                    .hero-scroll-track {
                        height: 205vh !important;
                    }
                }
                .hero-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                    align-items: center;
                    padding-top: 90px;
                    padding-bottom: 30px;
                    padding-left: clamp(1rem, 5vw, 2rem);
                    padding-right: clamp(1rem, 5vw, 2rem);
                    box-sizing: border-box;
                }
                .hero-graph-wrapper {
                    display: flex;
                    justify-content: center;
                    width: 100%;
                }
                @media (min-width: 992px) {
                    .hero-grid {
                        grid-template-columns: 1.08fr 0.92fr;
                        gap: 3rem;
                        padding-top: 85px;
                        padding-bottom: 20px;
                    }
                    .hero-graph-wrapper {
                        justify-content: flex-end;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
