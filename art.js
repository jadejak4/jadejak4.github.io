/* Simple line illustrations used when a role or project has no photo.
   They follow the theme colours (see .art in styles.css).
   l = line, a = accent (what I built), t = trace colour, f = soft fill, d = dashed */
window.ART = {
  /* GalaxEye — drone-mounted SAR imaging through cloud */
  sar: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: drone carrying a radar payload, imaging the ground through clouds">' +
    '<g class="l"><rect x="176" y="34" width="48" height="16" rx="4" class="f"/><path d="M176 40H120M224 40H280"/>' +
    '<ellipse cx="120" cy="30" rx="30" ry="4" class="f"/><ellipse cx="280" cy="30" rx="30" ry="4" class="f"/><path d="M120 34v6M280 34v6"/>' +
    '<path d="M186 50l-8 12M214 50l8 12"/><rect x="190" y="50" width="20" height="14" rx="2" class="f"/></g>' +
    '<rect class="afill" x="194" y="54" width="12" height="6" rx="1"/>' +
    '<path class="a" d="M196 64 120 172M204 64 290 172"/><path class="a ad" d="M200 64 205 172"/>' +
    '<g class="l f2"><path d="M128 120c-14 0-14-18 2-18 3-12 24-12 28 0 14-2 18 16 4 18z"/><path d="M240 132c-12 0-12-16 2-16 3-11 21-11 24 0 12-2 15 14 3 16z"/></g>' +
    '<path class="t" d="M40 180H360"/><path class="a" stroke-width="3" d="M120 180H290"/>' +
    '<g class="t" stroke-width="1"><path d="M60 186h12M90 186h12M310 186h12M336 186h12"/></g></svg>',

  /* Astrome — flat-panel phased array steering a beam */
  array: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: flat-panel antenna on a ship steering its beam toward a satellite">' +
    '<g class="l"><path d="M70 170 150 120 270 120 190 170z" class="f"/></g>' +
    '<g class="t" stroke-width="1.2">' +
    (function(){var o='',P=function(u,v){return [(70+u*120+v*80).toFixed(1),(170-v*50).toFixed(1)];};
      for(var i=0;i<4;i++)for(var j=0;j<4;j++){var u=.08+i*.23,v=.1+j*.22,d=.14,
        a=P(u,v),b=P(u+d,v),c=P(u+d,v+d),e=P(u,v+d);o+='<path d="M'+a+'L'+b+'L'+c+'L'+e+'z"/>';}return o;})() +
    '</g>' +
    '<path class="a" d="M175 140C200 100 250 60 300 34M175 140C215 112 270 80 318 58"/><path class="a ad" d="M175 140 309 46"/>' +
    '<g class="l"><rect x="300" y="22" width="26" height="18" class="f" transform="rotate(-20 313 31)"/><path d="M290 36l-14 5M336 22l14-5"/></g>' +
    '<path class="l" d="M48 172H352L330 190H70z"/><path class="t" d="M20 194q15 -6 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0"/></svg>',

  /* Statiq — chargers on one network, Bluetooth QA tool */
  charger: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: EV chargers connected to one central network">' +
    '<g class="l"><rect x="176" y="18" width="48" height="30" rx="4" class="f"/><path d="M186 40h28M186 32h18"/></g>' +
    [60,140,260,340].map(function(x){return '<g class="l"><rect x="'+(x-14)+'" y="118" width="28" height="52" rx="3" class="f"/><rect x="'+(x-8)+'" y="126" width="16" height="10"/><path d="M'+(x+14)+' 150q14 0 14 14v8"/></g>' +
      '<path class="a" d="M'+x+' 118 200 48"/>';}).join('') +
    '<path class="t" d="M30 172H370"/></svg>',

  /* Tohands — noisy battery reading smoothed into a stable percentage */
  battery: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: noisy battery readings smoothed into a stable battery level">' +
    '<text x="30" y="34" class="lbl">raw readings</text>' +
    '<path class="t" stroke-width="1.2" d="M30 66l9 -14 8 22 9 -18 8 16 10 -20 9 24 8 -16 10 12 9 -22 8 18 10 -10 9 14 8 -18 10 20 9 -12 8 10"/>' +
    '<path class="l" d="M100 92v18M94 104l6 6 6-6"/>' +
    '<text x="30" y="150" class="lbl">estimated level</text>' +
    '<path class="a" d="M30 128C80 124 120 130 170 132"/>' +
    '<path class="l" d="M180 130h26M198 122l8 8-8 8"/>' +
    '<g class="l"><rect x="220" y="40" width="140" height="120" rx="10" class="f"/><rect x="252" y="76" width="66" height="34" rx="3"/><path d="M322 86v14"/></g>' +
    '<rect class="afill" x="256" y="80" width="40" height="26" rx="1"/></svg>',

  /* Formula Manipal — car with CAN nodes on a shared bus */
  car: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: Formula Student car with sensor nodes on a shared data network">' +
    '<g class="l"><path d="M48 120h40l30-22h120l24 10h70l16 12v10H48z" class="f"/><path d="M330 98h34v10M352 98v-18h22"/><path d="M40 112h22v8" /><path d="M168 98l10-18h22l6 18"/>' +
    '<circle cx="100" cy="134" r="20" class="f"/><circle cx="300" cy="134" r="20" class="f"/><circle cx="100" cy="134" r="7"/><circle cx="300" cy="134" r="7"/></g>' +
    '<path class="a" d="M60 178H340"/>' +
    [80,150,220,290].map(function(x){return '<circle class="afill" cx="'+x+'" cy="178" r="5"/><path class="a ad" d="M'+x+' 173V140"/>';}).join('') +
    '</svg>',

  /* Neurality — two-wheeled self-balancing robot */
  robot: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: two-wheeled self-balancing robot with its tilt angle">' +
    '<path class="t ad" d="M200 160V18"/><path class="a ad" d="M200 160L219.5 21.4"/>' +
    '<g transform="rotate(8 200 160)" class="l"><rect x="176" y="44" width="48" height="106" rx="6" class="f"/><rect x="186" y="56" width="28" height="18" rx="2"/><path d="M186 92h28M186 104h28M186 116h28"/></g>' +
    '<g class="l"><circle cx="200" cy="160" r="22" class="f"/><circle cx="200" cy="160" r="6"/></g>' +
    '<path class="a" d="M200 36A124 124 0 0 1 217.3 37.2"/><text x="224" y="34" class="acc">tilt</text>' +
    '<path class="t" d="M60 182H340"/></svg>',

  /* Manipal — circuit traces */
  pcb: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: circuit board traces around a microcontroller">' +
    '<g class="l"><rect x="160" y="60" width="80" height="80" rx="3" class="f"/>' +
    [72,88,104,120].map(function(y){return '<path d="M160 '+y+'h-14M240 '+y+'h14"/>';}).join('') + '</g>' +
    '<path class="t" d="M146 72H90V40H40M146 104H60M254 88H310V150H360M254 120H290V176"/>' +
    '<path class="a" d="M146 120H100V170H60M254 72H330V30"/><circle class="afill" cx="60" cy="170" r="4"/><circle class="afill" cx="330" cy="30" r="4"/></svg>',

  /* ESE 5320 — dedup / compression pipeline across ARM and FPGA */
  pipeline: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: data pipeline of chunking, hashing, deduplication and compression across ARM cores and an FPGA">' +
    '<g class="l"><path d="M20 40H380M20 150H380" class="ad"/></g>' +
    [["Chunk",40,58],["Hash",120,58],["Dedup",200,58],["LZW",280,128]].map(function(b){return '<g><rect class="'+(b[0]==="Hash"||b[0]==="Dedup"?"a afillsoft":"l f")+'" x="'+b[1]+'" y="'+b[2]+'" width="66" height="36" rx="3"/><text x="'+(b[1]+33)+'" y="'+(b[2]+23)+'" text-anchor="middle">'+b[0]+'</text></g>';}).join('') +
    '<path class="t" d="M106 76h14M186 76h14M266 76h12v52h2M346 146h30"/><path class="t" d="M20 76h20"/>' +
    '<text x="24" y="32" class="lbl">ARM cores</text><text x="24" y="172" class="lbl">FPGA</text></svg>',

  /* Telemetry dashboard */
  dash: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: live telemetry dashboard with gauges and signal traces">' +
    '<g class="l"><rect x="20" y="20" width="360" height="160" rx="6" class="f"/>' +
    '<path d="M60 100a40 40 0 0 1 80 0M170 100a40 40 0 0 1 80 0"/></g>' +
    '<path class="a" d="M100 100l22-26M210 100l-12-30"/>' +
    '<path class="t" d="M40 150l20-10 20 6 20-16 20 8 20-12 20 10 20-4 20-14"/>' +
    '<path class="a" d="M280 60h70M280 80h50M280 100h62"/><path class="l" d="M280 130h70M280 150h70"/></svg>',

  /* Cereble — acoustic shot location on a target */
  target: '<svg viewBox="0 0 400 200" class="art" role="img" aria-label="Illustration: target with four microphones locating where a shot hit">' +
    '<g class="l"><rect x="120" y="20" width="160" height="160" rx="4" class="f"/><circle cx="200" cy="100" r="62"/><circle cx="200" cy="100" r="42"/><circle cx="200" cy="100" r="22"/></g>' +
    '<circle class="afill" cx="200" cy="100" r="4" opacity=".35"/>' +
    [[132,32],[268,32],[132,168],[268,168]].map(function(m){return '<circle class="t" cx="'+m[0]+'" cy="'+m[1]+'" r="6"/><path class="a ad" d="M'+m[0]+' '+m[1]+'L222 84"/>';}).join('') +
    '<circle class="afill" cx="222" cy="84" r="6"/></svg>'
};
