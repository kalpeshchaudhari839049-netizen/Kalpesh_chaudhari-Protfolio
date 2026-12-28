export const accentOptions = [
  { name: "Blue", value: "blue" },
  { name: "Violet", value: "violet" },
  { name: "Green", value: "green" },
  { name: "Orange", value: "orange" },
  { name: "Pink", value: "pink" },
] as const;

export type ThemeMode = "dark" | "light";
export type AccentName = (typeof accentOptions)[number]["value"] | "custom";

export interface ThemePreferences {
  mode: ThemeMode;
  accent: AccentName;
  customAccent: string;
}

export const defaultThemePreferences: ThemePreferences = {
  mode: "dark",
  accent: "green",
  customAccent: "#b8f36b",
};

const storageKeys = {
  mode: "portfolio-theme-mode",
  accent: "portfolio-theme-accent",
  customAccent: "portfolio-theme-custom-accent",
  readableAccent: "portfolio-theme-readable-accent",
  accentInk: "portfolio-theme-accent-ink",
} as const;

export function isHexColor(value: string | null): value is string {
  return value !== null && /^#[\da-f]{6}$/i.test(value);
}

function rgbFromHex(hex: string) {
  return [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ] as const;
}

function luminance(hex: string) {
  const channels = rgbFromHex(hex).map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrastRatio(first: string, second: string) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

function hslFromHex(hex: string) {
  const [red, green, blue] = rgbFromHex(hex).map((channel) => channel / 255);
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  let hue = 0;
  const lightness = (maximum + minimum) / 2;
  let saturation = 0;

  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));
    if (maximum === red) hue = ((green - blue) / delta) % 6;
    else if (maximum === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue = (hue * 60 + 360) % 360;
  }

  return [hue, saturation, lightness] as const;
}

function hexFromHsl(hue: number, saturation: number, lightness: number) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const secondary = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const offset = lightness - chroma / 2;
  const channels =
    hue < 60 ? [chroma, secondary, 0]
      : hue < 120 ? [secondary, chroma, 0]
        : hue < 180 ? [0, chroma, secondary]
          : hue < 240 ? [0, secondary, chroma]
            : hue < 300 ? [secondary, 0, chroma]
              : [chroma, 0, secondary];

  return `#${channels.map((channel) =>
    Math.round((channel + offset) * 255).toString(16).padStart(2, "0"),
  ).join("")}`;
}

function readableAccent(hex: string, mode: ThemeMode) {
  const surface = mode === "dark" ? "#101b1f" : "#ffffff";
  if (contrastRatio(hex, surface) >= 4.6) return hex;

  const [hue, saturation, originalLightness] = hslFromHex(hex);
  let lower = mode === "dark" ? originalLightness : 0;
  let upper = mode === "dark" ? 1 : originalLightness;

  for (let iteration = 0; iteration < 24; iteration += 1) {
    const lightness = (lower + upper) / 2;
    const candidate = hexFromHsl(hue, saturation, lightness);
    const meetsContrast = contrastRatio(candidate, surface) >= 4.6;

    if (mode === "dark") {
      if (meetsContrast) upper = lightness;
      else lower = lightness;
    } else if (meetsContrast) {
      lower = lightness;
    } else {
      upper = lightness;
    }
  }

  return hexFromHsl(hue, saturation, mode === "dark" ? upper : lower);
}

function contrastingInk(hex: string) {
  const darkInk = "#000000";
  const lightInk = "#ffffff";
  return contrastRatio(hex, darkInk) >= contrastRatio(hex, lightInk)
    ? darkInk
    : lightInk;
}

export function applyThemePreferences(preferences: ThemePreferences) {
  const root = document.documentElement;
  root.dataset.theme = preferences.mode;
  root.dataset.accent = preferences.accent;

  if (preferences.accent === "custom") {
    root.style.setProperty("--accent", preferences.customAccent);
  } else {
    root.style.removeProperty("--accent");
  }

  const selectedAccent = getComputedStyle(root).getPropertyValue("--accent").trim();
  const accessibleAccent = readableAccent(selectedAccent, preferences.mode);
  const accentInk = contrastingInk(accessibleAccent);
  root.style.setProperty("--accent-readable", accessibleAccent);
  root.style.setProperty("--accent-ink", accentInk);

  localStorage.setItem(storageKeys.mode, preferences.mode);
  localStorage.setItem(storageKeys.accent, preferences.accent);
  localStorage.setItem(storageKeys.customAccent, preferences.customAccent);
  localStorage.setItem(storageKeys.readableAccent, accessibleAccent);
  localStorage.setItem(storageKeys.accentInk, accentInk);
}

export const themeBootstrapScript = `
(() => {
  const root = document.documentElement;
  const mode = localStorage.getItem("${storageKeys.mode}");
  const accent = localStorage.getItem("${storageKeys.accent}");
  const customAccent = localStorage.getItem("${storageKeys.customAccent}");
  const readableAccent = localStorage.getItem("${storageKeys.readableAccent}");
  const accentInk = localStorage.getItem("${storageKeys.accentInk}");
  const knownAccents = ${JSON.stringify(accentOptions.map((option) => option.value))};
  const isHexColor = (value) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
  const validMode = mode === "light" || mode === "dark";
  const validAccent = knownAccents.includes(accent) ||
    (accent === "custom" && isHexColor(customAccent));

  if (validMode) root.dataset.theme = mode;
  if (knownAccents.includes(accent)) root.dataset.accent = accent;
  if (accent === "custom" && isHexColor(customAccent)) {
    root.dataset.accent = "custom";
    root.style.setProperty("--accent", customAccent);
  }
  if (validMode && validAccent && isHexColor(readableAccent)) {
    root.style.setProperty("--accent-readable", readableAccent);
  }
  if (validMode && validAccent && isHexColor(accentInk)) {
    root.style.setProperty("--accent-ink", accentInk);
  }
})();
`;

export function readThemePreferences(): ThemePreferences {
  const mode = localStorage.getItem(storageKeys.mode);
  const savedAccent = localStorage.getItem(storageKeys.accent);
  const customAccent = localStorage.getItem(storageKeys.customAccent);
  const savedOption = accentOptions.find((option) => option.value === savedAccent);
  const accent: AccentName = savedAccent === "custom" && isHexColor(customAccent)
    ? "custom"
    : savedOption
      ? savedOption.value
      : defaultThemePreferences.accent;

  return {
    mode: mode === "light" ? "light" : "dark",
    accent,
    customAccent: isHexColor(customAccent)
      ? customAccent
      : defaultThemePreferences.customAccent,
  };
}
