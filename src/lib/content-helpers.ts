export function isPlaceholder(value?: string | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /\[todo\]/i.test(trimmed);
}

export function isVerifiedUrl(
  value?: string | null,
  options?: { allowRelative?: boolean },
): boolean {
  if (isPlaceholder(value)) return false;
  const trimmed = value!.trim();
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (options?.allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  return false;
}

export function isVerifiedEmail(value?: string | null): boolean {
  if (isPlaceholder(value)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value!.trim());
}

export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export function toExecutableLabel(slugOrName: string): string {
  const cleaned = slugOrName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${cleaned || "OBJECT"}.EXE`;
}
