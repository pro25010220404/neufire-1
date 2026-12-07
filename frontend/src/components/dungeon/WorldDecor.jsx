export default function WorldDecor({ routes }) {
  return (
    <>
      <svg className="sea-deco" viewBox="0 0 2700 2100" aria-hidden="true">
        <defs>
          <pattern
            id="wavePat"
            width="112"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M8 36 q12 -9 24 0 t24 0 t24 0"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="2700"
          height="2100"
          fill="url(#wavePat)"
          opacity=".34"
        />
        <g opacity=".8">
          <g transform="translate(352,438)">
            <ellipse cx="0" cy="11" rx="42" ry="14" fill="#c9d3c0" />
            <ellipse
              cx="0"
              cy="4"
              rx="29"
              ry="10"
              fill="#aebca0"
              stroke="#2b2a4a"
              strokeWidth="1.3"
            />
            <path
              d="M-7 2 l3 -13 3 13"
              fill="#6f8f5f"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
            <ellipse
              cx="19"
              cy="10"
              rx="6"
              ry="4"
              fill="#d6cfba"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(2252,476)">
            <ellipse cx="0" cy="11" rx="38" ry="13" fill="#c9d3c0" />
            <ellipse
              cx="0"
              cy="4"
              rx="26"
              ry="9"
              fill="#aebca0"
              stroke="#2b2a4a"
              strokeWidth="1.3"
            />
            <ellipse
              cx="-15"
              cy="9"
              rx="6"
              ry="4"
              fill="#d6cfba"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(336,1518)">
            <ellipse cx="0" cy="11" rx="36" ry="12" fill="#c9d3c0" />
            <ellipse
              cx="0"
              cy="4"
              rx="24"
              ry="9"
              fill="#aebca0"
              stroke="#2b2a4a"
              strokeWidth="1.3"
            />
            <path
              d="M4 3 l3 -12 3 12"
              fill="#6f8f5f"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
          </g>
          <g transform="translate(2268,1454)">
            <ellipse cx="0" cy="11" rx="44" ry="14" fill="#c9d3c0" />
            <ellipse
              cx="0"
              cy="4"
              rx="31"
              ry="10"
              fill="#aebca0"
              stroke="#2b2a4a"
              strokeWidth="1.3"
            />
            <ellipse
              cx="17"
              cy="10"
              rx="7"
              ry="4.5"
              fill="#d6cfba"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
            <path
              d="M-16 2 l3 -13 3 13"
              fill="#6f8f5f"
              stroke="#2b2a4a"
              strokeWidth="1"
            />
          </g>
        </g>
        <g
          transform="translate(2288,1606)"
          opacity=".32"
          fill="none"
          stroke="#2b2a4a"
          strokeWidth="1.4"
        >
          <circle r="46" />
          <circle r="30" strokeDasharray="2 6" />
          <path d="M0 -58 L8 -9 0 0 -8 -9 Z" fill="#2b2a4a" stroke="none" />
          <path
            d="M0 58 L8 9 0 0 -8 9 Z"
            fill="#2b2a4a"
            stroke="none"
            opacity=".45"
          />
          <path
            d="M-58 0 L-9 8 0 0 -9 -8 Z"
            fill="#2b2a4a"
            stroke="none"
            opacity=".45"
          />
          <path
            d="M58 0 L9 8 0 0 9 -8 Z"
            fill="#2b2a4a"
            stroke="none"
            opacity=".45"
          />
          <text
            x="0"
            y="-68"
            textAnchor="middle"
            fontFamily="Segoe UI"
            fontSize="15"
            fontWeight="800"
            fill="#2b2a4a"
            stroke="none"
          >
            N
          </text>
        </g>
      </svg>

      <svg className="route-svg" viewBox="0 0 2700 2100" aria-hidden="true">
        {routes.map((route) => (
          <path key={route.id} d={route.d} style={{ stroke: route.color }} />
        ))}
      </svg>
    </>
  );
}
