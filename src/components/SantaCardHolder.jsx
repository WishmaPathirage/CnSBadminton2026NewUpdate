import React from 'react';

/**
 * Wraps a card component with an animated Santa Claus illustration
 * peeking over the top edge and holding both sides of the card
 * without blocking pointer interactions on the underlying card.
 */
const SantaCardHolder = ({ children }) => {
    return (
        <div className="santa-card-stage">
            {/* Back layer: Santa's coat shoulders behind the card */}
            <div aria-hidden="true" className="santa-shoulders-anchor">
                <div className="santa-bob">
                    <svg
                        viewBox="0 0 420 140"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    >
                        <defs>
                            <linearGradient id="santaCoatGrad" x1="210" y1="10" x2="210" y2="140" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#E12D39" />
                                <stop offset="65%" stopColor="#B81D2A" />
                                <stop offset="100%" stopColor="#7A0E18" />
                            </linearGradient>
                            <linearGradient id="santaFurTrim" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="100%" stopColor="#DCE8F2" />
                            </linearGradient>
                        </defs>

                        {/* Cozy red coat shoulders */}
                        <path
                            d="M32 140 C38 66, 108 26, 210 26 C312 26, 382 66, 388 140 Z"
                            fill="url(#santaCoatGrad)"
                        />
                        {/* Soft shoulder highlights */}
                        <path
                            d="M64 118 C82 72, 134 46, 210 46 C286 46, 338 72, 356 118"
                            stroke="rgba(255,255,255,0.16)"
                            strokeWidth="6"
                            strokeLinecap="round"
                        />
                        {/* White fur collar */}
                        <ellipse cx="210" cy="46" rx="76" ry="20" fill="url(#santaFurTrim)" />
                    </svg>
                </div>
            </div>

            {/* Top head/hat/beard layer peeking over the top edge of the card */}
            <div aria-hidden="true" className="santa-head-anchor">
                <div className="santa-head-bob">
                    <svg
                        viewBox="0 0 260 190"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.45))',
                        }}
                    >
                        <defs>
                            <linearGradient id="santaSkin" x1="130" y1="68" x2="130" y2="146" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFE0C8" />
                                <stop offset="100%" stopColor="#F5B895" />
                            </linearGradient>
                            <linearGradient id="santaHatRed" x1="90" y1="12" x2="195" y2="92" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#EF3340" />
                                <stop offset="70%" stopColor="#C81E2B" />
                                <stop offset="100%" stopColor="#8F111B" />
                            </linearGradient>
                            <linearGradient id="santaBeardGrad" x1="130" y1="108" x2="130" y2="186" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="75%" stopColor="#F1F6FA" />
                                <stop offset="100%" stopColor="#D7E4EF" />
                            </linearGradient>
                        </defs>

                        {/* Hat drooping tail */}
                        <path
                            d="M72 72 C76 26, 128 8, 174 22 C202 30, 218 50, 222 72 C204 68, 188 64, 174 52 C154 36, 130 48, 130 68 Z"
                            fill="url(#santaHatRed)"
                        />
                        {/* Hat fold shadow */}
                        <path
                            d="M148 34 C174 34, 198 46, 216 68"
                            stroke="rgba(90, 6, 14, 0.28)"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />

                        {/* Bouncing hat pom-pom */}
                        <g className="santa-pom-bob">
                            <circle cx="222" cy="76" r="15" fill="#FFFFFF" />
                            <circle cx="218" cy="72" r="6" fill="#FFFFFF" />
                            <circle cx="225" cy="80" r="9" fill="#E3EDF5" opacity="0.5" />
                        </g>

                        {/* Ears */}
                        <circle cx="74" cy="106" r="11" fill="#F4B28D" />
                        <circle cx="186" cy="106" r="11" fill="#F4B28D" />

                        {/* Face */}
                        <ellipse cx="130" cy="106" rx="54" ry="44" fill="url(#santaSkin)" />

                        {/* Rosy cheeks */}
                        <ellipse cx="97" cy="113" rx="11" ry="7" fill="#FF758F" opacity="0.5" />
                        <ellipse cx="163" cy="113" rx="11" ry="7" fill="#FF758F" opacity="0.5" />

                        {/* Jolly eyes */}
                        <circle cx="109" cy="98" r="5" fill="#1F2430" />
                        <circle cx="107.5" cy="96.5" r="1.8" fill="#FFFFFF" />
                        <circle cx="151" cy="98" r="5" fill="#1F2430" />
                        <circle cx="149.5" cy="96.5" r="1.8" fill="#FFFFFF" />

                        {/* Fluffy white eyebrows */}
                        <path d="M96 86 Q109 79 120 86" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
                        <path d="M140 86 Q151 79 164 86" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />

                        {/* Fluffy hat fur cuff */}
                        <rect x="65" y="61" width="130" height="23" rx="11.5" fill="#FFFFFF" />
                        <circle cx="78" cy="72" r="10" fill="#FFFFFF" />
                        <circle cx="102" cy="70" r="11" fill="#FFFFFF" />
                        <circle cx="130" cy="69" r="12" fill="#FFFFFF" />
                        <circle cx="158" cy="70" r="11" fill="#FFFFFF" />
                        <circle cx="182" cy="72" r="10" fill="#FFFFFF" />
                        <path d="M74 80 Q130 85 186 80" stroke="#DCE7F1" strokeWidth="2.5" strokeLinecap="round" />

                        {/* Fluffy layered beard */}
                        <path
                            d="M72 115 C64 140, 74 166, 98 174 C108 182, 120 186, 130 186 C140 186, 152 182, 162 174 C186 166, 196 140, 188 115 C172 126, 152 132, 130 132 C108 132, 88 126, 72 115 Z"
                            fill="url(#santaBeardGrad)"
                        />
                        <circle cx="88" cy="146" r="16" fill="#FFFFFF" />
                        <circle cx="172" cy="146" r="16" fill="#FFFFFF" />
                        <circle cx="108" cy="162" r="18" fill="#FFFFFF" />
                        <circle cx="152" cy="162" r="18" fill="#FFFFFF" />
                        <circle cx="130" cy="168" r="20" fill="#FFFFFF" />

                        {/* Cheerful smile peeking under mustache */}
                        <path d="M118 127 Q130 137 142 127" stroke="#A82433" strokeWidth="4" strokeLinecap="round" fill="#7D1420" />

                        {/* Big swooping mustache */}
                        <path
                            d="M130 113 C118 107, 94 109, 85 123 C98 129, 118 126, 130 119 C142 126, 162 129, 175 123 C166 109, 142 107, 130 113 Z"
                            fill="#FFFFFF"
                            stroke="#E2ECF4"
                            strokeWidth="1.5"
                        />

                        {/* Warm round nose */}
                        <ellipse cx="130" cy="110" rx="10.5" ry="8.5" fill="#F28482" />
                        <ellipse cx="127" cy="107.5" rx="3.2" ry="2.2" fill="#FFD1D0" opacity="0.85" />
                    </svg>
                </div>
            </div>

            {/* The live, interactive card */}
            <div className="santa-card-content">
                {children}
            </div>

            {/* Front layer: Left & Right gloved hands gripping the card edges */}
            <div aria-hidden="true" className="santa-hand-anchor santa-hand-left">
                <div className="santa-hand-bob-left">
                    <svg
                        viewBox="0 0 88 96"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            filter: 'drop-shadow(4px 8px 14px rgba(0,0,0,0.45))',
                        }}
                    >
                        <defs>
                            <linearGradient id="leftSleeve" x1="0" y1="48" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#9C1420" />
                                <stop offset="100%" stopColor="#DC2B38" />
                            </linearGradient>
                            <linearGradient id="leftMitten" x1="36" y1="22" x2="84" y2="74" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="100%" stopColor="#D7E4EF" />
                            </linearGradient>
                        </defs>
                        {/* Red sleeve */}
                        <path d="M0 30 L34 26 L34 70 L0 66 Z" fill="url(#leftSleeve)" />
                        {/* Fluffy white cuff */}
                        <rect x="22" y="20" width="22" height="56" rx="11" fill="#FFFFFF" />
                        <circle cx="33" cy="28" r="8" fill="#FFFFFF" />
                        <circle cx="33" cy="48" r="9" fill="#FFFFFF" />
                        <circle cx="33" cy="68" r="8" fill="#FFFFFF" />
                        {/* Mitten gripping the card edge */}
                        <path
                            d="M38 28 C58 24, 78 30, 82 44 C86 58, 72 72, 54 72 C46 72, 40 68, 38 62 Z"
                            fill="url(#leftMitten)"
                            stroke="#C9D8E6"
                            strokeWidth="2"
                        />
                        {/* Thumb curled over */}
                        <path
                            d="M44 26 C50 14, 66 14, 68 26 C70 34, 58 38, 48 34 Z"
                            fill="#FFFFFF"
                            stroke="#C9D8E6"
                            strokeWidth="2"
                        />
                        <path d="M52 44 Q64 46 70 50" stroke="#CBD8E6" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            <div aria-hidden="true" className="santa-hand-anchor santa-hand-right">
                <div className="santa-hand-bob-right">
                    <svg
                        viewBox="0 0 88 96"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            filter: 'drop-shadow(-4px 8px 14px rgba(0,0,0,0.45))',
                        }}
                    >
                        <defs>
                            <linearGradient id="rightSleeve" x1="88" y1="48" x2="40" y2="48" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#9C1420" />
                                <stop offset="100%" stopColor="#DC2B38" />
                            </linearGradient>
                            <linearGradient id="rightMitten" x1="52" y1="22" x2="4" y2="74" gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#FFFFFF" />
                                <stop offset="100%" stopColor="#D7E4EF" />
                            </linearGradient>
                        </defs>
                        {/* Red sleeve */}
                        <path d="M88 30 L54 26 L54 70 L88 66 Z" fill="url(#rightSleeve)" />
                        {/* Fluffy white cuff */}
                        <rect x="44" y="20" width="22" height="56" rx="11" fill="#FFFFFF" />
                        <circle cx="55" cy="28" r="8" fill="#FFFFFF" />
                        <circle cx="55" cy="48" r="9" fill="#FFFFFF" />
                        <circle cx="55" cy="68" r="8" fill="#FFFFFF" />
                        {/* Mitten gripping the card edge */}
                        <path
                            d="M50 28 C30 24, 10 30, 6 44 C2 58, 16 72, 34 72 C42 72, 48 68, 50 62 Z"
                            fill="url(#rightMitten)"
                            stroke="#C9D8E6"
                            strokeWidth="2"
                        />
                        {/* Thumb curled over */}
                        <path
                            d="M44 26 C38 14, 22 14, 20 26 C18 34, 30 38, 40 34 Z"
                            fill="#FFFFFF"
                            stroke="#C9D8E6"
                            strokeWidth="2"
                        />
                        <path d="M36 44 Q24 46 18 50" stroke="#CBD8E6" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                </div>
            </div>

            <style>{`
                .santa-card-stage {
                    position: relative;
                    width: 100%;
                    max-width: 740px;
                    margin: 0 auto;
                    padding-top: clamp(86px, 13vw, 118px);
                    padding-left: clamp(12px, 2.5vw, 22px);
                    padding-right: clamp(12px, 2.5vw, 22px);
                    box-sizing: border-box;
                }

                .santa-shoulders-anchor {
                    position: absolute;
                    top: clamp(50px, 7.8vw, 72px);
                    left: 50%;
                    transform: translateX(-50%);
                    width: clamp(230px, 52vw, 340px);
                    z-index: 1;
                    pointer-events: none;
                }

                .santa-head-anchor {
                    position: absolute;
                    top: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: clamp(136px, 27vw, 182px);
                    z-index: 15;
                    pointer-events: none;
                }

                .santa-card-content {
                    position: relative;
                    z-index: 5;
                }

                .santa-hand-anchor {
                    position: absolute;
                    top: calc(50% + 36px);
                    transform: translateY(-50%);
                    width: clamp(40px, 7vw, 58px);
                    z-index: 20;
                    pointer-events: none;
                }

                .santa-hand-left {
                    left: clamp(-2px, 0.2vw, 2px);
                }

                .santa-hand-right {
                    right: clamp(-2px, 0.2vw, 2px);
                }

                .santa-bob {
                    animation: santaBob 4s ease-in-out infinite;
                }

                .santa-head-bob {
                    animation: santaHeadBob 4s ease-in-out infinite;
                    transform-origin: center bottom;
                }

                .santa-pom-bob {
                    animation: santaPomBob 2.6s ease-in-out infinite;
                }

                .santa-hand-bob-left {
                    animation: santaHandLeft 4s ease-in-out infinite;
                }

                .santa-hand-bob-right {
                    animation: santaHandRight 4s ease-in-out infinite;
                }

                @keyframes santaBob {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                }

                @keyframes santaHeadBob {
                    0%, 100% { transform: translateY(0) rotate(-0.8deg); }
                    50% { transform: translateY(-3px) rotate(0.8deg); }
                }

                @keyframes santaPomBob {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(1.5px, 3.5px); }
                }

                @keyframes santaHandLeft {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(1.5px, -2px); }
                }

                @keyframes santaHandRight {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(-1.5px, -2px); }
                }

                @media (prefers-reduced-motion: reduce) {
                    .santa-bob,
                    .santa-head-bob,
                    .santa-pom-bob,
                    .santa-hand-bob-left,
                    .santa-hand-bob-right {
                        animation: none;
                    }
                }
            `}</style>
        </div>
    );
};

export default SantaCardHolder;
