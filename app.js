{
const B=[
{id:"acxiom",n:"Acxiom",a:"ACX",p:1,find:"",opt:"https://www.acxiom.com/optout/",s:["You can't easily see your Acxiom file, so opt out anyway: it's one of the largest brokers.","US: use the opt-out form. EU and elsewhere: use the international rights portal linked on that page.","No email? Call (877) 774-2094."]},
{id:"ancestry",n:"Ancestry",a:"ANC",p:1,find:"https://www.ancestry.com/account/",opt:"https://support.ancestry.com/s/reportissue?language=en_US",s:["Make a free account (not a free trial) and search for yourself in every state you've lived.","Copy the URL of every record about you, even if it leads to a sales page.","Email the URLs to privacy@ancestry.com, or submit them on the removal form."]},
{id:"beenverified",n:"BeenVerified",a:"BV",p:1,find:"https://www.beenverified.com/app/optout/search",opt:"https://www.beenverified.com/app/optout/search",s:["Search, select your record and opt out. Do the property search too.","Confirm with the link they email you. One opt-out per email address.","Also covers PeopleLooker and PeopleSmart."],opt2:["Property search","https://www.beenverified.com/app/optout/address-search"]},
{id:"checkpeople",n:"CheckPeople",a:"CP",p:1,find:"https://checkpeople.com/privacy-rights",opt:"https://checkpeople.com/opt-out",s:["Ask for a copy of your data under Right to Know first.","If they hold it, opt out. They ask for birthdate and full legal name."]},
{id:"clustal",n:"Clustal",a:"CLU",p:1,find:"https://www.clustal.org",opt:"https://www.clustal.org/privacy-control",s:["Search, open View full record and copy that URL (not the search URL).","Paste it into Privacy Control, then confirm by email. Each listing needs a different email."]},
{id:"intelius",n:"Intelius",a:"INT",p:1,find:"https://www.intelius.com/",opt:"https://suppression.peopleconnect.us/login",s:["Search, then opt out through the PeopleConnect suppression form.","Or email support@mailer.intelius.com, or call 1-888-245-1655.","Covers Instant Checkmate, TruthFinder, Classmates, Zabasearch, AnyWho, US Search and more."]},
{id:"mylife",n:"MyLife",a:"ML",p:1,find:"https://www.mylife.com",opt:"https://www.mylife.com/privacyrequest",s:["Find your profile and copy its link.","Submit the privacy request, or email privacy@mylife.com with your name and the link.","They may push for an ID or a phone call to (888) 704-1900."]},
{id:"radaris",n:"Radaris",a:"RAD",p:1,find:"https://radaris.com/",opt:"https://radaris.com/control-privacy",s:["Ignore sponsored links. If your record has View Profile, copy that URL into the privacy forms.","If not, email customer-service@radaris.com with a screenshot. You may need to reply several times."]},
{id:"smartbg",n:"SmartBackgroundChecks",a:"SBC",p:1,find:"https://www.smartbackgroundchecks.com/",opt:"https://www.smartbackgroundchecks.com/optout",s:["Search, then opt out. This usually clears PeopleFinders too."]},
{id:"spokeo",n:"Spokeo",a:"SPK",p:1,find:"https://www.spokeo.com/search",opt:"https://www.spokeo.com/optout",s:["Copy your profile URL and paste it with your email on the opt-out page.","Confirm with the emailed link. Also clears FreePeopleDirectory.","Paid Spokeo accounts may still show removed data."]},
{id:"thatsthem",n:"That's Them",a:"TT",p:1,find:"https://thatsthem.com/",opt:"https://thatsthem.com/optout",s:["Search, then opt out. Skip the identity-protection upsell."]},
{id:"whitepages",n:"Whitepages",a:"WP",p:1,find:"https://www.whitepages.com/",opt:"https://www.whitepages.com/suppression_requests",s:["Paste your listing URL. They call you with a code to enter.","Check Whitepages Premium and 411.com afterwards; they use the same opt-out."]},
{id:"archives",n:"Archives.com",a:"ARC",p:2,find:"https://www.archives.com/search/ancestor/checkout",opt:"https://www.archives.com/Optout",s:["Seeing your data needs a free trial; cancel it afterwards."]},
{id:"classmates",n:"Classmates",a:"CLS",p:2,find:"https://www.classmates.com",opt:"https://help.classmates.com/hc/en-us/articles/115002224171-How-can-I-cancel-my-membership-",s:["Cancel any membership you have."]},
{id:"everyjoe",n:"EveryJoe",a:"EJ",p:2,find:"https://www.everyjoe.com/",opt:"https://www.everyjoe.com/do-not-sell/",s:["Copy your listing's link into the opt-out page."]},
{id:"facecheck",n:"FaceCheck.ID",a:"FC",p:2,find:"https://facecheck.id",opt:"https://facecheck.id/Face-Search/RemoveMyPhotos",s:["A face search engine. Removal needs an ID with details hidden, or a selfie with two fingers on your chin.","It hides you from FaceCheck search only, not from the sites where the photos live."]},
{id:"familysearch",n:"FamilySearch",a:"FS",p:2,find:"https://www.familysearch.org/search/",opt:"https://submit-irm.trustarc.com/services/validation/b8d6e704-e5b1-42a0-9f86-bbdec35939a1",s:["Make a free account, search historical records, copy the URLs and submit them on the form."]},
{id:"infotracer",n:"InfoTracer",a:"IT",p:2,find:"https://www.infotracer.com",opt:"https://infotracer.com/optout/",s:["Search, then fill out the opt-out form."]},
{id:"npd",n:"National Public Data",a:"NPD",p:2,find:"https://nationalpublicdata.com/search",opt:"https://nationalpublicdata.com/optout.html",s:["Copy your record's URL into the opt-out form and confirm by email."]},
{id:"psn",n:"PeopleSearchNow",a:"PSN",p:2,find:"https://www.peoplesearchnow.com/",opt:"https://www.peoplesearchnow.com/opt-out",s:["Find your record, then opt out."]},
{id:"privateeye",n:"PrivateEye",a:"PE",p:2,find:"https://www.privateeye.com/",opt:"https://www.privateeye.com/removal",s:["Start the removal; they email a record-removal form."]},
{id:"privaterecords",n:"PrivateRecords",a:"PR",p:2,find:"https://www.privaterecords.net/name/landing",opt:"https://www.privaterecords.net/api/helper/optOutLight/search",s:["Search your name and state, then opt out."]},
{id:"propertyrecs",n:"PropertyRecs",a:"PRC",p:2,find:"https://dashboard.propertyrecs.com/opt-out",opt:"https://dashboard.propertyrecs.com/opt-out",s:["Search your name and state on the opt-out page itself."]},
{id:"searchbug",n:"Searchbug",a:"SB",p:2,find:"https://www.searchbug.com/",opt:"https://www.searchbug.com/contact-us.aspx",s:["Searching needs a card. Ask through the contact form, or text (760) 454-7301, to block your listing."]},
{id:"spf",n:"SearchPeopleFree",a:"SPF",p:2,find:"https://www.searchpeoplefree.com/",opt:"https://www.searchpeoplefree.com/opt-out",s:["Search by name, phone, address and email, then opt out of each."]},
{id:"searchquarry",n:"SearchQuarry",a:"SQ",p:2,find:"https://www.searchquarry.com/",opt:"https://members.searchquarry.com/removeMyData/",s:["Opt out, then click the verification link in your inbox."]},
{id:"socialcatfish",n:"Social Catfish",a:"SC",p:2,find:"https://socialcatfish.com",opt:"https://socialcatfish.com/opt-out/",s:["Note every URL with your data, then follow the steps for URLs, emails, phones and addresses.","Confirm by email."]},
{id:"spyfly",n:"SpyFly",a:"SF",p:2,find:"https://www.spyfly.com",opt:"https://www.spyfly.com/help-center/privacy-requests",s:["Or email support@spyfly.com. Only give details they already show."]},
{id:"tpsnet",n:"TruePeopleSearch.net",a:"TPS",p:2,find:"https://truepeoplesearch.net",opt:"https://docs.google.com/forms/d/e/1FAIpQLSeCPggzv4iXE20iUjcr6vdVWxBOblCyGwDLcO-jZA5j2YF5fQ/viewform",s:["Close any pop-up pages. Paste your URL into the opt-out form."]},
{id:"unpan",n:"UNPAN",a:"UNP",p:2,find:"https://unpan.org/",opt:"https://unpan.org/opt-out",s:["Search first and last name only, paste the URL, confirm by email."]},
{id:"usphonebook",n:"United States Phone Book",a:"USPB",p:2,find:"https://www.unitedstatesphonebook.com/search.php",opt:"https://www.unitedstatesphonebook.com/contact.php",s:["Enter the listed phone number and zip code on the removal page."]},
{id:"unmask",n:"UnMask",a:"UNM",p:2,find:"https://unmask.com/",opt:"https://unmask.com/opt-out/",s:["Enter name, city and state, then confirm by email."]},
{id:"usaps",n:"USA People Search",a:"USA",p:2,find:"https://www.usa-people-search.com/",opt:"https://www.usa-people-search.com/removal",s:["Find your record, then remove it."]},
{id:"veripages",n:"Veripages",a:"VP",p:2,find:"https://veripages.com/",opt:"https://veripages.com/inner/control-privacy",s:["Enter the profile URL with your name and email, then confirm by email."]},
{id:"voterrecords",n:"VoterRecords",a:"VR",p:2,find:"https://voterrecords.com/",opt:"https://voterrecords.com/",s:["Open your record, scroll to the bottom and use Record opt-out."]},
{id:"zoominfo",n:"ZoomInfo",a:"ZI",p:2,find:"https://privacyrequest.zoominfo.com/remove/verify",opt:"https://privacyrequest.zoominfo.com/remove/verify",s:["Check whether they hold your email; they send a code to remove it."]}
];
const W=[
{id:"g-results",n:"Google: Results about you",a:"GGL",kind:"web",opt:"https://support.google.com/websearch/answer/12719076",s:["Sign in to Google and turn on Results about you. Google will then alert you when your phone number, email or home address shows up in its search results, and you can ask it to remove those results. This hides them from Google but doesn’t delete them from the sites themselves."]},
{id:"g-search",n:"Search yourself on the open web",a:"WEB",kind:"web",q:true,s:["Run these searches and note any page that shows your address, phone or email."]},
{id:"bing",n:"Bing removal",a:"BNG",kind:"web",opt:"https://www.microsoft.com/en-ca/concern/bing",s:["Report pages that expose your contact details."]},
{id:"hibp",n:"Have I Been Pwned",a:"HIBP",kind:"breach",opt:"https://haveibeenpwned.com",s:["Check each of your email addresses for breaches.","For every breached service: change that password, turn on two-factor sign-in, and close the account if you don't use it."]},
{id:"freeze",n:"Credit freeze",a:"CRD",kind:"breach",s:["Freeze your file at each bureau. It's free and you can lift it any time."],links:[["Equifax","https://www.equifax.com/personal/credit-report-services/credit-freeze/"],["Experian","https://www.experian.com/freeze/center.html"],["TransUnion","https://www.transunion.com/credit-freeze/place-credit-freeze"],["Innovis","https://www.innovis.com/personal/securityFreeze"],["ChexSystems","https://www.chexsystems.com/security-freeze/place-freeze"]]},
{id:"prescreen",n:"Prescreened credit offers",a:"OPT",kind:"breach",opt:"https://www.optoutprescreen.com/",s:["Stop credit bureaus selling your name for pre-approved offers."]},
{id:"dnc",n:"Do Not Call Registry",a:"DNC",kind:"breach",opt:"https://www.donotcall.gov/",s:["Register each of your phone numbers."]},
{id:"ads",n:"Targeted ads",a:"ADS",kind:"breach",opt:"https://optout.aboutads.info",s:["Opt out of interest-based ads in each browser you use."]}
];
const A=[
["google","Google","GOO","https://myaccount.google.com/deleteaccount"],
["facebook","Facebook","FB","https://www.facebook.com/help/224562897555674"],
["instagram","Instagram","IG","https://www.instagram.com/accounts/remove/request/permanent/"],
["x","X (Twitter)","X","https://help.x.com/en/managing-your-account/how-to-deactivate-x-account"],
["linkedin","LinkedIn","LI","https://www.linkedin.com/mypreferences/d/close-account"],
["tiktok","TikTok","TIK","https://support.tiktok.com/en/account-and-privacy/deleting-an-account/deleting-an-account"],
["snapchat","Snapchat","SNP","https://accounts.snapchat.com/accounts/delete_account"],
["reddit","Reddit","RDT","https://www.reddit.com/settings/account"],
["tumblr","Tumblr","TUM","https://www.tumblr.com/settings/account/delete"],
["pinterest","Pinterest","PIN","https://help.pinterest.com/en/article/deactivate-or-close-your-account"],
["amazon","Amazon","AMZ","https://www.amazon.com/privacy/data-deletion"],
["apple","Apple","APL","https://privacy.apple.com"],
["microsoft","Microsoft","MS","https://account.live.com/closeaccount.aspx"],
["yahoo","Yahoo","YAH","https://login.yahoo.com/account/delete-user"],
["spotify","Spotify","SPT","https://support.spotify.com/article/close-account/"],
["dropbox","Dropbox","DBX","https://www.dropbox.com/account/delete"]
].map(([id,n,a,opt])=>({id:"acc-"+id,n,a,kind:"acct",opt}));
const G=[
["Apple Legacy Contact","https://support.apple.com/en-us/102631","Decide who should be able to access your iCloud data after you die. On iPhone: Settings, your name, Sign-In & Security, Legacy Contact."],
["Google Inactive Account Manager","https://myaccount.google.com/inactive","Decide what happens to your Google account after months of silence: who is told, what they get, and whether it is deleted."],
["Facebook legacy contact or deletion","https://www.facebook.com/help/1568013990080948","Name a legacy contact, or ask for your account to be deleted when Facebook is informed of your death."],
["Instagram memorialization","https://help.instagram.com/264154560391256","Family can ask Instagram to memorialize or remove the account."],
["Password manager emergency access","","Most password managers let a trusted person request access after a waiting period."],
["Deceased Do Not Contact list","https://www.ims-dm.com/cgi/ddnc.php","Your executor should take your name off direct-marketing lists."],
["Credit bureaus",[["Equifax","https://www.equifax.com/personal/education/mobile-articles/-/learn/mobile-faq-reporting-death/"],["Experian","https://www.experian.com/blogs/ask-experian/how-to-notify-experian-that-someone-has-died/"],["TransUnion","https://www.transunion.com/blog/credit-advice/reporting-a-death-to-tu"]],"Your executor should notify Equifax, Experian and TransUnion, which flag the file as deceased and stop new credit in your name."]
];
const ST={"":"Not checked",clear:"Not listed",found:"Found",sent:"In progress",gone:"Removed"};
const ALL=[...B,...W,...A];
let S={profile:{},consent:false,items:{},plan:{}};
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmt=iso=>{if(!iso)return"";const[y,m,d]=iso.split("-").map(Number);return new Date(y,m-1,d).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})};
const days=iso=>{const[y,m,d]=iso.split("-").map(Number);return Math.floor((new Date()-new Date(y,m-1,d))/864e5)};
const due=it=>it&&(it.s==="gone"||it.s==="clear")&&it.d&&days(it.d)>=90;
let toastT;const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),1800)};

/* storage: this browser only */
const LK="deadsouls-v1";
/* the shared urn gallery lives in Supabase; fill these in from Project Settings > API */
const SB_URL="https://dqjgtazjntozqxsznybo.supabase.co",SB_KEY="sb_publishable_o0jouWV0VzVtnPQxIZPrlw_0iX-vqJc";
const GK="lastrites-gallery";
const galOn=()=>!/^__/.test(SB_URL)&&!/^__/.test(SB_KEY);
/* a random key made on this device: it proves the urn is yours, and is never tied to you */
function galKey(){let o=null;try{o=JSON.parse(localStorage.getItem(GK)||"null")}catch(e){}
 if(!o||!o.k){const a=new Uint8Array(24);crypto.getRandomValues(a);o={k:Array.from(a,b=>b.toString(16).padStart(2,"0")).join(""),id:null};try{localStorage.setItem(GK,JSON.stringify(o))}catch(e){}}return o}
function galSet(o){try{localStorage.setItem(GK,JSON.stringify(o))}catch(e){}}
async function sb(path,opt){const r=await fetch(SB_URL+"/rest/v1/"+path,Object.assign({},opt,{headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json"},/^sb_/.test(SB_KEY)?{}:{Authorization:"Bearer "+SB_KEY},(opt||{}).headers),referrerPolicy:"no-referrer",credentials:"omit"}));
 if(!r.ok)throw new Error("gallery "+r.status);const t=await r.text();return t?JSON.parse(t):null}
const rpc=(fn,args)=>sb("rpc/"+fn,{method:"POST",body:JSON.stringify(args)});
async function galRemove(){const o=galKey();if(!galOn())return;await rpc("remove_urn",{secret:o.k});o.id=null;galSet(o)}
const KK="otrtbf-keep";let KEEP=null;try{KEEP=localStorage.getItem(KK)}catch(e){}
function store(){return KEEP==="session"?sessionStorage:localStorage}
try{const r=(KEEP==="session"?sessionStorage:localStorage).getItem(LK);if(r){const o=JSON.parse(r);
 if(KEEP==="30d"&&o.saved&&Date.now()-o.saved>30*864e5){localStorage.removeItem(LK)}else S=Object.assign(S,o)}}catch(e){}
function save(){if(!KEEP)return;S.saved=Date.now();try{store().setItem(LK,JSON.stringify(S))}catch(e){}}
function setKeep(v){KEEP=v;try{localStorage.setItem(KK,v);if(v==="session"){localStorage.removeItem(LK)}else{sessionStorage.removeItem(LK)}}catch(e){}save();keepNote()}
function keepNote(){const n=$("savenote"),s=$("keep-sel");if(s&&KEEP)s.value=KEEP;if(n)n.textContent=!KEEP?"Choose how long to keep your details.":KEEP==="session"?"Erased when you close this page.":KEEP==="30d"?"Erased 30 days after your last change.":"Kept until you clear it (see FAQ)."}

function list(v){return String(v||"").split(",").map(s=>s.trim()).filter(Boolean)}
function names(){return [S.profile.name,...list(S.profile.alias)].filter(Boolean)}

/* on arrival: the register flickers softly while a ghostly swarm of data drifts over the page, then floats away (about 10 s, once per load) */
function wake(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 /* phosphor green; light-dark follows the hero, which is black in light mode and pale in dark mode */
 const cols=["light-dark(#00ff41,#008f11)","light-dark(#00d936,#00a82d)","light-dark(#5cff8a,#0b6e25)","light-dark(#00ff9c,#00703a)"];
 document.querySelectorAll("#ledger .cell:not([data-s=found]):not([data-s=sent]):not([data-s=gone])").forEach(c=>{if(Math.random()<.75){c.style.setProperty("--d",(Math.random()*3.5).toFixed(2)+"s");c.style.setProperty("--fc",cols[Math.floor(Math.random()*cols.length)]);c.classList.add("fl");c.addEventListener("animationend",()=>c.classList.remove("fl"),{once:true})}});
}
/* the swarm of data glyphs: for now only on arriving at About (Dylan) */
let swarmOn=false;
function swarm(){if(swarmOn||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const cv=$("swirl");if(!cv||!cv.getContext)return;swarmOn=true;const W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.scale(dpr,dpr);
 const L0=$("ledger"),rc=v=>{const e=document.createElement("i");e.style.color=v;L0.appendChild(e);const c=getComputedStyle(e).color;e.remove();return c};
 const PAL=["rgb(226,220,208)","#b5835a","#c9a66b","#a0604a","#8e8a80","#9a9478","rgb(190,186,178)"],GT=["0","1","·",".","…",":","?","??","???","?!","#","%","$","&","@","*","/","_","a","e","k","m","q","r","x","z","A","D","K","R","X","LOL","OMFG","BRB","AMA","IDK","ROTFL","TL;DR","IRL","FOMO","SMH","IMHO","FWIW","AFK","WTF","NVM","TTYL","GG","lol","sus","ok boomer","rip","no cap","fr","404","NaN","null","undefined"],GE=["💀","👻","🔥","👀","🫠","🤡","💾","⚰️","✨","🕯️","📱","💻","🖥️","⌚","📷","🎧","🕹️","💿","📼","🖨️","🔌","🛰️","📟","📠","☎️","🖱️","⌨️","🔋","📡"];
 const N=Math.min(130,Math.round(W*H/2600)),R=Math.random;
 const P=Array.from({length:N},()=>{const a=R()*6.283;return {x:R()*W,y:R()*H,vx:Math.cos(a)*1.2,vy:Math.sin(a)*1.2,w:R()*6.283,g:R()<.18?GE[Math.floor(R()*GE.length)]:GT[Math.floor(R()*GT.length)],c:PAL[Math.floor(R()*PAL.length)],s:10+R()*13,o:.3+R()*.45,d:R()*1.8,l:7.2+R()*1.6}});
 let aa=R()*6.283;
 const T=10000,t0=performance.now();x.textAlign="center";x.textBaseline="middle";cv.classList.add("on");
 /* a murmuration: loose at first, the flocking pull builds, the flock swirls round a drifting center, then lifts away */
 function f(now){const t=(now-t0)/1000;x.clearRect(0,0,W,H);
  const k=Math.min(1,t/4);aa+=.012;const ax=W*(.5+.28*Math.cos(aa)),ay=H*(.45+.22*Math.sin(aa*1.4));
  for(const p of P){
   let cx=0,cy=0,vx=0,vy=0,sx=0,sy=0,n=0;
   for(const q of P){if(q===p)continue;const dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy;if(d2<4900){n++;cx+=q.x;cy+=q.y;vx+=q.vx;vy+=q.vy;if(d2<1600){sx-=dx/(d2+1)*28;sy-=dy/(d2+1)*28}}}
   const leave=t>p.l;p.w+=(R()-.5)*.4;
   let fx=Math.cos(p.w)*.04*(1-k*.6),fy=Math.sin(p.w)*.04*(1-k*.6);
   if(n){fx+=k*((cx/n-p.x)*.0015+(vx/n-p.vx)*.06);fy+=k*((cy/n-p.y)*.0015+(vy/n-p.vy)*.06)}
   fx+=sx*.06;fy+=sy*.06;
   const dx=ax-p.x,dy=ay-p.y,dd=Math.hypot(dx,dy)+1;fx+=k*(dx/dd*.025-dy/dd*.06);fy+=k*(dy/dd*.025+dx/dd*.06);
   if(leave){fy-=.09;fx+=(p.x-W/2)/W*.06}
   p.vx+=fx;p.vy+=fy;const sp=Math.hypot(p.vx,p.vy),mx=leave?4:2.6;if(sp>mx){p.vx*=mx/sp;p.vy*=mx/sp}
   p.x+=p.vx;p.y+=p.vy;
   const fin=Math.min(1,Math.max(0,(t-p.d)/1.6)),fout=leave?Math.max(0,1-(t-p.l)/1.8):1;
   x.globalAlpha=p.o*fin*fout;x.fillStyle=p.c;x.font=(p.g.length>3?p.s*.8:p.s).toFixed(0)+"px ui-monospace,Menlo,monospace";x.fillText(p.g,p.x,p.y)}
  if(now-t0<T)requestAnimationFrame(f);else{x.clearRect(0,0,W,H);cv.classList.remove("on");swarmOn=false}}
 requestAnimationFrame(f)}
/* pointy-topped hexagons, interlocking: odd rows shift half a cell */
const HX=`<svg class="hx" viewBox="0 0 100 115.47" preserveAspectRatio="none" aria-hidden="true"><polygon class="bd" points="50,1 99,29.4 99,86.1 50,114.5 1,86.1 1,29.4"/><polygon class="gl" points="50,1 99,29.4 99,86.1 50,114.5 1,86.1 1,29.4"/></svg>`;
function layHex(){const L=$("ledger");if(!L)return;const cs=[...L.children];const W=L.clientWidth;if(!W||!cs.length)return;
 const g=W<700?3:4,target=W<700?58:92;let cols=Math.max(3,Math.floor((W-target/2)/(target+g)));const w=(W-g*(cols-1)-(target+g)/2)/cols;
 const step=w+g,h=w*1.1547,vy=h*.75+g*.87;
 cs.forEach((c,i)=>{const r=Math.floor(i/cols),k=i%cols;c.style.width=w+"px";c.style.height=h+"px";c.style.left=(k*step+(r%2?step/2:0))+"px";c.style.top=(r*vy)+"px"});
 const rows=Math.ceil(cs.length/cols);L.style.height=((rows-1)*vy+h)+"px"}
addEventListener("resize",()=>{clearTimeout(layHex.t);layHex.t=setTimeout(layHex,80)});
function renderLedger(){
 const L=$("ledger");
 L.innerHTML=ALL.map(x=>{const it=S.items[x.id]||{};const na=x.kind==="acct"&&it.s==="clear";const lb=na?"No account":ST[it.s||""];return `<button class="cell" data-id="${x.id}" data-s="${na?"noacct":it.s||""}" title="${esc(x.n)}: ${esc(lb)}">${HX}<span>${esc(x.a)}</span><i>${esc(lb)}</i></button>`}).join("");
 const g=ALL.filter(x=>(S.items[x.id]||{}).s==="gone").length;
 layHex();
 $("tally").innerHTML=`${g} of ${ALL.length} <b>traces <s>removed</s></b>`;
 if(!window.__lit){window.__lit=1;setTimeout(wake,200)}
}
function statusBtns(x){const it=S.items[x.id]||{};const opts=x.kind==="acct"?[["clear","No account"],["sent","In progress"],["gone","Deleted"]]:x.kind==="web"||x.kind==="breach"?[["clear","Nothing found"],["found","Found something"],["sent","In progress"],["gone","Done"]]:[["clear","Not listed"],["found","Found"],["sent","In progress"],["gone","Removed"]];
 return `<div class="status" role="group" aria-label="Your status for ${esc(x.n)}"><span class="rl">Status:</span><div class="seg">${opts.map(([v,l])=>`<button data-set="${x.id}" data-v="${v}"${x.kind==="acct"&&v==="clear"?" data-na":""} aria-pressed="${it.s===v}">${l}</button>`).join("")}</div></div>
 <div class="when">${it.s?`${esc(x.kind==="acct"&&it.s==="clear"?"No account":ST[it.s])} on ${esc(fmt(it.d))}`:""}${due(it)?` <span class="due">· ${days(it.d)} days ago, check again</span>`:""}</div>`}
function gate(){return S.consent?"":`<p class="note">Confirm on the <a href="#you">You</a> page that this is your own information to unlock the searches.</p>`}
let F="all";
function renderBrokers(){
 const fs=[["all","All"],["p1","Biggest brokers"],["todo","Not checked yet"],["found","Found"],["sent","In progress"],["due","Check again"]];
 $("flt").innerHTML=fs.map(([v,l])=>`<button data-f="${v}" aria-pressed="${F===v}">${l}</button>`).join("");
 const rows=B.filter(x=>{const it=S.items[x.id]||{};return F==="all"||(F==="p1"&&x.p===1)||(F==="todo"&&!it.s)||(F==="due"&&due(it))||it.s===F});
 $("list").innerHTML=gate()+(rows.length?rows.map(x=>`<div class="item" id="i-${x.id}"><h3>${esc(x.n)}${x.p===1?' <span class="tag hot">Biggest</span>':""}</h3>
  <ol class="steps">${x.s.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>
  <div class="row">${S.consent&&x.find?`<a class="btn" href="${x.find}" target="_blank" rel="noopener">Search for me</a>`:""}<a class="btn pri" href="${x.opt}" target="_blank" rel="noopener">Opt out</a>${x.opt2?`<a class="btn" href="${x.opt2[1]}" target="_blank" rel="noopener">${esc(x.opt2[0])}</a>`:""}${S.consent&&names()[0]?`<button data-copy="${esc(names()[0])}">Copy my name</button>`:""}</div>
  ${statusBtns(x)}</div>`).join(""):`<p class="mute">Nothing here yet.</p>`);
}
function gq(q){return "https://www.google.com/search?q="+encodeURIComponent(q)}
function webQueries(){const p=S.profile,out=[];const city=(p.city||"").split(",")[0].trim();
 names().forEach(n=>{out.push([`"${n}"`+(city?` "${city}"`:""),gq(`"${n}"`+(city?` "${city}"`:""))])});
 list(p.emails).forEach(e=>out.push([`"${e}"`,gq(`"${e}"`)]));
 list(p.phones).forEach(ph=>out.push([`"${ph}"`,gq(`"${ph}"`)]));
 return out}
function renderWeb(){
 const sec=(k,t)=>`<h3 style="margin-top:20px">${t}</h3>`+W.filter(x=>x.kind===k).map(x=>`<div class="item"><h3>${esc(x.n)}</h3>
  <ol class="steps">${x.s.map(t=>`<li>${esc(t)}</li>`).join("")}</ol>
  <div class="row">${x.q?(S.consent?(webQueries().map(([l,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join("")||'<span class="note">Add your details on the You page first.</span>'):gate()):""}
  ${x.opt?`<a class="btn pri" href="${x.opt}" target="_blank" rel="noopener">Open</a>`:""}${x.id==="hibp"&&S.consent?list(S.profile.emails).map(e=>`<button data-copy="${esc(e)}">Copy ${esc(e)}</button>`).join(""):""}
  ${(x.links||[]).map(([l,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${l}</a>`).join("")}</div>${statusBtns(x)}</div>`).join("");
 $("weblist").innerHTML=sec("web","Search engines")+sec("breach","Breaches, credit and marketing");
}
function renderAcc(){$("acclist").innerHTML=A.map(x=>`<div class="item"><h3>${esc(x.n)}</h3><div class="row"><a class="btn pri" href="${x.opt}" target="_blank" rel="noopener">Delete account</a>
 <button data-letter="${esc(x.n)}">Write a deletion letter</button></div>${statusBtns(x)}</div>`).join("")}

function law(){const v=$("l-law").value;if(v!=="auto")return v;return {ca:"ccpa",eu:"gdpr",uk:"uk",us:"us",other:"gdpr"}[S.profile.where||"us"]}
function letter(){
 const p=S.profile,co=$("l-co").value.trim()||"[Company]",l=law(),nm=p.name||"[Your full name]";
 const ids=[["Name",nm],["Other names",p.alias],["Email",p.emails],["Phone",p.phones],["Address",p.addr]].filter(r=>r[1]).map(r=>`  ${r[0]}: ${r[1]}`).join("\n");
 const basis={ccpa:"Under the California Consumer Privacy Act, as amended by the CPRA (Cal. Civ. Code § 1798.105), I request that you delete all personal information you have collected about me, and that you direct any service providers and contractors to do the same. Under § 1798.120, I also opt out of the sale and sharing of my personal information.\n\nPlease respond within 45 days, as the law requires.",
 gdpr:"Under Article 17 of the General Data Protection Regulation, I request the erasure of all personal data you hold about me. Under Article 21, I object to any processing of my data for direct marketing or profiling. Please confirm which recipients you have disclosed my data to and inform them of this request (Article 19).\n\nPlease respond without undue delay and within one month, as Article 12(3) requires.",
 uk:"Under Article 17 of the UK General Data Protection Regulation, I request the erasure of all personal data you hold about me. Under Article 21, I object to any processing of my data for direct marketing or profiling. Please inform any recipients of my data of this request.\n\nPlease respond within one month, as the law requires.",
 us:"I request that you delete all personal information you hold about me and stop selling or sharing it, under any state consumer privacy law that applies to you, including the laws of the state where I live. If you are a registered data broker, please also suppress my record so it is not re-added from other sources.\n\nPlease confirm in writing once this is done.",
 estate:""}[l];
 if(l==="estate"){const dec=$("l-dec").value.trim()||"[Name of the person who died]";
  return `To: ${co} privacy team\nSubject: Deletion request for a deceased person's data\n\nI am writing as the representative of the estate of ${dec}, who has died. I request that you close any accounts held in their name, delete all personal information you hold about them, and remove them from any marketing, people-search or data broker records.\n\nI can provide a death certificate and proof of my authority if you need them. Please tell me what you require.\n\nPlease confirm in writing once this is done.\n\n${nm}\n${p.addr||""}\n${list(p.emails)[0]||""}`}
 return `To: ${co} privacy team\nSubject: Personal data deletion request\n\nTo whom it may concern,\n\n${basis}\n\nTo help you find my records:\n${ids||"  [Your details]"}\n\nPlease use these details only to find and delete my records, and do not add them to any file you hold.\n\nThank you,\n${nm}\n${today()}`}
function renderLetter(){const t=letter();$("letter").textContent=t;const to=$("l-to").value.trim();const sub=t.split("\n")[1].replace("Subject: ","");const body=t.split("\n").slice(3).join("\n");
 $("mail-letter").href="mailto:"+encodeURIComponent(to)+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);$("mail-to").textContent=to?"To "+to:""}

const TL=[["asap","As soon as possible"],["1y","After 1 year"],["5y","After 5 years"],["20y","After 20 years"],["7g","After seven generations"]];
const TLTXT={asap:"as soon as possible after my death.","1y":"one year after my death.","5y":"five years after my death.","20y":"twenty years after my death.","7g":"seven generations after my death. Pass these instructions down to whoever comes after you, so that the last of them can carry them out."};
const QS=[
 {g:"When",items:[
  {id:"forgot",t:"c",q:"When should you be forgotten?",h:"When your profiles, memorials and public traces should come down.",o:TL,say:v=>"Take down my profiles, memorials and public traces "+TLTXT[v]},
  {id:"del",t:"c",q:"When should your data be deleted?",h:"When the data that companies, brokers and archives hold on you should be erased.",o:TL,say:v=>"Erase the data that companies, brokers and archives hold on me "+TLTXT[v]}]},
 {g:"What can remain",items:[
  {id:"keep",t:"t",q:"Is there anything to keep, such as photos, writing or recordings? Who gets it?",ph:"What do you want to keep? Who should keep it?"},
  {id:"msgs",t:"c",q:"Should your messages be read, or deleted unread?",o:[["read","They may be read"],["some","Only by the people they were written to"],["unread","Delete them unread"]]},
  {id:"last",t:"c",q:"Is there one last public post?",o:[["yes","Yes, post the words below"],["none","No last post, silence is golden"]]},
  {id:"lastpost",t:"t",q:"Your last post, if any",ph:"Write it exactly as it should appear."},
  {id:"devices",t:"c",q:"What do you want to do with your phone, laptop and other devices?",o:[["wipe","Wipe them and give them to charity"],["kin","Give them to my next of kin to decide"],["other","Follow the instruction below"]]},
  {id:"devnote",t:"t",q:"Other instructions for your devices",ph:"Anything to save first, or how they should be handled."}]},
 {g:"Who will keep watch",items:[
  {id:"exec",t:"i",q:"Who is your data steward?",h:"The person you trust to carry this out, usually your executor."},
  {id:"backup",t:"i",q:"Who is the backup?"},
  {id:"never",t:"i",q:"Is there anyone who should never have access?"},
  {id:"pw",t:"i",q:"Where are your passwords kept?",h:"Write where they are, never the passwords themselves.",ph:"Where they can be found."}]},
 {g:"How should it be done",items:[
  {id:"pace",t:"c",q:"Should deletion happen all at once, or fade gradually?",o:[["once","All at once"],["fade","Gradually, platform by platform"]]},
  {id:"memfirst",t:"c",q:"Should profiles be memorialized first, then deleted on your timeline?",o:[["yes","Memorialize first"],["no","Delete without memorializing"]]},
  {id:"ai",t:"c",q:"Can your data be used for AI training or research after your death?",o:[["never","Never"],["anon","Anonymized only"],["yes","Yes"]]},
  {id:"clone",t:"c",q:"Do you consent to anyone making a voice clone, hologram, chatbot or griefbot of you?",o:[["no","No one, ever"],["consent","Only with my steward's consent"],["yes","Yes"]]}]},
 {g:"Rituals",items:[
  {id:"epitaph",t:"t",q:"Is there an epitaph or eulogy to print with your urn?",ph:"A line or two for the cover of this document."},
  {id:"tell",t:"i",q:"Who should be told when the forgetting is complete?"},
  {id:"ritual",t:"t",q:"Is there a ritual you would like performed?",ph:"Write one up, if you’d like."}]}];
const qk=id=>id==="exec"||id==="pw"?id:"q_"+id;
const qv=id=>S.plan[qk(id)]||"";
function qans(it){const v=qv(it.id);if(!v)return "";if(it.t!=="c")return v;if(it.say)return it.say(v);const o=it.o.find(x=>x[0]===v);return o?o[1]:""}
function renderQs(){if(S.plan.when&&!S.plan.q_forgot){S.plan.q_forgot=S.plan.when;delete S.plan.when;save()}
 $("qs").innerHTML=QS.map(g=>`<h3 style="margin-top:28px">${esc(g.g)}</h3>`+g.items.map(it=>{const v=qv(it.id),fid="q-"+it.id;
  if(it.t==="c")return `<div class="q"><p class="ql" id="${fid}-l">${esc(it.q)}</p>${it.h?`<p class="note">${esc(it.h)}</p>`:""}<div class="row chips" role="radiogroup" aria-labelledby="${fid}-l">${it.o.map(([k,l])=>`<button role="radio" data-q="${it.id}" data-v="${k}" aria-checked="${v===k}" aria-pressed="${v===k}">${esc(l)}</button>`).join("")}</div></div>`;
  const ctl=it.t==="t"?`<textarea id="${fid}" data-qt="${it.id}" placeholder="${esc(it.ph||"")}">${esc(v)}</textarea>`:`<input id="${fid}" data-qt="${it.id}" value="${esc(v)}" placeholder="${esc(it.ph||"")}">`;
  return `<div class="q"><label for="${fid}">${esc(it.q)}</label>${it.h?`<p class="note">${esc(it.h)}</p>`:""}${ctl}</div>`}).join("")).join("")}
const WV={del:"Delete it",mem:"Memorialize it",arc:"Download the archive, then delete",keep:"Keep it and pass it on"};
function wishes(){const w=S.plan.w||{};return A.map(x=>({x,v:(w[x.id]||{}).v||"",note:(w[x.id]||{}).note||""})).filter(r=>r.v)}
const STEPS=["Get several certified copies of the death certificate. Most companies ask for one.","Use the legacy and memorial tools already set up above before closing anything, so photos and files can be saved first.","On the timeline I chose, carry out the account-by-account choices. Where no tool exists, send the company the estate deletion letter at the end of this document.","Send the same letter to every data broker listed above, since brokers re-list people from public records.","Add my name to the Deceased Do Not Contact list at ims-dm.com/cgi/ddnc.php.","Tell Equifax, Experian and TransUnion that I have died, so no one can open credit in my name."];
function plan(){const P=S.plan,p=S.profile;
 const done=G.filter((g,i)=>P["g"+i]).map(g=>g[0]);
 const ws=wishes();const brk=B.filter(x=>["found","sent","gone"].includes((S.items[x.id]||{}).s)).map(x=>x.n);
 const qs=QS.map(g=>g.g.toUpperCase()+"\n"+g.items.map(it=>`  ${it.q}\n    ${qans(it)||"[not answered]"}`).join("\n")).join("\n\n");
 return `SPELLS FOR COMING FORTH BY DAY\nLast instructions for my data body\n${p.name||"[Your name]"}, written ${fmt(today())}\n\n${qs}\n\nACCOUNT LEGACY SETTINGS ALREADY SET UP\n${done.map(d=>"  - "+d).join("\n")||"  - nothing yet"}\n\nACCOUNT BY ACCOUNT\n${ws.map(r=>`  - ${r.x.n}: ${WV[r.v]}${r.note?" ("+r.note+")":""}`).join("\n")||"  - no choices made yet"}\n\nANYTHING ELSE\n${P.wish||"  - nothing"}\n\nDATA BROKERS THAT HELD MY INFORMATION\n${brk.map(d=>"  - "+d).join("\n")||"  - none recorded"}\n\nSTEPS FOR MY DATA STEWARD\n${STEPS.map((s,i)=>`  ${i+1}. ${s}`).join("\n")}`}
function renderGone(){$("golist").innerHTML=G.map(([n,u,d],i)=>`<div class="item"><label class="check"><input type="checkbox" data-g="${i}" ${S.plan["g"+i]?"checked":""}> <span><b>${esc(n)}</b><br><span class="mute">${esc(d)}</span></span></label>${u?`<div class="row">${(Array.isArray(u)?u:[["Set it up",u]]).map(([l,h])=>`<a class="btn sm" href="${h}" target="_blank" rel="noopener">${esc(l)}</a>`).join("")}</div>`:""}</div>`).join("");
 renderQs();
 const w=S.plan.w||{};
 $("wishes").innerHTML=A.map(x=>{const r=w[x.id]||{};return `<div class="wish"><b>${esc(x.n)}</b><select data-w="${x.id}" aria-label="${esc(x.n)}"><option value="">No account</option>${Object.entries(WV).map(([k,l])=>`<option value="${k}" ${r.v===k?"selected":""}>${l}</option>`).join("")}</select><input data-wn="${x.id}" value="${esc(r.note||"")}" placeholder="Note, e.g. who gets it" aria-label="Note for ${esc(x.n)}"></div>`}).join("");
 $("g-wish").value=S.plan.wish||"";$("plan").textContent=plan()}
function renderPlanOnly(){$("plan").textContent=plan()}

function fillProfile(){const f=$("pf");for(const el of f.elements)if(el.name)el.value=S.profile[el.name]||"";if(!S.profile.where)$("p-where").value="us";$("consent").checked=!!S.consent;$("drop").hidden=(S.profile.where!=="ca")}
function renderAll(){renderUrn();renderLedger();renderBrokers();renderWeb();renderAcc();renderLetter();renderGone();fillProfile()}

const views=["you","gone","web","accounts","brokers","letters","urn","about","faq"];
function route(){let h=location.hash.slice(1);if(!views.includes(h))h=S.consent?"brokers":"you";
 views.forEach(v=>$("v-"+v).hidden=v!==h);$("gallery").hidden=h!=="urn"||!galOn();if(!KEEP&&$("consent-sheet")&&h!=="faq")$("consent-sheet").hidden=false;
 document.querySelectorAll("#tabs a").forEach(a=>{if(a.getAttribute("href")==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
/* every tab and next-step link lands at the top of its section, just under the sticky menu */
function toTop(){const h=location.hash.slice(1),sec=$("v-"+h);if(!sec||sec.hidden)return;const nav=document.querySelector("nav"),y=sec.getBoundingClientRect().top+scrollY-(nav?nav.offsetHeight:0);scrollTo({top:Math.max(0,y),behavior:"auto"})}
window.addEventListener("hashchange",()=>{route();toTop()});
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute("href")===location.hash&&views.includes(location.hash.slice(1)))setTimeout(toTop,0)});

function setStatus(id,v){const it=S.items[id]||{};if(it.s===v){delete S.items[id]}else S.items[id]={s:v,d:today()};save();renderLedger();renderUrn();
 document.querySelectorAll(`[data-set="${CSS.escape(id)}"]`).forEach(b=>{const wrap=b.closest(".item");if(wrap){const x=ALL.find(z=>z.id===id);const tmp=document.createElement("div");tmp.innerHTML=statusBtns(x);wrap.querySelector(".status").replaceWith(tmp.children[0]);wrap.querySelector(".when").replaceWith(tmp.children[0])}});
 renderPlanOnly();if(F!=="all"&&$("v-brokers").hidden===false){/* keep row in place until filter changes */}}

document.addEventListener("click",async e=>{
 const s=e.target.closest("[data-set]");if(s){setStatus(s.dataset.set,s.dataset.v);return}
 const c=e.target.closest(".cell");if(c){const id=c.dataset.id;const x=ALL.find(z=>z.id===id);const v=x.kind==="acct"?"accounts":x.kind?"web":"brokers";
  if(v==="brokers"&&F!=="all"){F="all";renderBrokers()}location.hash=v;setTimeout(()=>{const el=document.querySelector(`[data-set="${CSS.escape(id)}"]`);if(el)el.closest(".item").scrollIntoView({block:"center"})},50);return}
 const f=e.target.closest("[data-f]");if(f){F=f.dataset.f;renderBrokers();return}
 const cp=e.target.closest("[data-copy]");if(cp){try{await navigator.clipboard.writeText(cp.dataset.copy);toast("Copied")}catch(err){toast("Couldn't copy")}return}
 const lt=e.target.closest("[data-letter]");if(lt){$("l-co").value=lt.dataset.letter;renderLetter();location.hash="letters";return}
});
$("pf").addEventListener("input",e=>{const el=e.target;if(!el.name)return;S.profile[el.name]=el.value;renderUrn();$("drop").hidden=(S.profile.where!=="ca");save();renderBrokers();renderWeb();renderLetter();renderPlanOnly()});
$("consent").addEventListener("change",e=>{S.consent=e.target.checked;save();renderBrokers();renderWeb()});
["l-co","l-to","l-law","l-dec"].forEach(id=>$(id).addEventListener("input",renderLetter));
$("cp-letter").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("letter").textContent);toast("Letter copied")}catch(e){toast("Couldn't copy")}});
$("qs").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const k=qk(b.dataset.q);S.plan[k]=S.plan[k]===b.dataset.v?"":b.dataset.v;save();b.parentElement.querySelectorAll("[data-q]").forEach(x=>{const on=x.dataset.v===S.plan[k];x.setAttribute("aria-pressed",on);x.setAttribute("aria-checked",on)});renderPlanOnly()});
$("qs").addEventListener("input",e=>{const id=e.target.dataset.qt;if(!id)return;S.plan[qk(id)]=e.target.value;save();renderPlanOnly()});
$("wishes").addEventListener("change",e=>{const id=e.target.dataset.w;if(!id)return;S.plan.w=S.plan.w||{};S.plan.w[id]=Object.assign({},S.plan.w[id],{v:e.target.value});save();renderPlanOnly()});
$("wishes").addEventListener("input",e=>{const id=e.target.dataset.wn;if(!id)return;S.plan.w=S.plan.w||{};S.plan.w[id]=Object.assign({},S.plan.w[id],{note:e.target.value});save();renderPlanOnly()});
const RL="Clear this browser's saved details";
function resetAll(b){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="Tap again to clear";setTimeout(()=>{b.dataset.arm="";b.textContent=RL},4000);return}
 b.dataset.arm="";b.textContent=RL;
 try{localStorage.removeItem(LK);localStorage.removeItem(KK);sessionStorage.removeItem(LK)}catch(e){}
 galRemove().catch(()=>{}).finally(()=>{try{localStorage.removeItem(GK)}catch(e){}loadGallery()});
 KEEP=null;S={profile:{},consent:false,items:{},plan:{}};renderAll();keepNote();
 location.hash="you";scrollTo(0,0);$("consent-sheet").hidden=false;toast("Cleared from this browser")}
$("forget").addEventListener("click",e=>resetAll(e.currentTarget));
$("golist").addEventListener("change",e=>{const g=e.target.dataset.g;if(g==null)return;S.plan["g"+g]=e.target.checked;save();renderPlanOnly()});
[["g-wish","wish"]].forEach(([id,k])=>$(id).addEventListener("input",e=>{S.plan[k]=e.target.value;save();renderPlanOnly()}));
$("pv-plan").addEventListener("click",e=>{const p=$("plan"),o=p.hidden;p.hidden=!o;e.currentTarget.setAttribute("aria-expanded",o);e.currentTarget.textContent=o?"Hide the text":"Preview the text"});
$("cp-plan").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("plan").textContent);toast("Plan copied")}catch(e){toast("Couldn't copy")}});
/* downloads: a plain browser download, made on this device */
const dl={save:async({filename,data})=>{const u=URL.createObjectURL(data),a=document.createElement("a");a.href=u;a.download=filename;a.rel="noopener";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}};

/* the urn: a fired-clay vessel shaped by the name, darkened by ash as sources are released */
function hash(str){let h=2166136261>>>0;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function mul(a){return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const CLAYS=[[26,26,46],[18,30,38],[12,24,32],[34,24,50],[32,8,44],[24,7,22],[38,15,58],[10,20,28]];
/* the name sets the family (form and rough proportions); a seed made once on this device makes the urn one of a kind */
function urnSeed(){if(!S.seed){S.seed=Math.floor(Math.random()*4294967296);save()}return S.seed}
function urnParams(name,seed){const key=(name||"").trim().toLowerCase().replace(/\s+/g," ")||"dead souls";const fam=mul(hash(key)),r=mul(hash(key+"#"+seed));
 const pf=(a,b)=>a+fam()*(b-a),pr=(a,b)=>a+r()*(b-a),cl=a=>Math.round(a);
 const ty=Math.floor(fam()*8),mw0=pf(42,64),bw0=pf(88,116),by0=pf(258,322),fw0=pf(32,46);
 const c=CLAYS[Math.floor(r()*CLAYS.length)];
 const P={h:cl(c[0]+pr(-6,6)),s:cl(c[1]+pr(-8,8)),l:cl(c[2]+pr(-6,6)),ty,mw:cl(mw0+pr(-5,5)),bw:cl(bw0+pr(-6,6)),by:cl(by0+pr(-10,10)),fw:cl(fw0+pr(-4,4)),fh:cl(pr(8,22)),lh:+pr(.7,1.15).toFixed(2),rings:Math.floor(r()*3),band:r()<.3?1:0,sd:Math.floor(r()*1e9),tp:150};
 /* forms from the reference photos: 3 hat lid, 4 disc lid, 5 hydria, 6 open rolled rim, 7 face pot */
 if(ty===3){P.mw=cl(P.bw*pr(.6,.7));P.by=cl(pr(225,260));P.fw=cl(pr(26,34))}
 if(ty===4){P.mw=cl(P.bw*pr(.58,.68));P.tp=cl(pr(160,175))}
 if(ty===5){P.mw=cl(pr(38,48));P.by=cl(pr(275,310));P.band=0}
 if(ty===6){P.mw=cl(P.bw*pr(.6,.7));P.tp=cl(pr(165,185));P.band=0}
 if(ty===7){P.bw=cl(pr(112,124));P.mw=cl(P.bw*pr(.68,.76));P.tp=cl(pr(205,222));P.by=cl(pr(305,325));P.fw=cl(pr(36,44));P.fh=cl(pr(6,12));P.band=0;P.c=[26,40,58]}
 if(ty===7){P.h=cl(24+pr(-6,6));P.s=cl(26+pr(-6,6));P.l=cl(46+pr(-6,6))}
 if(ty===5){P.h=cl(30+pr(-6,6));P.s=cl(22+pr(-5,5));P.l=cl(30+pr(-5,5))}
 return P}
const num=(v,a,b,d)=>{v=Number(v);return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d};
function cleanParams(q){q=q||{};return {h:num(q.h,0,360,28),s:num(q.s,0,100,40),l:num(q.l,10,80,52),ty:Math.floor(num(q.ty,0,7,0)),tp:num(q.tp,130,230,150),mw:num(q.mw,36,70,50),bw:num(q.bw,80,124,100),by:num(q.by,240,335,290),fw:num(q.fw,26,50,38),fh:num(q.fh,6,24,14),lh:num(q.lh,.6,1.2,.9),rings:Math.floor(num(q.rings,0,2,0)),band:Math.floor(num(q.band,0,1,0)),sd:Math.floor(num(q.sd,0,1e9,1))}}
const hsl=(h,s,l)=>`hsl(${h} ${Math.max(0,Math.min(100,s))}% ${Math.max(0,Math.min(100,l))}%)`;
let urnN=0;
/* P: shape; n,t: released and total; o: {name, dates, forFile, bare} */
function urnSVG(P,n,t,o){o=o||{};const u="u"+(urnN++);const c=200,{mw,bw,by,fw,fh,h,s,l}=P;
 const sm=Math.min(s,32),clay=hsl(h,sm,l),lite=hsl(h,sm-6,l+13),dark=hsl(h,sm,l-17),deep=hsl(h,sm-4,l-28),ash=hsl(h,Math.max(3,sm*.2),Math.max(12,l-30));
 const ra=mul(P.sd+11),aL=(ra()-.5)*7,aR=(ra()-.5)*7,aT=(ra()-.5)*4;
 const ink=o.forFile?"#121218":"var(--ink)",serif="Georgia,'Times New Roman',serif";
 const top=P.tp||150,bot=440;
 const bl=bw+aL,br=bw+aR,body=`M${c-mw},${top+aT} C${c-mw-(bl-mw)*.7},${top+(by-top)*.12} ${c-bl},${by-(by-top)*.5+aL} ${c-bl},${by+aL} C${c-bl},${by+(bot-by)*.62} ${c-fw-(bl-fw)*.4},${bot} ${c-fw},${bot} L${c+fw},${bot} C${c+fw+(br-fw)*.4},${bot} ${c+br},${by+(bot-by)*.62} ${c+br},${by+aR} C${c+br},${by-(by-top)*.5+aR} ${c+mw+(br-mw)*.7},${top+(by-top)*.12} ${c+mw},${top-aT} Z`;
 /* where the body's outer edge is at height y (upper half), so handles can join it */
 const edge=(side,y)=>{const m=side<0?bl:br,d=side<0?aL:aR,t0=side<0?aT:-aT;
  const P0=[mw,top+t0],P1=[mw+(m-mw)*.7,top+(by-top)*.12],P2=[m,by-(by-top)*.5+d],P3=[m,by+d];let best=mw,bd=1e9;
  for(let k=0;k<=60;k++){const t=k/60,q=1-t,x=q*q*q*P0[0]+3*q*q*t*P1[0]+3*q*t*t*P2[0]+t*t*t*P3[0],yy=q*q*q*P0[1]+3*q*q*t*P1[1]+3*q*t*t*P2[1]+t*t*t*P3[1];if(Math.abs(yy-y)<bd){bd=Math.abs(yy-y);best=x}}
  return c+side*best};
 let behind="";
 /* ash: the clay darkens from the foot up, as if the urn were filling */
 const f=t?n/t:0,lv=bot-f*(bot-top-20),r=mul(P.sd);
 let wave=`M${c-bw-10},${lv.toFixed(1)}`;for(let x=c-bw-10;x<=c+bw+10;x+=20)wave+=` L${x},${(lv+(r()-.5)*5).toFixed(1)}`;wave+=` L${c+bw+10},${bot+4} L${c-bw-10},${bot+4} Z`;
 let grain="";if(n)for(let i=0;i<Math.round(f*160);i++){const y=lv+6+r()*(bot-lv-6),x=c-bw+r()*bw*2,g=Math.round(120+r()*60);grain+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.3+r()*.8).toFixed(1)}" fill="rgb(${g},${g-4},${g-8})" opacity=".35"/>`}
 const ashL=n?`<path d="${wave}" fill="${ash}" opacity=".72" filter="url(#${u}a)"/>${grain}`:"";
 const rings=[by-(by-top)*.45,by+(bot-by)*.35].slice(0,P.rings).map(y=>`<path d="M${c-bw},${y.toFixed(1)} Q${c},${(y+10).toFixed(1)} ${c+bw},${y.toFixed(1)}" fill="none" stroke="${deep}" stroke-width="1.2" opacity=".55"/>`).join("");
 const band=P.band?`<path d="M${c-bw},${(by-14).toFixed(1)} Q${c},${(by-2).toFixed(1)} ${c+bw},${(by-14).toFixed(1)} L${c+bw},${(by+4).toFixed(1)} Q${c},${(by+16).toFixed(1)} ${c-bw},${(by+4).toFixed(1)} Z" fill="#1d1512" opacity=".55"/>`:"";
 const fb=bot+fh;
 let extra="";
 if(P.ty===7){for(let i=0;i<7;i++){const y=by-6+i*((bot-by)/7.5);extra+=`<path d="M${c-bw},${y.toFixed(1)} Q${c},${(y+10).toFixed(1)} ${c+bw},${y.toFixed(1)}" fill="none" stroke="${deep}" stroke-width="1.4" opacity=".5"/>`}
  const fy=top+40,rf=mul(P.sd+5),j=()=>(rf()-.5)*4;
  extra+=`<g filter="url(#${u}f)">
  <path d="M${c-44},${fy-2+j()} Q${c-27},${fy-11+j()} ${c-9},${fy-4}" fill="none" stroke="${dark}" stroke-width="4" opacity=".7"/><path d="M${c+44},${fy-2+j()} Q${c+27},${fy-11+j()} ${c+9},${fy-4}" fill="none" stroke="${dark}" stroke-width="4" opacity=".7"/>
  <path d="M${c-34},${fy+9+j()} Q${c-24},${fy+4} ${c-14},${fy+10+j()} Q${c-24},${fy+14} ${c-34},${fy+9}Z" fill="${deep}"/><path d="M${c+34},${fy+9+j()} Q${c+24},${fy+4} ${c+14},${fy+10+j()} Q${c+24},${fy+14} ${c+34},${fy+9}Z" fill="${deep}"/>
  <path d="M${c-3},${fy} L${c-8+j()},${fy+30} Q${c},${fy+33} ${c+8},${fy+29+j()} L${c+3},${fy}Z" fill="${lite}" opacity=".6"/><path d="M${c+3},${fy} L${c+8},${fy+29} Q${c+2},${fy+33} ${c-2},${fy+32}" fill="none" stroke="${deep}" stroke-width="2.5" opacity=".75"/>
  <path d="M${c-13},${fy+47+j()} Q${c},${fy+44} ${c+12},${fy+48+j()}" fill="none" stroke="${deep}" stroke-width="3.5"/></g>`}
 if(P.ty===5){const rp=mul(P.sd+3);extra+=`<g filter="url(#${u}p)">`;for(let i=0;i<14;i++){const x=c-bw+rp()*bw*2,y=top+rp()*(bot-top);extra+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(8+rp()*26).toFixed(1)}" ry="${(5+rp()*16).toFixed(1)}" fill="hsl(${160+Math.round(rp()*25)} 16% ${34+Math.round(rp()*14)}%)" opacity="${(.2+rp()*.3).toFixed(2)}"/>`}extra+="</g>"}
 /* stamped emoji, worn into the clay, and an epitaph; both seeded so the same urn always carries the same ones */
 {const re=mul(hash("urn-ep"+P.sd)),E=["💀","👻","📱","💻","⌚","📷","🎧","💿","📼","🔌","🛰️","🕯️","⚰️","💾","📡","🔋"],k=6+Math.floor(re()*6);let st="";
  for(let i=0;i<k;i++){const yy=top+20+re()*(bot-top-40),hw=(yy<by?mw+(bw-mw)*Math.min(1,(yy-top)/(by-top)):fw+(bw-fw)*Math.max(0,(bot-yy)/(bot-by)))*.8,xx=c+(re()*2-1)*hw;
   st+=`<text x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" font-size="${(12+re()*11).toFixed(1)}" text-anchor="middle" transform="rotate(${Math.round(re()*80-40)} ${xx.toFixed(1)} ${yy.toFixed(1)})" opacity="${(.3+re()*.2).toFixed(2)}">${E[Math.floor(re()*E.length)]}</text>`}
  extra+=`<g filter="url(#${u}s2)" style="mix-blend-mode:multiply">${st}</g>`;
  const EP=["RIP","Safe and Sound","Fade Away","Last Rights","Erased but not Forgotten","404 Soul Not Found","Logged Out Forever","Rest in Pixels","Cache Cleared","Unsubscribed","Gone Offline","Do Not Track","Away From Keyboard","No Longer Indexed","Delete for Everyone","Seen, Never Replied","Ghosted","Out of Office, Forever"],ep=EP[Math.floor(re()*EP.length)].toUpperCase();
  o.ep=ep;const ey=P.band?by+(bot-by)*.32:by+4,efs=Math.min(15,(bw*1.6)/(ep.length*.7));
  extra+=`<text x="${c}" y="${ey.toFixed(1)}" text-anchor="middle" font-family="${serif}" font-size="${efs.toFixed(1)}" letter-spacing="1.3" fill="${deep}" opacity=".88" filter="url(#${u}s3)">${esc(ep)}</text><text x="${c}" y="${(ey+.9).toFixed(1)}" text-anchor="middle" font-family="${serif}" font-size="${efs.toFixed(1)}" letter-spacing="1.3" fill="${lite}" opacity=".45">${esc(ep)}</text>`}
 const foot=`<path d="M${c-fw+4},${bot-2} L${c+fw-4},${bot-2} L${c+fw+2},${fb} Q${c},${fb+5} ${c-fw-2},${fb} Z" fill="url(#${u}b)"/><path d="M${c-fw-2},${fb} Q${c},${fb+5} ${c+fw+2},${fb}" fill="none" stroke="${deep}" stroke-width="1" opacity=".5"/>`;
 let mouth="";
 if(P.ty===0){const lw=mw+12,lh=mw*P.lh*1.1;
  mouth=`<path d="M${c-mw+2},${top+8} L${c-mw+2},${top-2} L${c+mw-2},${top-2} L${c+mw-2},${top+8} Z" fill="${dark}"/>
  <path d="M${c-lw},${top} C${c-lw},${top-lh*1.25} ${c+lw},${top-lh*1.25} ${c+lw},${top} Q${c},${top+9} ${c-lw},${top} Z" fill="url(#${u}l)"/>
  <path d="M${c-lw},${top} Q${c},${top+9} ${c+lw},${top}" fill="none" stroke="${deep}" stroke-width="2" opacity=".6"/>`}
 else if(P.ty===1){const lw=mw+6;
  mouth=`<path d="M${c-mw-6},${top-4} Q${c},${top+4} ${c+mw+6},${top-4} L${c+mw+6},${top+4} Q${c},${top+12} ${c-mw-6},${top+4} Z" fill="url(#${u}l)"/>
  <path d="M${c-lw+4},${top-4} C${c-lw+8},${top-mw*.75} ${c+lw-8},${top-mw*.75} ${c+lw-4},${top-4} Q${c},${top+2} ${c-lw+4},${top-4} Z" fill="url(#${u}l)"/>
  <path d="M${c-9},${top-mw*.55} C${c-12},${top-mw*.55-20} ${c+12},${top-mw*.55-20} ${c+9},${top-mw*.55} Z" fill="url(#${u}l)"/>`}
 else if(P.ty===3){const lw=mw+28,lh=mw*P.lh*.75;
  mouth=`<path d="M${c-mw-4},${top+6} L${c-mw-4},${top-4} L${c+mw+4},${top-4} L${c+mw+4},${top+6} Z" fill="${dark}"/>
  <path d="M${c-lw},${top-2} Q${c-lw*.5},${top-lh*.55} ${c-10},${top-lh} L${c+10},${top-lh} Q${c+lw*.5},${top-lh*.55} ${c+lw},${top-2} Q${c},${top+8} ${c-lw},${top-2} Z" fill="url(#${u}l)"/>
  <path d="M${c-lw},${top-2} Q${c},${top+8} ${c+lw},${top-2}" fill="none" stroke="${deep}" stroke-width="2" opacity=".6"/>
  <path d="M${c-9},${top-lh+1} L${c-8},${top-lh-14} Q${c},${top-lh-18} ${c+8},${top-lh-14} L${c+9},${top-lh+1} Z" fill="url(#${u}l)"/>`}
 else if(P.ty===4){const dw=mw+10;
  mouth=`<path d="M${c-mw+6},${top+4} L${c-mw+6},${top-12} L${c+mw-6},${top-12} L${c+mw-6},${top+4} Z" fill="url(#${u}b)"/>
  <path d="M${c-dw},${top-14} L${c-dw},${top-26} Q${c},${top-38} ${c+dw},${top-26} L${c+dw},${top-14} Q${c},${top-4} ${c-dw},${top-14} Z" fill="url(#${u}l)"/>
  <path d="M${c-dw},${top-26} Q${c},${top-38} ${c+dw},${top-26} Q${c},${top-16} ${c-dw},${top-26} Z" fill="${lite}" opacity=".55"/>`}
 else if(P.ty===5){const nw=mw*.78,nt=top-34,y0=top+(by-top)*.07,y1=top+(by-top)*.42;
  for(const sd of [-1,1]){const x0=edge(sd,y0),x1=edge(sd,y1);behind+=`<path d="M${(x1-sd*8).toFixed(1)},${y1.toFixed(1)} C${(x1+sd*40).toFixed(1)},${(y1+4).toFixed(1)} ${(x0+sd*44).toFixed(1)},${(y0-34).toFixed(1)} ${(x0-sd*8).toFixed(1)},${y0.toFixed(1)}" fill="none" stroke="${dark}" stroke-width="11" stroke-linecap="round"/>`}
  mouth=`<path d="M${c-mw-1},${top+8} L${c-mw},${top+2} C${c-nw},${top-6} ${c-nw},${nt+12} ${c-nw},${nt+6} L${c+nw},${nt+6} C${c+nw},${nt+12} ${c+nw},${top-6} ${c+mw},${top+2} L${c+mw+1},${top+8} Z" fill="url(#${u}b)"/>
  <path d="M${c-nw-16},${nt} Q${c},${nt-7} ${c+nw+16},${nt} L${c+nw+12},${nt+9} Q${c},${nt+13} ${c-nw-12},${nt+9} Z" fill="url(#${u}l)"/>
  <path d="M${c-nw*.55},${nt-2} C${c-nw*.5},${nt-20} ${c+nw*.5},${nt-20} ${c+nw*.55},${nt-2} Z" fill="url(#${u}l)"/><circle cx="${c}" cy="${nt-20}" r="6" fill="url(#${u}l)"/>`}
 else if(P.ty===6||P.ty===7){const rw=mw+(P.ty===7?12:8),rh=P.ty===7?10:8;
  mouth=`<ellipse cx="${c}" cy="${top-2}" rx="${rw}" ry="${rh+4}" fill="url(#${u}l)"/><ellipse cx="${c}" cy="${top-3}" rx="${rw-9}" ry="${rh-1}" fill="${deep}"/><ellipse cx="${c}" cy="${top-1}" rx="${rw-9}" ry="${rh-3}" fill="#000" opacity=".35"/>`;
  if(P.ty===6){const rf=mul(P.sd+7);let fr="";for(let i=0;i<18;i++){const x=c+bw*.55+rf()*70,y=bot+fh-2-rf()*16+((x-c-bw*.55-35)**2)/180,w=3+rf()*7;fr+=`<path d="M${x.toFixed(1)},${y.toFixed(1)} l${w.toFixed(1)},${(-1-rf()*3).toFixed(1)} l${(rf()*3).toFixed(1)},${(3+rf()*3).toFixed(1)} l${(-w).toFixed(1)},${(1+rf()*2).toFixed(1)} Z" fill="hsl(38 12% ${58+Math.round(rf()*14)}%)" opacity=".85"/>`}mouth+=`<g opacity="${n?1:.0}">${fr}</g>`}}
 else{const nw=mw*.62,nt=top-58,y1=top+(by-top)*.16,yn=nt+24;
  for(const sd of [-1,1]){const x1=edge(sd,y1);behind+=`<path d="M${(x1-sd*7).toFixed(1)},${y1.toFixed(1)} C${(x1+sd*30).toFixed(1)},${(y1-18).toFixed(1)} ${(c+sd*(nw+36)).toFixed(1)},${(yn-14).toFixed(1)} ${(c+sd*(nw-5)).toFixed(1)},${yn.toFixed(1)}" fill="none" stroke="${dark}" stroke-width="7" stroke-linecap="round"/>`}
  mouth=`<path d="M${c-mw-1},${top+8} L${c-mw},${top+2} C${c-nw},${top-14} ${c-nw},${nt+20} ${c-nw},${nt+8} L${c+nw},${nt+8} C${c+nw},${nt+20} ${c+nw},${top-14} ${c+mw},${top+2} L${c+mw+1},${top+8} Z" fill="url(#${u}b)"/>
  <path d="M${c-nw-12},${nt} Q${c},${nt-6} ${c+nw+12},${nt} L${c+nw+8},${nt+10} Q${c},${nt+14} ${c-nw-8},${nt+10} Z" fill="url(#${u}l)"/>`}
 const rc=mul(P.sd+13),cand=(P.ty===2||P.ty===5?[]:[[c-mw-2,top+aT-2],[c+mw+2,top-aT-2]]).concat([[c-fw-1,bot+fh],[c+fw+1,bot+fh]]);let chips="";
 for(let i=0;i<2+Math.floor(rc()*2);i++){const q=cand[Math.floor(rc()*cand.length)],z=2.5+rc()*4;chips+=`<path d="M${(q[0]-z).toFixed(1)},${q[1].toFixed(1)} L${(q[0]+rc()*z).toFixed(1)},${(q[1]-z*(.4+rc())).toFixed(1)} L${(q[0]+z).toFixed(1)},${(q[1]+rc()*z*.6).toFixed(1)} L${q[0].toFixed(1)},${(q[1]+z*(.5+rc())).toFixed(1)} Z" fill="#000"/>`}
 const shape=`<defs>
 <clipPath id="${u}c"><path d="${body}"/></clipPath>
 <radialGradient id="${u}b" cx=".36" cy=".38" r=".78"><stop offset="0" stop-color="${lite}"/><stop offset=".55" stop-color="${clay}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
 <radialGradient id="${u}l" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${lite}"/><stop offset=".6" stop-color="${clay}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
 <radialGradient id="${u}s" cx=".32" cy=".34" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
 <linearGradient id="${u}x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".12" stop-color="#fff" stop-opacity=".1"/><stop offset=".32" stop-color="#fff" stop-opacity=".06"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset=".88" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
 <linearGradient id="${u}e" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".38"/></linearGradient>
 <mask id="${u}k" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="520"><rect width="400" height="520" fill="#fff"/>${chips}</mask>
 <filter id="${u}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${P.sd%997}"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .18  0 0 0 0 .12  0 0 0 -1.6 1.05"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="${u}m" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="${(P.sd>>3)%997}"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .15  0 0 0 1.4 -.55"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="${u}a" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.5"/></filter>
 <filter id="${u}f" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="2" seed="${P.sd%983}"/><feDisplacementMap in="SourceGraphic" scale="5"/><feGaussianBlur stdDeviation=".7"/></filter>
 <filter id="${u}w" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="${P.sd%977}" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="3" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feTurbulence type="fractalNoise" baseFrequency=".03 .06" numOctaves="4" seed="${(P.sd>>5)%971}"/><feColorMatrix values="0 0 0 0 .8  0 0 0 0 .78  0 0 0 0 .72  0 0 0 1.5 -.9"/><feComposite in2="d" operator="in" result="bl"/>
  <feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="4" seed="${(P.sd>>7)%967}"/><feColorMatrix values="0 0 0 0 .16  0 0 0 0 .12  0 0 0 0 .08  0 0 0 1.2 -.56"/><feComposite in2="d" operator="in" result="st"/>
  <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="1" seed="${(P.sd>>9)%953}"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .06  0 0 0 4 -2.7"/><feComposite in2="d" operator="in" result="pt"/>
  <feMerge><feMergeNode in="d"/><feMergeNode in="st"/><feMergeNode in="bl"/><feMergeNode in="pt"/></feMerge></filter>
 <filter id="${u}s3" x="-5%" y="-50%" width="110%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".4" numOctaves="1" seed="${P.sd%911}"/><feDisplacementMap in="SourceGraphic" scale=".7"/><feGaussianBlur stdDeviation=".15"/></filter>
 <filter id="${u}s2" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".15"/><feGaussianBlur stdDeviation=".5"/></filter>
 <filter id="${u}g" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="${u}p" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="${P.sd%991}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14"/><feGaussianBlur stdDeviation="2.5"/></filter>
 </defs>
 <ellipse cx="${c+14}" cy="${fb+4}" rx="${bw*.95}" ry="9" fill="#000" opacity=".28" filter="url(#${u}g)"/>
 <g mask="url(#${u}k)"><g filter="url(#${u}w)">${behind}${foot}
 <path d="${body}" fill="url(#${u}b)"/>
 <g clip-path="url(#${u}c)">${ashL}${band}${rings}${extra}<path d="${body}" fill="url(#${u}s)"/>
 <rect x="${c-bw}" y="${top-10}" width="${2*bw}" height="${bot-top+20}" fill="#000" filter="url(#${u}m)" opacity=".5"/>
 <rect x="${c-bw}" y="${top-10}" width="${2*bw}" height="${bot-top+20}" fill="#000" filter="url(#${u}t)" opacity=".35"/><rect x="${c-bw-6}" y="${top-10}" width="${2*bw+12}" height="${bot-top+20}" fill="url(#${u}e)"/><rect x="${c-bl}" y="${top-10}" width="${bl+br}" height="${bot-top+20}" fill="url(#${u}x)"/></g>
 ${mouth}</g></g>`;
 if(o.bare)return shape;
 return `${o.forFile?`<rect width="400" height="640" fill="#ffffff"/>`:""}${shape}
 ${(()=>{const t="Traces of data from "+(o.name||"unknown"),fs=Math.min(22,370/(t.length*.48));return `<text x="200" y="524" text-anchor="middle" font-family="${serif}" font-size="${fs.toFixed(1)}" fill="${ink}">${esc(t)}</text>`})()}
 <text x="200" y="552" text-anchor="middle" font-family="${serif}" font-size="16" font-style="italic" fill="${ink}" opacity=".7">${esc(n===t?"wholly laid to rest":`${n} of ${t} traces removed`)}</text>
 ${o.dates?`<text x="200" y="580" text-anchor="middle" font-family="${serif}" font-size="13" fill="${ink}" opacity=".55">${esc(o.dates)}</text>`:""}
 <text x="200" y="614" text-anchor="middle" font-family="${serif}" font-size="12" letter-spacing="2" fill="${ink}" opacity=".45">LAST RITES</text>`}
function myUrn(forFile){const gone=ALL.filter(x=>(S.items[x.id]||{}).s==="gone").sort((a,b)=>((S.items[a.id].d||"")<(S.items[b.id].d||"")?-1:1));const n=gone.length;
 return urnSVG(urnParams(S.profile.name,urnSeed()),n,ALL.length,{forFile,name:(S.profile.name||"").trim(),dates:n?fmt(S.items[gone[0].id].d)+" to "+fmt(S.items[gone[n-1].id].d):""})}
function renderUrn(){
 const n=ALL.filter(x=>(S.items[x.id]||{}).s==="gone").length;
 $("urn-svg").innerHTML=myUrn(false);
 $("urn-stat").textContent=n+" of "+ALL.length;
 $("urn-title").textContent=n===ALL.length?"Your urn is full":n?"Ashes to ashes":"Your urn is empty";
 $("urn-msg").textContent=(S.profile.name?"":"Add your name on the You page to shape your own urn. ")+(n===ALL.length?"Every trace on the register is erased. Your data body is ash.":n?(ALL.length-n)+" traces still hold a piece of your data body.":"Nothing has been erased yet. Remove yourself from a source and its ashes land here.");

}
function urnPNG(w,hgt){return new Promise((res,rej)=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 640" width="${w}" height="${hgt}">${myUrn(true)}</svg>`;
 const img=new Image();img.onload=()=>{const cv=document.createElement("canvas");cv.width=w;cv.height=hgt;cv.getContext("2d").drawImage(img,0,0,w,hgt);res(cv)};img.onerror=rej;
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)})}
$("dl-urn").addEventListener("click",async()=>{try{const cv=await urnPNG(1200,1920);cv.toBlob(async b=>{try{await dl.save({filename:"last-rites-urn.png",data:b});toast("Urn saved")}catch(e){if(e&&e.code!=="declined")toast("Couldn't save the image")}},"image/png")}catch(e){toast("Couldn't draw the image")}});

/* the gallery: shape and month only. No ash, no counts: nobody's progress is shown or shared */
const MON=at=>{const m=/^(\d{4})-(\d{2})$/.exec(at||"");return m?new Date(+m[1],+m[2]-1,1).toLocaleDateString(undefined,{month:"long",year:"numeric"}):""};
function galDraw(rows){let myId=null;try{myId=(JSON.parse(localStorage.getItem(GK)||"null")||{}).id}catch(e){}const mine=!!myId&&rows.some(d=>d.id===myId);
 $("gal-put").hidden=false;$("gal-del").hidden=!mine;$("gal-put").textContent=mine?"Update my urn in the gallery":"Place my urn in the gallery";
 $("gal").innerHTML=rows.length?rows.map(d=>{const when=MON(d.at),o={bare:true},svg=urnSVG(cleanParams(d.p),0,1,o);
  return `<figure><svg viewBox="20 40 360 460" role="img" aria-label="An urn inscribed ${esc(o.ep||"")}${when?", placed "+esc(when):""}">${svg}</svg><figcaption><span class="ep">${esc(o.ep||"")}</span>${esc(when)}${d.id===myId?(when?" · ":"")+"yours":""}</figcaption></figure>`}).join(""):`<p class="mute">The gallery is empty so far. Yours could be the first urn.</p>`}
async function loadGallery(){if(!galOn())return;
 try{galDraw(await sb("gallery?select=id,p,at&order=at.desc,created.desc&limit=300"))}catch(e){}}
$("gal-put").addEventListener("click",async()=>{if(!galOn())return;const d=new Date();const o=galKey();
 try{const id=await rpc("place_urn",{secret:o.k,p:urnParams(S.profile.name,urnSeed()),at:d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")});
  o.id=id;galSet(o);toast("Your urn is in the gallery");loadGallery()}catch(e){toast("Couldn't place the urn")}});
$("gal-del").addEventListener("click",async()=>{try{await galRemove();toast("Your urn is out of the gallery");loadGallery()}catch(e){toast("Couldn't remove it")}});

/* last instructions as a printable PDF, made on this device */
function loadJsPDF(){return new Promise((res,rej)=>{if(window.jspdf)return res(window.jspdf);const s=document.createElement("script");s.src="lib/jspdf.umd.min.js";s.onload=()=>res(window.jspdf);s.onerror=rej;document.head.appendChild(s)})}
const asc=s=>String(s||"").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/…/g,"...");
$("dl-pdf").addEventListener("click",async()=>{
 const note=$("pdf-note"); note.textContent="Making your PDF…";
 try{const {jsPDF}=await loadJsPDF();const cv=await urnPNG(800,1280);const doc=new jsPDF({unit:"pt",format:"letter"});
  const W=612,H=792,M=60;let y=M;
  const P=S.plan,p=S.profile,name=asc(p.name||"");
  doc.setFont("times","normal");doc.setFontSize(28);doc.text("Spells for Coming Forth by Day",W/2,86,{align:"center"});
  doc.setFont("times","italic");doc.setFontSize(15);doc.text("Last instructions for my data body",W/2,112,{align:"center"});doc.setFont("times","normal");
  doc.addImage(cv.toDataURL("image/png"),"PNG",(W-300)/2,130,300,480);
  let cy=636;const ep=qv("epitaph");if(ep){doc.setFont("times","italic");doc.setFontSize(13);for(const ln of doc.splitTextToSize(asc(ep),W-2*M-40).slice(0,3)){doc.text(ln,W/2,cy,{align:"center"});cy+=17}doc.setFont("times","normal")}
  cy=Math.max(cy+8,684);doc.setFontSize(12);doc.text(asc("Written "+fmt(today())),W/2,cy,{align:"center"});
  const bl="____________________";[["To be opened by: ",qv("exec")],["To be read by: ",qv("backup")],["To be shared with: ",""]].forEach(([k,v],i)=>doc.text(asc(k+((v||"").trim()||bl)),W/2,cy+17+i*15,{align:"center"}));
  const dy=Math.max(752,cy+60);doc.setFontSize(9);doc.splitTextToSize("This is not a power of attorney, which ends at death. Name this document in your will so that your executor, as your data steward, can carry it out.",W-2*M).forEach((ln,i)=>doc.text(ln,W/2,dy+i*11,{align:"center"}));
  doc.addPage();y=M;
  const head=t=>{if(y>H-M-60){doc.addPage();y=M}y+=10;doc.setFont("times","bold");doc.setFontSize(15);doc.text(asc(t),M,y);y+=20};
  const para=(t,sz)=>{doc.setFont("times","normal");doc.setFontSize(sz||12);for(const ln of doc.splitTextToSize(asc(t),W-2*M)){if(y>H-M){doc.addPage();y=M}doc.text(ln,M,y);y+=(sz||12)*1.35}};
  head("Who I am");para(name||"Name: ____________________");para("Date: "+fmt(today()));
  const qa=(q,a)=>{doc.setFont("times","italic");doc.setFontSize(11);for(const ln of doc.splitTextToSize(asc(q),W-2*M)){if(y>H-M){doc.addPage();y=M}doc.text(ln,M,y);y+=14}para(a||"____________________");y+=6};
  QS.forEach(g=>{head(g.g);g.items.forEach(it=>{if(it.id==="lastpost"&&qv("last")==="none")return;if(it.id==="devnote"&&!qv("devnote")&&qv("devices")!=="other")return;qa(it.q,qans(it));if(it.id==="pw")para("This document holds no passwords.",10)})});
  head("Account legacy settings already set up");const done=G.filter((g,i)=>P["g"+i]).map(g=>g[0]);(done.length?done:["Nothing yet"]).forEach(d=>para("-  "+d));
  head("Account by account");const ws=wishes();(ws.length?ws.map(r=>`${r.x.n}: ${WV[r.v]}${r.note?" ("+r.note+")":""}`):["No choices made"]).forEach(d=>para("-  "+d));
  if(P.wish){head("Anything else");para(P.wish)}
  const brk=B.filter(x=>["found","sent","gone"].includes((S.items[x.id]||{}).s)).map(x=>x.n);
  head("Data brokers that held my information");para(brk.length?brk.join(", "):"None recorded");
  head("Steps for my data steward");STEPS.forEach((s,i)=>para(`${i+1}.  ${s}`));
  head("Signed");y+=16;para("Signature  ________________________________    Date  ______________");y+=10;para("Witness     ________________________________    Date  ______________");
  y+=6;para("This is not a will. To give it legal weight, refer to it in your will. In most US states, a will can grant an executor access to digital accounts under the Revised Uniform Fiduciary Access to Digital Assets Act.",10);
  doc.addPage();y=M;head("Estate deletion letter");
  $("l-law").value="estate";$("l-dec").value=p.name||"";$("l-co").value="";para(letter().replace("To: [Company] privacy team","To: ____________________ privacy team"),11);renderLetter();
  const blob=doc.output("blob");
  await dl.save({filename:"spells-for-coming-forth-by-day-"+(asc(p.name).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"data-body")+".pdf",data:blob});
  note.textContent="Saved. Print it, sign it, and keep it with your will.";
 }catch(e){note.textContent=e&&e.code==="declined"?"":"Couldn't make the PDF. Check your connection and try again."}
});

{const tt=$("totop");const chk=()=>{const on=scrollY>600;tt.classList.toggle("on",on);tt.tabIndex=on?0:-1};addEventListener("scroll",chk,{passive:true});chk();
 tt.addEventListener("click",()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))}

$("keep-sel").addEventListener("change",e=>setKeep(e.target.value));
$("consent-sheet").addEventListener("click",e=>{const b=e.target.closest("[data-keep]");if(!b)return;setKeep(b.dataset.keep);$("consent-sheet").hidden=true});
if(!KEEP){$("consent-sheet").hidden=false}
$("cs-more").addEventListener("click",()=>{$("consent-sheet").hidden=true});
keepNote();

renderAll();route();

$("dl-urn").hidden=false;
loadGallery();
}
/* ?edit in the address loads the text editor (edit.js); visitors never get it */
if(/[?&]edit\b/.test(location.search)){const s=document.createElement("script");s.src="edit.js";document.body.appendChild(s)}
