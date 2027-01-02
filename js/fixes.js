/* Other-services cards, trade contact details, and contact form as a pop-up */
(()=>{const css=(e,s)=>e&&s.split(';').forEach(r=>{const i=r.indexOf(':');if(i>0&&e.style.getPropertyValue(r.slice(0,i))!==r.slice(i+1))e.style.setProperty(r.slice(0,i),r.slice(i+1),'important')});
const show='opacity:1;visibility:visible;transform:none';
const fix=()=>{const o=document.querySelector('#svb .sx>div.ot');if(o){css(o,'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;'+show);
o.querySelectorAll('a').forEach((a,i)=>{css(a,`display:block;background:${['#1c3666','#bc4a1f','#2b6657'][i%3]};color:#fff;-webkit-text-fill-color:#fff;border:0;border-radius:14px;padding:34px 26px;font-size:21px;font-weight:700;text-decoration:none;text-align:left;font-family:inherit;line-height:1.3;height:auto;width:auto;min-height:0;`+show);a.querySelectorAll('*').forEach(e=>css(e,'color:#fff;-webkit-text-fill-color:#fff;'+show))})}
const c=location.hash==='#service-0'&&document.querySelector('#svb .sx>div.sb[style]');
if(c&&!/@globalfinance/.test(c.textContent)){const box=c.lastElementChild;const d=document.createElement('div');
d.innerHTML='<p>Email: info@globalfinanceconsultancy.com</p><p>Office: 302, 3rd Floor, H. No. H-27, Shree Shyam Complex, Near Sai Mandir, Laxmi Nagar, Metro Pillar No. 34, Delhi 110092</p>';
const t=box&&!box.querySelector('h3')?box:c.appendChild(document.createElement('div'));t.append(...d.children);
css(t,'background:#fff;border-radius:16px;padding:28px;display:block;text-align:left;box-shadow:12px 12px 0 #10223d;'+show);t.querySelectorAll('p').forEach(p=>css(p,'color:#10223d;-webkit-text-fill-color:#10223d;text-align:left;margin:0 0 12px;'+show))}};
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',()=>setTimeout(fix,250));fix();
let dlg,mark,sec;
const open=()=>{sec=sec||document.getElementById('contact');if(!sec)return;
if(!dlg){dlg=document.createElement('dialog');css(dlg,'width:min(1100px,94vw);max-height:90vh;padding:0;border:0;border-radius:18px;overflow:auto;background:#0b1e3d;margin:auto');
const x=document.createElement('button');x.type='button';x.textContent='Close ✕';x.dataset.close=1;css(x,'position:sticky;top:10px;float:right;margin:10px;z-index:9;background:#f26a1d;color:#fff;border:0;border-radius:8px;padding:10px 16px;font-weight:700;cursor:pointer');x.onclick=()=>dlg.close();dlg.append(x);
dlg.addEventListener('close',()=>{sec.removeAttribute('style');mark.replaceWith(sec)});document.body.append(dlg)}
if(dlg.open)return;mark=document.createComment('contact');sec.replaceWith(mark);dlg.append(sec);css(sec,'display:block;margin:0;min-height:0;'+show);sec.querySelectorAll('.rv,.reveal,[data-reveal]').forEach(e=>css(e,show));sec.querySelectorAll('span,p,small').forEach(e=>{if(!e.closest('form')&&e.textContent.trim()&&!e.closest('form')&&!(e.parentElement.textContent.includes('Send an enquiry')&&!e.parentElement.textContent.includes('Global reach')))css(e,'background:transparent;color:#d7e0ee;-webkit-text-fill-color:#d7e0ee;'+show)});dlg.showModal()};
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a,button');if(!a||a.closest('dialog,form')||location.hash==='#contact')return;
const t=a.textContent.trim();if(a.getAttribute('href')==='#contact'||a.hasAttribute('data-enq')||/^(talk to|connect|contact|send an enquiry|book a consultation|get in touch)/i.test(t)){e.preventDefault();e.stopImmediatePropagation();open()}},true);
addEventListener('hashchange',()=>dlg&&dlg.open&&dlg.close());})();
