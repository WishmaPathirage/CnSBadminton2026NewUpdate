import React from 'react';

/**
 * Renders a realistically proportioned, anatomically detailed galloping reindeer
 * (caribou silhouette, winter neck ruff, branched antlers, articulated limbs & hooves)
 * facing right. Parameterized for depth layering across the 4-reindeer team.
 */
const RealisticReindeer = ({
    x,
    y,
    scale = 1,
    isFar = false,
    delay = '0s',
}) => {
    const bodyGrad = isFar ? 'url(#reindeerFarBody)' : 'url(#reindeerNearBody)';
    const ruffGrad = isFar ? 'url(#reindeerFarRuff)' : 'url(#reindeerNearRuff)';
    const legDark = isFar ? '#2B1B14' : '#3E261B';
    const legLight = isFar ? '#472D20' : '#6B442E';
    const antlerColor = isFar ? '#9B856E' : '#C8B093';

    return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={isFar ? 0.84 : 1}>
            {/* Far-side hind leg (driving backward) */}
            <g className="rdeer-hind-far" style={{ animationDelay: delay }}>
                <path
                    d="M34 48 C27 58, 17 69, 9 77 L2 84 L7 87 L15 79 C24 71, 33 61, 41 51 Z"
                    fill={legDark}
                />
                <path d="M2 84 L-2 88 L4 89 L7 86 Z" fill="#171210" />
            </g>

            {/* Far-side front leg (tucked mid-stride) */}
            <g className="rdeer-front-far" style={{ animationDelay: delay }}>
                <path
                    d="M98 48 C104 59, 102 68, 92 75 L84 80 L88 84 L98 78 C108 70, 110 59, 105 47 Z"
                    fill={legDark}
                />
                <path d="M84 80 L80 84 L85 86 L88 83 Z" fill="#171210" />
            </g>

            {/* Realistic torso, arched back, withers & muscular haunch */}
            <path
                d="M24 38 C28 28, 42 26, 62 28 C78 29, 89 24, 98 18 C106 12, 113 5, 119 3 L127 11 C122 21, 116 34, 109 44 C101 55, 86 58, 66 56 C48 54, 34 55, 25 49 C21 45, 22 41, 24 38 Z"
                fill={bodyGrad}
            />

            {/* Subtle pale flank/belly winter coat shading */}
            <path
                d="M36 49 C54 54, 78 55, 95 49 C80 51, 56 50, 36 49 Z"
                fill="#C7B6A2"
                opacity={isFar ? 0.25 : 0.48}
            />

            {/* Tail (short caribou winter tail) */}
            <path d="M24 36 C17 34, 13 36, 14 40 C16 42, 20 42, 25 41 Z" fill="#D5C8B8" />

            {/* Thick winter neck ruff / mane */}
            <path
                d="M96 36 C103 44, 112 43, 117 34 C121 26, 122 18, 120 13 C114 19, 106 28, 96 36 Z"
                fill={ruffGrad}
            />

            {/* Head & realistic angular deer muzzle */}
            <path
                d="M117 6 C122 3, 129 4, 135 7 L149 11 C152 12, 152 16, 148 18 L134 21 C127 22, 121 19, 117 14 Z"
                fill={bodyGrad}
            />
            {/* Dark muzzle tip & natural nostril */}
            <path d="M144 10 L150 11.5 C152 12.5, 151.5 16, 148 17.5 L143 17 Z" fill="#2A1C16" />
            <circle cx="147.5" cy="13" r="1" fill="#120C0A" />

            {/* Swept-back pointed ear */}
            <path d="M120 6 C113 1, 107 0, 105 3 C107 6, 112 8, 118 9 Z" fill={legLight} />

            {/* Realistic eye */}
            <ellipse cx="131" cy="10.5" rx="1.8" ry="1.4" fill="#16110F" />
            <circle cx="131.5" cy="10" r="0.5" fill="#EDE4D8" />

            {/* Multi-tine branched antlers (sweeping crown + brow tines) */}
            <g stroke={antlerColor} strokeLinecap="round" strokeLinejoin="round" fill="none">
                {/* Main sweeping beam */}
                <path d="M123 5 C119 -7, 109 -17, 96 -23 M108 -16 C105 -23, 101 -28, 95 -31 M113 -12 C113 -20, 114 -26, 111 -31" strokeWidth="2.1" />
                {/* Forward brow & bez tines */}
                <path d="M122 3 C126 -3, 133 -6, 140 -5 M128 -3 L131 -9" strokeWidth="1.7" />
                {/* Secondary far antler */}
                <path d="M126 5 C124 -6, 116 -15, 105 -21 M117 -14 C116 -21, 117 -26, 119 -30" strokeWidth="1.5" opacity="0.72" />
            </g>

            {/* Moonlight rim highlight along back & neck */}
            {!isFar && (
                <path
                    d="M27 33 C42 26, 72 28, 94 21 C104 16, 112 9, 119 5"
                    stroke="rgba(220, 238, 255, 0.42)"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    fill="none"
                />
            )}

            {/* Leather harness collar, brass bell & girth strap */}
            <path d="M97 22 C104 29, 108 38, 106 47" stroke="#3D1A12" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M97 22 C104 29, 108 38, 106 47" stroke="#B8863B" strokeWidth="1" strokeDasharray="3 4" strokeLinecap="round" fill="none" />
            <circle cx="107.5" cy="43" r="2.7" fill="url(#brassGrad)" />
            <path d="M72 28 C71 39, 71 48, 72 56" stroke="#2D150E" strokeWidth="2.4" fill="none" />

            {/* Near-side hind leg (extended power stride) */}
            <g className="rdeer-hind-near" style={{ animationDelay: delay }}>
                <path
                    d="M28 40 C22 52, 13 64, 4 73 L-5 81 L0 85 L10 77 C21 67, 31 55, 38 43 Z"
                    fill={legLight}
                />
                <path d="M-5 81 L-9 85 L-2 87 L1 84 Z" fill="#171210" />
            </g>

            {/* Near-side front leg (reaching forward mid-air) */}
            <g className="rdeer-front-near" style={{ animationDelay: delay }}>
                <path
                    d="M100 40 C112 45, 126 51, 137 58 L145 64 L141 68 L131 62 C119 56, 107 51, 95 45 Z"
                    fill={legLight}
                />
                <path d="M145 64 L149 67 L144 70 L140 67 Z" fill="#171210" />
            </g>

            {/* Faint cold winter breath mist */}
            {!isFar && (
                <ellipse
                    className="breath-mist"
                    cx="157"
                    cy="15"
                    rx="6"
                    ry="3"
                    fill="rgba(225, 240, 255, 0.25)"
                    style={{ animationDelay: delay }}
                />
            )}
        </g>
    );
};

/**
 * Realistic cinematic Santa Claus riding a carved wood-and-brass sleigh
 * packed with wrapped gifts, pulled across the homepage Hero sky by
 * 4 realistically proportioned galloping reindeer, followed by a
 * classic "Merry Christmas" greeting.
 */
const SantaSleigh = () => {
    return (
        <div aria-hidden="true" className="santa-sky-stage">
            <div className="santa-sleigh-flight">
                <svg
                    viewBox="0 0 920 225"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        filter: 'drop-shadow(0 16px 28px rgba(0, 0, 0, 0.65))',
                    }}
                >
                    <defs>
                        {/* Warm oil lantern illumination */}
                        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#FFE694" stopOpacity="0.85" />
                            <stop offset="35%" stopColor="#F5A623" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
                        </radialGradient>

                        {/* Sleigh lacquer, carved wood & burnished brass */}
                        <linearGradient id="sleighLacquer" x1="150" y1="88" x2="170" y2="178" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#9B1B26" />
                            <stop offset="45%" stopColor="#6E1019" />
                            <stop offset="100%" stopColor="#3B070D" />
                        </linearGradient>
                        <linearGradient id="sleighPanelDark" x1="90" y1="115" x2="220" y2="175" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#5C0D14" />
                            <stop offset="100%" stopColor="#280508" />
                        </linearGradient>
                        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FCE7A2" />
                            <stop offset="45%" stopColor="#D4A13B" />
                            <stop offset="100%" stopColor="#7C5314" />
                        </linearGradient>
                        <linearGradient id="runnerSteel" x1="60" y1="185" x2="285" y2="170" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#8E7952" />
                            <stop offset="50%" stopColor="#F3DA99" />
                            <stop offset="100%" stopColor="#9B7A3B" />
                        </linearGradient>

                        {/* Santa realistic velvet cloak, skin & beard */}
                        <linearGradient id="velvetCloak" x1="130" y1="55" x2="195" y2="135" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#A61C28" />
                            <stop offset="55%" stopColor="#751019" />
                            <stop offset="100%" stopColor="#43070D" />
                        </linearGradient>
                        <linearGradient id="santaSkinReal" x1="168" y1="45" x2="192" y2="66" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#E9B496" />
                            <stop offset="100%" stopColor="#BA7E62" />
                        </linearGradient>
                        <linearGradient id="beardSilver" x1="175" y1="56" x2="184" y2="92" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#F4F6F9" />
                            <stop offset="65%" stopColor="#D8DEE6" />
                            <stop offset="100%" stopColor="#9DA8B6" />
                        </linearGradient>

                        {/* Realistic Reindeer coats */}
                        <linearGradient id="reindeerNearBody" x1="25" y1="10" x2="125" y2="55" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#7D5035" />
                            <stop offset="55%" stopColor="#5C3823" />
                            <stop offset="100%" stopColor="#3B2214" />
                        </linearGradient>
                        <linearGradient id="reindeerFarBody" x1="25" y1="10" x2="125" y2="55" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#5A3724" />
                            <stop offset="100%" stopColor="#2E1A10" />
                        </linearGradient>
                        <linearGradient id="reindeerNearRuff" x1="100" y1="14" x2="120" y2="42" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#DED3C3" />
                            <stop offset="100%" stopColor="#9E8D7B" />
                        </linearGradient>
                        <linearGradient id="reindeerFarRuff" x1="100" y1="14" x2="120" y2="42" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#A99A89" />
                            <stop offset="100%" stopColor="#716254" />
                        </linearGradient>

                        {/* Subtle frost wake gradient */}
                        <linearGradient id="frostWake" x1="0" y1="178" x2="95" y2="178" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="rgba(210, 232, 255, 0)" />
                            <stop offset="100%" stopColor="rgba(235, 245, 255, 0.42)" />
                        </linearGradient>
                    </defs>

                    {/* Soft winter air wake & golden embers behind runners */}
                    <path d="M4 182 Q44 176 82 183" stroke="url(#frostWake)" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M18 190 Q52 186 84 190" stroke="url(#frostWake)" strokeWidth="1.4" strokeLinecap="round" />
                    <circle className="ember-twinkle" cx="28" cy="172" r="1.4" fill="#FCE7A2" />
                    <circle className="ember-twinkle" cx="48" cy="186" r="1.1" fill="#DCEEFF" style={{ animationDelay: '0.5s' }} />
                    <circle className="ember-twinkle" cx="62" cy="166" r="1.6" fill="#F5C451" style={{ animationDelay: '0.9s' }} />

                    {/* Warm lantern ambient pool over front of sleigh */}
                    <circle cx="255" cy="116" r="56" fill="url(#lanternGlow)" />

                    {/* Gift Sack & Realistically Shaded Parcels in Sleigh */}
                    <g transform="translate(96, 70)">
                        {/* Heavy canvas/burlap gift sack */}
                        <path
                            d="M6 48 C2 28, 12 10, 26 8 C38 6, 48 16, 52 34 L50 56 L6 54 Z"
                            fill="#6B4C35"
                            stroke="#4A3221"
                            strokeWidth="1.5"
                        />
                        <path d="M16 14 Q26 24 38 14" stroke="#8C674B" strokeWidth="1.8" fill="none" />
                        {/* Burgundy velvet parcel */}
                        <path d="M30 22 L54 17 L60 44 L36 49 Z" fill="#6F131D" stroke="#450910" strokeWidth="1" />
                        <path d="M42 19.5 L48 46.5 M33 35 L57 30" stroke="#D4A13B" strokeWidth="2.2" />
                        {/* Champagne gold parcel */}
                        <path d="M46 32 L68 29 L70 52 L48 54 Z" fill="#B88E44" stroke="#7A5A22" strokeWidth="1" />
                        <path d="M57 30.5 L59 53 M47 43 L69 41" stroke="#7A121C" strokeWidth="2" />
                        {/* Ivory gift with crimson ribbon */}
                        <path d="M18 35 L40 33 L42 54 L20 55 Z" fill="#D9D0C1" stroke="#9C9182" strokeWidth="1" />
                        <path d="M29 34 L31 54.5" stroke="#8B1722" strokeWidth="2" />
                    </g>

                    {/* Realistic Santa Claus (St. Nicholas) */}
                    <g transform="translate(132, 34)">
                        {/* Wind-swept fur-trimmed crimson cloak flowing behind */}
                        <path
                            className="cloak-flutter"
                            d="M28 32 C12 36, -6 46, -18 58 C-6 61, 8 60, 22 54 Z"
                            fill="url(#velvetCloak)"
                        />

                        {/* Torso / Velvet Coat */}
                        <path
                            d="M24 30 C28 24, 46 24, 52 34 L54 74 L18 74 C18 56, 20 40, 24 30 Z"
                            fill="url(#velvetCloak)"
                        />
                        {/* Realistic coat creases & dark leather belt */}
                        <path d="M31 35 C34 46, 33 58, 30 68" stroke="rgba(35, 4, 8, 0.45)" strokeWidth="1.8" fill="none" />
                        <path d="M20 58 Q37 61 53 58" stroke="#1E1410" strokeWidth="5.5" fill="none" />
                        <rect x="40" y="54.5" width="7" height="7" rx="1" stroke="url(#brassGrad)" strokeWidth="1.6" fill="none" />

                        {/* Shearling / fur shoulder collar */}
                        <path
                            d="M22 30 C28 23, 46 22, 52 29 C48 35, 30 36, 22 30 Z"
                            fill="#DDE3EA"
                        />

                        {/* Realistic adult head in 3/4 profile facing right */}
                        <path
                            d="M32 18 C32 11, 39 7, 46 9 C51 11, 53 16, 52 22 C50 26, 44 28, 38 26 C34 24, 32 21, 32 18 Z"
                            fill="url(#santaSkinReal)"
                        />
                        {/* Sculpted brow, nose bridge & eye */}
                        <path d="M49 14 L54 17.5 L50 19.5" fill="#D59A7B" />
                        <path d="M44 13.5 Q47 12.5 50 13.5" stroke="#DDE3EA" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                        <ellipse cx="47.5" cy="15.2" rx="1.4" ry="1.1" fill="#1F1916" />

                        {/* Natural textured silver-white beard & mustache */}
                        <path
                            d="M35 20 C35 32, 38 45, 44 50 C50 47, 53 36, 52 21 C49 24, 42 24, 35 20 Z"
                            fill="url(#beardSilver)"
                        />
                        <path d="M41 26 C42 35, 43 42, 44 47 M47 25 C47 34, 47 41, 46 46" stroke="#B6C0CC" strokeWidth="0.9" fill="none" />
                        {/* Sculpted mustache */}
                        <path
                            d="M49 19.5 C46 19, 41 21, 39 24 C43 24, 47 23, 50 21.5 C52 23, 55 23, 56 21 C54 19.5, 51 19, 49 19.5 Z"
                            fill="#F4F6F9"
                        />

                        {/* Velvety winter Santa cap with natural drape */}
                        <path
                            d="M30 13 C31 3, 41 -1, 49 4 C44 6, 36 8, 30 13 Z"
                            fill="url(#velvetCloak)"
                        />
                        <path
                            d="M30 13 C24 12, 18 15, 16 20 C21 20, 26 17, 30 13 Z"
                            fill="#751019"
                        />
                        <circle cx="15" cy="20" r="3.4" fill="#DCE3EC" />
                        <path d="M29 12 C36 8, 45 8, 51 12 C48 15, 34 15, 29 12 Z" fill="#E6ECF2" />

                        {/* Arm & dark leather glove holding taut reins */}
                        <path
                            d="M38 35 C46 41, 56 44, 65 42"
                            stroke="#8A1520"
                            strokeWidth="8.5"
                            strokeLinecap="round"
                            fill="none"
                        />
                        <path d="M56 38 C59 38, 62 42, 60 46" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
                        <ellipse cx="66" cy="42" rx="4.5" ry="3.8" fill="#231915" />
                    </g>

                    {/* Carved Wooden & Brass Sleigh (Cart) */}
                    <g>
                        {/* Main curved sleigh shell */}
                        <path
                            d="M84 114 C86 146, 108 168, 168 168 C214 168, 240 154, 248 122 C252 106, 264 100, 269 108 C264 116, 254 116, 244 108 C234 102, 222 114, 204 126 C182 126, 162 116, 138 106 C118 98, 94 100, 84 114 Z"
                            fill="url(#sleighLacquer)"
                        />
                        {/* Recessed carved wood side panel */}
                        <path
                            d="M104 124 C112 146, 134 156, 174 156 C206 156, 224 146, 232 126 C214 134, 184 134, 152 124 C132 118, 114 118, 104 124 Z"
                            fill="url(#sleighPanelDark)"
                            stroke="url(#brassGrad)"
                            strokeWidth="1.4"
                        />
                        {/* Brass top rail trim & filigree */}
                        <path
                            d="M84 114 C94 100, 118 98, 138 106 C162 116, 182 126, 204 126 C222 114, 234 102, 244 108 C254 116, 264 116, 269 108"
                            stroke="url(#brassGrad)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            fill="none"
                        />
                        {/* Moonlight edge highlight */}
                        <path
                            d="M90 107 C106 99, 126 101, 146 109"
                            stroke="rgba(220, 238, 255, 0.45)"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            fill="none"
                        />

                        {/* Forged steel & gold sleigh runners + struts */}
                        <path
                            d="M122 164 L112 184 M168 167 L166 184 M218 160 L226 184"
                            stroke="url(#brassGrad)"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <path
                            d="M66 184 L244 184 C266 184, 280 170, 276 156 C274 149, 266 150, 265 156"
                            stroke="url(#runnerSteel)"
                            strokeWidth="4.6"
                            strokeLinecap="round"
                            fill="none"
                        />

                        {/* Hanging brass oil lantern at bow */}
                        <g transform="translate(249, 108)">
                            <path d="M4 0 L4 5" stroke="#2D221A" strokeWidth="1.6" />
                            <rect x="0" y="5" width="8" height="10" rx="1.5" fill="#FFE28A" stroke="#7C5314" strokeWidth="1.5" />
                            <path d="M-1 5 L4 2 L9 5 Z" fill="#4E3510" />
                        </g>
                    </g>

                    {/* Taut Leather & Brass Harness Reins connecting Santa to all 4 Reindeer */}
                    <g fill="none" strokeLinecap="round">
                        <path d="M198 76 Q300 94 448 80" stroke="#9B7538" strokeWidth="1.3" opacity="0.72" />
                        <path d="M198 76 Q320 105 478 90" stroke="#C5984B" strokeWidth="1.4" opacity="0.88" />
                        <path d="M198 76 Q430 92 678 72" stroke="#9B7538" strokeWidth="1.3" opacity="0.72" />
                        <path d="M198 76 Q455 104 714 83" stroke="#D4A453" strokeWidth="1.5" opacity="0.92" />
                        {/* Sleigh shaft traces */}
                        <path d="M262 150 Q315 138 380 120" stroke="#4D2818" strokeWidth="2.2" opacity="0.85" />
                        <path d="M425 118 Q510 112 608 106" stroke="#4D2818" strokeWidth="1.8" opacity="0.75" />
                    </g>

                    {/* 4 Realistic Reindeer Team (2 Wheelers + 2 Leaders, far/near depth) */}
                    <RealisticReindeer x={324} y={58} scale={0.9} isFar delay="0.18s" />
                    <RealisticReindeer x={352} y={70} scale={0.96} delay="0s" />
                    <RealisticReindeer x={552} y={50} scale={0.92} isFar delay="0.34s" />
                    <RealisticReindeer x={582} y={62} scale={1.0} delay="0.14s" />
                </svg>
            </div>

            {/* Classic Editorial "Merry Christmas" Finale Message */}
            <div className="merry-christmas-finale">
                <div className="merry-christmas-pill">
                    <span className="merry-star" aria-hidden="true">✦</span>
                    <div className="merry-text-group">
                        <span className="merry-title">Merry Christmas</span>
                        <span className="merry-subtitle">Season&apos;s Greetings from C &amp; S Badminton Complex</span>
                    </div>
                    <span className="merry-star" aria-hidden="true">✦</span>
                </div>
            </div>

            <style>{`
                .santa-sky-stage {
                    position: absolute;
                    top: clamp(110px, 12.5vh, 140px);
                    left: 0;
                    width: 100%;
                    height: 170px;
                    z-index: 25;
                    pointer-events: none;
                    overflow: visible;
                }

                .santa-sleigh-flight {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: clamp(320px, 48vw, 590px);
                    will-change: transform, opacity;
                    animation: santaCrossSky 17s linear infinite;
                }

                .rdeer-front-near {
                    transform-box: fill-box;
                    transform-origin: 15% 15%;
                    animation: rdeerGallopA 0.52s ease-in-out infinite alternate;
                }

                .rdeer-front-far {
                    transform-box: fill-box;
                    transform-origin: 20% 15%;
                    animation: rdeerGallopB 0.52s ease-in-out infinite alternate;
                }

                .rdeer-hind-near {
                    transform-box: fill-box;
                    transform-origin: 85% 15%;
                    animation: rdeerGallopB 0.52s ease-in-out infinite alternate;
                }

                .rdeer-hind-far {
                    transform-box: fill-box;
                    transform-origin: 80% 15%;
                    animation: rdeerGallopA 0.52s ease-in-out infinite alternate;
                }

                .cloak-flutter {
                    transform-box: fill-box;
                    transform-origin: 100% 35%;
                    animation: cloakWave 0.65s ease-in-out infinite alternate;
                }

                .breath-mist {
                    animation: breathPulse 1.4s ease-out infinite;
                }

                .ember-twinkle {
                    animation: sparklePulse 1.2s ease-in-out infinite alternate;
                }

                .merry-christmas-finale {
                    position: absolute;
                    top: 14px;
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
                    gap: clamp(0.75rem, 2.2vw, 1.35rem);
                    padding: clamp(0.7rem, 1.6vw, 1rem) clamp(1.3rem, 3.2vw, 2.3rem);
                    border-radius: 999px;
                    background: linear-gradient(135deg, rgba(14, 22, 20, 0.86), rgba(40, 12, 18, 0.84));
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                    border: 1px solid rgba(224, 182, 92, 0.48);
                    box-shadow:
                        0 14px 36px rgba(0, 0, 0, 0.55),
                        0 0 32px rgba(224, 182, 92, 0.18),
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
                    font-family: Georgia, 'Palatino Linotype', 'Book Antiqua', serif;
                    font-weight: 700;
                    font-style: italic;
                    font-size: clamp(1.35rem, 3.5vw, 2.1rem);
                    letter-spacing: 0.03em;
                    background: linear-gradient(90deg, #FFF7E2 0%, #F3C969 50%, #FCE7A2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    filter: drop-shadow(0 2px 10px rgba(243, 201, 105, 0.25));
                }

                .merry-subtitle {
                    font-size: clamp(0.68rem, 1.5vw, 0.84rem);
                    color: rgba(245, 240, 232, 0.85);
                    font-weight: 500;
                    margin-top: 3px;
                    letter-spacing: 0.04em;
                }

                .merry-star {
                    color: #F3C969;
                    font-size: clamp(0.95rem, 2vw, 1.25rem);
                    text-shadow: 0 0 12px rgba(243, 201, 105, 0.75);
                    animation: sparklePulse 1.3s ease-in-out infinite alternate;
                }

                @keyframes santaCrossSky {
                    0% {
                        transform: translateX(calc(-100% - 30px)) translateY(14px) rotate(-2deg);
                        opacity: 0;
                    }
                    5% {
                        opacity: 1;
                    }
                    22% {
                        transform: translateX(22vw) translateY(-12px) rotate(-2.8deg);
                    }
                    40% {
                        transform: translateX(52vw) translateY(8px) rotate(1.6deg);
                    }
                    57% {
                        transform: translateX(calc(100vw + 30px)) translateY(-14px) rotate(-2.2deg);
                        opacity: 1;
                    }
                    61%, 100% {
                        transform: translateX(calc(100vw + 30px)) translateY(-14px) rotate(-2.2deg);
                        opacity: 0;
                    }
                }

                @keyframes merryReveal {
                    0%, 58% {
                        opacity: 0;
                        transform: translate(-50%, 14px) scale(0.94);
                    }
                    64% {
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1.02);
                    }
                    68%, 91% {
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1);
                    }
                    97%, 100% {
                        opacity: 0;
                        transform: translate(-50%, -8px) scale(0.97);
                    }
                }

                @keyframes rdeerGallopA {
                    0% { transform: rotate(-14deg); }
                    100% { transform: rotate(15deg); }
                }

                @keyframes rdeerGallopB {
                    0% { transform: rotate(14deg); }
                    100% { transform: rotate(-15deg); }
                }

                @keyframes cloakWave {
                    0% { transform: rotate(-4deg) scaleX(0.96); }
                    100% { transform: rotate(5deg) scaleX(1.04); }
                }

                @keyframes breathPulse {
                    0% { opacity: 0.35; transform: translate(0, 0) scale(0.8); }
                    100% { opacity: 0; transform: translate(8px, -3px) scale(1.5); }
                }

                @keyframes sparklePulse {
                    0% { opacity: 0.45; transform: scale(0.85); }
                    100% { opacity: 1; transform: scale(1.18); }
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
