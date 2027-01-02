import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
    Check,
    AlertTriangle,
    Clock,
    Sparkles,
    RotateCcw,
    ZoomIn,
    ZoomOut,
    Move3d,
    Play,
    Pause,
} from 'lucide-react';

const timeToMinutes = (t) => {
    if (!t) return 0;
    const str = String(t).toUpperCase().trim();
    const isPM = str.includes('PM');
    const isAM = str.includes('AM');
    const clean = str.replace(/[A-Z\s]/g, '');
    let [h, m] = clean.split(':').map(Number);
    if (Number.isNaN(m)) m = 0;
    if (isPM && h < 12) h += 12;
    if (isAM && h === 12) h = 0;
    return h * 60 + m;
};

const formatMinutesToTime = (totalMins) => {
    const wrapped = ((totalMins % 1440) + 1440) % 1440;
    const h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

const STATUS_STYLES = {
    selected: {
        label: 'Selected',
        matBg: 'linear-gradient(180deg, #126152 0%, #0b4137 100%)',
        border: '#78DCCA',
        lineColor: 'rgba(180, 255, 240, 0.92)',
        badgeBg: 'rgba(120, 220, 202, 0.25)',
        badgeText: '#78DCCA',
        spotlight: 'rgba(120, 220, 202, 0.35)',
        glow: '0 0 32px rgba(120, 220, 202, 0.45)',
    },
    available: {
        label: 'Available',
        matBg: 'linear-gradient(180deg, #114d36 0%, #0b3324 100%)',
        border: 'rgba(46, 204, 113, 0.65)',
        lineColor: 'rgba(255, 255, 255, 0.65)',
        badgeBg: 'rgba(46, 204, 113, 0.2)',
        badgeText: '#2ecc71',
        spotlight: 'rgba(46, 204, 113, 0.16)',
        glow: '0 8px 22px rgba(0, 0, 0, 0.45)',
    },
    booked: {
        label: 'Booked',
        matBg: 'linear-gradient(180deg, #4b181d 0%, #2d0e11 100%)',
        border: 'rgba(231, 76, 60, 0.55)',
        lineColor: 'rgba(255, 255, 255, 0.25)',
        badgeBg: 'rgba(231, 76, 60, 0.24)',
        badgeText: '#ff6b5b',
        spotlight: 'rgba(231, 76, 60, 0.12)',
        glow: '0 8px 18px rgba(0, 0, 0, 0.4)',
    },
    hold: {
        label: 'On Hold',
        matBg: 'linear-gradient(180deg, #4b3b12 0%, #2d230a 100%)',
        border: 'rgba(251, 202, 63, 0.6)',
        lineColor: 'rgba(255, 255, 255, 0.28)',
        badgeBg: 'rgba(251, 202, 63, 0.22)',
        badgeText: '#FBCA3F',
        spotlight: 'rgba(251, 202, 63, 0.16)',
        glow: '0 8px 18px rgba(0, 0, 0, 0.4)',
    },
    permanent: {
        label: 'Permanent',
        matBg: 'linear-gradient(180deg, #4b1936 0%, #2d0e20 100%)',
        border: 'rgba(255, 105, 180, 0.6)',
        lineColor: 'rgba(255, 255, 255, 0.28)',
        badgeBg: 'rgba(255, 105, 180, 0.22)',
        badgeText: '#ff7ec1',
        spotlight: 'rgba(255, 105, 180, 0.14)',
        glow: '0 8px 18px rgba(0, 0, 0, 0.4)',
    },
    tournament: {
        label: 'Tournament',
        matBg: 'linear-gradient(180deg, #4f2f0d 0%, #2f1b07 100%)',
        border: 'rgba(255, 165, 0, 0.6)',
        lineColor: 'rgba(255, 255, 255, 0.28)',
        badgeBg: 'rgba(255, 165, 0, 0.22)',
        badgeText: '#ffa500',
        spotlight: 'rgba(255, 165, 0, 0.16)',
        glow: '0 8px 18px rgba(0, 0, 0, 0.4)',
    },
    conflict: {
        label: 'Conflict',
        matBg: 'linear-gradient(180deg, #5c1419 0%, #370b0e 100%)',
        border: '#ff4444',
        lineColor: 'rgba(255, 140, 140, 0.5)',
        badgeBg: 'rgba(255, 68, 68, 0.28)',
        badgeText: '#ff6b6b',
        spotlight: 'rgba(255, 68, 68, 0.25)',
        glow: '0 0 26px rgba(255, 68, 68, 0.35)',
    },
    unavailable: {
        label: 'Min 1 Hr',
        matBg: 'linear-gradient(180deg, #1b222c 0%, #11161d 100%)',
        border: 'rgba(148, 163, 184, 0.35)',
        lineColor: 'rgba(255, 255, 255, 0.16)',
        badgeBg: 'rgba(148, 163, 184, 0.18)',
        badgeText: '#94a3b8',
        spotlight: 'rgba(148, 163, 184, 0.08)',
        glow: 'none',
    },
    dimmed: {
        label: 'Not Selected',
        matBg: 'linear-gradient(180deg, #0d131a 0%, #090d12 100%)',
        border: 'rgba(148, 163, 184, 0.18)',
        lineColor: 'rgba(255, 255, 255, 0.1)',
        badgeBg: 'rgba(15, 23, 42, 0.5)',
        badgeText: 'rgba(148, 163, 184, 0.65)',
        spotlight: 'transparent',
        glow: 'none',
    },
};

const CAMERA_PRESETS = {
    iso: { rotX: 54, rotZ: -18, zoom: 1, label: '3D Iso' },
    front: { rotX: 66, rotZ: 0, zoom: 1.06, label: 'Front View' },
    top: { rotX: 16, rotZ: 0, zoom: 0.96, label: 'Top View' },
};

/**
 * Interactive True-3D Indoor Badminton Complex Preview for Courts 1, 2 & 3.
 * Features live continuous 360-degree rotatable animation, drag-to-orbit,
 * zoom controls, camera presets, upright 3D nets, 3D extruded floor slab,
 * billboarded status badges, and click-to-select courts.
 */
const CourtLivePreview = ({
    selectedTime,
    duration,
    selectedCourts,
    isSlotAvailable,
    hourlyRate,
    onCourtClick,
    compact = false,
}) => {
    const shouldReduceMotion = useReducedMotion();

    const [rotX, setRotX] = useState(compact ? 48 : 54);
    const [rotZ, setRotZ] = useState(compact ? -10 : -18);
    const [zoom, setZoom] = useState(compact ? 0.95 : 1);
    const [autoRotate, setAutoRotate] = useState(!compact);
    const [isHoveringStage, setIsHoveringStage] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    const dragState = useRef({ active: false, moved: false, startX: 0, startY: 0, baseRotX: 54, baseRotZ: -18 });

    // Live continuous 360-degree turntable rotation (pauses while dragging/hovering)
    useEffect(() => {
        if (!autoRotate || isDragging || isHoveringStage || shouldReduceMotion) {
            return undefined;
        }

        let rafId = null;
        let lastTime = performance.now();
        const degreesPerSecond = compact ? 10 : 14;

        const tick = (now) => {
            if (document.hidden) {
                lastTime = now;
                rafId = requestAnimationFrame(tick);
                return;
            }
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            setRotZ((prev) => (prev + degreesPerSecond * dt) % 360);
            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [autoRotate, isDragging, isHoveringStage, shouldReduceMotion, compact]);

    const getCourtStatus = (courtId) => {
        // Highlight only the user's selected court(s) for the chosen time slot; dim unselected courts
        if (selectedTime && selectedCourts.length > 0) {
            if (!selectedCourts.includes(courtId)) {
                return 'dimmed';
            }
            return isSlotAvailable(selectedTime, courtId) ? 'selected' : 'conflict';
        }

        return 'available';
    };

    const handlePointerDown = (e) => {
        if (compact) return;
        dragState.current = {
            active: true,
            moved: false,
            startX: e.clientX,
            startY: e.clientY,
            baseRotX: rotX,
            baseRotZ: rotZ,
        };
        setIsDragging(true);
    };

    const handlePointerMove = (e) => {
        if (!dragState.current.active) return;
        const dx = e.clientX - dragState.current.startX;
        const dy = e.clientY - dragState.current.startY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            dragState.current.moved = true;
        }
        setRotZ((dragState.current.baseRotZ + dx * 0.35) % 360);
        setRotX(Math.max(12, Math.min(72, dragState.current.baseRotX - dy * 0.22)));
    };

    const handlePointerUp = () => {
        dragState.current.active = false;
        setIsDragging(false);
    };

    const applyPreset = (presetKey) => {
        const p = CAMERA_PRESETS[presetKey];
        setRotX(p.rotX);
        setRotZ(p.rotZ);
        setZoom(p.zoom);
    };

    const startMins = selectedTime ? timeToMinutes(selectedTime) : null;
    const endTimeLabel = startMins !== null ? formatMinutesToTime(startMins + duration) : null;
    const courtFeeTotal = (hourlyRate * (duration / 60)) * selectedCourts.length;

    return (
        <div
            style={{
                background: 'linear-gradient(160deg, rgba(255, 255, 255, 0.045) 0%, rgba(7, 13, 19, 0.72) 100%)',
                border: '1px solid rgba(120, 220, 202, 0.24)',
                borderRadius: '22px',
                padding: compact ? '1rem' : 'clamp(1rem, 3vw, 1.5rem)',
                marginBottom: compact ? '1.75rem' : '2rem',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 16px 38px rgba(0,0,0,0.38)',
                overflow: 'hidden',
            }}
        >
            {/* Header Bar */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.65rem',
                    marginBottom: '0.85rem',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: selectedTime ? 'var(--brand-teal)' : '#2ecc71',
                            boxShadow: selectedTime ? '0 0 10px var(--brand-teal)' : '0 0 10px #2ecc71',
                        }}
                    />
                    <span style={{ fontSize: '0.82rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff' }}>
                        3D Live Court View • Courts 1, 2 &amp; 3
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--brand-teal)', fontWeight: '600' }}>
                    <Clock size={14} />
                    {selectedTime ? (
                        <span>
                            Slot: {selectedTime} – {endTimeLabel} ({duration / 60} {duration === 60 ? 'hr' : 'hrs'})
                        </span>
                    ) : (
                        <span>Select a time slot below to inspect court status</span>
                    )}
                </div>
            </div>

            {/* 3D Camera & Live Rotation Controls Bar */}
            {!compact && (
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '0.75rem',
                    }}
                >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'rgba(255,255,255,0.65)' }}>
                        <Move3d size={14} color="var(--brand-teal)" />
                        <span>
                            {autoRotate
                                ? 'Live 360° rotating • Hover or drag to inspect & click court'
                                : 'Drag freely 360° • Click any available court to select'}
                        </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <button
                            type="button"
                            onClick={() => setAutoRotate((prev) => !prev)}
                            style={{
                                padding: '4px 11px',
                                borderRadius: '999px',
                                fontSize: '0.7rem',
                                fontWeight: '700',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '5px',
                                background: autoRotate ? 'rgba(120, 220, 202, 0.16)' : 'rgba(255,255,255,0.06)',
                                border: autoRotate ? '1px solid rgba(120, 220, 202, 0.5)' : '1px solid rgba(255,255,255,0.14)',
                                color: autoRotate ? 'var(--brand-teal)' : 'rgba(255,255,255,0.8)',
                            }}
                        >
                            {autoRotate ? <Pause size={11} /> : <Play size={11} />}
                            {autoRotate ? 'Live Rotate: On' : 'Live Rotate: Off'}
                        </button>

                        {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => applyPreset(key)}
                                style={{
                                    padding: '4px 10px',
                                    borderRadius: '999px',
                                    fontSize: '0.7rem',
                                    fontWeight: '600',
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.14)',
                                    color: 'rgba(255,255,255,0.85)',
                                }}
                            >
                                {preset.label}
                            </button>
                        ))}
                        <button
                            type="button"
                            aria-label="Zoom out 3D view"
                            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.12).toFixed(2))))}
                            style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: 'rgba(255,255,255,0.07)',
                                border: '1px solid rgba(255,255,255,0.14)',
                                color: '#fff',
                            }}
                        >
                            <ZoomOut size={13} />
                        </button>
                        <button
                            type="button"
                            aria-label="Zoom in 3D view"
                            onClick={() => setZoom((z) => Math.min(1.38, Number((z + 0.12).toFixed(2))))}
                            style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: 'rgba(255,255,255,0.07)',
                                border: '1px solid rgba(255,255,255,0.14)',
                                color: '#fff',
                            }}
                        >
                            <ZoomIn size={13} />
                        </button>
                        <button
                            type="button"
                            aria-label="Reset 3D camera"
                            onClick={() => {
                                applyPreset('iso');
                                setAutoRotate(true);
                            }}
                            style={{
                                width: '26px',
                                height: '26px',
                                borderRadius: '50%',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: 'rgba(255,255,255,0.07)',
                                border: '1px solid rgba(255,255,255,0.14)',
                                color: 'var(--brand-teal)',
                            }}
                        >
                            <RotateCcw size={12} />
                        </button>
                    </div>
                </div>
            )}

            {/* True 3D Perspective Stage */}
            <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerEnter={() => setIsHoveringStage(true)}
                onPointerLeave={() => {
                    handlePointerUp();
                    setIsHoveringStage(false);
                }}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: compact ? '210px' : 'clamp(290px, 42vw, 400px)',
                    perspective: '1150px',
                    perspectiveOrigin: '50% 44%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: compact ? 'default' : isDragging ? 'grabbing' : 'grab',
                    userSelect: 'none',
                    touchAction: compact ? 'auto' : 'none',
                    background: 'radial-gradient(circle at 50% 40%, rgba(120, 220, 202, 0.09) 0%, rgba(5, 8, 13, 0.68) 75%)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.06)',
                }}
            >
                {/* 3D Arena Hall Pivot */}
                <div
                    style={{
                        position: 'relative',
                        width: compact ? 'min(88%, 420px)' : 'min(80%, 560px)',
                        height: compact ? '150px' : 'clamp(185px, 25vw, 232px)',
                        transformStyle: 'preserve-3d',
                        transform: `translateY(10px) scale(${zoom}) rotateX(${rotX}deg) rotateZ(${rotZ}deg)`,
                        transition: isDragging || (autoRotate && !isHoveringStage)
                            ? 'none'
                            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    {/* Arena Hall Floor Base */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(145deg, #121a22 0%, #0b1016 100%)',
                            border: '2px solid rgba(255, 255, 255, 0.16)',
                            borderRadius: '14px',
                            boxShadow: '0 40px 80px rgba(0, 0, 0, 0.85)',
                            transformStyle: 'preserve-3d',
                            padding: compact ? '12px' : '18px',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                            gap: compact ? '10px' : '18px',
                        }}
                    >
                        {/* 4-sided 3D Extruded Floor Thickness Walls for full 360° orbit */}
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                left: 0,
                                right: 0,
                                bottom: 0,
                                height: '16px',
                                background: 'linear-gradient(180deg, #1c2834 0%, #0b1117 100%)',
                                borderTop: '1px solid rgba(120, 220, 202, 0.28)',
                                transformOrigin: 'bottom center',
                                transform: 'rotateX(-90deg)',
                                backfaceVisibility: 'visible',
                            }}
                        />
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                left: 0,
                                right: 0,
                                top: 0,
                                height: '16px',
                                background: 'linear-gradient(0deg, #1c2834 0%, #0b1117 100%)',
                                borderBottom: '1px solid rgba(120, 220, 202, 0.28)',
                                transformOrigin: 'top center',
                                transform: 'rotateX(90deg)',
                                backfaceVisibility: 'visible',
                            }}
                        />
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                right: 0,
                                width: '16px',
                                background: 'linear-gradient(90deg, #15202b 0%, #090e13 100%)',
                                transformOrigin: 'right center',
                                transform: 'rotateY(90deg)',
                                backfaceVisibility: 'visible',
                            }}
                        />
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                left: 0,
                                width: '16px',
                                background: 'linear-gradient(270deg, #15202b 0%, #090e13 100%)',
                                transformOrigin: 'left center',
                                transform: 'rotateY(-90deg)',
                                backfaceVisibility: 'visible',
                            }}
                        />

                        {/* Double-sided Translucent 3D Signage Strip (readable from both front & back) */}
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                left: '4%',
                                right: '4%',
                                bottom: '100%',
                                height: compact ? '22px' : '28px',
                                transformOrigin: 'bottom center',
                                transform: 'rotateX(-90deg)',
                                transformStyle: 'preserve-3d',
                                pointerEvents: 'none',
                            }}
                        >
                            {/* Front face */}
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(180deg, rgba(13, 24, 32, 0.6) 0%, rgba(21, 36, 46, 0.78) 100%)',
                                    border: '1px solid rgba(120, 220, 202, 0.28)',
                                    borderRadius: '6px 6px 0 0',
                                    backfaceVisibility: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'rgba(120, 220, 202, 0.88)',
                                    fontSize: compact ? '0.48rem' : '0.62rem',
                                    fontWeight: '800',
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                C &amp; S Badminton Complex (PVT) Ltd • Galle
                            </div>
                            {/* Back face (rotated 180deg so text never mirrors) */}
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(180deg, rgba(13, 24, 32, 0.6) 0%, rgba(21, 36, 46, 0.78) 100%)',
                                    border: '1px solid rgba(120, 220, 202, 0.28)',
                                    borderRadius: '6px 6px 0 0',
                                    transform: 'rotateY(180deg)',
                                    backfaceVisibility: 'hidden',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'rgba(120, 220, 202, 0.88)',
                                    fontSize: compact ? '0.48rem' : '0.62rem',
                                    fontWeight: '800',
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                }}
                            >
                                C &amp; S Badminton Complex (PVT) Ltd • Galle
                            </div>
                        </div>

                        {/* Individual 3D Courts (Court 1, Court 2, Court 3) */}
                        {[1, 2, 3].map((courtId) => {
                            const statusKey = getCourtStatus(courtId);
                            const theme = STATUS_STYLES[statusKey];
                            const isSelected = statusKey === 'selected';
                            const isConflict = statusKey === 'conflict';
                            const isDimmed = statusKey === 'dimmed';
                            const isCourtOpenAtSelectedTime = !selectedTime || isSlotAvailable(selectedTime, courtId);
                            const isClickable = !compact && (isSelected || isConflict || isCourtOpenAtSelectedTime);

                            return (
                                <div
                                    key={courtId}
                                    role={isClickable ? 'button' : undefined}
                                    tabIndex={isClickable ? 0 : undefined}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (dragState.current.moved) return;
                                        if (isClickable) onCourtClick?.(courtId);
                                    }}
                                    onKeyDown={(e) => {
                                        if ((e.key === 'Enter' || e.key === ' ') && isClickable) {
                                            e.preventDefault();
                                            onCourtClick?.(courtId);
                                        }
                                    }}
                                    style={{
                                        position: 'relative',
                                        transformStyle: 'preserve-3d',
                                        transform: `translateZ(${isSelected ? 12 : 4}px)`,
                                        transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, filter 0.3s ease',
                                        opacity: isDimmed ? 0.28 : 1,
                                        filter: isDimmed ? 'saturate(0.2)' : 'none',
                                        cursor: isClickable ? 'pointer' : compact ? 'default' : 'not-allowed',
                                    }}
                                >
                                    {/* Court Mat Surface */}
                                    <div
                                        style={{
                                            position: 'relative',
                                            width: '100%',
                                            height: '100%',
                                            background: theme.matBg,
                                            border: `2px solid ${theme.border}`,
                                            borderRadius: '8px',
                                            boxShadow: theme.glow,
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {/* Downward Spotlight Glow Pool */}
                                        <div
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute',
                                                inset: 0,
                                                background: `radial-gradient(circle at 50% 50%, ${theme.spotlight} 0%, transparent 72%)`,
                                                pointerEvents: 'none',
                                            }}
                                        />

                                        {/* Authentic BWF Court Lines SVG */}
                                        <svg
                                            viewBox="0 0 120 176"
                                            preserveAspectRatio="none"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                            style={{ position: 'absolute', inset: '6%', width: '88%', height: '88%' }}
                                        >
                                            <rect x="4" y="4" width="112" height="168" stroke={theme.lineColor} strokeWidth="2.2" />
                                            <line x1="15" y1="4" x2="15" y2="172" stroke={theme.lineColor} strokeWidth="1.4" />
                                            <line x1="105" y1="4" x2="105" y2="172" stroke={theme.lineColor} strokeWidth="1.4" />
                                            <line x1="4" y1="18" x2="116" y2="18" stroke={theme.lineColor} strokeWidth="1.4" />
                                            <line x1="4" y1="158" x2="116" y2="158" stroke={theme.lineColor} strokeWidth="1.4" />
                                            <line x1="4" y1="62" x2="116" y2="62" stroke={theme.lineColor} strokeWidth="1.6" />
                                            <line x1="4" y1="114" x2="116" y2="114" stroke={theme.lineColor} strokeWidth="1.6" />
                                            <line x1="60" y1="4" x2="60" y2="62" stroke={theme.lineColor} strokeWidth="1.4" />
                                            <line x1="60" y1="114" x2="60" y2="172" stroke={theme.lineColor} strokeWidth="1.4" />
                                        </svg>

                                        {/* Court Floor Number */}
                                        <div
                                            style={{
                                                position: 'absolute',
                                                bottom: '8%',
                                                left: 0,
                                                right: 0,
                                                textAlign: 'center',
                                                fontFamily: 'var(--font-display)',
                                                fontWeight: '900',
                                                fontSize: compact ? '0.95rem' : '1.35rem',
                                                color: isSelected ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.22)',
                                                pointerEvents: 'none',
                                            }}
                                        >
                                            C{courtId}
                                        </div>
                                    </div>

                                    {/* 3D Upright Net & Posts standing perpendicular to court floor */}
                                    <div
                                        aria-hidden="true"
                                        style={{
                                            position: 'absolute',
                                            left: '3%',
                                            right: '3%',
                                            bottom: '50%',
                                            height: compact ? '18px' : '24px',
                                            transformOrigin: 'bottom center',
                                            transform: 'rotateX(-90deg)',
                                            backfaceVisibility: 'visible',
                                            pointerEvents: 'none',
                                            display: 'flex',
                                            alignItems: 'stretch',
                                        }}
                                    >
                                        <div style={{ width: '4px', background: '#FBCA3F', borderRadius: '2px 2px 0 0', boxShadow: '0 0 6px rgba(251,202,63,0.6)' }} />
                                        <div
                                            style={{
                                                flex: 1,
                                                marginTop: '2px',
                                                marginBottom: '6px',
                                                borderTop: '2.5px solid #ffffff',
                                                backgroundImage:
                                                    'linear-gradient(90deg, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(0deg, rgba(255,255,255,0.28) 1px, transparent 1px)',
                                                backgroundSize: '6px 6px',
                                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                            }}
                                        />
                                        <div style={{ width: '4px', background: '#FBCA3F', borderRadius: '2px 2px 0 0', boxShadow: '0 0 6px rgba(251,202,63,0.6)' }} />
                                    </div>

                                    {/* Sideline 3D LED Glow Strips (keeps overhead view completely clear) */}
                                    <div
                                        aria-hidden="true"
                                        style={{
                                            position: 'absolute',
                                            top: '10%',
                                            bottom: '10%',
                                            left: '1px',
                                            width: '3px',
                                            borderRadius: '999px',
                                            background: isSelected ? '#78DCCA' : 'rgba(255, 255, 255, 0.45)',
                                            boxShadow: isSelected
                                                ? '0 0 12px 2px rgba(120, 220, 202, 0.8)'
                                                : '0 0 8px 1px rgba(255, 255, 255, 0.25)',
                                            transform: 'translateZ(6px)',
                                            pointerEvents: 'none',
                                        }}
                                    />
                                    <div
                                        aria-hidden="true"
                                        style={{
                                            position: 'absolute',
                                            top: '10%',
                                            bottom: '10%',
                                            right: '1px',
                                            width: '3px',
                                            borderRadius: '999px',
                                            background: isSelected ? '#78DCCA' : 'rgba(255, 255, 255, 0.45)',
                                            boxShadow: isSelected
                                                ? '0 0 12px 2px rgba(120, 220, 202, 0.8)'
                                                : '0 0 8px 1px rgba(255, 255, 255, 0.25)',
                                            transform: 'translateZ(6px)',
                                            pointerEvents: 'none',
                                        }}
                                    />

                                    {/* Billboarded 3D Floating Court & Status Pill (stays upright at any 360° angle) */}
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '50%',
                                            top: '50%',
                                            transformOrigin: 'center center',
                                            transform: `translate(-50%, -50%) translateZ(${compact ? 28 : 42}px) rotateZ(${-rotZ}deg) rotateX(${-rotX}deg)`,
                                            backfaceVisibility: 'visible',
                                            pointerEvents: 'none',
                                        }}
                                    >
                                        <div
                                            style={{
                                                whiteSpace: 'nowrap',
                                                padding: compact ? '3px 8px' : '4px 11px',
                                                borderRadius: '999px',
                                                background: 'rgba(6, 11, 16, 0.9)',
                                                border: `1.5px solid ${theme.border}`,
                                                boxShadow: theme.glow,
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '5px',
                                                fontSize: compact ? '0.62rem' : '0.7rem',
                                                fontWeight: '800',
                                                color: '#ffffff',
                                            }}
                                        >
                                            <span>Court {courtId}</span>
                                            {(isSelected || isConflict) && (
                                                <span
                                                    style={{
                                                        color: theme.badgeText,
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '2px',
                                                    }}
                                                >
                                                    {isSelected && <Check size={10} strokeWidth={3} />}
                                                    {isConflict && <AlertTriangle size={10} />}
                                                    {theme.label}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Live Selection & Fee Footer */}
            {!compact && (
                <div
                    style={{
                        marginTop: '0.9rem',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        fontSize: '0.88rem',
                    }}
                >
                    <div style={{ color: 'var(--text-gray)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Sparkles size={15} color="var(--brand-teal)" />
                        {selectedCourts.length > 0 && selectedTime ? (
                            <span>
                                Active Selection:{' '}
                                <strong style={{ color: '#ffffff' }}>
                                    {selectedCourts
                                        .slice()
                                        .sort((a, b) => a - b)
                                        .map((c) => `Court ${c}`)
                                        .join(', ')}
                                </strong>{' '}
                                at <strong style={{ color: 'var(--brand-teal)' }}>{selectedTime}</strong>
                            </span>
                        ) : (
                            <span>Tap a 3D court above or pick any time slot below</span>
                        )}
                    </div>

                    <div style={{ fontWeight: '700', color: selectedCourts.length > 0 ? 'var(--brand-yellow)' : 'var(--text-gray)' }}>
                        Court Total: Rs. {courtFeeTotal.toLocaleString()}.00
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourtLivePreview;
