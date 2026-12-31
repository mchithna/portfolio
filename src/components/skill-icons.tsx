/** Map `icon` keys from `content/skills.ts` → files under `public/icons/skills/`. */
const skillLogos: Record<string, string> = {
  typescript: "/icons/skills/typescript.svg",
  python: "/icons/skills/python.svg",
  sql: "/icons/skills/sql.svg",
  csharp: "/icons/skills/csharp.svg",
  react: "/icons/skills/react.svg",
  tailwind: "/icons/skills/tailwind.svg",
  flutter: "/icons/skills/flutter.svg",
  postgres: "/icons/skills/postgres.svg",
  nodejs: "/icons/skills/nodejs.svg",
  dotnet: "/icons/skills/dotnet.png",
  api: "/icons/skills/api.svg",
  aws: "/icons/skills/aws.svg",
  ai: "/icons/skills/ai.png",
  docker: "/icons/skills/docker.svg",
  "github-actions": "/icons/skills/github-actions.png",
};

export function SkillIcon({
  icon,
  iconUrl,
  variant = "badge",
}: {
  icon: string;
  iconUrl?: string;
  variant?: "badge" | "sticker";
}) {
  const src = iconUrl ?? skillLogos[icon];

  if (!src) {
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

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      className={variant === "sticker" ? "skill-sticker-art" : undefined}
    />
  );
}
