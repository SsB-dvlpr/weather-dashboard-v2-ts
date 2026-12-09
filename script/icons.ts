// ==========================================
// Weather Condition SVG Icons
// Inline SVGs with unique gradient IDs to prevent DOM collisions when multiple cards render
// ==========================================

// WMO Code 0 (Day): Clear sky
export const clear: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_24px_rgba(251,191,36,0.38)]" viewBox="0 0 64 64" fill="none">
  <circle cx="32" cy="32" r="14" fill="url(#icon-sun)" />
  <g stroke="#FDB813" stroke-width="4.5" stroke-linecap="round">
    <line x1="32" y1="5" x2="32" y2="12" />
    <line x1="32" y1="52" x2="32" y2="59" />
    <line x1="5" y1="32" x2="12" y2="32" />
    <line x1="52" y1="32" x2="59" y2="32" />
    <line x1="12.9" y1="12.9" x2="17.8" y2="17.8" />
    <line x1="46.2" y1="46.2" x2="51.1" y2="51.1" />
    <line x1="12.9" y1="51.1" x2="17.8" y2="46.2" />
    <line x1="46.2" y1="17.8" x2="51.1" y2="12.9" />
  </g>
  <defs>
    <linearGradient id="icon-sun" x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFE066" />
      <stop offset="1" stop-color="#F59E0B" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Code 0 (Night): Clear night sky with crescent moon and stars
export const clearNight: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_22px_rgba(165,180,252,0.38)]" viewBox="0 0 64 64" fill="none">
  <path d="M35.5 19A16 16 0 1 0 43.1 43.2A13.5 13.5 0 0 1 35.5 19Z" fill="url(#icon-moon)" />
  <g fill="#E0E7FF">
    <circle cx="46" cy="18" r="2" />
    <circle cx="51" cy="27" r="1.4" opacity="0.8" />
    <circle cx="42" cy="11" r="1.2" opacity="0.65" />
  </g>
  <defs>
    <linearGradient id="icon-moon" x1="16" y1="18" x2="44" y2="48" gradientUnits="userSpaceOnUse">
      <stop stop-color="#EEF2FF" />
      <stop offset="1" stop-color="#818CF8" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 1–3 (Day): Mainly clear to partly cloudy
export const partlyCloudy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(251,191,36,0.25)]" viewBox="0 0 64 64" fill="none">
  <g stroke="#FBBF24" stroke-width="3.2" stroke-linecap="round">
    <line x1="41" y1="7" x2="41" y2="11" />
    <line x1="53" y1="22" x2="57" y2="22" />
    <line x1="50" y1="12" x2="53" y2="9" />
    <line x1="31" y1="12" x2="28" y2="9" />
  </g>
  <circle cx="41" cy="22" r="9.5" fill="url(#icon-partly-sun)" />
  <path d="M16 48h28a10 10 0 0 0 1.6-19.8A13 13 0 0 0 20.4 30a9 9 0 0 0-4.4 18Z" fill="url(#icon-partly-cloud)" />
  <defs>
    <linearGradient id="icon-partly-sun" x1="32" y1="12" x2="50" y2="31" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFE066" />
      <stop offset="1" stop-color="#F59E0B" />
    </linearGradient>
    <linearGradient id="icon-partly-cloud" x1="16" y1="22" x2="46" y2="50" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8FAFC" />
      <stop offset="1" stop-color="#CBD5E1" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 1–3 (Night): Partly cloudy night sky with moon behind cloud
export const partlyCloudyNight: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(129,140,248,0.28)]" viewBox="0 0 64 64" fill="none">
  <g fill="#E0E7FF">
    <circle cx="52" cy="14" r="1.5" opacity="0.85" />
    <circle cx="24" cy="15" r="1.2" opacity="0.65" />
  </g>
  <path d="M44.5 11.6A10 10 0 1 0 49.2 26.7A8.5 8.5 0 0 1 44.5 11.6Z" fill="url(#icon-partly-moon)" />
  <path d="M16 48h28a10 10 0 0 0 1.6-19.8A13 13 0 0 0 20.4 30a9 9 0 0 0-4.4 18Z" fill="url(#icon-partly-night-cloud)" />
  <defs>
    <linearGradient id="icon-partly-moon" x1="32" y1="11" x2="50" y2="28" gradientUnits="userSpaceOnUse">
      <stop stop-color="#EEF2FF" />
      <stop offset="1" stop-color="#818CF8" />
    </linearGradient>
    <linearGradient id="icon-partly-night-cloud" x1="16" y1="22" x2="46" y2="50" gradientUnits="userSpaceOnUse">
      <stop stop-color="#E2E8F0" />
      <stop offset="1" stop-color="#94A3B8" />
    </linearGradient>
  </defs>
</svg>`;

// Fallback overcast / cloudy icon
export const cloudy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_18px_rgba(148,163,184,0.28)]" viewBox="0 0 64 64" fill="none">
  <path d="M24 38h24a8 8 0 0 0 1.2-15.9A10.5 10.5 0 0 0 28.5 24 7 7 0 0 0 24 38Z" fill="url(#icon-cloud-back)" />
  <path d="M15 48h29a10 10 0 0 0 1.5-19.8A13 13 0 0 0 19.8 30 9 9 0 0 0 15 48Z" fill="url(#icon-cloud-front)" />
  <defs>
    <linearGradient id="icon-cloud-back" x1="24" y1="16" x2="50" y2="38" gradientUnits="userSpaceOnUse">
      <stop stop-color="#CBD5E1" />
      <stop offset="1" stop-color="#64748B" />
    </linearGradient>
    <linearGradient id="icon-cloud-front" x1="14" y1="24" x2="46" y2="49" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8FAFC" />
      <stop offset="1" stop-color="#94A3B8" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 45, 48: Fog and depositing rime fog
export const foggy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_18px_rgba(148,163,184,0.28)]" viewBox="0 0 64 64" fill="none">
  <path d="M16 37h29a9 9 0 0 0 1.4-17.8A12 12 0 0 0 22.8 21 8 8 0 0 0 16 37Z" fill="url(#icon-fog-cloud)" />
  <g stroke-width="3.5" stroke-linecap="round">
    <line x1="12" y1="44" x2="52" y2="44" stroke="#CBD5E1" />
    <line x1="16" y1="51" x2="48" y2="51" stroke="#94A3B8" />
    <line x1="21" y1="58" x2="43" y2="58" stroke="#64748B" />
  </g>
  <defs>
    <linearGradient id="icon-fog-cloud" x1="16" y1="14" x2="48" y2="38" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F1F5F9" />
      <stop offset="1" stop-color="#94A3B8" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 51–57 (Day): Light to dense drizzle
export const drizzle: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(56,189,248,0.26)]" viewBox="0 0 64 64" fill="none">
  <circle cx="42" cy="20" r="8.5" fill="url(#icon-drizzle-sun)" />
  <path d="M16 40h28a9 9 0 0 0 1.4-17.8A12 12 0 0 0 22.2 24 8 8 0 0 0 16 40Z" fill="url(#icon-drizzle-cloud)" />
  <g stroke="#7DD3FC" stroke-width="3.2" stroke-linecap="round">
    <line x1="22" y1="46" x2="20" y2="51" />
    <line x1="32" y1="48" x2="30" y2="53" />
    <line x1="42" y1="46" x2="40" y2="51" />
  </g>
  <defs>
    <linearGradient id="icon-drizzle-sun" x1="34" y1="12" x2="50" y2="28" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFE066" />
      <stop offset="1" stop-color="#F59E0B" />
    </linearGradient>
    <linearGradient id="icon-drizzle-cloud" x1="16" y1="18" x2="46" y2="41" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8FAFC" />
      <stop offset="1" stop-color="#CBD5E1" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 51–57 (Night): Light to dense drizzle with moon behind cloud
export const drizzleNight: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(56,189,248,0.26)]" viewBox="0 0 64 64" fill="none">
  <path d="M45.1 10.5A9 9 0 1 0 49.4 24.2A7.8 7.8 0 0 1 45.1 10.5Z" fill="url(#icon-drizzle-moon)" />
  <path d="M16 40h28a9 9 0 0 0 1.4-17.8A12 12 0 0 0 22.2 24 8 8 0 0 0 16 40Z" fill="url(#icon-drizzle-night-cloud)" />
  <g stroke="#7DD3FC" stroke-width="3.2" stroke-linecap="round">
    <line x1="22" y1="46" x2="20" y2="51" />
    <line x1="32" y1="48" x2="30" y2="53" />
    <line x1="42" y1="46" x2="40" y2="51" />
  </g>
  <defs>
    <linearGradient id="icon-drizzle-moon" x1="34" y1="10" x2="50" y2="25" gradientUnits="userSpaceOnUse">
      <stop stop-color="#EEF2FF" />
      <stop offset="1" stop-color="#818CF8" />
    </linearGradient>
    <linearGradient id="icon-drizzle-night-cloud" x1="16" y1="18" x2="46" y2="41" gradientUnits="userSpaceOnUse">
      <stop stop-color="#E2E8F0" />
      <stop offset="1" stop-color="#94A3B8" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 61–67 & 80–82: Rain and rain showers
export const rainy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(56,189,248,0.32)]" viewBox="0 0 64 64" fill="none">
  <path d="M16 38h29a9.5 9.5 0 0 0 1.4-18.8A12.5 12.5 0 0 0 21.8 21 8.5 8.5 0 0 0 16 38Z" fill="url(#icon-rain-cloud)" />
  <g stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round">
    <line x1="22" y1="44" x2="18" y2="54" />
    <line x1="33" y1="44" x2="29" y2="56" />
    <line x1="44" y1="44" x2="40" y2="54" />
  </g>
  <defs>
    <linearGradient id="icon-rain-cloud" x1="16" y1="14" x2="47" y2="39" gradientUnits="userSpaceOnUse">
      <stop stop-color="#E2E8F0" />
      <stop offset="1" stop-color="#94A3B8" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 71–77 & 85–86: Snow fall and snow showers
export const snowy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_20px_rgba(186,230,253,0.35)]" viewBox="0 0 64 64" fill="none">
  <path d="M16 38h29a9.5 9.5 0 0 0 1.4-18.8A12.5 12.5 0 0 0 21.8 21 8.5 8.5 0 0 0 16 38Z" fill="url(#icon-snow-cloud)" />
  <g fill="#E0F2FE">
    <circle cx="21" cy="47" r="2.8" />
    <circle cx="32" cy="52" r="3" />
    <circle cx="43" cy="47" r="2.8" />
    <circle cx="26" cy="56" r="2" fill="#BAE6FD" />
    <circle cx="38" cy="56" r="2" fill="#BAE6FD" />
  </g>
  <defs>
    <linearGradient id="icon-snow-cloud" x1="16" y1="14" x2="47" y2="39" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF" />
      <stop offset="1" stop-color="#CBD5E1" />
    </linearGradient>
  </defs>
</svg>`;

// WMO Codes 95+: Thunderstorm with or without hail
export const stormy: string = `<svg class="h-full w-full max-h-32 max-w-32 drop-shadow-[0_0_22px_rgba(250,204,21,0.32)]" viewBox="0 0 64 64" fill="none">
  <path d="M16 37h29a9.5 9.5 0 0 0 1.4-18.8A12.5 12.5 0 0 0 21.8 20 8.5 8.5 0 0 0 16 37Z" fill="url(#icon-storm-cloud)" />
  <path d="M35 35L25 49h7l-3 11 12-16h-7l1-9Z" fill="url(#icon-bolt)" />
  <g stroke="#38BDF8" stroke-width="3" stroke-linecap="round">
    <line x1="19" y1="43" x2="16" y2="50" />
    <line x1="46" y1="43" x2="43" y2="50" />
  </g>
  <defs>
    <linearGradient id="icon-storm-cloud" x1="16" y1="13" x2="47" y2="38" gradientUnits="userSpaceOnUse">
      <stop stop-color="#CBD5E1" />
      <stop offset="1" stop-color="#64748B" />
    </linearGradient>
    <linearGradient id="icon-bolt" x1="25" y1="35" x2="39" y2="60" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FEF08A" />
      <stop offset="1" stop-color="#F59E0B" />
    </linearGradient>
  </defs>
</svg>`;

// ==========================================
// Wind Direction Indicator
// Points North (0 deg) by default; rotated via inline CSS transform in hourly cards
// ==========================================

export const windArrow: string = `<svg class="h-5 w-5 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
  <path d="M12 2L19 21L12 17L5 21L12 2Z" />
</svg>`;
