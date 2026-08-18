import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  onClick,
}) => {
  const dimension = {
    sm: { height: 32, width: 72 },
    md: { height: 42, width: 96 },
    lg: { height: 64, width: 144 },
    xl: { height: 90, width: 200 },
  }[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''
      } ${className}`}
      id="brand-3bs-logo"
      style={{ height: dimension.height }}
    >
      <svg
        viewBox="0 0 420 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto max-w-full overflow-visible drop-shadow-xs"
      >
        <defs>
          {/* Gold Handle Gradient */}
          <linearGradient id="goldHandleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECC865" />
            <stop offset="50%" stopColor="#C99833" />
            <stop offset="100%" stopColor="#F9E295" />
          </linearGradient>

          {/* Gold Trim Gradient */}
          <linearGradient id="goldTrimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFBA5A" />
            <stop offset="50%" stopColor="#A67823" />
            <stop offset="100%" stopColor="#F5DC8C" />
          </linearGradient>

          {/* Crimson Red Enamel Gradient */}
          <linearGradient id="redEnamelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E21D38" />
            <stop offset="100%" stopColor="#B30822" />
          </linearGradient>
        </defs>

        {/* --- Top Enamel Bag / Stylized 'B' Pin --- */}
        <g id="top-enamel-badge" transform="translate(162, 8)">
          {/* Gold Metallic Bag Handle Loop */}
          <path
            d="M26 34 C24 10, 58 10, 56 34"
            stroke="url(#goldHandleGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Inner cutout highlight on handle */}
          <path
            d="M28 32 C26 14, 56 14, 54 32"
            stroke="#FFF4C2"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />

          {/* Outer Black Enamel Contour with Gold Bevel Rim */}
          <path
            d="M21 33 C21 33 8 72 17 97 C24 116 46 117 63 112 C82 107 88 88 84 69 C80 52 69 49 61 46 C74 38 72 26 59 22 C43 17 21 33 21 33 Z"
            fill="#111215"
            stroke="url(#goldTrimGrad)"
            strokeWidth="2.8"
          />

          {/* Left Flowing Wing / Contour in Glossy Red */}
          <path
            d="M22 34 C22 34 11 68 18 94 C23 111 38 113 42 113 C36 102 32 78 35 48 C36 38 31 34 22 34 Z"
            fill="url(#redEnamelGrad)"
          />

          {/* White 'B' Body */}
          <path
            d="M29 35 C29 35 34 25 54 27 C68 28 71 39 64 48 C57 56 50 56 46 57 C58 59 73 66 73 85 C73 103 54 108 42 108 C33 108 30 76 29 35 Z"
            fill="#FFFFFF"
          />

          {/* Top 'B' Red Inner Counter */}
          <path
            d="M45 35 C48 35 59 36 57 46 C55 53 45 52 41 51 C41 45 42 35 45 35 Z"
            fill="url(#redEnamelGrad)"
          />

          {/* Bottom 'B' Red Inner Counter */}
          <path
            d="M44 64 C48 64 63 65 61 84 C59 97 44 98 39 96 C39 88 41 64 44 64 Z"
            fill="url(#redEnamelGrad)"
          />

          {/* Subtle 3D Sheen Highlight */}
          <ellipse cx="64" cy="40" rx="3.5" ry="1.5" fill="#FFFFFF" opacity="0.6" transform="rotate(-20 64 40)" />
        </g>

        {/* --- Main "3 B S" Solid Block Typography --- */}
        <g id="main-text-3bs" fill="#111215">
          {/* Number 3 */}
          <path d="M72 136 C72 121 86 112 124 112 C162 112 180 125 180 144 C180 156 169 166 153 171 C173 176 186 189 186 208 C186 230 162 242 124 242 C82 242 68 227 68 214 L103 214 C103 219 108 223 124 223 C140 223 150 216 150 206 C150 195 138 189 119 189 L102 189 L102 171 L118 171 C133 171 145 166 145 153 C145 144 136 137 124 137 C109 137 103 143 103 149 L72 149 Z" />

          {/* Letter B */}
          <path d="M198 114 L260 114 C292 114 311 125 311 144 C311 155 300 165 284 170 C303 175 316 186 316 206 C316 228 294 240 260 240 L198 240 Z M233 134 L233 162 L254 162 C267 162 276 156 276 147 C276 140 268 134 254 134 Z M233 186 L233 219 L257 219 C272 219 281 212 281 202 C281 192 272 186 257 186 Z" />

          {/* Letter S */}
          <path d="M334 216 L367 216 C367 222 376 225 391 225 C408 225 417 219 417 208 C417 197 407 192 386 187 C353 179 337 169 337 148 C337 126 357 112 389 112 C420 112 441 126 443 148 L410 148 C410 140 401 134 388 134 C374 134 367 139 367 147 C367 155 376 160 398 166 C430 173 447 184 447 208 C447 232 423 244 391 244 C354 244 334 231 334 216 Z" />
        </g>

        {/* --- Registered Trademark Circle ® --- */}
        <g id="trademark-symbol" transform="translate(444, 110)">
          <circle cx="12" cy="12" r="11" stroke="#111215" strokeWidth="2.5" fill="none" />
          <text
            x="12"
            y="17"
            fontSize="14"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="900"
            textAnchor="middle"
            fill="#111215"
          >
            R
          </text>
        </g>
      </svg>
    </div>
  );
};
