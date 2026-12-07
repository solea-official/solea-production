"use client";

/** Decorative animation only. Login credentials and form handling live in Login. */
export function SoleaLoginScene() {
  return (
    <div className="solea-login-scene" aria-hidden="true">
      <div className="solea-login-actor">
        <svg className="solea-login-character" viewBox="0 0 235 445" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
          <defs>
            <linearGradient id="solea-shirt" x1="30" y1="100" x2="197" y2="300" gradientUnits="userSpaceOnUse"><stop stopColor="#213b57"/><stop offset="1" stopColor="#071626"/></linearGradient>
            <linearGradient id="solea-skin" x1="65" y1="65" x2="158" y2="187" gradientUnits="userSpaceOnUse"><stop stopColor="#ffd5a5"/><stop offset="1" stopColor="#e9a36d"/></linearGradient>
          </defs>
          <ellipse cx="114" cy="432" rx="91" ry="10" fill="#020b16" opacity=".32"/>
          <g className="solea-actor-leg-a">
            <path d="M93 276 L100 371 L77 416 L106 421 L139 370 L130 268" fill="#c4a17a" stroke="#8e7056" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M77 405 Q66 414 59 421 Q50 437 74 438 L116 438 Q127 432 107 420 L104 411Z" fill="#f7f4ec" stroke="#d6c9b8" strokeWidth="3"/>
          </g>
          <g className="solea-actor-leg-b">
            <path d="M120 275 L156 365 L162 416 L191 416 L188 359 L152 263" fill="#dbb38b" stroke="#947456" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M160 408 L158 427 Q157 439 174 439 L213 438 Q226 433 206 421 L189 409Z" fill="#f7f4ec" stroke="#d6c9b8" strokeWidth="3"/>
          </g>
          <path d="M86 264 L157 258 L153 293 Q127 302 94 290Z" fill="#bb916b"/>
          <path d="M76 151 Q95 136 136 143 Q162 145 170 167 L177 274 Q127 290 77 267 L69 182 Q67 160 76 151Z" fill="url(#solea-shirt)" stroke="#d7a951" strokeWidth="2"/>
          <path d="M94 154 L113 169 L132 152" stroke="#d5ab5b" strokeWidth="5" strokeLinecap="round"/>
          <path d="M115 173 L114 217" stroke="#314967" strokeWidth="3"/>
          <rect x="140" y="183" width="22" height="26" rx="5" fill="#d3aa56"/>
          <text x="151" y="202" textAnchor="middle" fontFamily="Georgia,serif" fontSize="19" fill="#0a1c2d">S</text>
          <g className="solea-actor-arm-a">
            <path d="M79 172 Q56 176 49 201 L35 253 Q32 267 43 272 Q54 276 60 260 L82 215Z" fill="#eab07f" stroke="#c58c63" strokeWidth="3"/>
            <path d="M79 167 Q64 163 56 181 L48 209 L72 222 L90 187Z" fill="#13283f" stroke="#d5ab5b" strokeWidth="3"/>
          </g>
          <g className="solea-actor-arm-b">
            <path d="M160 175 Q190 192 194 228 L183 249 Q174 263 163 249 Q157 242 166 225 L147 205Z" fill="#e9ae7e" stroke="#c58c63" strokeWidth="3"/>
            <path d="M156 162 Q176 162 186 190 L187 209 L159 219 L144 183Z" fill="#142b43" stroke="#d5ab5b" strokeWidth="3"/>
          </g>
          <path d="M108 129 L109 159 Q119 169 134 158 L129 128Z" fill="#d99c71"/>
          <ellipse cx="115" cy="91" rx="47" ry="56" fill="url(#solea-skin)" stroke="#a8744c" strokeWidth="2"/>
          <path d="M69 88 Q55 42 83 31 Q92 8 117 21 Q146 2 167 36 Q177 64 161 84 Q158 56 141 59 Q114 65 101 49 Q90 72 69 88Z" fill="#352219"/>
          <path d="M80 53 Q91 27 114 40 M123 33 Q154 27 159 53" stroke="#513123" strokeWidth="9" strokeLinecap="round"/>
          <ellipse cx="71" cy="106" rx="9" ry="14" fill="#eab284"/>
          <path d="M97 93 Q106 87 114 93 M134 92 Q142 86 151 93" stroke="#533629" strokeWidth="4" strokeLinecap="round"/>
          <ellipse cx="109" cy="104" rx="3.5" ry="5" fill="#1f2429"/><ellipse cx="142" cy="103" rx="3.5" ry="5" fill="#1f2429"/>
          <path d="M123 110 L119 127 Q124 129 130 126" stroke="#c18462" strokeWidth="3" strokeLinecap="round"/>
          <path d="M103 136 Q120 151 143 134 Q139 160 122 160 Q109 159 103 136Z" fill="#563022"/>
          <path d="M107 139 Q122 150 139 139" stroke="#fff5e7" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      </div>
      <svg className="solea-login-bottle" viewBox="0 0 100 230" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs><linearGradient id="solea-bottle-body" x1="0" x2="1"><stop stopColor="#e1e3df"/><stop offset=".4" stopColor="#fff"/><stop offset="1" stopColor="#d3d8d4"/></linearGradient></defs>
        <path d="M36 27V13H24V8H70V13H54V27" fill="#f2f5f1" stroke="#bcc8c1" strokeWidth="2"/>
        <path d="M52 7V3H80V10H55" fill="#f6f6f3"/>
        <rect x="31" y="25" width="29" height="28" rx="5" fill="#f7faf8" stroke="#bdc9c3"/>
        <rect x="13" y="47" width="66" height="165" rx="19" fill="url(#solea-bottle-body)" stroke="#bdc9c3" strokeWidth="2"/>
        <rect x="21" y="91" width="50" height="90" rx="4" fill="#fffdf4"/>
        <path d="M44 105Q40 95 50 94Q56 101 44 105Z" fill="#738345"/>
        <text x="46" y="120" textAnchor="middle" fill="#4b592d" fontSize="12" fontFamily="Georgia,serif">SOLÉA</text>
        <text x="46" y="134" textAnchor="middle" fill="#565747" fontSize="5.5" fontWeight="bold">ORGANIC</text>
        <text x="46" y="141" textAnchor="middle" fill="#565747" fontSize="5.5" fontWeight="bold">BABY SHAMPOO</text>
        <circle cx="33" cy="156" r="7" fill="#f4d6d6"/><circle cx="58" cy="156" r="7" fill="#e5dccf"/>
        <path d="M21 175Q45 165 70 175" fill="none" stroke="#95a97e" strokeWidth="2"/>
      </svg>
      <div className="solea-login-sparkles"><i/><i/><i/><i/></div>
    </div>
  );
}
