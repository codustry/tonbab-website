/**
 * The glass Tonbab tile (direction A, 2026-12-07): the TypeScript twin of
 * scripts/brand/glass.py — keep the two in step. Blue gradient tile with a top light wash,
 * the ต as frosted white glass lifted by a soft shadow (with a faint glass ghost behind),
 * the amber head as a glossy bead, and a thin rim of light.
 *
 * `glassTile(uid)` returns SVG markup on a 48-unit square. `uid` keeps gradient / filter ids
 * unique per instance (two logos on one page, or one hidden by CSS, must not share ids).
 */
import { MARK_PATH, MARK_HEAD, MARK_BOUNDS } from "./logo-paths.js";

export function glassTile(
  uid: string,
  rx = 10.5,
  frac = 0.62,
  rim = true,
): string {
  const p = `tb${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { x0, x1, y0, y1 } = MARK_BOUNDS;
  const s = (48 * frac) / (y1 - y0);
  const tx = 24 - ((x0 + x1) / 2) * s;
  const ty = 24 - ((y0 + y1) / 2) * s;
  const { cx, cy, r } = MARK_HEAD;
  return (
    `<defs>` +
    `<linearGradient id="${p}blue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B8CFF"/><stop offset=".55" stop-color="#2E5CE6"/><stop offset="1" stop-color="#1D3FA8"/></linearGradient>` +
    `<linearGradient id="${p}wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="${p}rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>` +
    `<linearGradient id="${p}frost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E6EBF6"/></linearGradient>` +
    `<radialGradient id="${p}bead" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFE3A3"/><stop offset=".45" stop-color="#F5A623"/><stop offset="1" stop-color="#D97A06"/></radialGradient>` +
    `<filter id="${p}lift" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.5" flood-color="#0B1A4A" flood-opacity=".3"/></filter>` +
    `</defs>` +
    `<rect width="48" height="48" rx="${rx}" fill="url(#${p}blue)"/>` +
    `<rect width="48" height="48" rx="${rx}" fill="url(#${p}wash)"/>` +
    `<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${s.toFixed(4)})">` +
    `<path d="${MARK_PATH}" transform="translate(1.6 1.6)" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<g filter="url(#${p}lift)"><path d="${MARK_PATH}" fill="none" stroke="url(#${p}frost)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    `<g filter="url(#${p}lift)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${p}bead)"/></g>` +
    `<ellipse cx="${cx - 1.8}" cy="${cy - 2.1}" rx="2.2" ry="1.4" fill="#fff" fill-opacity=".75"/>` +
    `</g>` +
    (rim
      ? `<rect x=".45" y=".45" width="47.1" height="47.1" rx="${Math.max(rx - 0.45, 0)}" fill="none" stroke="url(#${p}rim)" stroke-width=".9" stroke-opacity=".9"/>`
      : "")
  );
}
