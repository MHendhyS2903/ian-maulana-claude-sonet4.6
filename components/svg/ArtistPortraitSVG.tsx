export default function ArtistPortraitSVG() {
  return (
    <svg width="420" height="520" viewBox="0 0 420 520" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="portraitBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C1410" />
          <stop offset="100%" stopColor="#0A0806" />
        </linearGradient>
        <radialGradient id="portraitLight" cx="30%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#2E1C0C" stopOpacity="0.8" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="portraitRim" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.25" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <linearGradient id="portraitBottom" x1="0" y1="0.7" x2="0" y2="1">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor="#0D0B09" />
        </linearGradient>
        <filter id="portraitGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feBlend in="SourceGraphic" mode="multiply" />
        </filter>
      </defs>
      <rect width="420" height="520" fill="url(#portraitBg)" />
      <rect width="420" height="520" fill="url(#portraitLight)" />

      {/* Sweater/body */}
      <path d="M80 520 L80 380 C80 350 100 325 130 310 L170 290 L200 280 L230 275 L260 278 L300 290 L340 310 C365 325 380 355 380 385 L380 520 Z"
        fill="#1E2818" />
      {/* Sweater texture lines */}
      <path d="M130 310 L120 380 L115 450" stroke="#253320" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M300 310 L305 380 L308 450" stroke="#253320" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Neck */}
      <path d="M188 275 L188 240 C188 232 198 226 210 226 C222 226 232 232 232 240 L232 275 Z"
        fill="#3A2810" />

      {/* Head - slight 3/4 angle */}
      <ellipse cx="210" cy="195" rx="62" ry="72" fill="#3A2810" />
      {/* Face light area */}
      <ellipse cx="195" cy="185" rx="38" ry="52" fill="#4A3418" opacity="0.5" />

      {/* Hair */}
      <path d="M150 170 C148 142 162 126 180 118 C192 112 204 110 216 111 C238 113 258 126 268 145 C274 158 272 172 268 178 C255 162 238 153 220 151 C208 150 197 151 186 156 C168 163 156 178 150 188 C148 180 148 175 150 170 Z"
        fill="#1A1006" />
      {/* Hair fringe */}
      <path d="M158 178 C162 165 172 156 184 151 C194 147 205 146 214 147 C228 149 240 157 248 168 C238 158 222 153 210 153 C194 153 176 163 164 178 Z"
        fill="#120C04" />
      {/* Hair side left */}
      <path d="M150 170 C144 162 140 152 143 140" fill="none" stroke="#120C04" strokeWidth="4" strokeLinecap="round" />

      {/* Eyes */}
      <ellipse cx="193" cy="185" rx="9" ry="5" fill="#120C04" opacity="0.8" />
      <ellipse cx="223" cy="183" rx="9" ry="5" fill="#120C04" opacity="0.8" />
      {/* Eye highlights */}
      <circle cx="196" cy="183" r="2" fill="#5A3A18" opacity="0.6" />
      <circle cx="226" cy="181" r="2" fill="#5A3A18" opacity="0.6" />

      {/* Nose */}
      <path d="M206 200 C204 208 202 214 199 216 C203 218 207 219 210 219 C213 219 217 218 221 216 C218 214 216 208 214 200 Z"
        fill="#2E1E0C" opacity="0.7" />

      {/* Mouth - pensive */}
      <path d="M198 232 C202 234 206 235 210 235 C214 235 218 234 222 232" fill="none" stroke="#2A1A08" strokeWidth="1.8" strokeLinecap="round" />

      {/* Rim light on right side of face/hair */}
      <path d="M268 145 C276 162 278 185 274 205 C270 225 260 243 248 258"
        fill="none" stroke="#C9A84C" strokeWidth="2.5" opacity="0.25" />
      {/* Shoulder rim */}
      <path d="M300 290 C330 302 355 325 370 355 C378 372 380 395 379 415"
        fill="none" stroke="#C9A84C" strokeWidth="2" opacity="0.15" />

      {/* Right side rim gradient */}
      <rect width="420" height="520" fill="url(#portraitRim)" />

      {/* Bottom fade to match section bg */}
      <rect width="420" height="520" fill="url(#portraitBottom)" />

      {/* Grain overlay */}
      <rect width="420" height="520" fill="#3A2810" opacity="0.03" filter="url(#portraitGrain)" />

      {/* Name overlay text */}
      <text x="24" y="472" fontFamily="'Dancing Script', cursive" fontSize="30" fill="#F2EAD8" opacity="0.65">Ian</text>
      <text x="24" y="504" fontFamily="'Dancing Script', cursive" fontSize="30" fill="#F2EAD8" opacity="0.65">Maulana</text>
    </svg>
  )
}
