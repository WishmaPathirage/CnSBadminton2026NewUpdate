import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';

const images = [
    '/progress/progress_1.jpg',
    '/progress/progress_2.jpg',
    '/progress/progress_3.jpg',
    '/progress/progress_4.jpg',
    '/progress/progress_5.jpg',
    '/progress/progress_6.jpg',
    '/progress/progress_7.jpg',
    '/progress/progress_8.jpg',
    '/progress/progress_9.jpg',
    '/progress/progress_10.jpg'
];

const DevelopmentProgress = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [zoomedIndex, setZoomedIndex] = useState(null);

    // Responsive check
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Auto-play (paused while zoomed lightbox is open)
    useEffect(() => {
        if (zoomedIndex !== null) return undefined;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev - 1 + images.length) % images.length); // Move Left-to-Right
        }, 4000);
        return () => clearInterval(timer);
    }, [zoomedIndex]);

    useEffect(() => {
        if (zoomedIndex === null) return undefined;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setZoomedIndex(null);
            if (e.key === 'ArrowRight') setZoomedIndex((prev) => (prev + 1) % images.length);
            if (e.key === 'ArrowLeft') setZoomedIndex((prev) => (prev - 1 + images.length) % images.length);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [zoomedIndex]);

    const getImageIndex = (offset) => {
        return (currentIndex + offset + images.length) % images.length;
    };

    // Calculate visible images (2 on left, center, 2 on right)
    const visibleImages = [
        { index: getImageIndex(-2), position: 'left2' },
        { index: getImageIndex(-1), position: 'left1' },
        { index: currentIndex, position: 'center' },
        { index: getImageIndex(1), position: 'right1' },
        { index: getImageIndex(2), position: 'right2' }
    ];

    const variants = {
        center: {
            x: '0%',
            scale: 1,
            zIndex: 10,
            opacity: 1,
            filter: 'blur(0px)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            display: 'block',
            transition: { duration: 0.5, ease: "easeInOut" }
        },
        left1: {
            x: '-50%',
            scale: 0.85,
            zIndex: 5,
            opacity: 0.9,
            filter: 'blur(1px)',
            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            display: 'block',
            transition: { duration: 0.5, ease: "easeInOut" }
        },
        left2: {
            x: '-90%',
            scale: 0.7,
            zIndex: 1,
            opacity: 0.6,
            filter: 'blur(3px)',
            boxShadow: 'none',
            display: 'block',
            transition: { duration: 0.5, ease: "easeInOut" }
        },
        right1: {
            x: '50%',
            scale: 0.85,
            zIndex: 5,
            opacity: 0.9,
            filter: 'blur(1px)',
            boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            display: 'block',
            transition: { duration: 0.5, ease: "easeInOut" }
        },
        right2: {
            x: '90%',
            scale: 0.7,
            zIndex: 1,
            opacity: 0.6,
            filter: 'blur(3px)',
            boxShadow: 'none',
            display: 'block',
            transition: { duration: 0.5, ease: "easeInOut" }
        }
    };

    // Responsive dimensions
    const cardWidth = isMobile ? '260px' : '600px';
    const cardHeight = isMobile ? '175px' : '400px';

    return (
        <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', background: '#000', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <div className="section-eyebrow">Interactive Zoom Gallery</div>
                    <h2 style={{ fontSize: 'clamp(1.9rem, 4.5vw, 2.5rem)', marginBottom: '1rem', color: '#fff' }}>
                        <span className="text-gradient">Building the Dream</span>
                    </h2>
                    <p style={{ color: 'var(--brand-teal)', fontSize: '1.05rem' }}>
                        See how C &amp; S Badminton Complex came to life — click center photo to zoom
                    </p>
                </div>

                <div style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '1200px',
                    height: '500px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    perspective: '1000px'
                }}>
                    {visibleImages.map((item) => {
                        const isCenter = item.position === 'center';
                        return (
                            <motion.div
                                key={item.index}
                                initial={item.position}
                                animate={item.position}
                                variants={variants}
                                whileHover={isCenter ? { scale: 1.03 } : undefined}
                                style={{
                                    position: 'absolute',
                                    width: cardWidth,
                                    height: cardHeight,
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    background: '#111',
                                    border: isCenter ? '1px solid rgba(120, 220, 202, 0.35)' : '1px solid rgba(255,255,255,0.08)'
                                }}
                                onClick={() => {
                                    if (isCenter) {
                                        setZoomedIndex(item.index);
                                    } else if (item.position.includes('left')) {
                                        prevSlide();
                                    } else if (item.position.includes('right')) {
                                        nextSlide();
                                    }
                                }}
                            >
                                <img
                                    src={images[item.index]}
                                    alt={`Progress ${item.index + 1}`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                                {isCenter && (
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '14px',
                                        right: '14px',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        padding: '6px 12px',
                                        borderRadius: '999px',
                                        background: 'rgba(5, 7, 11, 0.72)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(255, 255, 255, 0.16)',
                                        color: '#ffffff',
                                        fontSize: '0.75rem',
                                        fontWeight: '600'
                                    }}>
                                        <ZoomIn size={14} color="var(--brand-teal)" />
                                        {String(item.index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}

                    {/* Controls */}
                    <button
                        onClick={prevSlide}
                        style={{
                            position: 'absolute',
                            left: '5%',
                            zIndex: 20,
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            color: 'white',
                            cursor: 'pointer',
                            backdropFilter: 'blur(10px)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={nextSlide}
                        style={{
                            position: 'absolute',
                            right: '5%',
                            zIndex: 20,
                            background: 'rgba(255,255,255,0.1)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            color: 'white',
                            cursor: 'pointer',
                            backdropFilter: 'blur(10px)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Dots */}
                    <div style={{
                        position: 'absolute',
                        bottom: '-50px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: '10px',
                        zIndex: 10
                    }}>
                        {images.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                style={{
                                    width: '8px',
                                    height: '8px',
                                    borderRadius: '50%',
                                    background: index === currentIndex ? 'var(--brand-teal)' : 'rgba(255,255,255,0.3)',
                                    border: 'none',
                                    padding: 0,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Click-to-Zoom Lightbox Modal */}
            <AnimatePresence>
                {zoomedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomedIndex(null)}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 10050,
                            background: 'rgba(5, 7, 11, 0.88)',
                            backdropFilter: 'blur(18px)',
                            WebkitBackdropFilter: 'blur(18px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '1.5rem'
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.78 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.82 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                position: 'relative',
                                maxWidth: '960px',
                                width: '100%',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                border: '1px solid rgba(120, 220, 202, 0.3)',
                                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.75)',
                                background: '#0b0f16'
                            }}
                        >
                            <img
                                src={images[zoomedIndex]}
                                alt={`Progress zoomed ${zoomedIndex + 1}`}
                                style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', display: 'block' }}
                            />
                            <button
                                type="button"
                                aria-label="Close zoom preview"
                                onClick={() => setZoomedIndex(null)}
                                style={{
                                    position: 'absolute',
                                    top: '14px',
                                    right: '14px',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(5, 7, 11, 0.75)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <X size={20} />
                            </button>
                            <button
                                type="button"
                                aria-label="Previous photo"
                                onClick={() => setZoomedIndex((prev) => (prev - 1 + images.length) % images.length)}
                                style={{
                                    position: 'absolute',
                                    left: '14px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'rgba(5, 7, 11, 0.72)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <ChevronLeft size={22} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next photo"
                                onClick={() => setZoomedIndex((prev) => (prev + 1) % images.length)}
                                style={{
                                    position: 'absolute',
                                    right: '14px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    background: 'rgba(5, 7, 11, 0.72)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    color: '#fff',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <ChevronRight size={22} />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default DevelopmentProgress;
