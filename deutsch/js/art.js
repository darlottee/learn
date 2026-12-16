/* =====================================================================
   KLAR — графика без фотографий: серый пейзаж, архитектурные узоры
   ===================================================================== */
const ART = {
  land() { // горы над озером, монохром
    return `<svg class="land" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9fa5"/><stop offset=".55" stop-color="#c3c6ca"/><stop offset="1" stop-color="#8e9399"/></linearGradient>
      <radialGradient id="sun" cx=".45" cy=".05" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7abb0"/><stop offset="1" stop-color="#3f4348"/></linearGradient></defs>
      <rect width="1200" height="520" fill="url(#sky)"/><rect width="1200" height="520" fill="url(#sun)"/>
      <path d="M0 300 L120 250 L210 270 L330 215 L420 262 L520 300 L1200 300 L1200 520 L0 520Z" fill="#8c9096" opacity=".55"/>
      <path d="M560 300 L640 262 L700 270 L790 228 L870 250 L940 214 L1050 238 L1200 196 L1200 520 L560 520Z" fill="#7c8187" opacity=".7"/>
      <path d="M0 230 L60 210 L150 250 L260 300 L460 360 L0 360Z" fill="#3e4247"/>
      <path d="M0 175 L70 160 L160 205 L230 230 L330 290 L470 360 L0 360Z" fill="#55595f" opacity=".9"/>
      <path d="M700 360 L820 300 L900 250 L990 205 L1080 160 L1150 150 L1200 140 L1200 360Z" fill="#4a4e53"/>
      <path d="M780 360 L880 320 L980 270 L1060 250 L1200 230 L1200 360Z" fill="#33373b"/>
      <rect y="358" width="1200" height="162" fill="url(#lake)"/>
      ${Array.from({ length: 22 }, (_, k) => `<rect x="${(k * 97) % 1200}" y="${372 + k * 6.5}" width="${120 + (k * 53) % 260}" height="1.2" fill="#fff" opacity="${0.08 + (k % 4) * 0.04}"/>`).join('')}
    </svg>`;
  },
  pattern(k, color = '#fff') { // узоры для красных карточек
    const P = [
      `<path d="M-20 260 L340 -40 M40 300 L400 0 M100 340 L460 40" stroke="${color}" stroke-opacity=".18" stroke-width="40"/><path d="M0 330 L320 60" stroke="${color}" stroke-opacity=".25" stroke-width="2"/>`,
      Array.from({ length: 9 }, (_, i) => `<line x1="${60 + i * 34}" y1="0" x2="${30 + i * 40}" y2="400" stroke="${color}" stroke-opacity=".28" stroke-width="1.4"/>`).join('') + Array.from({ length: 12 }, (_, i) => `<line x1="40" y1="${i * 34}" x2="400" y2="${i * 30 - 40}" stroke="${color}" stroke-opacity=".2" stroke-width="1"/>`).join(''),
      Array.from({ length: 14 }, (_, i) => `<path d="M${120 + i * 6} 400 Q ${200 + i * 10} ${200 - i * 8} ${420} ${40 + i * 18}" fill="none" stroke="${color}" stroke-opacity=".22" stroke-width="2"/>`).join(''),
      Array.from({ length: 16 }, (_, r) => Array.from({ length: 10 }, (_, c) => c * 22 + r * 9 > 160 ? `<circle cx="${130 + c * 22 + (r % 2) * 11}" cy="${r * 22 + 20}" r="4" fill="${color}" fill-opacity="${0.1 + ((r + c) % 4) * 0.06}"/>` : '').join('')).join(''),
    ];
    return `<svg viewBox="0 0 300 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${P[k % 4]}</svg>`;
  },
  architecture() { // светлая изогнутая архитектура
    return `<svg viewBox="0 0 1000 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1000" height="440" fill="#ececef"/>
      <path d="M0 0 H360 C 300 120 330 260 470 440 H0Z" fill="#f7f7f8"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${20 + i * 40} 0 C ${-10 + i * 40} 160 ${40 + i * 45} 300 ${150 + i * 40} 440" fill="none" stroke="#c9c9ce" stroke-width="1.2"/>`).join('')}
      ${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${40 + i * 42} C 120 ${30 + i * 42} 260 ${60 + i * 44} ${330 + i * 14} ${80 + i * 40}" fill="none" stroke="#d3d3d7" stroke-width="1"/>`).join('')}
      <path d="M380 40 C 520 10 640 30 700 120 C 620 90 520 90 440 140Z" fill="#dcdce0"/>
      ${Array.from({ length: 14 }, (_, i) => `<line x1="${470 + i * 15}" y1="${100 + i * 1.5}" x2="${455 + i * 15}" y2="${150 - i}" stroke="#b9b9be" stroke-width="2"/>`).join('')}
      <rect x="300" y="170" width="70" height="270" fill="#e2e2e6"/><rect x="300" y="170" width="22" height="270" fill="#d0d0d5"/>
    </svg>`;
  },
};
