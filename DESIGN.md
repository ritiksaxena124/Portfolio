# Editorial Design System — Ritik Saxena

## 1. Visual Identity & Tone
- **Aesthetic**: Minimal, editorial, independent software engineer portfolio.
- **Strictly Prohibited**: Background grids, dot patterns, gradients, glowing elements, floating blobs, glassmorphism, decorative icons, fake terminals/dashboards, and unnecessary shadows.
- **Themes**: Warm off-white default (`#FAFAF9`) with crisp dark mode (`#141413`).

## 2. Color Tokens
| Token | Light Mode | Dark Mode | Role |
| --- | --- | --- | --- |
| `--background` | `#FAFAF9` | `#141413` | Warm paper / charcoal canvas |
| `--foreground` | `#181818` | `#F5F5F4` | Primary editorial ink |
| `--card` | `#FFFFFF` | `#1B1B1A` | Elevated surface |
| `--muted` | `#F4F4F2` | `#232321` | Subtle surface fill |
| `--muted-foreground` | `#737373` | `#A3A3A3` | Secondary copy |
| `--subtle-foreground` | `#A3A3A3` | `#737373` | Metadata & dates |
| `--border` | `#EAEAEA` | `#292927` | 1px hairline dividers |
| `--primary` | `#1E40AF` | `#60A5FA` | Restrained editorial blue accent |

## 3. Typography
- **Sans**: `Geist` (`--font-geist-sans`)
- **Mono**: `Geist Mono` (`--font-geist-mono`)
- **Scale**:
  - Hero Headline (`h1`): `clamp(2.25rem, 4.5vw, 3.375rem)`, `line-height: 1.1`, `letter-spacing: -0.03em`.
  - Section Heading (`h2`): `1.5rem–1.75rem`, `line-height: 1.25`, `letter-spacing: -0.02em`.
  - Body: `1rem–1.0625rem`, `line-height: 1.7`, `max-width: 64ch`.
  - Metadata / Dates: `0.75rem–0.8125rem` `Geist Mono`, `tabular-nums`.

## 4. Layout & Bento
- **Container**: `max-w-3xl` (`768px`) to `max-w-4xl` (`896px`) centered editorial column with generous vertical rhythm.
- **Ruled Bento Grid**: Single bordered container (`1px` hairline rules, zero gaps, mixed column spans) following `stageshow` rules — alternating architecture/diagram tiles with calm stat/statement tiles.
- **Motion**: Restrained `150ms–220ms` `cubic-bezier(0.23, 1, 0.32, 1)` transitions, subtle link arrow shifts, and `prefers-reduced-motion: reduce` support.
