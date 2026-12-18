import React from 'react';

/**
 * Renders a single animated galloping reindeer facing right.
 * Parameterized by position, scale, coat tone, and optional Rudolph nose.
 */
const Reindeer = ({ x, y, scale = 1, coatId = 'deerCoatMain', delay = '0s', isRudolph = false }) => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {/* Back legs */}
        <g className="deer-leg-back" style={{ animationDelay: delay }}>
            <path d="M16 42 L6 62 L11 64 L22 44 Z" fill="#6E3B1E" />
            <path d="M24 42 L18 64 L23 65 L29 44 Z" fill={`url(#${coatId})`} />
        </g>

        {/* Front legs */}
        <g className="deer-leg-front" style={{ animationDelay: delay }}>
            <path d="M58 40 L74 56 L70 60 L53 43 Z" fill="#6E3B1E" />
            <path d="M63 38 L83 48 L80 53 L58 42 Z" fill={`url(#${coatId})`} />
        </g>

        {/* Fluffy tail */}
        <ellipse cx="10" cy="30" rx="5" ry="3.5" transform="rotate(-25 10 30)" fill="#F5E6D3" />

        {/* Body */}
        <ellipse cx="39" cy="34" rx="28" ry="13" fill={`url(#${coatId})`} />
        {/* Light underbelly */}
        <path d="M20 41 Q40 48 58 40 Q42 43 20 41 Z" fill="#EAD0B3" opacity="0.7" />

        {/* Neck & Head */}
        <path d="M54 31 C60 20, 66 12, 74 10 L82 18 C75 26, 70 34, 63 39 Z" fill={`url(#${coatId})`} />
        <ellipse cx="81" cy="14" rx="13" ry="8.5" transform="rotate(-8 81 14)" fill={`url(#${coatId})`} />

        {/* Ear */}
        <ellipse cx="72" cy="7" rx="6" ry="3" transform="rotate(-35 72 7)" fill="#8B4A27" />

        {/* Antlers */}
        <path
            d="M73 7 C70 -5, 62 -11, 56 -14 M68 -3 L62 -5 M71 -5 L76 -11 M78 6 C80 -4, 86 -10, 91 -13 M82 -3 L88 -4"
            stroke="#DFC09A"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
        />

        {/* Eye */}
        <circle cx="83" cy="12" r="1.8" fill="#1B1817" />
        <circle cx="83.6" cy="11.4" r="0.6" fill="#FFFFFF" />

        {/* Festive red collar & gold jingle bell */}
        <path d="M58 26 Q66 31 70 25" stroke="#D92332" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <circle cx="70" cy="29" r="3.4" fill="#FBCA3F" />

        {/* Nose (glowing red for Rudolph) */}
        {isRudolph ? (
            <g>
                <circle cx="94" cy="13" r="9" fill="url(#rudolphGlow)" />
                <circle cx="94" cy="13" r="3.8" fill="#FF3B5C" />
                <circle cx="93" cy="11.8" r="1.2" fill="#FFD6DE" />
            </g>
        ) : (
            <circle cx="93.5" cy="13" r="2.6" fill="#2A1A14" />
        )}
    </g>
);

/**
 * Animated Santa Claus riding his gift-filled sleigh pulled by 3 reindeer
 * across the homepage Hero sky, revealing a "Merry Christmas" greeting
 * at the conclusion of each flight.
 */
const SantaSleigh = () => {
    return (
        <div aria-hidden="true" className="santa-sky-stage">
            {/* Moving Santa + Sleigh + Reindeer Team */}
            <div className="santa-sleigh-flight">
                <svg
                    viewBox="0 0 680 175"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.45))',
                    }}
                >
                    <defs>
                        <linearGradient id="sleighBodyGrad" x1="120" y1="65" x2="120" y2="138" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#E62E3D" />
                            <stop offset="65%" stopColor="#B01724" />
                            <stop offset="100%" stopColor="#750C15" />
                        </linearGradient>
                        <linearGradient id="goldTrimGrad" x1="40" y1="80" x2="215" y2="145" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FDE68A" />
                            <stop offset="50%" stopColor="#FBCA3F" />
                            <stop offset="100%" stopColor="#D97706" />
                        </linearGradient>
                        <linearGradient id="magicTrailGrad" x1="0" y1="120" x2="80" y2="120" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="rgba(251, 202, 63, 0)" />
                            <stop offset="100%" stopColor="rgba(251, 202, 63, 0.65)" />
                        </linearGradient>
                        <linearGradient id="deerCoatMain" x1="0" y1="0" x2="80" y2="50" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#B56B3D" />
                            <stop offset="100%" stopColor="#824520" />
                        </linearGradient>
                        <linearGradient id="deerCoatBack" x1="0" y1="0" x2="80" y2="50" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#9A562E" />
                            <stop offset="100%" stopColor="#6C3618" />
                        </linearGradient>
                        <radialGradient id="rudolphGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#FF3B5C" stopOpacity="0.9" />
                            <stop offset="50%" stopColor="#FF3B5C" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#FF3B5C" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Shimmering stardust trail behind sleigh */}
                    <path d="M4 134 Q36 128 66 135" stroke="url(#magicTrailGrad)" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M14 144 Q42 138 68 144" stroke="url(#magicTrailGrad)" strokeWidth="2" strokeLinecap="round" />
                    <circle className="sparkle-twinkle" cx="18" cy="122" r="2.2" fill="#FBCA3F" />
                    <circle className="sparkle-twinkle" cx="34" cy="138" r="1.8" fill="#78DCCA" style={{ animationDelay: '0.4s' }} />
                    <circle className="sparkle-twinkle" cx="46" cy="116" r="2.5" fill="#FFFFFF" style={{ animationDelay: '0.8s' }} />
                    <circle className="sparkle-twinkle" cx="26" cy="150" r="1.6" fill="#FBCA3F" style={{ animationDelay: '1.1s' }} />

                    {/* Gift boxes piled in the back of the sleigh */}
                    <g transform="translate(74, 62)">
                        {/* Teal gift */}
                        <rect x="0" y="14" width="22" height="22" rx="3" fill="#78DCCA" />
                        <rect x="9" y="14" width="4" height="22" fill="#FBCA3F" />
                        <rect x="0" y="23" width="22" height="4" fill="#FBCA3F" />
                        {/* Pink gift */}
                        <rect x="18" y="4" width="20" height="24" rx="3" fill="#E94E8F" />
                        <rect x="26" y="4" width="4" height="24" fill="#FFFFFF" />
                        <rect x="18" y="14" width="20" height="4" fill="#FFFFFF" />
                        {/* Gold gift */}
                        <rect x="10" y="22" width="24" height="18" rx="3" fill="#FBCA3F" />
                        <rect x="20" y="22" width="4" height="18" fill="#D92332" />
                    </g>

                    {/* Santa sitting in the sleigh */}
                    <g transform="translate(115, 42)">
                        {/* Waving back arm */}
                        <g className="santa-wave-arm">
                            <path d="M10 34 C0 24, -4 14, 2 8" stroke="#D92332" strokeWidth="9" strokeLinecap="round" fill="none" />
                            <circle cx="2" cy="8" r="5" fill="#FFFFFF" />
                        </g>

                        {/* Santa torso */}
                        <path d="M10 32 C10 20, 32 20, 34 34 L36 52 L8 52 Z" fill="#D92332" />
                        {/* White coat trim */}
                        <ellipse cx="22" cy="26" rx="11" ry="4.5" fill="#FFFFFF" />

                        {/* Santa head */}
                        <circle cx="22" cy="17" r="10.5" fill="#FFD8BE" />
                        {/* Rosy cheek */}
                        <circle cx="26" cy="19" r="2.6" fill="#FF758F" opacity="0.55" />
                        {/* Eye */}
                        <circle cx="25.5" cy="15.5" r="1.4" fill="#1F2430" />
                        {/* Fluffy beard */}
                        <path d="M14 19 C15 29, 28 31, 31 20 C27 22, 19 22, 14 19 Z" fill="#FFFFFF" />
                        {/* Santa hat */}
                        <path d="M11 12 C12 2, 24 -2, 31 6 C26 7, 22 9, 11 12 Z" fill="#E62E3D" />
                        <rect x="10" y="9" width="21" height="5" rx="2.5" fill="#FFFFFF" />
                        <circle cx="31" cy="7" r="3.8" fill="#FFFFFF" />

                        {/* Front arm holding golden reins */}
                        <path d="M24 34 Q36 37 44 33" stroke="#C81E2B" strokeWidth="8.5" strokeLinecap="round" fill="none" />
                        <circle cx="45" cy="33" r="4.5" fill="#FFFFFF" />
                    </g>

                    {/* Ornate Sleigh (Cart) Body */}
                    <path
                        d="M66 90 C68 118, 86 132, 134 132 C168 132, 188 122, 194 98 C197 86, 208 82, 212 90 C205 100, 194 98, 186 92 C176 86, 166 96, 152 104 C132 104, 116 96, 98 88 C84 82, 72 82, 66 90 Z"
                        fill="url(#sleighBodyGrad)"
                        stroke="url(#goldTrimGrad)"
                        strokeWidth="3"
                    />
                    {/* Gold decorative side swirl */}
                    <path
                        d="M84 106 Q128 124 176 108"
                        stroke="url(#goldTrimGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                    />

                    {/* Sleigh Runners */}
                    <path
                        d="M58 148 L194 148 C210 148, 220 138, 216 128 C214 123, 208 124, 207 128"
                        stroke="url(#goldTrimGrad)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        fill="none"
                    />
                    <line x1="94" y1="130" x2="88" y2="148" stroke="url(#goldTrimGrad)" strokeWidth="4" strokeLinecap="round" />
                    <line x1="164" y1="130" x2="170" y2="148" stroke="url(#goldTrimGrad)" strokeWidth="4" strokeLinecap="round" />

                    {/* Golden Harness Reins */}
                    <path d="M160 75 Q245 88 345 80" stroke="#FBCA3F" strokeWidth="1.6" opacity="0.85" fill="none" />
                    <path d="M160 76 Q315 106 472 95" stroke="#FBCA3F" strokeWidth="1.6" opacity="0.85" fill="none" />
                    <path d="M160 75 Q380 86 600 76" stroke="#FBCA3F" strokeWidth="1.8" opacity="0.9" fill="none" />
                    <path d="M198 112 Q245 105 295 96" stroke="#D97706" strokeWidth="1.8" opacity="0.7" fill="none" />

                    {/* 3 Galloping Reindeer pulling the cart */}
                    <Reindeer x={275} y={54} scale={0.94} coatId="deerCoatBack" delay="0.15s" />
                    <Reindeer x={402} y={66} scale={1} coatId="deerCoatMain" delay="0.45s" />
                    <Reindeer x={534} y={50} scale={1.04} coatId="deerCoatMain" delay="0s" isRudolph />
                </svg>
            </div>

            {/* Grand Finale Message displayed after Santa's flight */}
            <div className="merry-christmas-finale">
                <div className="merry-christmas-pill">
                    <span className="merry-star" aria-hidden="true">✦</span>
                    <div className="merry-text-group">
                        <span className="merry-title">Merry Christmas!</span>
                        <span className="merry-subtitle">Warm Holiday Wishes from C &amp; S Badminton Complex</span>
                    </div>
                    <span className="merry-star" aria-hidden="true">✦</span>
                </div>
            </div>

            <style>{`
                .santa-sky-stage {
                    position: absolute;
                    top: clamp(114px, 13vh, 144px);
                    left: 0;
                    width: 100%;
                    height: 150px;
                    z-index: 25;
                    pointer-events: none;
                    overflow: visible;
                }

                .santa-sleigh-flight {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: clamp(270px, 42vw, 490px);
                    will-change: transform, opacity;
                    animation: santaCrossSky 17s linear infinite;
                }

                .deer-leg-front {
                    transform-box: fill-box;
                    transform-origin: 20% 10%;
                    animation: deerGallopFront 0.55s ease-in-out infinite alternate;
                }

                .deer-leg-back {
                    transform-box: fill-box;
                    transform-origin: 80% 10%;
                    animation: deerGallopBack 0.55s ease-in-out infinite alternate;
                }

                .santa-wave-arm {
                    transform-box: fill-box;
                    transform-origin: 90% 90%;
                    animation: santaWave 0.7s ease-in-out infinite alternate;
                }

                .sparkle-twinkle {
                    animation: sparklePulse 1.3s ease-in-out infinite alternate;
                }

                .merry-christmas-finale {
                    position: absolute;
                    top: 12px;
                    left: 50%;
                    transform: translate(-50%, 0);
                    width: max-content;
                    max-width: calc(100vw - 24px);
                    animation: merryReveal 17s linear infinite;
                    will-change: transform, opacity;
                }

                .merry-christmas-pill {
                    display: flex;
                    align-items: center;
                    gap: clamp(0.6rem, 2vw, 1.15rem);
                    padding: clamp(0.65rem, 1.6vw, 0.95rem) clamp(1.1rem, 3vw, 2rem);
                    border-radius: 999px;
                    background: linear-gradient(135deg, rgba(16, 28, 24, 0.84), rgba(45, 14, 24, 0.82));
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(251, 202, 63, 0.45);
                    box-shadow:
                        0 12px 35px rgba(0, 0, 0, 0.45),
                        0 0 28px rgba(251, 202, 63, 0.22),
                        inset 0 1px 0 rgba(255, 255, 255, 0.16);
                }

                .merry-text-group {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    line-height: 1.2;
                }

                .merry-title {
                    font-family: var(--font-display);
                    font-weight: 800;
                    font-size: clamp(1.15rem, 3.2vw, 1.85rem);
                    letter-spacing: 0.04em;
                    background: linear-gradient(90deg, #FFFFFF 0%, #FBCA3F 45%, #78DCCA 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    filter: drop-shadow(0 2px 10px rgba(251, 202, 63, 0.25));
                }

                .merry-subtitle {
                    font-size: clamp(0.68rem, 1.6vw, 0.85rem);
                    color: rgba(255, 255, 255, 0.86);
                    font-weight: 500;
                    margin-top: 2px;
                    letter-spacing: 0.02em;
                }

                .merry-star {
                    color: #FBCA3F;
                    font-size: clamp(1rem, 2.2vw, 1.35rem);
                    text-shadow: 0 0 12px rgba(251, 202, 63, 0.8);
                    animation: sparklePulse 1.2s ease-in-out infinite alternate;
                }

                @keyframes santaCrossSky {
                    0% {
                        transform: translateX(calc(-100% - 20px)) translateY(16px) rotate(-3deg);
                        opacity: 0;
                    }
                    5% {
                        opacity: 1;
                    }
                    20% {
                        transform: translateX(22vw) translateY(-14px) rotate(-4deg);
                    }
                    38% {
                        transform: translateX(52vw) translateY(10px) rotate(2deg);
                    }
                    57% {
                        transform: translateX(calc(100vw + 20px)) translateY(-16px) rotate(-3deg);
                        opacity: 1;
                    }
                    61%, 100% {
                        transform: translateX(calc(100vw + 20px)) translateY(-16px) rotate(-3deg);
                        opacity: 0;
                    }
                }

                @keyframes merryReveal {
                    0%, 58% {
                        opacity: 0;
                        transform: translate(-50%, 14px) scale(0.92);
                    }
                    64% {
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1.03);
                    }
                    68%, 91% {
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1);
                    }
                    97%, 100% {
                        opacity: 0;
                        transform: translate(-50%, -8px) scale(0.96);
                    }
                }

                @keyframes deerGallopFront {
                    0% { transform: rotate(-18deg); }
                    100% { transform: rotate(18deg); }
                }

                @keyframes deerGallopBack {
                    0% { transform: rotate(18deg); }
                    100% { transform: rotate(-18deg); }
                }

                @keyframes santaWave {
                    0% { transform: rotate(-10deg); }
                    100% { transform: rotate(16deg); }
                }

                @keyframes sparklePulse {
                    0% { opacity: 0.45; transform: scale(0.85); }
                    100% { opacity: 1; transform: scale(1.2); }
                }

                @media (prefers-reduced-motion: reduce) {
                    .santa-sleigh-flight {
                        display: none;
                    }
                    .merry-christmas-finale {
                        animation: none;
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1);
                    }
                    .merry-star {
                        animation: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default SantaSleigh;
