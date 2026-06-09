export default function DriedBranchSVG() {
  return (
    <svg width="120" height="300" viewBox="0 0 120 300" xmlns="http://www.w3.org/2000/svg">
      {/* Main stem */}
      <path d="M60 295 C58 260 55 220 52 185 C50 158 48 130 50 105 C52 85 56 65 60 45 C62 30 62 15 60 5"
        stroke="#8B6914" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Branch 1 - right */}
      <path d="M55 240 C70 230 85 225 95 228" stroke="#8B6914" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="96" cy="227" rx="7" ry="4" fill="#C4A35A" opacity="0.75" transform="rotate(-15 96 227)" />
      <ellipse cx="88" cy="222" rx="5" ry="3" fill="#C4A35A" opacity="0.6" transform="rotate(-20 88 222)" />
      {/* Branch 2 - left */}
      <path d="M53 210 C40 200 28 196 20 200" stroke="#8B6914" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="19" cy="199" rx="7" ry="4" fill="#C4A35A" opacity="0.7" transform="rotate(10 19 199)" />
      {/* Branch 3 - right */}
      <path d="M52 175 C66 165 78 162 86 166" stroke="#8B6914" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="87" cy="165" rx="6" ry="3.5" fill="#C4A35A" opacity="0.65" transform="rotate(-10 87 165)" />
      <ellipse cx="80" cy="160" rx="5" ry="3" fill="#C4A35A" opacity="0.55" transform="rotate(-25 80 160)" />
      {/* Branch 4 - left */}
      <path d="M51 145 C38 135 26 132 18 137" stroke="#8B6914" strokeWidth="1" fill="none" strokeLinecap="round" />
      <ellipse cx="17" cy="136" rx="6" ry="3.5" fill="#C4A35A" opacity="0.6" transform="rotate(15 17 136)" />
      {/* Branch 5 - right small */}
      <path d="M53 115 C65 108 74 107 79 111" stroke="#8B6914" strokeWidth="1" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="110" rx="5" ry="3" fill="#C4A35A" opacity="0.6" transform="rotate(-8 80 110)" />
      {/* Branch 6 - left */}
      <path d="M52 88 C40 80 30 78 24 82" stroke="#8B6914" strokeWidth="1" fill="none" strokeLinecap="round" />
      <ellipse cx="23" cy="81" rx="5" ry="3" fill="#C4A35A" opacity="0.55" transform="rotate(12 23 81)" />
      {/* Branch 7 - right (near top) */}
      <path d="M55 62 C66 55 74 54 78 58" stroke="#8B6914" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <ellipse cx="79" cy="57" rx="4" ry="2.5" fill="#C4A35A" opacity="0.5" transform="rotate(-12 79 57)" />
      {/* Small leaves on main stem */}
      <ellipse cx="54" cy="268" rx="4" ry="2.5" fill="#A07820" opacity="0.5" transform="rotate(-35 54 268)" />
      <ellipse cx="52" cy="195" rx="3.5" ry="2" fill="#A07820" opacity="0.45" transform="rotate(20 52 195)" />
      <ellipse cx="51" cy="130" rx="3" ry="2" fill="#A07820" opacity="0.4" transform="rotate(-15 51 130)" />
    </svg>
  )
}
