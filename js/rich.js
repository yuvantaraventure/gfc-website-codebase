/* Formatted job descriptions: safe clean-up (allow-list), display and editor. */
window.GFCRich=(()=>{
const OK={B:'strong',STRONG:'strong',I:'em',EM:'em',U:'u',H1:'h4',H2:'h4',H3:'h4',H4:'h4',P:'p',DIV:'p',UL:'ul',OL:'ol',LI:'li',BR:'br',A:'a'};
const isRich=s=>/<\/?(p|div|strong|em|u|b|i|ul|ol|li|h4|br|a)\b[^>]*>/i.test(s);
function walk(from,to){from.childNodes.forEach(n=>{
 if(n.nodeType==3)return to.append(n.textContent);
 if(n.nodeType!=1||/^(SCRIPT|STYLE|TITLE|IFRAME|OBJECT)$/i.test(n.tagName))return;
 let tag=OK[n.tagName];const st=n.style;
 if(!tag&&st){if(/^(bold|[6-9]00)$/.test(st.fontWeight))tag='strong';else if(st.fontStyle=='italic')tag='em';else if(/underline/.test(st.textDecoration))tag='u'}
 if(!tag)return walk(n,to);
 const e=document.createElement(tag);
 if(tag=='a'){const h=n.getAttribute('href')||'';if(!/^(https?:|mailto:)/i.test(h))return walk(n,to);e.href=h;e.target='_blank';e.rel='noopener noreferrer'}
 walk(n,e);to.append(e)})}
function clean(html){const d=new DOMParser().parseFromString(html,'text/html'),o=document.createElement('div');walk(d.body,o);return o.innerHTML}
const text=s=>String(s).split(/\n{2,}/).map(t=>{const p=document.createElement('p');p.textContent=t.trim();return p.innerHTML?'<p>'+p.innerHTML.replace(/\n/g,'<br>')+'</p>':''}).join('');
const html=s=>isRich(s=String(s||''))?clean(s):text(s);
function show(box,s){const d=document.createElement('div');d.className='rich';d.innerHTML=html(s);box.append(d)}
function editor(){
 const wrap=document.createElement('div'),bar=document.createElement('div'),ed=document.createElement('div');
 bar.className='rbar';ed.className='red rich';ed.contentEditable='true';
 const run=(c,v)=>{ed.focus();document.execCommand(c,false,v)};
 [['B','bold'],['I','italic'],['U','underline'],['Heading','formatBlock','h4'],['Normal text','formatBlock','p'],['• Bullets','insertUnorderedList'],['1. Numbers','insertOrderedList'],['Link','createLink'],['Clear format','removeFormat'],['Undo','undo'],['Redo','redo']].forEach(([l,c,v])=>{
  const b=document.createElement('button');b.type='button';b.textContent=l;b.className='sec sm';
  b.onmousedown=e=>e.preventDefault();
  b.onclick=()=>{if(c=='createLink'){const u=prompt('Link address (https://…)');if(u)run(c,u)}else run(c,v)};bar.append(b)});
 ed.onpaste=e=>{e.preventDefault();const h=e.clipboardData.getData('text/html');run('insertHTML',h?clean(h):text(e.clipboardData.getData('text/plain')))};
 wrap.append(bar,ed);
 Object.defineProperty(wrap,'value',{get:()=>ed.textContent.trim()?clean(ed.innerHTML):'',set:v=>{ed.innerHTML=v?html(v):''}});
 return wrap}
return{clean,show,editor}})();
