/* Built-in site data, shared by the website and the admin page. */
const I={trade:"assets/684aaa041a.jpg",comp:"assets/30107072dc.jpg",fin:"assets/adeb6f09d0.jpg",tax:"assets/261a0551a4.jpg",assur:"assets/d016d1aa49.jpg",cfo:"assets/ebe8ab9cde.jpg",ai:"assets/1e01c25ec9.jpg",cpa:"assets/fac6cfa422.jpg",rec:"assets/560b121021.jpg",dig:"assets/fcb2d75071.jpg",train:"assets/a114bbb857.jpg"};
const C=["All","Trade & Compliance","Finance & Tax","Advisory & Tech","People & Growth"];
const S=[
["Trade & Compliance","Trade Remedies & Defence","Anti-dumping, countervailing duty and safeguard support.","trade",["Anti-dumping investigations","Anti-subsidy / countervailing duty matters","Safeguard investigations","Trade remedy representation & advisory","Trade policy advisory"]],
["Trade & Compliance","Corporate & Regulatory Compliance","Incorporation, ROC filings and BIS certification.","comp",["Company and LLP incorporation","ROC & annual compliance","BIS certification & licensing assistance","Regulatory approvals","Product standardisation advisory"]],
["Finance & Tax","Finance & Accounting Outsourcing","Bookkeeping, P2P, R2R and reporting.","fin",["Accounting & bookkeeping","Procure-to-Pay (P2P)","Record-to-Report (R2R)","Payroll & financial reporting","Outsourced accounting for businesses & CPA firms"]],
["Finance & Tax","Taxation & Compliance","Income tax, GST and litigation support.","tax",["Direct tax & income tax compliance","GST compliance & advisory","GST litigation support","Corporate & ROC compliance"]],
["Finance & Tax","CPA Firm Outsourcing","Dedicated offshore accounting teams.","cpa",["Accounting & bookkeeping outsourcing","Taxation & sales tax support","Payroll and financial reporting","Dedicated resources for your firm"]],
["Finance & Tax","Assurance & Forensic","Controls, reviews and investigations.","assur",["Forensic audit & investigation support","Financial review & internal control assessment","Accounting & audit support","Reconciliations and ledger scrutiny"]],
["Advisory & Tech","CFO & Business Advisory","Virtual CFO, FP&A and strategy.","cfo",["Virtual CFO services","Financial planning & analysis","Business strategy & management advisory","Cost & performance management"]],
["Advisory & Tech","AI & Automation","Automate finance and transform workflows.","ai",["AI integration & automation","Finance process automation","Digital transformation & workflow optimisation"]],
["Advisory & Tech","Digital Marketing & Websites","Websites, SEO and lead generation.","dig",["Website design & development","Search engine optimisation (SEO)","Digital marketing & brand promotion","Lead generation"]],
["People & Growth","Recruitment & Talent","Permanent, executive and contract hiring.","rec",["Permanent recruitment","Executive & leadership search","Contract & project-based staffing","Recruitment process outsourcing (RPO)"]],
["People & Growth","Training & Development","Practical courses in finance, tax and trade.","train",["Accounting & finance training","Taxation & compliance training","Trade remedies & international trade","Accounting software & technology"]]];

/* Applies admin edits (content/services.json) on top of the built-in list. */
function gfcEffective(list){
 const N=S.length,rows=S.map(r=>r.slice()),applied=[],cl=v=>String(v==null?"":v).replace(/[<>]/g,"").trim();
 (Array.isArray(list)?list:[]).filter(x=>x&&x.name&&x.status!=="hidden").sort((a,b)=>(a.createdAt||"").localeCompare(b.createdAt||"")).forEach(x=>{
  const pts=(Array.isArray(x.points)?x.points:[]).map(cl).filter(Boolean).slice(0,10);
  const row=[C.indexOf(x.category)>0?x.category:C[1],cl(x.name),cl(x.summary)||"Contact us to learn more.",I[x.image]?x.image:"cfo",pts.length?pts:["Contact us for details"]];
  if(Number.isInteger(x.base)&&x.base>=0&&x.base<N){rows[x.base]=row;applied.push([x.base,x])}else{rows.push(row);applied.push([rows.length-1,x])}});
 return{rows,applied}}
