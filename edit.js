/* Edit mode for Last Rites. Loads only with ?edit in the address.
   Tap any text to change it. Changes stay in this browser until you copy them.
   Nothing is sent anywhere, and visitors never load this file. */
(()=>{
const KEY="lastrites-edits";
let edits=[];try{edits=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(edits))}catch(e){}bar()};
const norm=s=>String(s||"").replace(/\s+/g," ").trim();

/* the page as written in index.html, to tell typed-in text from text the code makes */
let SRC="";fetch("index.html",{cache:"no-store"}).then(r=>r.text()).then(t=>{SRC=norm(new DOMParser().parseFromString(t,"text/html").body.textContent);dropApplied()}).catch(()=>{});
/* edits already published on the live site drop out of the list by themselves */
function dropApplied(){const has=x=>{x=norm(x);return !!x&&SRC.includes(x.slice(0,120))};
 const keep=edits.filter(e=>{if(e.gen){let el=null;try{el=document.querySelector(e.path)}catch(x){}return !(el&&norm(el.innerText)===norm(e.now)&&!el.dataset.edDone)}return !(has(e.now)&&!has(e.was))});
 if(keep.length!==edits.length){edits=keep;save()}}

const css=document.createElement("style");css.textContent=`
body.ed-on [data-ed]{outline:2px dashed #3fe07a;outline-offset:3px;border-radius:4px}
body.ed-on [data-ed-done]{box-shadow:inset 3px 0 0 #3fe07a}
#ed-bar{position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 10px;border-radius:14px;background:#14241a;color:#d9f7e3;border:1px solid #3fe07a;font:14px/1.3 "Inter Tight",system-ui,sans-serif;box-shadow:0 6px 24px #0008}
#ed-bar b{margin-right:auto}
#ed-bar button{font:inherit;padding:7px 12px;border-radius:18px;border:1px solid #3fe07a;background:transparent;color:inherit;min-height:36px}
#ed-bar button.on{background:#3fe07a;color:#08130c}
#ed-out{position:fixed;inset:10% 8px auto;z-index:99999;background:#0d0e16;border:1px solid #3fe07a;border-radius:14px;padding:12px}
#ed-out textarea{width:100%;height:50vh;background:#000;color:#d9f7e3;font:13px/1.4 ui-monospace,monospace}
body.ed-on{padding-bottom:90px}`;
document.head.appendChild(css);

let on=true,armed=false,armT=null;
const b=document.createElement("div");b.id="ed-bar";document.body.appendChild(b);
/* the bar is built once and only relabelled, so a tap is never lost to a rebuild */
b.innerHTML=`<b></b><button id="ed-tog"></button><button id="ed-copy">Copy changes</button><button id="ed-clear"></button><button id="ed-exit">Exit</button>`;
function bar(){b.querySelector("b").textContent=`Edit mode · ${edits.length} change${edits.length===1?"":"s"}`;
 const t=b.querySelector("#ed-tog");t.className=on?"on":"";t.textContent=on?"Editing":"Browsing";
 b.querySelector("#ed-clear").textContent=armed?"Tap again to clear all":"Clear";
 document.body.classList.toggle("ed-on",on)}
/* keep the text being edited from losing focus before the button acts */
["mousedown"].forEach(ev=>b.addEventListener(ev,e=>{if(e.target.closest("button"))e.preventDefault()},{passive:false}));
bar();

/* where an element sits: tab, section heading, and which paragraph */
function where(el){
 const sec=el.closest("section,header,footer,nav,aside,[role=dialog]")||document.body;
 let tab="";if(sec.id&&sec.id.startsWith("v-")){const a=document.querySelector(`#tabs a[href="#${sec.id.slice(2)}"]`);tab=a?a.textContent.trim():sec.id.slice(2)}
 else tab=sec.tagName==="HEADER"?"Top of page":sec.tagName==="FOOTER"?"Footer":sec.id?sec.id:sec.tagName.toLowerCase();
 let h=null;const hs=[...sec.querySelectorAll("h1,h2,h3,summary")];for(const x of hs){if(x===el||x.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)h=x}
 const same=[...sec.querySelectorAll(el.tagName)];const n=same.indexOf(el)+1;
 const kind={P:"paragraph",LI:"list item",H1:"title",H2:"heading",H3:"subheading",SUMMARY:"FAQ question",BUTTON:"button",A:"link",LABEL:"label",FIGCAPTION:"caption"}[el.tagName]||el.tagName.toLowerCase();
 return [tab,h&&h!==el?`under "${norm(h.textContent).slice(0,60)}"`:"",`${kind} ${n}`].filter(Boolean).join(", ")}

function path(el){const p=[];while(el&&el!==document.body){let i=1,s=el;while((s=s.previousElementSibling))if(s.tagName===el.tagName)i++;p.unshift(el.id?`#${el.id}`:`${el.tagName.toLowerCase()}:nth-of-type(${i})`);if(el.id)break;el=el.parentElement}return p.join(">")}

/* pick the block of text that was tapped */
function pick(t){
 if(!t||t.closest("#ed-bar,#ed-out,svg,input,textarea,select,canvas"))return null;
 let el=t.nodeType===1?t:t.parentElement;
 while(el&&el!==document.body&&getComputedStyle(el).display==="inline"&&el.parentElement)el=el.parentElement;
 if(!el||el===document.body||!norm(el.innerText))return null;
 if(el.querySelector("p,li,h1,h2,h3,div,section,ul,ol,details,form"))return null; /* too big: tap closer to the words */
 return el}

let cur=null,was="";
function start(el){if(cur===el)return;finish();
 if(el.tagName==="BUTTON"){const w=el.innerText,v=prompt("Button text:",norm(w));if(v==null||norm(v)===norm(w))return;cur=el;was=w;el.innerText=v;finish();return}
cur=el;was=el.innerText;el.dataset.ed="";el.contentEditable="true";el.focus();
 el.addEventListener("blur",finish,{once:true})}
document.addEventListener("keydown",k=>{if(!cur)return;k.stopPropagation();if(k.key==="Escape"){cur.innerText=was;cur.blur()}if(k.key==="Enter"&&!k.shiftKey){k.preventDefault();cur.blur()}},true);
document.addEventListener("keyup",k=>{if(cur)k.stopPropagation()},true);
function finish(){const el=cur;if(!el)return;cur=null;el.removeAttribute("contenteditable");delete el.dataset.ed;
 const now=el.innerText;if(norm(now)===norm(was))return;
 const p=path(el);const old=edits.find(e=>e.path===p&&norm(e.now)===norm(was));
 if(old){old.now=now;if(norm(old.was)===norm(now))edits.splice(edits.indexOf(old),1)}
 else edits.push({where:where(el),path:p,hash:location.hash,was,now,gen:!!SRC&&!SRC.includes(norm(was).slice(0,80))});
 el.dataset.edDone="";save()}

/* while editing, a tap edits instead of pressing; the tabs still switch pages */
document.addEventListener("click",e=>{if(!on)return;const t=e.target;
 if(t.closest("#ed-bar,#ed-out"))return;
 if(t.closest("#tabs a")&&!e.altKey)return;
 if(cur&&cur.contains(t)){e.stopPropagation();if(cur.closest("a,button"))e.preventDefault();return}
 const el=pick(t);if(!el)return;e.preventDefault();e.stopPropagation();start(el)},true);
["change","submit"].forEach(ev=>document.addEventListener(ev,e=>{if(on&&e.target.closest&&e.target.closest("[contenteditable]"))e.stopPropagation()},true));

/* put saved edits back on the page when it is drawn again */
function reapply(){for(const e of edits){let el=null;try{el=document.querySelector(e.path)}catch(x){}if(el&&norm(el.innerText)===norm(e.was)){el.innerText=e.now;el.dataset.edDone=""}}}
addEventListener("hashchange",()=>setTimeout(reapply,50));setTimeout(()=>{reapply();if(SRC)dropApplied()},300);

function report(){const head=`Last Rites text changes (${edits.length})\n`;
 return head+edits.map((e,i)=>`\n${i+1}. ${e.where}${e.gen?" (made by app.js)":""}\nWas: "${norm(e.was)}"\nNow: "${norm(e.now)}"`).join("\n")}
b.addEventListener("click",async e=>{const bt=e.target.closest&&e.target.closest("button");const id=bt?bt.id:"";
 if(id==="ed-tog"){finish();on=!on;bar()}
 if(id==="ed-copy"){finish();if(!edits.length)return;const txt=report();
  try{await navigator.clipboard.writeText(txt);bt.textContent="Copied";setTimeout(()=>bt.textContent="Copy changes",2500)}catch(x){
   const o=document.createElement("div");o.id="ed-out";o.innerHTML=`<p>Select all and copy:</p><textarea readonly></textarea><p><button>Close</button></p>`;o.querySelector("textarea").value=txt;
   o.querySelector("button").onclick=()=>o.remove();document.body.appendChild(o);o.querySelector("textarea").select()}}
 if(id==="ed-clear"){if(armed){armed=false;edits=[];try{localStorage.removeItem(KEY)}catch(x){}location.reload()}else{armed=true;clearTimeout(armT);armT=setTimeout(()=>{armed=false;bar()},5000);bar()}}
 if(id==="ed-exit"){finish();location.href=location.pathname+location.hash}});
})();
