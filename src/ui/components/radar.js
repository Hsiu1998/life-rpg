const y=300,u=150,h=100,d=(r,s,n)=>{const l=-Math.PI/2+r*2*Math.PI/s;return[150+n*Math.cos(l),150+n*Math.sin(l)]},x=r=>r.map(([s,n])=>`${s.toFixed(1)},${n.toFixed(1)}`).join(" ");function v(r){const s=r.length,n=[.25,.5,.75,1].map(a=>`<polygon class="radar-ring${a===1?" is-outer":""}" points="${x(r.map((t,o)=>d(o,s,100*a)))}"/>`).join(""),l=r.map((a,t)=>{const[o,c]=d(t,s,100);return`<line class="radar-axis" x1="150" y1="150" x2="${o}" y2="${c}"/>`}).join(""),i=r.map((a,t)=>d(t,s,100*Math.max(.04,a.score/100))),p=r.map((a,t)=>{const[o,c]=i[t];return`<circle class="radar-dot" cx="${o}" cy="${c}" r="3.5" style="--c: var(--c-${a.id})"/>`}).join(""),g=r.map((a,t)=>{const[o,c]=d(t,s,130),e=Math.abs(o-150)<4?"middle":o>150?"start":"end",$=e==="start"?-6:e==="end"?6:0;return`<g class="radar-label" data-action="skill" data-skill="${a.id}" tabindex="0" role="button" aria-label="${a.name} ${a.score} 分">
        <text x="${o+$}" y="${c-2}" text-anchor="${e}" class="radar-name" style="--c: var(--c-${a.id})">${a.name}</text>
        <text x="${o+$}" y="${c+14}" text-anchor="${e}" class="radar-score">${a.score}</text>
      </g>`}).join("");return`<svg class="radar" viewBox="-20 0 340 300" role="img" aria-label="六大能力值雷達圖">
    <defs>
      <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--gold)" stop-opacity="0.05"/>
        <stop offset="100%" stop-color="var(--gold)" stop-opacity="0.32"/>
      </radialGradient>
    </defs>
    <g class="radar-grid">${n}${l}</g>
    <g class="radar-value">
      <polygon class="radar-area" points="${x(i)}" fill="url(#radarFill)"/>
      ${p}
    </g>
    ${g}
  </svg>`}export{v as radar};
/*                                                                                                                                                                                                                                                                                                                                                                                                                           */
