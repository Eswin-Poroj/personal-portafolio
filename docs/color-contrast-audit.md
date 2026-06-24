# Color Contrast Audit

Date: 2026-03-30
Scope: Theme tokens used in light and dark mode for text and UI surfaces.
Target: WCAG 2.2 contrast thresholds.

## WCAG Thresholds

- Normal text AA: 4.5:1
- Large text AA: 3:1
- Normal text AAA: 7:1

## Automatic Validation

The project now includes an automated contrast guardrail script:

- Script: `scripts/check-contrast.mjs`
- Command: `npm run check:contrast`
- Build gate: runs automatically via `prebuild` before `npm run build`

If any required token pair drops below the configured threshold (default `4.5:1`), the command exits with code `1` and blocks the build.

## Token Pair Results

| Pair | Ratio | AA | AAA | Notes |
| --- | ---: | :---: | :---: | --- |
| Light `--color-text-primary` on `--color-bg-primary` | 15.06:1 | Yes | Yes | Safe for body and headings |
| Light `--color-text-secondary` on `--color-bg-primary` | 7.66:1 | Yes | Yes | Safe for medium/secondary text |
| Light `--color-text-tertiary` on `--color-bg-primary` | 4.74:1 | Yes | No | Updated to pass AA for small labels |
| Light `--color-primary` on `--color-bg-elevated` | 5.08:1 | Yes | No | Updated for links and small accents |
| Light `--color-secondary` on `--color-bg-elevated` | 8.90:1 | Yes | Yes | Safe for emphasis text |
| Dark `--color-text-primary` on `--color-bg-primary` | 16.90:1 | Yes | Yes | Safe for all content |
| Dark `--color-text-secondary` on `--color-bg-primary` | 11.32:1 | Yes | Yes | Safe for secondary content |
| Dark `--color-text-tertiary` on `--color-bg-primary` | 6.95:1 | Yes | No | Good for metadata and helper labels |
| Dark `--color-accent` on `--color-bg-elevated` | 9.52:1 | Yes | Yes | Safe for highlighted text |
| Dark `--color-secondary` on `--color-bg-elevated` | 6.38:1 | Yes | No | Safe for normal text, avoid tiny captions |

## Rules To Keep It Healthy

- Use `--color-text-primary` and `--color-text-secondary` for paragraph content.
- Reserve `--color-text-tertiary` for metadata and supportive labels only.
- Avoid placing `--color-primary` text over mixed/gradient backgrounds; prefer solid surfaces.
- For small UI labels (`< 14px`), prioritize combinations that are at least `7:1` when possible.
- Re-check contrast ratios after any theme token change.

## Suggested CI Hook

If you use GitHub Actions, include this in your pipeline:

```yaml
- run: npm ci
- run: npm run check:contrast
- run: npm run build
```
