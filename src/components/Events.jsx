import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const Events = () => {
    const [showPopup, setShowPopup] = useState(false);
    const eventsRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: eventsRef,
        offset: ['start end', 'end start'],
    });
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
    const emblemScale = useTransform(smoothProgress, [0, 0.5, 1], [0.68, 1.05, 1.45]);
    const emblemRotate = useTransform(smoothProgress, [0, 1], [-18, 6]);

    return (
        <section ref={eventsRef} id="events" style={{ overflow: 'hidden', padding: '100px 0', background: 'linear-gradient(135deg, rgba(5, 7, 11, 0.9), rgba(16, 26, 28, 0.85))' }}>
            <div className="container">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, x: -40 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true, amount: 0.25 }}
                        style={{ flex: '1 1 400px', marginBottom: '2rem' }}
                    >
                        <div className="section-eyebrow">Upcoming 2027 Tournament</div>
                        <h2 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', lineHeight: 1.1, marginBottom: '1.5rem', color: 'white' }}>
                            C & S Badminton Complex (PVT) Ltd <br />
                            <span style={{ color: 'var(--primary-green)' }}>SMASH FIESTA</span> <br />
                            2027 EDITION
                        </h2>
                        <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2rem', maxWidth: '500px' }}>
                            Join the biggest badminton tournament in Galle! Categories for Men&apos;s Doubles, Women&apos;s Doubles, and Mixed Doubles.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setShowPopup(true)}
                            style={{
                                padding: '1rem 2.2rem',
                                border: '2px solid var(--primary-green)',
                                backgroundColor: 'rgba(120, 220, 202, 0.08)',
                                color: 'var(--primary-green)',
                                fontSize: '1rem',
                                fontWeight: '700',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}>
                            Register Now
                        </motion.button>
                    </motion.div>

                    {/* Abstract 2027 Spatial Emblem */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 40 }}
                        whileInView={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true, amount: 0.25 }}
                        style={{
                            flex: '1 1 400px',
                            height: '380px',
                            background: 'radial-gradient(circle, rgba(120, 220, 202, 0.22) 0%, rgba(233, 78, 143, 0.08) 45%, rgba(0,0,0,0) 72%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative'
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.08, rotate: -6 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
                            style={{
                                fontSize: 'clamp(5.5rem, 14vw, 9.5rem)',
                                fontWeight: '900',
                                fontFamily: 'var(--font-display)',
                                letterSpacing: '-0.04em',
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.24), rgba(120,220,202,0.12))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                scale: shouldReduceMotion ? 1 : emblemScale,
                                rotate: shouldReduceMotion ? -12 : emblemRotate,
                                userSelect: 'none',
                                willChange: 'transform'
                            }}
                        >
                            2027
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {showPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.85)',
                            zIndex: 9999,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backdropFilter: 'blur(5px)'
                        }}
                        onClick={() => setShowPopup(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 20 }}
                            onClick={e => e.stopPropagation()}
                            className="glass-panel"
                            style={{
                                padding: '3rem',
                                borderRadius: '24px',
                                textAlign: 'center',
                                maxWidth: '400px',
                                position: 'relative',
                                border: '1px solid rgba(120, 220, 202, 0.3)'
                            }}
                        >
                            <button
                                onClick={() => setShowPopup(false)}
                                style={{
                                    position: 'absolute',
                                    top: '15px',
                                    right: '15px',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-gray)',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={24} />
                            </button>

                            <h3 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Coming Soon!</h3>
                            <p style={{ color: 'var(--text-gray)', lineHeight: '1.6', marginBottom: '2rem' }}>
                                Registration for <strong>SMASH FIESTA Season 2</strong> will open shortly. Stay tuned to our social media for updates!
                            </p>

                            <button
                                onClick={() => setShowPopup(false)}
                                className="btn-gradient"
                                style={{
                                    padding: '0.8rem 2rem',
                                    borderRadius: '50px',
                                    fontWeight: 'bold',
                                    fontSize: '1rem'
                                }}
                            >
                                Got it!
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Events;
