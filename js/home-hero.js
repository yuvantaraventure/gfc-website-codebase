/* Home banner: cargo-stack design. Each container links to its service page. */
(()=>{
let seed=7;const rnd=(a,b)=>a+(b-a)*((seed=(seed*16807)%2147483647)/2147483647);
const R=(x,y,w,h,f,rx=0,e='')=>`<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" rx="${rx}" fill="${f}" ${e}/>`;
const L=(x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const T=(x,y,s,f,text,e='')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="#fdf8ee" ${e}>${text}</text>`;

function box(x,y,w,[base,dark,light],id,name,sub,code){
 const h=142,door=128,dx=x+w-door;let o=R(x,y,w,h,base);
 for(let i=x+14;i<x+w-door-10;i+=24)o+=R(i,y+14,9,h-28,dark,0,'opacity=".42"')+R(i+9,y+14,3,h-28,light,0,'opacity=".5"');
 o+=R(x,y,w,14,dark)+R(x,y+h-14,w,14,dark)+R(x,y,10,h,dark)+R(x+w-10,y,10,h,dark)+R(x+10,y+14,w-20,2,light,0,'opacity=".7"');
 for(const cx of [x,x+w-22])for(const cy of [y,y+h-18])o+=R(cx,cy,22,18,dark,2)+R(cx+6,cy+5,10,8,'#0d1420',4,'opacity=".75"');
 o+=R(dx,y+14,door-10,h-28,base)+L(dx,y+14,dx,y+h-14,dark,4)+L(dx+60,y+14,dx+60,y+h-14,dark,2);
 for(const r of [dx+18,dx+42,dx+76,dx+100]){
  o+=R(r,y+10,5,h-20,light,2)+R(r+5,y+10,2,h-20,dark);
  for(const cy of [y+24,y+h-34])o+=R(r-5,cy,15,8,dark,2);
  o+=R(r-2,y+h*.62,22,6,dark,3);
 }
 for(let i=0;i<38;i++){const px=rnd(x+12,x+w-14),py=rnd(0,1)<.5?rnd(y+12,y+24):rnd(y+h-30,y+h-12);
  o+=R(px,py,rnd(1,7),rnd(1,3),['#6b2e12',dark,'#d8c7a8'][Math.floor(rnd(0,2.99))],1,'opacity=".55"');}
 for(let i=0;i<6;i++)o+=R(rnd(x+20,x+w-150),y+14,2,rnd(14,46),'#5c2a14',1,'opacity=".28"');
 o+=T(x+40,y+78,50,'Anton,Impact,sans-serif',name,'class="n" letter-spacing="1.5"')
  +T(x+41,y+111,16.5,'Inter,Arial,sans-serif',sub,'class="s" font-weight="500"')
  +T(dx-18,y+38,14,"'Anonymous Pro',monospace",code,'class="c" font-weight="700" text-anchor="end" letter-spacing="1"');
 return `<a href="#service-${id}" aria-label="${name}">${o}</a>`;
}

const top=box(658,122,700,['#2d6a5c','#1c473d','#4b9181'],0,'ANTI-DUMPING','Anti-dumping, countervailing, safeguard and non-tariff cases','ADD U 000001 3');
const art=`<svg class="gfh-art" viewBox="598 0 816 716" role="group" aria-label="Our four services">
<g transform="rotate(-2.2 1008 193)">${L(1008,-60,1008,52,'#2a2f36',4)}${R(986,50,44,26,'#e2a52a',4)}<circle cx="1008" cy="63" r="6" fill="#2a2f36"/>
<path d="M1008 76L690 106M1008 76L1326 106" stroke="#2a2f36" stroke-width="3" fill="none"/>${R(658,104,700,12,'#e2a52a',2)}${R(668,116,8,8,'#2a2f36')}${R(1340,116,8,8,'#2a2f36')}${top}</g>
${R(640,708,760,8,'#000',4,'opacity=".25"')}
${box(612,290,752,['#d79a1c','#9a6a0b','#efbd4c'],11,'BIS CERTIFICATION','Indian market access for manufacturers worldwide','BIS U 000002 8')}
${box(654,432,752,['#c24a1e','#8c3111','#e06d3c'],4,'CPA OUTSOURCING','Bookkeeping, payroll, reporting and tax support for your firm','CPA U 000003 2')}
${box(628,574,752,['#1f5673','#143c52','#3d7b99'],3,'TAXATION','GST, income tax, MCA and NGO compliance','TAX U 000004 7')}
</svg>`;

const crane=(x,s)=>{const g=200,h=190*s,p=(a,b)=>`${x+a*s} ${b}`;
 return `<path stroke-width="${4*s}" d="M${x} ${g}L${p(18,g-h)}L${p(50,g-h)}L${p(68,g)}M${p(8,g-h*.45)}L${p(60,g-h*.45)}M${p(-40,g-h)}L${p(140,g-h)}M${p(34,g-h)}L${p(34,g-h-52*s)}L${p(140,g-h)}M${p(34,g-h-52*s)}L${p(-40,g-h)}"/>`};
const cranes=`<svg class="gfh-cranes" viewBox="0 0 520 200" aria-hidden="true" fill="none" stroke="#9db6c0">${crane(60,.72)}${crane(250,.55)}${crane(400,.42)}</svg>`;

const S='html body #top#top#top';
const wave="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='190' height='62'%3E%3Cpath d='M12 14q12-5 24 0t24 0M112 30q12-5 24 0t24 0M50 50q12-5 24 0t24 0' fill='none' stroke='%236f99aa' stroke-width='1.6' opacity='.7'/%3E%3C/svg%3E\")";
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Inter:wght@400;500;600&family=Anonymous+Pro:wght@700&display=swap"><style>
${S}{position:relative;display:flex;flex-direction:column!important;padding:0!important;min-height:0!important;height:auto!important;overflow:hidden;background:linear-gradient(#cfe0e6,#f3e9d8)!important}
${S}::before,${S}::after{display:none!important}
${S} .gfh{position:relative;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;align-items:end;width:100%;box-sizing:border-box;margin:0;padding:0 max(4vw,calc((100% - 1360px)/2))}
${S} .gfh-t{align-self:center;position:relative;z-index:1;padding:44px 0 150px;text-align:left}
${S} h1{font:400 clamp(34px,3.9vw,62px)/1.1 'Archivo Black',sans-serif!important;color:#10263f!important;-webkit-text-fill-color:#10263f;text-transform:none!important;text-shadow:none!important;letter-spacing:-.02em;margin:0 0 24px!important;text-align:left}
${S} p{font:400 clamp(16px,1.3vw,19px)/1.55 Inter,sans-serif!important;color:#33485c!important;-webkit-text-fill-color:#33485c;margin:0 0 28px!important;max-width:32em;text-align:left}
${S} .gfh-b{display:flex;flex-wrap:wrap;gap:14px}
${S} .gfh-b a{padding:15px 30px;border:1.5px solid #10263f;border-radius:4px;font:600 16px Inter,sans-serif;color:#10263f!important;text-decoration:none}
${S} .gfh-b a:first-child{background:#c9500f;border-color:#c9500f;color:#fff!important}
${S} .gfh-art{display:block;width:100%;height:auto;max-width:860px;margin-left:auto;overflow:visible}
${S} .gfh-art a:hover{filter:brightness(1.12)}
${S} .gfh-art a:focus-visible{outline:3px solid #10263f}
${S} .gfh-cranes{position:absolute;left:max(2vw,calc((100% - 1360px)/2 - 20px));bottom:0;width:min(34vw,470px);height:auto}
${S} .gfh-sea{display:block;width:100%;height:96px;background:repeating-linear-gradient(90deg,#e2a52a 0 30px,#2a2f36 30px 60px) left 4px/100% 12px no-repeat,linear-gradient(#a9afb0 0 4px,#6d7478 4px 18px,transparent 18px),${wave} left 22px/190px 62px repeat-x,#1e4256}
@media(max-width:900px){
${S} .gfh{grid-template-columns:minmax(0,1fr);padding:0 18px}
${S} .gfh-t{padding:32px 0 8px}
${S} .gfh-cranes{display:none}
${S} .gfh-sea{height:56px}}
@media(max-width:600px){
${S} .gfh-art .s,${S} .gfh-art .c{display:none}
${S} .gfh-art .n{font-size:62px;transform:translateY(12px)}}
</style>`);

const draw=()=>{const h=document.getElementById('top');if(!h||h.querySelector(':scope>.gfh'))return;
 h.innerHTML=`<div class="gfh">${cranes}<div class="gfh-t"><h1>Trade, tax, books and certification, across the globe.</h1><p>Four specialist services from one team, for manufacturers, businesses and CPA firms worldwide.</p><div class="gfh-b"><a href="#contact">Talk to an expert</a><a href="#services">Our services</a></div></div><div>${art}</div></div><div class="gfh-sea"></div>`};
draw();new MutationObserver(draw).observe(document.body,{childList:true,subtree:true});
})();
