export default function ArtistHeroSVG() {
  return (
    <svg viewBox="0 0 600 700" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <radialGradient id="heroBg" cx="55%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#3C2510" />
          <stop offset="50%" stopColor="#1E1208" />
          <stop offset="100%" stopColor="#0D0B09" />
        </radialGradient>
        <linearGradient id="heroFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0D0B09" stopOpacity="1" />
          <stop offset="40%" stopColor="#0D0B09" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="heroBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="#0D0B09" />
        </linearGradient>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
        <filter id="rimLight">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient id="rimGold" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </linearGradient>
        <clipPath id="heroClip">
          <rect x="0" y="0" width="600" height="700" />
        </clipPath>
      </defs>

      {/* Background */}
      <rect width="600" height="700" fill="url(#heroBg)" />

      {/* Rim light glow behind figure */}
      <ellipse cx="420" cy="280" rx="80" ry="200" fill="#C9A84C" opacity="0.08" filter="url(#rimLight)" />

      {/* Body/torso */}
      <g clipPath="url(#heroClip)">
        {/* Jacket - dark with slight sheen */}
        <path d="M280 700 L280 420 C280 390 295 370 320 355 L370 330 L400 320 L440 315 L470 318 L500 330 L520 355 C540 375 548 400 548 430 L548 700 Z"
          fill="#1A1208" />
        {/* Jacket highlight left */}
        <path d="M280 700 L280 420 C280 390 295 370 320 355 L360 338 L340 360 C330 380 328 410 330 450 L330 700 Z"
          fill="#221810" />
        {/* Jacket collar */}
        <path d="M370 330 L390 310 L410 310 L430 330 L410 340 L390 340 Z"
          fill="#251C0E" />

        {/* Neck */}
        <path d="M385 310 L385 270 C385 265 395 260 400 260 C405 260 415 265 415 270 L415 310 Z"
          fill="#3A2810" />

        {/* Head */}
        <ellipse cx="400" cy="230" rx="58" ry="68" fill="#3A2810" />
        {/* Face highlight */}
        <ellipse cx="385" cy="220" rx="35" ry="45" fill="#4A3418" opacity="0.6" />

        {/* Hair - messy/natural */}
        <path d="M345 185 C345 160 358 148 375 142 C385 138 395 136 405 137 C425 138 445 148 455 165 C460 175 458 185 455 190 C445 178 430 170 415 168 C405 167 395 168 385 172 C370 178 360 188 355 200 C352 192 348 188 345 185 Z"
          fill="#221608" />
        {/* Hair strand left */}
        <path d="M345 185 C338 180 335 170 338 160 C340 152 347 146 355 143" fill="none" stroke="#1A1006" strokeWidth="3" />
        {/* Hair strand right */}
        <path d="M455 188 C462 182 466 172 463 162" fill="none" stroke="#1A1006" strokeWidth="2" />
        {/* Fringe */}
        <path d="M355 175 C358 165 365 158 375 154 C383 151 393 150 400 151 C412 153 422 159 428 168 C420 162 408 158 398 158 C385 158 370 165 360 175 Z"
          fill="#1A1006" />

        {/* Eye area */}
        <ellipse cx="385" cy="220" rx="8" ry="4" fill="#1A1006" opacity="0.7" />
        <ellipse cx="413" cy="218" rx="8" ry="4" fill="#1A1006" opacity="0.7" />

        {/* Nose */}
        <path d="M397 228 C395 235 393 240 390 242 C393 243 397 244 400 244 C403 244 407 243 410 242 C407 240 405 235 403 228 Z"
          fill="#2E1E0C" />

        {/* Mouth - slight smile / pensive */}
        <path d="M390 255 C393 257 397 258 400 258 C403 258 407 257 410 255" fill="none" stroke="#2A1A08" strokeWidth="1.5" strokeLinecap="round" />

        {/* Rim light on face/hair edge */}
        <path d="M455 165 C462 178 464 198 460 215 C456 232 448 248 438 260 C430 270 420 278 415 285"
          fill="none" stroke="#C9A84C" strokeWidth="2" opacity="0.3" />
        <path d="M455 165 C462 178 464 198 460 215"
          fill="none" stroke="#C9A84C" strokeWidth="3" opacity="0.2" />

        {/* Shoulder rim light */}
        <path d="M470 318 C500 330 520 355 530 385 C535 400 536 420 535 440"
          fill="none" stroke="#C9A84C" strokeWidth="2" opacity="0.2" />

        {/* Arm left - resting */}
        <path d="M280 500 L280 700 L320 700 L325 500 C322 480 308 470 295 475 Z"
          fill="#1A1208" />

        {/* Ambient glow from right */}
        <rect x="500" y="0" width="100" height="700" fill="url(#rimGold)" />
      </g>

      {/* Left side fade */}
      <rect width="600" height="700" fill="url(#heroFade)" />

      {/* Bottom fade */}
      <rect width="600" height="700" fill="url(#heroBottom)" />

      {/* Grain texture */}
      <rect width="600" height="700" fill="transparent" filter="url(#grain)" opacity="0.04" />
    </svg>
  )
}
