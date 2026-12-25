/* Google Firebase login + Firestore storage. Active once js/firebase-config.js is filled in. */
(()=>{if(!gfcDoc("jobs"))return;
let token="";const stamps={};
document.head.append(el("style",{},`body{margin:0;background:#f7f4ed;color:#1f2937;font-family:system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
.gfc-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px clamp(16px,4vw,40px);background:#10294d;color:#fff;border-bottom:4px solid #f26a1d}
.gfc-top .who{margin-right:auto;font-weight:600;overflow-wrap:anywhere}
.gfc-top input{width:110px!important;margin:0!important;padding:8px 10px!important}
.gfc-top button{margin:0!important;background:transparent!important;color:#fff!important;border:1px solid #ffffff66!important;border-radius:8px;padding:8px 14px}
.gfc-top button:hover{background:#ffffff1f!important}
#app .card{box-sizing:border-box;background:#fff;border:1px solid #e2ddd2;border-radius:14px;box-shadow:0 8px 28px #10294d14;padding:28px;margin:24px auto}
#app .card.login{max-width:400px;margin-top:9vh;border-left:6px solid #f26a1d;padding:36px}
#app h2,#app h3{color:#10294d}
#app .login h2{margin:0 0 24px;font-size:1.8rem}
#app label{display:block;font-weight:600;color:#10294d;margin:12px 0 6px}
#app label:has([type=checkbox]){font-weight:400;font-size:.9rem}
#app input:not([type=checkbox],[type=radio],[type=file]),#app select,#app textarea,.gfc-top input{box-sizing:border-box;width:100%;font:inherit;padding:11px 12px;border:1px solid #cfc8b8;border-radius:8px;background:#fff;color:#1f2937}
#app button{font-family:inherit;font-weight:600;font-size:.95rem;cursor:pointer;border-radius:8px;padding:11px 18px;border:1px solid #b84a0c;background:#b84a0c;color:#fff}
#app button.sec{background:#fff;color:#10294d;border-color:#cfc8b8}
#app button:disabled{opacity:.55;cursor:wait}
#app .login .bar{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
#app .login .bar button{flex:1}
:is(#app,.gfc-top) :is(input,select,textarea,button):focus-visible{outline:3px solid #f26a1d;outline-offset:2px}`));
/* signed-in bar: who is logged in, change password, log out, idle logout */
let bar=null,idle=0;
const logout=note=>{clearTimeout(idle);showLogin(note)};
const rest=()=>{if(!bar)return;clearTimeout(idle);idle=setTimeout(()=>logout("Logged out after 30 minutes without activity."),18e5)};
["click","keydown","input","scroll"].forEach(t=>addEventListener(t,rest,true));
const sendReset=email=>fetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="+GFC_FB.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestType:"PASSWORD_RESET",email})}).catch(()=>null);
/* backup and restore of one content list */
const save=(col,items)=>{const a=el("a",{href:URL.createObjectURL(new Blob([JSON.stringify({collection:col,items},null,2)],{type:"application/json"})),download:col+"-backup-"+new Date().toISOString().replace(/[:.]/g,"-")+".json"});document.body.append(a);a.click();a.remove()};
const tools=out=>{const name=el("input",{value:"jobs","aria-label":"Content list name",style:"width:110px;padding:6px"});
 const backup=async col=>{const{items}=await readCol(col);if(!items.length)throw new Error("Nothing found in \""+col+"\". Check the name.");save(col,items);return items.length};
 const run=async job=>{out.textContent="Working…";try{out.textContent=await job()}catch(e){out.textContent=e.message}};
 const file=el("input",{type:"file",accept:".json",style:"display:none",onchange:e=>run(async()=>{const f=e.target.files[0];e.target.value="";
  let d;try{d=JSON.parse(await f.text())}catch{}
  if(!d||!/^[\w-]+$/.test(d.collection)||!Array.isArray(d.items))throw new Error("This is not a backup file from this page.");
  if(!confirm("Replace everything in \""+d.collection+"\" with "+d.items.length+" entries from this file?"))return"Restore cancelled.";
  const{items}=await readCol(d.collection);if(items.length)save(d.collection,items);
  await mutate(d.collection,list=>{list.splice(0,list.length,...d.items)});start();return"Restored "+d.items.length+" entries."})});
 return[name,el("button",{type:"button",class:"sec",onclick:()=>run(async()=>"Downloaded "+await backup(name.value.trim())+" entries.")},"Download backup"),
  el("button",{type:"button",class:"sec",onclick:()=>file.click()},"Restore backup"),file]};
const showBar=email=>{const btn=(text,onclick)=>el("button",{type:"button",class:"sec",onclick},text),out=el("span",{role:"status"});
 bar=el("div",{class:"gfc-top"},el("span",{class:"who"},"Signed in as "+email),out,...tools(out),
  btn("Change password",async()=>{const r=await sendReset(email);out.textContent=r&&r.ok?"Password link sent to your email.":"Could not send the link. Try again later."}),
  btn("Log out",()=>logout()));
 document.body.prepend(bar);rest()};
const fail=(m,s)=>Object.assign(new Error(m),{status:s});
readCol=async col=>{const r=await fetch(gfcDoc(col),{headers:{Authorization:"Bearer "+token},cache:"no-store"});
 if(r.status===404){stamps[col]=null;const f=await fetch("../../content/"+col+".json",{cache:"no-store"});return{items:f.ok?await f.json():[]}}
 if(!r.ok)throw fail("Could not read the database. Log in again.",r.status===401?401:r.status);
 const d=await r.json();stamps[col]=d.updateTime;return{items:JSON.parse(d.fields.json.stringValue)}};
mutate=async(col,fn)=>{const{items}=await readCol(col),out=fn(items);
 const guard=stamps[col]?"&currentDocument.updateTime="+encodeURIComponent(stamps[col]):"&currentDocument.exists=false";
 const r=await fetch(gfcDoc(col)+guard,{method:"PATCH",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({fields:{json:{stringValue:JSON.stringify(items)}}})});
 if(r.status===401)throw fail("Session expired.",401);
 if(!r.ok)throw fail(r.status===403?"This account is not allowed to publish. Check the database rules.":"Save failed (someone else may have just saved). Please try again.",r.status);
 return out};
showLogin=note=>{cfg=null;token="";clearTimeout(idle);if(bar){bar.remove();bar=null}
 const msg=el("div");if(note)flash(msg,note,false);
 const us=el("input",{id:"us",type:"email",autocomplete:"username",required:true}),pw=el("input",{id:"pw",type:"password",autocomplete:"current-password",required:true});
 const form=el("form",{},el("label",{for:"us"},"Email"),us,el("label",{for:"pw"},"Password"),pw,el("label",{},el("input",{type:"checkbox",onchange:e=>{pw.type=e.target.checked?"text":"password"}})," Show password"),msg,el("div",{class:"bar"},el("button",{type:"submit"},"Log in"),el("button",{type:"button",class:"sec",onclick:async ev=>{
  const b=ev.currentTarget,email=us.value.trim();if(!email||!us.checkValidity())return flash(msg,"Type your admin email above, then press Forgot password.",false);
  b.disabled=true;
  const r=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key="+GFC_FB.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({requestType:"PASSWORD_RESET",email})}).catch(()=>null);
  const code=r&&!r.ok?((await r.json().catch(()=>({}))).error||{}).message:"";
  b.disabled=false;
  /* same answer for known and unknown addresses */
  if(r&&(r.ok||code==="EMAIL_NOT_FOUND"))return flash(msg,"If this is an admin email, a password reset link has been sent. Check your inbox and spam folder.",true);
  flash(msg,"Could not send the reset email. Please wait a few minutes and try again.",false)}},"Forgot password?")));
 form.onsubmit=async e=>{e.preventDefault();
  const r=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key="+GFC_FB.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:us.value.trim(),password:pw.value,returnSecureToken:true})}).catch(()=>null);
  if(!r||!r.ok)return flash(msg,"Incorrect email or password.",false);
  token=(await r.json()).idToken;cfg={fb:true,repo:"Firebase",branch:""};showBar(us.value.trim());start()};
 $app.replaceChildren(el("div",{class:"card login"},el("h2",{},"GFC Admin"),form));us.focus()};
showLogin()})();
