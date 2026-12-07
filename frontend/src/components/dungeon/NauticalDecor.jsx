export default function NauticalDecor() {
  return (
    <div className="nautical-decor" aria-hidden="true">
      <svg
        className="nd-coastline"
        viewBox="0 0 1200 760"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 170 C70 140 120 205 200 185 C280 165 320 225 410 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M1220 240 C1130 210 1080 270 990 250 C900 230 860 290 770 265"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M-20 600 C80 575 140 630 240 610 C330 592 380 645 470 620"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M1220 560 C1120 535 1060 590 960 570 C870 552 820 605 730 580"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx="150"
          cy="330"
          r="26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
        <circle
          cx="1060"
          cy="420"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
        <circle
          cx="520"
          cy="660"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
      </svg>

      <svg
        className="nd-route"
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
      >
        <path
          d="M10,74 C170,30 300,96 440,60 C580,24 720,88 860,52 C920,36 960,44 990,38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <circle cx="440" cy="60" r="3.4" fill="currentColor" />
        <circle cx="860" cy="52" r="3.4" fill="currentColor" />
        <path d="M300 74 l6 5 -6 5 -6 -5 Z" fill="currentColor" opacity=".7" />
      </svg>

      <svg className="nd-compass" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="76"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle
          cx="100"
          cy="18"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="182"
          cy="100"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="182"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="18"
          cy="100"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M100 34 L108 92 166 100 108 108 100 166 92 108 34 100 92 92 Z"
          fill="currentColor"
          opacity=".85"
        />
        <path
          d="M100 56 L105 95 144 100 105 105 100 144 95 105 56 100 95 95 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="100"
          cy="100"
          r="6"
          fill="#f0e3c4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <text
          x="100"
          y="34"
          textAnchor="middle"
          fontFamily="Segoe UI"
          fontSize="12"
          fontWeight="700"
          fill="currentColor"
        >
          N
        </text>
        <text
          x="100"
          y="182"
          textAnchor="middle"
          fontFamily="Segoe UI"
          fontSize="11"
          fill="currentColor"
        >
          S
        </text>
        <text
          x="26"
          y="105"
          textAnchor="middle"
          fontFamily="Segoe UI"
          fontSize="11"
          fill="currentColor"
        >
          W
        </text>
        <text
          x="174"
          y="105"
          textAnchor="middle"
          fontFamily="Segoe UI"
          fontSize="11"
          fill="currentColor"
        >
          E
        </text>
      </svg>

      <svg className="nd-ship" viewBox="0 0 220 170">
        <path
          d="M18 118 C70 132 150 132 202 118 L184 146 C140 158 80 158 36 146 Z"
          fill="currentColor"
          opacity=".8"
        />
        <path
          d="M70 116 V34 M122 116 V20 M166 116 V44"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M72 52 C96 62 100 84 98 105 L72 105 Z"
          fill="currentColor"
          opacity=".5"
        />
        <path
          d="M124 36 C148 48 154 76 150 105 L124 105 Z"
          fill="currentColor"
          opacity=".55"
        />
        <path
          d="M168 60 C186 70 190 90 186 105 L168 105 Z"
          fill="currentColor"
          opacity=".45"
        />
        <path d="M122 22 l17 7 -17 7 Z" fill="currentColor" />
        <path
          d="M70 36 c-8 6 -10 14 -10 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8 152 q30 8 60 0 t60 0 t60 0 t28 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity=".5"
          strokeLinecap="round"
        />
      </svg>

      <svg className="nd-anchor" viewBox="0 0 80 120">
        <circle
          cx="40"
          cy="15"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          d="M40 23 V100"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M24 42 H56"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M40 100 C24 100 14 88 14 74 M40 100 C56 100 66 88 66 74"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M8 70 l6 4 6-4 M60 70 l6 4 6-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <svg className="nd-kraken" viewBox="0 0 180 140">
        <ellipse
          cx="90"
          cy="50"
          rx="34"
          ry="26"
          fill="currentColor"
          opacity=".78"
        />
        <circle cx="79" cy="46" r="5" fill="#f0e3c4" />
        <circle cx="101" cy="46" r="5" fill="#f0e3c4" />
        <path
          d="M66 72 C50 92 42 108 28 118 C18 125 12 118 18 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M80 76 C74 100 64 118 52 130"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M100 76 C106 100 118 116 134 124 C146 130 152 122 144 114"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M112 70 C128 88 142 98 158 102"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M58 66 C42 78 30 84 14 86"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </svg>

      <svg className="nd-lighthouse" viewBox="0 0 100 170">
        <path
          d="M38 58 L62 58 L70 140 L30 140 Z"
          fill="currentColor"
          opacity=".72"
        />
        <path
          d="M35 82 H65 M33 104 H67 M31 124 H69"
          stroke="#f0e3c4"
          strokeWidth="7"
          opacity=".6"
        />
        <rect x="36" y="44" width="28" height="14" fill="currentColor" />
        <path d="M32 44 L50 26 L68 44 Z" fill="currentColor" />
        <path
          d="M36 44 V36 M50 26 V18 M64 44 V36"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 30 L24 40 M94 30 L76 40 M6 58 L26 50 M94 58 L74 50"
          stroke="currentColor"
          strokeWidth="2"
          opacity=".55"
          strokeLinecap="round"
        />
        <path
          d="M20 140 H80"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M8 150 q14 6 28 0 t28 0 t24 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity=".4"
          strokeLinecap="round"
        />
      </svg>

      <svg className="nd-lighthouse-b" viewBox="0 0 100 170">
        <path
          d="M38 58 L62 58 L70 140 L30 140 Z"
          fill="currentColor"
          opacity=".6"
        />
        <path
          d="M35 82 H65 M33 104 H67 M31 124 H69"
          stroke="#f0e3c4"
          strokeWidth="7"
          opacity=".5"
        />
        <rect x="36" y="44" width="28" height="14" fill="currentColor" />
        <path d="M32 44 L50 26 L68 44 Z" fill="currentColor" />
        <path
          d="M6 34 L24 44 M94 34 L76 44"
          stroke="currentColor"
          strokeWidth="2"
          opacity=".5"
          strokeLinecap="round"
        />
        <path
          d="M20 140 H80"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
