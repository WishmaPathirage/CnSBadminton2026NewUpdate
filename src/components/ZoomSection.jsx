import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Scroll-driven 2027 spatial zoom-in / zoom-out section wrapper.
 * Inspired by multi-plane camera fly-through storytelling: scales sections
 * smoothly up into focus on entry and recedes them cleanly on exit, while
 * locking at 1:1 across the active reading/interaction plateau.
 */
const ZoomSection = ({ children, tall = false }) => {
    const containerRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 25,
        mass: 0.35,
    });

    // Tall sections (e.g. BookingForm) lock at 1:1 longer so inputs remain rock-solid
    const inputRange = tall ? [0, 0.14, 0.86, 1] : [0, 0.25, 0.75, 1];
    const scale = useTransform(smoothProgress, inputRange, [0.88, 1, 1, 0.92]);
    const opacity = useTransform(smoothProgress, inputRange, [0.22, 1, 1, 0.35]);
    const y = useTransform(smoothProgress, inputRange, [38, 0, 0, -26]);

    if (shouldReduceMotion) {
        return <div ref={containerRef}>{children}</div>;
    }

    return (
        <div ref={containerRef} style={{ position: 'relative', perspective: '1200px' }}>
            <motion.div
                style={{
                    scale,
                    opacity,
                    y,
                    transformOrigin: 'center center',
                    willChange: 'transform, opacity',
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default ZoomSection;
