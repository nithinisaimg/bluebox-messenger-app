export interface AvatarPreset {
  id: string;
  name: string;
  description: string;
  svg: string;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  {
    id: "stealth-operative",
    name: "Stealth",
    description: "Operative silhouette with silver visor",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-stealth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#262626"/>
          <stop offset="100%" stop-color="#0a0a0a"/>
        </linearGradient>
        <linearGradient id="visor-glow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#a3a3a3"/>
          <stop offset="50%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#a3a3a3"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#bg-stealth)"/>
      <circle cx="50" cy="50" r="48" stroke="#404040" stroke-width="1.5" stroke-dasharray="3 3"/>
      <!-- Hood / Helmet silhouette -->
      <path d="M50 18 C34 18 28 32 28 48 C28 62 34 76 50 82 C66 76 72 62 72 48 C72 32 66 18 50 18 Z" fill="#171717" stroke="#525252" stroke-width="1.5"/>
      <!-- Mask cheek contours -->
      <path d="M36 54 L50 68 L64 54" stroke="#404040" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Glowing horizontal visor -->
      <rect x="33" y="42" width="34" height="6" rx="3" fill="url(#visor-glow)"/>
      <circle cx="50" cy="45" r="1.5" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: "radar-signal",
    name: "Radar",
    description: "Concentric mesh scan rings",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-radar" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1f1f1f"/>
          <stop offset="100%" stop-color="#0d0d0d"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#bg-radar)"/>
      <!-- Grid crosshairs -->
      <line x1="50" y1="12" x2="50" y2="88" stroke="#333333" stroke-width="1.5"/>
      <line x1="12" y1="50" x2="88" y2="50" stroke="#333333" stroke-width="1.5"/>
      <!-- Rings -->
      <circle cx="50" cy="50" r="38" stroke="#404040" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="26" stroke="#525252" stroke-width="1.5"/>
      <circle cx="50" cy="50" r="14" stroke="#737373" stroke-width="1.5"/>
      <!-- Sweep sector -->
      <path d="M50 50 L78 22 A38 38 0 0 1 88 50 Z" fill="#ffffff" fill-opacity="0.08"/>
      <!-- Center blip -->
      <circle cx="50" cy="50" r="4" fill="#ffffff"/>
      <!-- Target blip -->
      <circle cx="68" cy="36" r="3" fill="#e5e5e5"/>
    </svg>`,
  },
  {
    id: "quantum-orb",
    name: "Quantum",
    description: "High-contrast sphere with orbital ring",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grad-quantum" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#a3a3a3"/>
          <stop offset="75%" stop-color="#262626"/>
          <stop offset="100%" stop-color="#0a0a0a"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="#121212"/>
      <!-- Outer dashed orbit -->
      <ellipse cx="50" cy="50" rx="42" ry="18" stroke="#525252" stroke-width="1.5" stroke-dasharray="4 4" transform="rotate(-25 50 50)"/>
      <!-- Center shaded orb -->
      <circle cx="50" cy="50" r="26" fill="url(#grad-quantum)"/>
      <!-- Front orbit slice -->
      <path d="M12 50 C20 62 80 62 88 50" stroke="#e5e5e5" stroke-width="2" stroke-linecap="round" transform="rotate(-25 50 50)"/>
    </svg>`,
  },
  {
    id: "cyber-matrix",
    name: "Matrix",
    description: "Isometric data cube with white vertices",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#171717"/>
      <circle cx="50" cy="50" r="47" stroke="#2e2e2e" stroke-width="1.5"/>
      <!-- Isometric cube -->
      <!-- Top face -->
      <polygon points="50,22 76,36 50,50 24,36" fill="#3a3a3a" stroke="#737373" stroke-width="1.5"/>
      <!-- Left face -->
      <polygon points="24,36 50,50 50,80 24,66" fill="#1e1e1e" stroke="#525252" stroke-width="1.5"/>
      <!-- Right face -->
      <polygon points="50,50 76,36 76,66 50,80" fill="#2a2a2a" stroke="#606060" stroke-width="1.5"/>
      <!-- Highlight vertices -->
      <circle cx="50" cy="22" r="2.5" fill="#ffffff"/>
      <circle cx="76" cy="36" r="2.5" fill="#e5e5e5"/>
      <circle cx="24" cy="36" r="2.5" fill="#e5e5e5"/>
      <circle cx="50" cy="50" r="3" fill="#ffffff"/>
      <circle cx="50" cy="80" r="2.5" fill="#d4d4d4"/>
    </svg>`,
  },
  {
    id: "phantom-mask",
    name: "Phantom",
    description: "Minimalist geometric mask with angled eyes",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-phantom" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#242424"/>
          <stop offset="100%" stop-color="#0f0f0f"/>
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#bg-phantom)"/>
      <circle cx="50" cy="50" r="47" stroke="#383838" stroke-width="1.5"/>
      <!-- Angular mask shape -->
      <polygon points="50,20 74,38 68,76 50,86 32,76 26,38" fill="#141414" stroke="#525252" stroke-width="2"/>
      <!-- Eyes -->
      <polygon points="36,46 46,49 44,53 35,50" fill="#ffffff"/>
      <polygon points="64,46 54,49 56,53 65,50" fill="#ffffff"/>
      <!-- Center spine -->
      <line x1="50" y1="30" x2="50" y2="78" stroke="#404040" stroke-width="1.5"/>
    </svg>`,
  },
  {
    id: "sonic-wave",
    name: "Acoustic",
    description: "Symmetric equalizer frequency bars",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#141414"/>
      <circle cx="50" cy="50" r="47" stroke="#262626" stroke-width="1.5"/>
      <!-- Frequency spectrum bars -->
      <rect x="22" y="44" width="4" height="12" rx="2" fill="#525252"/>
      <rect x="30" y="36" width="4" height="28" rx="2" fill="#737373"/>
      <rect x="38" y="28" width="4" height="44" rx="2" fill="#a3a3a3"/>
      <rect x="46" y="20" width="4" height="60" rx="2" fill="#ffffff"/>
      <rect x="54" y="24" width="4" height="52" rx="2" fill="#e5e5e5"/>
      <rect x="62" y="32" width="4" height="36" rx="2" fill="#a3a3a3"/>
      <rect x="70" y="40" width="4" height="20" rx="2" fill="#737373"/>
      <rect x="78" y="46" width="4" height="8" rx="2" fill="#525252"/>
    </svg>`,
  },
  {
    id: "nova-star",
    name: "Nova",
    description: "Sharp metallic octagram beacon",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#1a1a1a"/>
      <circle cx="50" cy="50" r="46" stroke="#333333" stroke-width="1.5"/>
      <!-- 8-point geometric star -->
      <polygon points="50,16 56,40 78,34 60,50 78,66 56,60 50,84 44,60 22,66 40,50 22,34 44,40" fill="#292929" stroke="#737373" stroke-width="1.5"/>
      <!-- Inner star core -->
      <polygon points="50,30 54,46 70,50 54,54 50,70 46,54 30,50 46,46" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: "hex-core",
    name: "Node",
    description: "Hexagonal offline mesh node",
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="50" fill="#121212"/>
      <circle cx="50" cy="50" r="47" stroke="#262626" stroke-width="1.5"/>
      <!-- Outer hexagon -->
      <polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="#1f1f1f" stroke="#525252" stroke-width="2"/>
      <!-- Inner hexagon -->
      <polygon points="50,32 66,41 66,59 50,68 34,59 34,41" fill="#2d2d2d" stroke="#8a8a8a" stroke-width="1.5"/>
      <!-- Center node -->
      <circle cx="50" cy="50" r="5" fill="#ffffff"/>
      <!-- Node rays -->
      <line x1="50" y1="32" x2="50" y2="18" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      <line x1="66" y1="59" x2="78" y2="66" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
      <line x1="34" y1="59" x2="22" y2="66" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  },
];

export const DEFAULT_AVATAR_ID = "stealth-operative";

export function getAvatarPreset(id?: string): AvatarPreset {
  const found = AVATAR_PRESETS.find((p) => p.id === id);
  return found ?? AVATAR_PRESETS[0];
}

export function getAvatarDataUri(id?: string): string {
  const preset = getAvatarPreset(id);
  const encoded = encodeURIComponent(preset.svg);
  return `data:image/svg+xml;utf8,${encoded}`;
}
