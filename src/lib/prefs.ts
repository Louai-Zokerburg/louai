export const PREFS_KEY = "site-prefs";
export const CUSTOMIZER_SEEN_KEY = "customizer-seen";

export const THEME_OPTIONS = ["light", "dark", "system"] as const;
export const CORNER_OPTIONS = ["sharp", "soft"] as const;
export const LINE_OPTIONS = ["dashed", "solid"] as const;
export const ICON_MOTION_OPTIONS = ["on", "off"] as const;

export const ACCENTS = [
  { value: "amber", label: "Amber", swatch: "hsl(37 100% 64%)" },
  { value: "emerald", label: "Emerald", swatch: "hsl(158 64% 52%)" },
  { value: "blue", label: "Blue", swatch: "hsl(213 94% 68%)" },
  { value: "violet", label: "Violet", swatch: "hsl(255 92% 76%)" },
  { value: "rose", label: "Rose", swatch: "hsl(351 95% 71%)" },
] as const;

export const ACCENT_OPTIONS = ACCENTS.map(accent => accent.value);

export type Prefs = {
  theme: (typeof THEME_OPTIONS)[number];
  accent: (typeof ACCENTS)[number]["value"];
  corners: (typeof CORNER_OPTIONS)[number];
  lines: (typeof LINE_OPTIONS)[number];
  iconMotion: (typeof ICON_MOTION_OPTIONS)[number];
};

export const DEFAULT_PREFS: Prefs = {
  theme: "system",
  accent: "amber",
  corners: "sharp",
  lines: "dashed",
  iconMotion: "on",
};

export const pick = <T extends string>(
  allowed: readonly T[],
  value: unknown,
  fallback: T
): T => allowed.find(option => option === value) ?? fallback;

export function normalizePrefs(raw: Record<string, unknown>): Prefs {
  return {
    theme: pick(THEME_OPTIONS, raw.theme, DEFAULT_PREFS.theme),
    accent: pick(ACCENT_OPTIONS, raw.accent, DEFAULT_PREFS.accent),
    corners: pick(CORNER_OPTIONS, raw.corners, DEFAULT_PREFS.corners),
    lines: pick(LINE_OPTIONS, raw.lines, DEFAULT_PREFS.lines),
    iconMotion: pick(
      ICON_MOTION_OPTIONS,
      raw.iconMotion,
      DEFAULT_PREFS.iconMotion
    ),
  };
}

export function readPrefs(): Prefs {
  let stored: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}");
    if (parsed && typeof parsed === "object") stored = { ...parsed };
  } catch {
    stored = {};
  }
  if (!stored.theme) stored.theme = localStorage.getItem("theme");
  return normalizePrefs(stored);
}

export const prefersDark = (prefs: Prefs) =>
  prefs.theme === "dark" ||
  (prefs.theme === "system" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches);

export function applyPrefs(prefs: Prefs) {
  const root = document.documentElement;
  const dark = prefersDark(prefs);
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  root.dataset.accent = prefs.accent;
  root.dataset.corners = prefs.corners;
  root.dataset.lines = prefs.lines;
  root.dataset.iconMotion = prefs.iconMotion;
}

export function savePrefs(prefs: Prefs) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  localStorage.removeItem("theme");
}
