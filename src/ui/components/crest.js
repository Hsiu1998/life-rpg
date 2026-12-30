const a=(s,r,e)=>Array.from({length:6},(o,c)=>{const t=-Math.PI/2+c*Math.PI/3;return`${(s+e*Math.cos(t)).toFixed(1)},${(r+e*Math.sin(t)).toFixed(1)}`}).join(" ");function i({level:s,progress:r,initial:e="",size:o=132}){const t=2*Math.PI*56;return`<div class="crest" style="--size:${o}px">
    <svg viewBox="0 0 132 132" aria-hidden="true">
      <defs>
        <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="var(--gold-hi)"/>
          <stop offset="55%" stop-color="var(--gold)"/>
          <stop offset="100%" stop-color="var(--gold-lo)"/>
        </linearGradient>
      </defs>
      <circle cx="66" cy="66" r="56" class="crest-track"/>
      <circle cx="66" cy="66" r="56" class="crest-ring" transform="rotate(-90 66 66)"
        stroke-dasharray="${t.toFixed(1)}" stroke-dashoffset="${(t*(1-r)).toFixed(1)}"
        style="--circ:${t.toFixed(1)}"/>
      <polygon points="${a(66,66,44)}" class="crest-hex"/>
      <polygon points="${a(66,66,38)}" class="crest-hex-inner"/>
      <text x="66" y="58" text-anchor="middle" class="crest-initial">${e}</text>
      <text x="66" y="84" text-anchor="middle" class="crest-level">${s}</text>
    </svg>
  </div>`}export{i as crest};
/*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   */
