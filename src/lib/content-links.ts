export function isHttpUrl(value?: string) {
  return Boolean(value && /^https?:\/\//i.test(value));
}

export function isTodoValue(value?: string) {
  return !value || /\[TODO\]/i.test(value);
}

export function isEmailReady(value?: string) {
  return Boolean(value && value.includes("@") && !isTodoValue(value));
}

export function realStackLabels(stacks: string[][]) {
  return [...new Set(stacks.flat())].filter((item) => !isTodoValue(item));
}

export function shortHash(input: string) {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(7, "0").slice(0, 7);
}

export function clubStatus(period: string) {
  if (isTodoValue(period)) return "PENDING";
  if (/(present|now|current|ongoing)/i.test(period)) return "ACTIVE";
  return "COMPLETED";
}
