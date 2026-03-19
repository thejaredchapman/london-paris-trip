/**
 * Color engine — generates a full CSS custom property palette from a single hex color.
 * Pure hex math, no libraries. Theme-aware for light/dark modes.
 * Outputs raw HSL values for gradient mesh calculations.
 */

function hexToHSL(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s;
  const l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      default: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Generate a full accent palette from a single hex color.
 * Returns an object with CSS custom property names as keys.
 * Includes raw HSL values for mesh gradient calculations.
 */
export function generatePalette(hex, theme = "dark") {
  const [h, s, l] = hexToHSL(hex);

  const base = {
    "--accent-h": String(h),
    "--accent-s": String(s),
    "--accent-l": String(l),
    "--accent-gradient": `linear-gradient(135deg, hsl(${h}, ${s}%, ${l}%), hsl(${(h + 30) % 360}, ${Math.min(s, 80)}%, ${Math.min(l + 10, 65)}%))`,
  };

  if (theme === "light") {
    const darkHex = hslToHex(h, Math.min(s, 90), Math.min(l, 38));
    return {
      ...base,
      "--accent": hex,
      "--accent-glow": `hsla(${h}, ${s}%, ${l}%, 0.18)`,
      "--accent-surface": `hsla(${h}, ${s}%, ${l}%, 0.1)`,
      "--accent-border": `hsla(${h}, ${s}%, ${l}%, 0.2)`,
      "--accent-text": darkHex,
      "--accent-light": `hsla(${h}, ${s}%, ${l}%, 0.06)`,
    };
  }

  // Dark mode
  const lightHex = hslToHex(h, Math.min(s, 80), Math.max(l, 65));
  return {
    ...base,
    "--accent": hex,
    "--accent-glow": `hsla(${h}, ${s}%, ${l}%, 0.35)`,
    "--accent-surface": `hsla(${h}, ${s}%, ${l}%, 0.12)`,
    "--accent-border": `hsla(${h}, ${s}%, ${l}%, 0.25)`,
    "--accent-text": lightHex,
    "--accent-light": `hsla(${h}, ${s}%, ${l}%, 0.08)`,
  };
}

/**
 * Apply palette to the document root element.
 * Reads the current theme from data-theme attribute.
 * Adds smooth transition on :root for traveler switch animation.
 */
export function applyPalette(hex) {
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  const palette = generatePalette(hex, theme);
  const root = document.documentElement;

  // Enable smooth palette transition
  root.style.transition = [
    "color 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
    "background 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
  ].join(", ");

  for (const [prop, value] of Object.entries(palette)) {
    root.style.setProperty(prop, value);
  }
}
