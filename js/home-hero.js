/* Home banner: cargo-stack design */
(()=>{const T=(x,y,s,t,f,w,e='')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="#f6f1e4" ${w?`textLength="${w}" lengthAdjust="spacingAndGlyphs"`:''} ${e}>${t}</text>`;
const box=(id,x,y,c,d,name,sub,code,nw,sw,r=0)=>`<a href="#service-${id}" aria-label="${name}"><g transform="translate(${x} ${y}) rotate(${r} 590 119)"><rect width="1180" height="238" fill="${d}"/><rect x="34" y="24" width="1010" height="190" fill="${c}"/><rect x="34" y="24" width="1010" height="190" fill="url(#rib)"/><rect x="1068" y="18" width="90" height="202" fill="${c}"/>${[1082,1122].map(i=>`<path d="M${i} 20V218M${i+24} 20V218" stroke="#fff" stroke-opacity=".28" stroke-width="7"/><path d="M${i-8} 150h42" stroke="${d}" stroke-width="12"/>`).join('')}${T(68,122,98,name,'Anton,Impact,sans-serif',nw)}${T(70,178,29,sub,"Inter,'DM Sans',Arial,sans-serif",sw)}${T(1020,60,22,code,"'Anonymous Pro',monospace",0,'text-anchor="end"')}</g></a>`;
const art=`<svg viewBox="0 0 1400 1200" role="group" aria-label="Our four services"><defs><pattern id="rib" width="36" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#000" opacity=".13"/></pattern></defs>
<path d="M652 0L656 95M656 125L110 205M656 125L1240 165" stroke="#272b33" stroke-width="6" fill="none"/><rect x="620" y="86" width="74" height="44" rx="6" fill="#dca126"/><path d="M73 206L1248 156" stroke="#dca126" stroke-width="20"/>
${box(0,80,208,'#2b6657','#1c473c','ANTI-DUMPING','Anti-dumping, countervailing, safeguard and non-tariff cases','ADD U 000001 3',0,820,-2.4)}
${box(11,12,486,'#d39a1e','#94690c','BIS CERTIFICATION','Indian market access for manufacturers worldwide','BIS U 000002 8',0,0)}
${box(4,106,724,'#bc4a1f','#862e10','CPA OUTSOURCING','Bookkeeping, payroll, reporting and tax support for your firm','CPA U 000003 2',0,0)}
${box(3,39,962,'#1f5270','#123a51','TAXATION','GST, income tax, MCA and NGO compliance','TAX U 000004 7',0,0)}</svg>`;
const S='html body #top#top#top';
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Inter:wght@400;600&family=Anonymous+Pro&display=swap"><style>
${S}{position:relative;flex-direction:column!important;padding:0!important;min-height:0!important;height:auto!important;background:linear-gradient(#c9dae2,#ece4d6)!important}
${S}::before,${S}::after{display:none!important}
${S} .gh{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;align-items:end;max-width:1500px;margin:0 auto;padding:0 4vw}
${S} .gh-t{align-self:center;padding:48px 0;text-align:left}
${S} h1{font:clamp(38px,4.6vw,74px)/1.08 'Archivo Black',sans-serif!important;color:#10223d!important;-webkit-text-fill-color:#10223d;text-transform:none!important;text-shadow:none!important;margin:0 0 28px!important;letter-spacing:-.01em;text-align:left}
${S} p{font:clamp(17px,1.35vw,22px)/1.55 Inter,sans-serif!important;color:#33455c!important;-webkit-text-fill-color:#33455c;margin:0 0 30px!important;max-width:34em;text-align:left}
${S} .gh-b{display:flex;flex-wrap:wrap;gap:16px}
${S} .gh-b a{padding:16px 34px;border:2px solid #10223d;border-radius:5px;font:600 18px Inter,sans-serif;color:#10223d!important;text-decoration:none}
${S} .gh-b a:first-child{background:#d24f18;border-color:#d24f18;color:#fff!important}
${S} svg{display:block;width:100%;height:auto;max-width:none}
${S} a:focus-visible{outline:3px solid #10223d}
${S} .gh-sea{height:90px;background:repeating-linear-gradient(90deg,#e0a428 0 40px,#272b33 40px 80px) top/100% 16px no-repeat,#1d3f52}
@media(max-width:900px){${S} .gh{grid-template-columns:1fr}}</style>`);
const draw=()=>{const h=document.getElementById('top');if(!h||h.querySelector(':scope>.gh'))return;
h.style.setProperty('background','linear-gradient(#c9dae2,#ece4d6)','important');
h.innerHTML=`<div class="gh" style="background:linear-gradient(#c9dae2,#ece4d6)!important;max-width:none;padding-left:max(4vw,calc((100% - 1440px)/2));padding-right:max(4vw,calc((100% - 1440px)/2));margin:0;width:100%;position:relative;z-index:3"><div class="gh-t"><h1>Trade, tax, books and certification, across the globe.</h1><p>Four specialist services from one team, for manufacturers, businesses and CPA firms worldwide.</p><div class="gh-b"><a href="#contact">Talk to an expert</a><a href="#services">Our services</a></div></div><div>${art}</div></div><div class="gh-sea"></div>`};
draw();new MutationObserver(draw).observe(document.body,{childList:true,subtree:true});})();
