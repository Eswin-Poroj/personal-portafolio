import fs from 'node:fs';
import path from 'node:path';

const globalsCssPath = path.resolve('src/presentation/styles/globals.css');

const requirements = [
  // Light mode text readability
  { name: 'Light text-primary on bg-primary', fg: '--color-text-primary', bg: '--color-bg-primary', theme: 'light', min: 4.5 },
  { name: 'Light text-secondary on bg-primary', fg: '--color-text-secondary', bg: '--color-bg-primary', theme: 'light', min: 4.5 },
  { name: 'Light text-tertiary on bg-primary', fg: '--color-text-tertiary', bg: '--color-bg-primary', theme: 'light', min: 4.5 },
  { name: 'Light text-primary on bg-elevated', fg: '--color-text-primary', bg: '--color-bg-elevated', theme: 'light', min: 4.5 },
  { name: 'Light text-secondary on bg-elevated', fg: '--color-text-secondary', bg: '--color-bg-elevated', theme: 'light', min: 4.5 },

  // Light mode accent safety
  { name: 'Light primary on bg-elevated', fg: '--color-primary', bg: '--color-bg-elevated', theme: 'light', min: 4.5 },
  { name: 'Light secondary on bg-elevated', fg: '--color-secondary', bg: '--color-bg-elevated', theme: 'light', min: 4.5 },

  // Dark mode text readability
  { name: 'Dark text-primary on bg-primary', fg: '--color-text-primary', bg: '--color-bg-primary', theme: 'dark', min: 4.5 },
  { name: 'Dark text-secondary on bg-primary', fg: '--color-text-secondary', bg: '--color-bg-primary', theme: 'dark', min: 4.5 },
  { name: 'Dark text-tertiary on bg-primary', fg: '--color-text-tertiary', bg: '--color-bg-primary', theme: 'dark', min: 4.5 },
  { name: 'Dark text-primary on bg-elevated', fg: '--color-text-primary', bg: '--color-bg-elevated', theme: 'dark', min: 4.5 },

  // Dark mode accent safety
  { name: 'Dark accent on bg-elevated', fg: '--color-accent', bg: '--color-bg-elevated', theme: 'dark', min: 4.5 },
  { name: 'Dark secondary on bg-elevated', fg: '--color-secondary', bg: '--color-bg-elevated', theme: 'dark', min: 4.5 },
];

function parseCssVariables(cssContent, selectorRegex) {
  const match = cssContent.match(selectorRegex);
  if (!match) return {};

  const block = match[1];
  const vars = {};
  const varRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let varMatch = varRegex.exec(block);

  while (varMatch) {
    const key = varMatch[1].trim();
    const value = varMatch[2].trim().split('/*')[0].trim();
    vars[key] = value;
    varMatch = varRegex.exec(block);
  }

  return vars;
}

function normalizeHex(value) {
  if (!value || typeof value !== 'string') return null;
  const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!hex) return null;

  const raw = hex[1];
  if (raw.length === 3) {
    return `#${raw
      .split('')
      .map((c) => c + c)
      .join('')
      .toLowerCase()}`;
  }

  return `#${raw.toLowerCase()}`;
}

function hexToRgb(hex) {
  const clean = normalizeHex(hex);
  if (!clean) throw new Error(`Invalid hex color: ${hex}`);

  const int = Number.parseInt(clean.slice(1), 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function sRgbToLinear(channel) {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rl = sRgbToLinear(r);
  const gl = sRgbToLinear(g);
  const bl = sRgbToLinear(b);
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function contrastRatio(hexA, hexB) {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

function main() {
  if (!fs.existsSync(globalsCssPath)) {
    console.error(`Could not find globals file: ${globalsCssPath}`);
    process.exit(1);
  }

  const css = fs.readFileSync(globalsCssPath, 'utf8');
  const lightVars = parseCssVariables(css, /:root\s*\{([\s\S]*?)\}/i);
  const darkVars = {
    ...lightVars,
    ...parseCssVariables(css, /\[data-theme=['\"]dark['\"]\]\s*\{([\s\S]*?)\}/i),
  };

  let failures = 0;

  console.log('WCAG Contrast Check');
  console.log('===================');

  for (const req of requirements) {
    const source = req.theme === 'dark' ? darkVars : lightVars;
    const fg = normalizeHex(source[req.fg]);
    const bg = normalizeHex(source[req.bg]);

    if (!fg || !bg) {
      failures += 1;
      console.error(`FAIL ${req.name}: missing or non-hex token value (${req.fg}=${source[req.fg] ?? 'undefined'}, ${req.bg}=${source[req.bg] ?? 'undefined'})`);
      continue;
    }

    const ratio = contrastRatio(fg, bg);
    const pass = ratio >= req.min;
    const ratioLabel = `${ratio.toFixed(2)}:1`;

    if (pass) {
      console.log(`PASS ${req.name}: ${ratioLabel} (min ${req.min}:1)`);
    } else {
      failures += 1;
      console.error(`FAIL ${req.name}: ${ratioLabel} (min ${req.min}:1)`);
    }
  }

  if (failures > 0) {
    console.error(`\nContrast check failed with ${failures} issue(s).`);
    process.exit(1);
  }

  console.log('\nContrast check passed.');
}

main();
