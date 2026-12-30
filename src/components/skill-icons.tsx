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

    case "sql":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <ellipse cx="48" cy="24" rx="28" ry="12" fill="#336791" />
          <path
            d="M20 24v20c0 6.6 12.5 12 28 12s28-5.4 28-12V24"
            fill="#336791"
          />
          <path
            d="M20 44v20c0 6.6 12.5 12 28 12s28-5.4 28-12V44"
            fill="#2A5578"
          />
          <path
            d="M20 64v8c0 6.6 12.5 12 28 12s28-5.4 28-12v-8"
            fill="#1F425C"
          />
          <ellipse cx="48" cy="24" rx="28" ry="12" fill="#4A86B8" />
          <ellipse cx="48" cy="24" rx="16" ry="6.5" fill="#D7E6F2" />
        </svg>
      );

    case "csharp":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect x="8" y="8" width="80" height="80" rx="10" fill="#68217A" />
          <text
            x="48"
            y="64"
            textAnchor="middle"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="800"
            fontSize="40"
            letterSpacing="-1.5"
            fill="#FFFFFF"
          >
            C#
          </text>
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 96 64" aria-hidden="true">
          <path
            d="M24 28c4.5-12 12-18 22.5-18 15.8 0 17.8 12 25.7 14.2 5.3 1.5 10-0.4 14.3-5.7-4.5 12-12 18-22.5 18-15.8 0-17.8-12-25.7-14.2C33 20.8 28.3 22.7 24 28z"
            fill="#38BDF8"
          />
          <path
            d="M8 50c4.5-12 12-18 22.5-18 15.8 0 17.8 12 25.7 14.2 5.3 1.5 10-0.4 14.3-5.7-4.5 12-12 18-22.5 18C32.2 58.5 30.2 46.5 22.3 44.3 17 42.8 12.3 44.7 8 50z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <path d="M54 10 18 46l14 14 50-50H54z" fill="#47C5FB" />
          <path d="M54 50 32 72l14 14 22-22-14-14z" fill="#47C5FB" />
          <path d="M46 86 60 72 46 58 32 72z" fill="#00569E" />
          <path d="M54 50 68 64 82 50 68 36z" fill="#00B5F8" />
        </svg>
      );

    case "postgres":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <path
            d="M48 12c-16 0-28 10-28 24 0 8 4 14 10 18-2 6-8 10-8 16 0 6 6 10 14 10 4 0 7-1 10-3 2 5 6 9 12 9 8 0 12-6 12-12 0-4-2-7-4-10 8-4 14-11 14-20 0-16-14-32-32-32z"
            fill="#336791"
          />
          <ellipse cx="38" cy="38" rx="5" ry="6" fill="#F4F7FA" />
          <ellipse cx="56" cy="38" rx="5" ry="6" fill="#F4F7FA" />
          <circle cx="39" cy="39" r="2.2" fill="#1B3348" />
          <circle cx="57" cy="39" r="2.2" fill="#1B3348" />
          <path
            d="M40 52c4 4 12 4 16 0"
            fill="none"
            stroke="#F4F7FA"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M70 58c8 2 12 8 10 14"
            fill="none"
            stroke="#336791"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <path
            d="M48 8 84 28v40L48 88 12 68V28L48 8z"
            fill="#539E43"
          />
          <text
            x="48"
            y="58"
            textAnchor="middle"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="800"
            fontSize="22"
            fill="#FFFFFF"
          >
            node
          </text>
        </svg>
      );

    case "dotnet":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect x="8" y="8" width="80" height="80" rx="10" fill="#512BD4" />
          <text
            x="48"
            y="60"
            textAnchor="middle"
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="-1"
            fill="#FFFFFF"
          >
            .NET
          </text>
        </svg>
      );

    case "api":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <rect
            x="10"
            y="18"
            width="76"
            height="60"
            rx="10"
            fill="#1F6F6A"
          />
          <path
            d="M32 38 22 48l10 10M64 38l10 10-10 10M54 34 42 62"
            fill="none"
            stroke="#F4F1EA"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ai":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <circle cx="48" cy="48" r="18" fill="#7C3AED" />
          <g fill="#A78BFA">
            <circle cx="48" cy="16" r="7" />
            <circle cx="48" cy="80" r="7" />
            <circle cx="16" cy="48" r="7" />
            <circle cx="80" cy="48" r="7" />
            <circle cx="26" cy="26" r="6" />
            <circle cx="70" cy="26" r="6" />
            <circle cx="26" cy="70" r="6" />
            <circle cx="70" cy="70" r="6" />
          </g>
          <g stroke="#C4B5FD" strokeWidth="3.5" strokeLinecap="round">
            <path d="M48 23v8M48 65v8M23 48h8M65 48h8" />
            <path d="M31 31l6 6M59 59l6 6M65 31l-6 6M37 59l-6 6" />
          </g>
          <circle cx="48" cy="48" r="7" fill="#F5F3FF" />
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

    case "github-actions":
      return (
        <svg viewBox="0 0 96 96" aria-hidden="true">
          <circle cx="48" cy="48" r="38" fill="#2088FF" />
          <path
            d="M48 22v18M48 56v18M30 48h18M48 48h18"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="48" cy="48" r="8" fill="#FFFFFF" />
          <circle cx="48" cy="22" r="6" fill="#DBEAFE" />
          <circle cx="48" cy="74" r="6" fill="#DBEAFE" />
          <circle cx="22" cy="48" r="6" fill="#DBEAFE" />
          <circle cx="74" cy="48" r="6" fill="#DBEAFE" />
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
