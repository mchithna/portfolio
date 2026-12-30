export function SkillIcon({
  icon,
  variant = "badge",
}: {
  icon: string;
  variant?: "badge" | "sticker";
}) {
  const isSticker = variant === "sticker";

  switch (icon) {
    case "aws":
      return (
        <svg viewBox="0 0 120 76" aria-hidden="true">
          <text
            x="60"
            y="40"
            textAnchor="middle"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="800"
            fontSize="36"
            letterSpacing="-1.5"
            fill="#232F3E"
          >
            aws
          </text>
          <path
            d="M22 50 Q60 68 96 51"
            fill="none"
            stroke="#FF9900"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M89 47 L99 50 L93 59"
            fill="none"
            stroke="#FF9900"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <g fill="none" stroke="#149ECA" strokeWidth="4.5">
            <ellipse cx="48" cy="48" rx="38" ry="15" />
            <ellipse cx="48" cy="48" rx="38" ry="15" transform="rotate(60 48 48)" />
            <ellipse cx="48" cy="48" rx="38" ry="15" transform="rotate(120 48 48)" />
          </g>
          <circle cx="48" cy="48" r="7.5" fill="#149ECA" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <path
            d="M47 14c-16 0-15 7-15 7v8h16v3H26s-11-1-11 16 9 16 9 16h6v-8s-.3-9 9-9h15s8.5.1 8.5-8.2V22.5S64 14 47 14zm-8 5.2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4z"
            fill="#3776AB"
          />
          <path
            d="M49 82c16 0 15-7 15-7v-8H48v-3h22s11 1 11-16-9-16-9-16h-6v8s.3 9-9 9H42s-8.5-.1-8.5 8.2v16.3S32 82 49 82zm8-5.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 96 108" aria-hidden="true">
          <path
            d="M45 14c6 6-7 12-3 20M57 18c5 5-6 11-2 17"
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M28 45h34v18c0 9-7 16-17 16s-17-7-17-16V45z"
            fill="none"
            stroke="#3B719F"
            strokeWidth="4.8"
            strokeLinejoin="round"
          />
          <path
            d="M62 49h7a7 7 0 0 1 0 14h-7"
            fill="none"
            stroke="#3B719F"
            strokeWidth="4.5"
          />
          <path
            d="M22 86 Q48 93 74 85"
            fill="none"
            stroke="#3B719F"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {isSticker ? (
            <text
              x="48"
              y="104"
              textAnchor="middle"
              fontFamily="var(--font-sans), sans-serif"
              fontWeight="800"
              fontSize="16"
              fill="#D9532F"
            >
              Java
            </text>
          ) : null}
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect x="8" y="8" width="80" height="80" rx="10" fill="#3178C6" />
          <text
            x="55"
            y="72"
            textAnchor="middle"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="800"
            fontSize="44"
            letterSpacing="-1.5"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 112 92" aria-hidden="true">
          <g fill="#2496ED">
            <rect x="28" y="26" width="11" height="10" rx="1.2" />
            <rect x="42" y="26" width="11" height="10" rx="1.2" />
            <rect x="56" y="26" width="11" height="10" rx="1.2" />
            <rect x="42" y="13" width="11" height="10" rx="1.2" />
            <rect x="56" y="13" width="11" height="10" rx="1.2" />
            <rect x="14" y="39" width="11" height="10" rx="1.2" />
            <rect x="28" y="39" width="11" height="10" rx="1.2" />
            <rect x="42" y="39" width="11" height="10" rx="1.2" />
            <rect x="56" y="39" width="11" height="10" rx="1.2" />
            <rect x="70" y="39" width="11" height="10" rx="1.2" />
            <path d="M10 52h75c5 0 10-4 14-10 4 3 6 9 3 15-4 8-14 14-31 14H36c-17 0-26-8-26-19z" />
          </g>
          <circle cx="26" cy="60" r="2.6" fill="#FFFFFF" />
          {isSticker ? (
            <text
              x="56"
              y="88"
              textAnchor="middle"
              fontFamily="var(--font-sans), sans-serif"
              fontWeight="800"
              fontSize="16"
              fill="#1D63ED"
            >
              docker
            </text>
          ) : null}
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 112 72" aria-hidden="true">
          <rect
            x="16"
            y="14"
            width="40"
            height="40"
            rx="6"
            transform="rotate(45 36 34)"
            fill="#F05032"
          />
          <circle cx="36" cy="24" r="4" fill="#FFFFFF" />
          <circle cx="36" cy="45" r="4" fill="#FFFFFF" />
          <circle cx="47" cy="34" r="4" fill="#FFFFFF" />
          <path
            d="M36 24v21M36 24l11 10"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {isSticker ? (
            <text
              x="86"
              y="46"
              textAnchor="middle"
              fontFamily="var(--font-sans), sans-serif"
              fontWeight="800"
              fontSize="32"
              fill="#2B2624"
            >
              git
            </text>
          ) : null}
        </svg>
      );

    case "linux":
      return (
        <svg viewBox="0 0 96 104" aria-hidden="true">
          <ellipse cx="48" cy="54" rx="28" ry="34" fill="#232325" />
          <ellipse cx="48" cy="60" rx="18" ry="23" fill="#F8F7F2" />
          <circle cx="39" cy="33" r="5" fill="#FFFFFF" />
          <circle cx="57" cy="33" r="5" fill="#FFFFFF" />
          <circle cx="40.5" cy="33.5" r="2.3" fill="#18181A" />
          <circle cx="55.5" cy="33.5" r="2.3" fill="#18181A" />
          <path d="M40 42 Q48 50 56 42 Q48 38 40 42z" fill="#F2A900" />
          <ellipse cx="33" cy="88" rx="12" ry="6" fill="#F2A900" />
          <ellipse cx="63" cy="88" rx="12" ry="6" fill="#F2A900" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="48"
            height="48"
            rx="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <path
            d="M22 25l8 7-8 7M34 39h10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
