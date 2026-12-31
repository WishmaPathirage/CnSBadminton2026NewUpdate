import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * 3D perspective tilt card with pointer-tracking specular sheen
 * (Ghostbusters Afterlife-style interactive depth card).
 */
const TiltCard = ({ children, className = '', style = {}, onClick }) => {
    const cardRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
    const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

    const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
    const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);
    const glowX = useTransform(smoothX, [0, 1], ['0%', '100%']);
    const glowY = useTransform(smoothY, [0, 1], ['0%', '100%']);

    const handleMouseMove = (event) => {
        if (shouldReduceMotion || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        mouseX.set(Math.max(0, Math.min(1, x)));
        mouseY.set(Math.max(0, Math.min(1, y)));
    };

    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <div style={{ perspective: '1000px' }}>
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className={className}
                style={{
                    position: 'relative',
                    transformStyle: 'preserve-3d',
                    rotateX: shouldReduceMotion ? 0 : rotateX,
                    rotateY: shouldReduceMotion ? 0 : rotateY,
                    ...style,
                }}
            >
                {/* Specular glare overlay */}
                {!shouldReduceMotion && (
                    <motion.div
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 'inherit',
                            pointerEvents: 'none',
                            background: 'radial-gradient(circle at 50% 50%, rgba(120, 220, 202, 0.14), transparent 60%)',
                            backgroundPositionX: glowX,
                            backgroundPositionY: glowY,
                            opacity: 0.7,
                            mixBlendMode: 'screen',
                        }}
                    />
                )}
                {children}
            </motion.div>
        </div>
    );
};

export default TiltCard;
