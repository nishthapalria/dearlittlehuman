{
const D = window.DLH_DATA;
const INTRO = {"1": {"t": "a letter for you", "b": ["Psst. You!", "Yes, you, holding this page.", "Have you ever wondered what your brain says when you lose your pencil? Or what your tummy thinks when you say \"I am not hungry\" and then smell pizza?", "Well, we have been talking about you. A LOT.", "And some of us have things to say.", "Welcome. You are about to meet us."], "c": ["Love, all of us"], "q": "GRRRBLE. Sorry. That was me. – Tummy"}, "2": {"t": "we are back!", "b": ["It is us again.", "You have met your tummy, your brain, your feet and even the whole universe. But there are some of us you cannot see.", "We live on the inside. We make your cheeks go hot, your eyes go wet and your heart go thump.", "We are your feelings. Every single one of us is allowed. Even the loud ones. Especially the loud ones.", "So come and meet us. We promise to be honest."], "c": ["Love, all of us (on the inside)"], "q": "Brain here. I tried to keep them organized. It did not work."}, "3": {"t": "step outside!", "b": ["Here we are again.", "You have met the things in your body, and the feelings inside you. Now it is time to look around.", "The world around you is full of voices too. The screen in your hand. The tree in the playground. The clock on the wall. The planet under your feet.", "They have been waiting a long time to talk to you.", "Ready?"], "c": ["Love, everything around you"], "q": "Tummy here. Is there a snack in part three? Asking for me."}, "5": {"t": "a secret meeting", "b": ["It is Brain. I have noticed something strange.", "Tummy has been whispering to Feet. Clock keeps checking the time. Mirror has been practicing a speech. And the Universe asked me to keep a secret, which is very hard for a brain.", "I think… everybody is planning something. For you.", "I am not supposed to say anything else. So I will just say this: turn the page slowly."], "c": ["Love, a very excited brain,", "Brain"], "q": "Tummy: Shhh! Brain, you are ruining it!"}};
const introCard = n => { const i = INTRO[n]; return `<div class="card letter" style="max-width:780px;margin:34px 0 0"><span class="tag">${esc(i.t)}</span><span class="dear">Dear Little Human,</span>${i.b.map(x=>`<p>${esc(x)}</p>`).join('')}<div class="sign">${i.c.map(esc).join('<br>')}</div><div class="sticky">${esc(i.q)}</div></div>`; };
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg = (s, w, h, label='') => `<svg width="${w}" height="${h}" viewBox="0 0 200 168" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${s}</svg>`;
const ALL = {}; D.parts.forEach(p => p.chars.forEach(c => ALL[c.key] = c));
ALL.Heart = {key:'Heart',label:'Heart',bg:'#FFE5EC',hc:'#1A1A1A',svg:D.heart};
const face = (k, w=56, h=47) => { const c = ALL[k]; return c ? `<span class="face" style="background:${c.bg}">${svg(c.svg,w,h)}</span>` : ''; };
const allKeys = Object.keys(ALL);
const store = { get(k){try{return sessionStorage.getItem('dlh:'+k)}catch{return null}}, set(k,v){try{sessionStorage.setItem('dlh:'+k,v)}catch{}} };
const state = { age: store.get('age') ? +store.get('age') : null, gate: {} };

const CSS = `<style>
.hero{background:var(--sage);border-bottom:3px solid var(--ink)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px;align-items:center;padding-top:44px;padding-bottom:52px}
.hero h1{font-size:clamp(52px,8vw,92px)}
.hero p{font-size:21px;max-width:560px}
.collage{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.collage .face{justify-content:center;transform:rotate(var(--r))}
.collage .face svg{width:100%;height:auto}
@media(max-width:820px){.hero .wrap{grid-template-columns:minmax(0,1fr)}}
section.band{padding:56px 0;border-bottom:3px solid var(--ink)}
section.band h2{font-size:clamp(40px,6vw,58px);margin-bottom:10px}
.lead{font-size:20px;max-width:760px;margin:0 0 22px}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}
.fact b{font-family:var(--hand);font-weight:400;font-size:46px;display:block;line-height:1;color:var(--red)}
.fact small{display:block;margin-top:8px;font-size:15px}
.steps{display:flex;flex-direction:column;gap:8px}
.step{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:center;background:var(--paper);border:3px solid var(--ink);border-radius:10px;padding:10px 14px}
.step b{font-family:var(--hand);font-weight:400;font-size:22px}
.partcard{display:flex;flex-direction:column;gap:10px;text-decoration:none;color:var(--ink);border:3px solid var(--ink);border-radius:6px 22px 10px 26px/24px 8px 22px 10px;padding:18px 20px}
.partcard h3{font-size:34px}
.partcard .faces{display:flex;gap:6px;flex-wrap:wrap}
details{border:3px solid var(--ink);border-radius:10px;background:var(--paper);padding:12px 16px;margin-bottom:10px}
summary{font-family:var(--hand);font-size:24px;cursor:pointer}
.src{font-size:15px}
.pagehead{border-bottom:3px solid var(--ink)}
.pagehead .wrap{padding-top:34px;padding-bottom:30px}
.pagehead h1{font-size:clamp(48px,8vw,80px)}
.crumb{font-size:17px;margin-bottom:6px;display:inline-block}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;padding:34px 0 56px}
.tile{display:flex;flex-direction:column;align-items:center;gap:4px;border:3px solid var(--ink);border-radius:6px 16px 8px 14px/14px 6px 16px 8px;padding:12px 6px 10px;text-decoration:none}
.tile svg{width:110px;height:92px}
.tile span{font-family:var(--hand);font-size:24px;line-height:1.05;text-align:center}
.charpage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:28px;padding:34px 0 60px;align-items:start}
@media(max-width:860px){.charpage{grid-template-columns:minmax(0,1fr)}}
.rows{display:grid;grid-template-columns:118px minmax(0,1fr);gap:6px 12px;font-size:18px;line-height:1.3}
.rows .k{font-family:var(--hand);font-size:22px;color:var(--red)}
.letter p{margin:0 0 12px;font-size:19px;line-height:1.5}
.letter p b{font-family:var(--hand);font-weight:400;font-size:23px;color:var(--red)}
.dear{font-family:var(--hand);font-size:34px;display:block;margin:10px 0 8px}
.sign{font-family:var(--hand);font-size:27px;line-height:1.15}
.sticky{background:#F7A8C8;border:3px solid var(--ink);border-radius:16px 16px 16px 4px;padding:8px 14px;transform:rotate(-2deg);margin:14px 0 0 auto;max-width:420px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.chip{min-height:44px;padding:4px 14px;border:3px solid var(--ink);border-radius:4px 12px 6px 10px;background:var(--paper);font-size:18px}
.chip[aria-pressed=true]{background:var(--yellow)}
.bubble{background:var(--paper);border:3px solid var(--ink);border-radius:18px 18px 18px 4px;padding:10px 14px}
.bubble b{font-family:var(--hand);font-weight:400;font-size:21px;color:var(--red)}
.pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:50px}
.gate{max-width:640px;margin:40px auto 70px}
.gate select{font:inherit;font-size:20px;min-height:48px;padding:4px 10px;border:3px solid var(--ink);border-radius:8px;background:#fff}
.note{background:#FFF6DA;border:3px dashed var(--ink);border-radius:12px;padding:14px 18px}
.list4{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;padding:30px 0 56px}
.l4{display:flex;flex-direction:column;gap:6px;text-decoration:none;border:3px solid var(--ink);border-radius:6px 16px 8px 14px/14px 6px 16px 8px;padding:14px 16px}
.l4 b{font-family:var(--hand);font-weight:400;font-size:26px;line-height:1.05}
.pill{align-self:flex-start;background:var(--ink);color:var(--paper);border-radius:999px;padding:1px 12px;font-size:14px}
.ps{background:#FFF6DA}
</style>`;

function home(){
  const rot=[-3,2,-1,3,-2,1,-3,2,1,-2,3,-1];
  const pick=['Tummy','Brain','Nerves','Fear','Butterflies','Friendship','Mirror','Universe','Heart','Anger','Tree','Tears'];
  const parts=[...D.parts.map(p=>({n:p.n,name:p.name,blurb:p.blurb,bg:p.bg,keys:p.chars.slice(0,5).map(c=>c.key)})),
    {n:4,name:'letters from the heart',blurb:'Heart writes about the hard days: a new school, being left out, losing, missing someone. Nerves adds one small thing to try. For ages 9 and older.',bg:'#FFE5EC',keys:['Heart','Nerves']},
    {n:5,name:'thank you, little human',blurb:'The finale. Everyone comes back to say thank you, and that every child is never, ever ordinary.',bg:'#FFD23F',keys:['Brain','Tummy','FutureYou','Universe']}];
  return `${CSS}
<section class="hero"><div class="wrap">
 <div>
  <div style="font-family:var(--hand);font-size:28px">psst, little human!</div>
  <h1>for kids <span style="white-space:nowrap">[age 7 to 11]</span></h1>
  <p>Letters for kids from the things that make them who they are: their tummy, their brain, their feelings and the whole wide universe.</p>
  <p style="font-family:var(--hand);font-size:26px;margin:0 0 20px">Where everything has a voice, everyone has a story, and ordinary things are never quite ordinary.</p>
  <div style="display:flex;gap:16px;flex-wrap:wrap"><a class="btn y" href="#letters">Read the letters</a></div>
 </div>
 <div class="collage" aria-label="Some of the 33 characters">${pick.map((k,i)=>`<span class="face" style="--r:${rot[i]}deg;background:${ALL[k].bg}">${svg(ALL[k].svg,120,100,ALL[k].label)}</span>`).join('')}</div>
</div></section>

<section class="band" id="letters" style="background:var(--paper)"><div class="wrap">
 <h2>read the letters</h2>
 <p class="lead">Five parts, 33 characters, and a whole lot of letters.</p>
 <div class="grid2">${parts.map(p=>`<a class="partcard" href="#part-${p.n}" style="background:${p.bg}"><span style="font-size:17px">part ${p.n}</span><h3>${esc(p.name)}</h3><span>${esc(p.blurb)}</span><span class="faces">${p.keys.map(k=>face(k,46,39)).join('')}</span></a>`).join('')}</div>
</div></section>

<section class="band" id="grownups" style="background:#B7A6D9"><div class="wrap">
 <h2>for grown-ups</h2>
 <div class="grid2">
  <div class="card"><span class="tag">what dear little human does</span><ul style="margin:14px 0 0;padding-left:20px"><li>Gives children words for what they feel, through funny, honest letters.</li><li>Teaches small, practical skills: slow breathing, cooling down, asking to join in, saying sorry.</li><li>Invites them to answer a question and try a little challenge along the way.</li></ul></div>
  <div class="card"><span class="tag" style="background:#9CD3E8">what it is not</span><p style="margin:14px 0 0">Dear Little Human is a creative writing and feelings club. It is not therapy, counseling or a diagnosis. If you are worried about your child, please talk to your pediatrician or school counselor.</p></div>
 </div>
</div></section>`;
}

function partPage(n){
  if(n===4) return part4();
  if(n===5) return part5();
  const p=D.parts[n-1];
  return `${CSS}<section class="pagehead" style="background:${p.bg}"><div class="wrap"><a class="crumb" href="#letters">← all letters</a><div style="font-family:var(--hand);font-size:26px">part ${n}</div><h1>${esc(p.name)}</h1><p class="lead" style="margin:8px 0 0">${esc(p.blurb)} Tap someone to read their letter.</p></div></section>
<div class="wrap">${introCard(n)}<div class="tiles">${p.chars.map(c=>`<a class="tile" href="#c-${c.key}" style="background:${c.bg};color:${c.hc}">${svg(c.svg,110,92)}<span>${esc(c.label)}</span></a>`).join('')}</div></div>`;
}

function charPage(key){
  let part, idx; D.parts.forEach(p=>p.chars.forEach((c,i)=>{if(c.key===key){part=p;idx=i}}));
  if(!part) return home();
  const c=part.chars[idx], prev=part.chars[idx-1], next=part.chars[idx+1];
  return `${CSS}<div style="background:${c.bg}"><div class="wrap">
<div style="padding-top:26px;color:${c.hc}"><a class="crumb" href="#part-${part.n}" style="color:${c.hc}">← part ${part.n}: ${esc(part.name)}</a><div style="font-family:var(--hand);font-size:26px">psst, meet</div><h1 style="font-size:clamp(52px,9vw,88px)">${esc(c.title)}</h1></div>
<div class="charpage">
 <div style="display:flex;flex-direction:column;gap:18px">
  <div class="card"><span class="tag">meet me</span><div style="text-align:center;margin:8px 0">${svg(c.svg,220,185,c.label)}</div><div class="rows">${c.rows.map(([k,v])=>`<span class="k">${esc(k)}</span><span>${esc(v)}</span>`).join('')}</div></div>
  <div class="card"><span class="tag">your turn!</span><p style="font-size:20px;margin:12px 0 0">${esc(c.q)}</p><div class="chips" data-chips="${c.key}">${c.ans.map((a,i)=>`<button class="chip" aria-pressed="false" data-i="${i}">${esc(a)}</button>`).join('')}</div>
   <p style="margin:14px 0 6px"><span class="tag" style="background:#9CD3E8;font-size:19px">a little challenge</span></p><p style="margin:6px 0 0">${esc(c.ch)}</p></div>
  <div class="bubble"><b>${esc(c.tcameo[0])} pops in:</b> ${esc(c.tcameo[1])}</div>
 </div>
 <div class="card letter"><span class="tag" style="display:block;width:max-content;max-width:100%">my side of the story</span><span class="dear">Dear Little Human,</span>${c.letter.map(l=>`<p>${esc(l)}</p>`).join('')}<div class="sign">${esc(c.sign[0])}<br>${esc(c.sign[1])}</div><div class="sticky">${esc(c.scameo[0])} here. ${esc(c.scameo[1])}</div></div>
</div>
<div class="pn">${prev?`<a class="btn" href="#c-${prev.key}">← ${esc(prev.label)}</a>`:`<span></span>`}${next?`<a class="btn y" href="#c-${next.key}">${esc(next.label)} →</a>`:`<a class="btn y" href="#part-${part.n+1}">Next: part ${part.n+1} →</a>`}</div>
</div></div>`;
}

function part4(){
  const head=`${CSS}<section class="pagehead" style="background:#FFE5EC"><div class="wrap"><a class="crumb" href="#letters">← all letters</a><div style="font-family:var(--hand);font-size:26px">part 4</div><h1>letters from the heart</h1><p class="lead" style="margin:8px 0 0">Twelve letters about the hard days, from Heart, with a P.S. from Nerves.</p></div></section>`;
  if(state.age===null) return head+`<div class="wrap"><div class="card gate"><span class="tag">before you start</span><p style="font-size:20px">Part 4 talks about harder things, like being teased, missing someone, or a pet dying. It is for readers <b>9 and older</b>.</p><label for="age" style="display:block;margin:10px 0 6px">How old are you?</label><div style="display:flex;gap:12px;flex-wrap:wrap"><select id="age"><option value="">Choose your age</option>${Array.from({length:14},(_,i)=>i+5).map(a=>`<option value="${a}">${a}</option>`).join('')}<option value="19">19 or older</option></select><button class="btn y" id="ageGo">Continue</button></div><p id="ageMsg" role="alert" style="margin:10px 0 0"></p></div></div>`;
  if(state.age<9) return head+`<div class="wrap"><div class="card gate"><span class="tag">not yet!</span><p style="font-size:20px">Part 4 is for readers 9 and older. Heart is saving these letters for when you are a little bigger.</p><p>Until then, there are lots of other characters waiting to meet you.</p><div style="display:flex;gap:14px;flex-wrap:wrap"><a class="btn y" href="#part-5">Go to part 5</a><a class="btn" href="#letters">All letters</a></div></div></div>`;
  return head+`<div class="wrap">
<div class="charpage" style="padding-bottom:10px"><div class="card"><span class="tag">meet me</span><div style="text-align:center;margin:8px 0">${svg(D.heart,200,168,'Heart')}</div><div class="rows"><span class="k">name</span><span>Heart</span><span class="k">sounds</span><span>Thump-thump. Thump-thump.</span><span class="k">personality</span><span>Warm, brave, feels absolutely everything.</span><span class="k">I look after</span><span>love, feelings, and keeping you going.</span><span class="k">love</span><span>hugs, kind words, running and laughing.</span><span class="k">hate</span><span>being told to "toughen up."</span></div></div>
<div class="card letter"><span class="dear">Dear Little Human,</span><p>I have been beating inside you since before you were born. Day and night. I never take a break.</p><p>So I feel everything with you. The happy days, when I skip and dance. And the hard days, when I go heavy, or tight, or very, very fast.</p><p>Nobody really talks about the hard days. So I decided to write to you about them, one letter at a time.</p><p>My friend Nerves will add a P.S. to each one, with something small you can try. We make a good team.</p><div class="sign">Love, thump-thump,<br>Your Heart</div></div></div>
<div class="list4">${D.letters4.map((l,i)=>`<a class="l4" href="#l4-${i+1}" style="background:${l.bg}"><span style="font-size:15px">letter ${i+1} of 12</span><b>${esc(l.t)}</b>${(i===10||i===11)?'<span class="pill">read with a grown-up</span>':l.s?'<span class="pill">gentle topic</span>':''}</a>`).join('')}</div>
<div class="note" style="margin-bottom:56px"><b>For grown-ups:</b> these letters can bring up real feelings. If your child shares something that worries you, stay calm, listen, and thank them for telling you. You can also talk to their school counselor or pediatrician.</div></div>`;
}

function letter4(n){
  if(state.age===null||state.age<9) return part4();
  const l=D.letters4[n-1]; if(!l) return part4();
  const gentle=(n===11||n===12);
  const g=state.gate[n];
  const head=`${CSS}<div style="background:${l.bg}"><div class="wrap"><div style="padding-top:26px"><a class="crumb" href="#part-4">← part 4: letters from the heart</a><div style="font-family:var(--hand);font-size:24px">letter ${n} of 12 · from your heart</div><h1 style="font-size:clamp(42px,7vw,70px)">${esc(l.t)}</h1></div>`;
  if(gentle && !(g&&g.ok)){
    return head+`<div class="card gate" style="margin-top:24px"><span class="tag">before you read</span><p style="font-size:19px">This letter is about something that can be hard to read about. Please answer two questions first.</p>
<fieldset style="border:0;padding:0;margin:14px 0"><legend style="font-size:19px;margin-bottom:6px">1. Have you gone through something like this recently?</legend><div class="chips"><button class="chip" aria-pressed="false" data-q="recent" data-v="yes">Yes</button><button class="chip" aria-pressed="false" data-q="recent" data-v="no">No</button></div></fieldset>
<fieldset style="border:0;padding:0;margin:14px 0"><legend style="font-size:19px;margin-bottom:6px">2. Is a parent or another grown-up you trust with you right now?</legend><div class="chips"><button class="chip" aria-pressed="false" data-q="adult" data-v="yes">Yes, they are here</button><button class="chip" aria-pressed="false" data-q="adult" data-v="no">No</button></div></fieldset>
<button class="btn y" id="gateGo">Open the letter</button><p id="gateMsg" role="alert" style="margin:12px 0 0"></p></div><div style="height:56px"></div></div></div>`;
  }
  const parentNote = gentle && g && g.recent==='yes' ? `<div class="note" style="margin-top:22px"><b>A note for the grown-up reading with your child:</b> thank you for being here. Read the letter together, slowly, and pause whenever your child wants to. There is no right way to feel, and you do not need perfect answers; listening is enough. If your child seems stuck in sadness or worry for a long time, their pediatrician or school counselor can help. If anyone is in danger, call 911. For a mental health crisis, you can call or text 988, the Suicide and Crisis Lifeline, any time.</div>` : '';
  return head+parentNote+`<div class="charpage">
 <div class="card letter"><span class="dear">Dear Little Human,</span>${l.letter.map(x=>`<p>${esc(x)}</p>`).join('')}<div class="sign">Love, always,<br>Your Heart</div></div>
 <div style="display:flex;flex-direction:column;gap:18px">
  <div class="card ps"><div style="display:flex;gap:12px;align-items:center;margin-bottom:8px">${face('Nerves',58,49)}<span class="tag" style="background:#9CD3E8">P.S. from Nerves</span></div><p style="margin:0;font-size:19px">${esc(l.ps)}</p></div>
  <div class="card"><span class="tag">your turn!</span><p style="font-size:20px;margin:12px 0 0">${esc(l.q)}</p><div class="chips">${l.o.map((a,i)=>`<button class="chip" aria-pressed="false" data-i="${i}">${esc(a)}</button>`).join('')}</div><p style="margin:14px 0 6px"><span class="tag" style="background:#9CD3E8;font-size:19px">a little challenge</span></p><p style="margin:6px 0 0">${esc(l.ch)}</p></div>
  <div class="bubble"><b>${esc(l.cm[0])} adds:</b> ${esc(l.cm[1])}</div>
 </div></div>
<div class="pn">${n>1?`<a class="btn" href="#l4-${n-1}">← letter ${n-1}</a>`:'<span></span>'}${n<12?`<a class="btn y" href="#l4-${n+1}">letter ${n+1} →</a>`:`<a class="btn y" href="#part-5">Next: part 5 →</a>`}</div></div></div>`;
}

function part5(){
  return `${CSS}<section class="pagehead" style="background:#FFD23F"><div class="wrap"><a class="crumb" href="#letters">← all letters</a><div style="font-family:var(--hand);font-size:26px">part 5</div><h1>thank you, little human</h1><p class="lead" style="margin:8px 0 0">The finale. Everyone you have met is back, and they have something to say.</p></div></section>
<div class="wrap">${introCard(5)}<div class="list4">${D.letters5.map((l,i)=>`<a class="l4" href="#l5-${i+1}" style="background:${l.bg};${l.bg==='#2B2D5C'?'color:#FFFCF3':''}"><span style="font-size:15px">thank-you letter ${i+1} of 8</span><b>${esc(l.title)}</b><span style="display:flex;gap:6px">${l.keys.map(k=>face(k,40,34)).join('')}</span></a>`).join('')}
<a class="l4" href="#l5-all" style="background:var(--sage)"><span style="font-size:15px">the big one</span><b>from all 33 of us</b></a></div></div>`;
}

function letter5(n){
  if(n==='all'){
    return `${CSS}<div style="background:#FFD23F"><div class="wrap" style="padding-bottom:56px"><div style="padding-top:26px"><a class="crumb" href="#part-5">← part 5</a><div style="font-family:var(--hand);font-size:24px">all together now</div><h1 style="font-size:clamp(46px,8vw,78px)">from all 33 of us</h1></div>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin:20px 0">${allKeys.map(k=>face(k,52,44)).join('')}</div>
<div class="card letter" style="max-width:760px"><span class="dear">Dear Little Human,</span><p>We are all here. Every single one of us. From your tummy to the stars.</p><p>We just wanted to say: thank you for being with us.</p><p>Thank you for listening, for trying, for feeling, for asking, and for being kind.</p><p>We love you. Not because you are perfect. Because you are you.</p><div class="sign">Love, all of us</div></div>
<div class="card letter" style="max-width:760px;margin-top:22px"><span class="tag">this is not goodbye</span><p style="margin-top:14px">Here is the best secret of all: we are not really going anywhere. Tummy will still growl before lunch. Clock will still tick. Mirror will still shine when you smile. Heart will keep beating, day and night, and the Universe will be there every time you look up.</p><p>We live in you, and all around you. Whenever you need us, just stop for a moment, and listen.</p><p>And remember: everything has a voice. Everyone has a story. And you, little human, are never, ever ordinary.</p><div class="sign">Love, always and forever,<br>all of us</div></div></div></div>`;
  }
  const l=D.letters5[n-1]; if(!l) return part5();
  const dark=l.bg==='#2B2D5C';
  return `${CSS}<div style="background:${l.bg}"><div class="wrap"><div style="padding-top:26px;${dark?'color:#FFFCF3':''}"><a class="crumb" href="#part-5" style="${dark?'color:#FFFCF3':''}">← part 5: thank you, little human</a><div style="font-family:var(--hand);font-size:24px">thank-you letter ${n} of 8</div><h1 style="font-size:clamp(42px,7vw,70px)">${esc(l.title)}</h1><div style="display:flex;gap:8px;margin-top:12px">${l.keys.map(k=>face(k,64,54)).join('')}</div></div>
<div class="card letter" style="max-width:780px;margin:24px 0">${'<span class="dear">Dear Little Human,</span>'+l.letter.map(x=>`<p>${x}</p>`).join('')}<div class="sign">${esc(l.sign[0])}<br>${esc(l.sign[1])}</div></div>
<div class="card" style="max-width:780px"><span class="tag" style="background:#9CD3E8">write back</span><p style="font-size:20px;margin:12px 0 0">${esc(l.prompt)}</p><p style="margin:6px 0 0;font-size:16px">Grab a piece of paper, or tell a grown-up your answer.</p></div>
<div class="pn" style="padding-top:24px">${n>1?`<a class="btn" href="#l5-${n-1}">← letter ${n-1}</a>`:'<span></span>'}${n<8?`<a class="btn y" href="#l5-${n+1}">letter ${n+1} →</a>`:`<a class="btn y" href="#l5-all">From all 33 of us →</a>`}</div></div></div>`;
}

function render(){
  const h=location.hash.slice(1)||'home';
  let html, focusTop=true;
  if(/^part-[1-5]$/.test(h)) html=partPage(+h.slice(5));
  else if(h.startsWith('c-')) html=charPage(h.slice(2));
  else if(/^l4-\d+$/.test(h)) html=letter4(+h.slice(3));
  else if(h==='l5-all') html=letter5('all');
  else if(/^l5-\d+$/.test(h)) html=letter5(+h.slice(3));
  else { html=home(); focusTop=false; }
  app.innerHTML=html;
  if(focusTop) window.scrollTo(0,0);
  else if(h!=='home'){ const el=document.getElementById(h); if(el) el.scrollIntoView(); } else window.scrollTo(0,0);
}
let lastView='';
window.addEventListener('hashchange',()=>{
  const h=location.hash.slice(1);
  const homeSection=['home','letters','grownups',''].includes(h);
  if(homeSection && lastView==='home'){ const el=document.getElementById(h||'app'); if(el) el.scrollIntoView(); else window.scrollTo(0,0); return; }
  lastView=homeSection?'home':h; render();
});
app.addEventListener('click',e=>{
  const chip=e.target.closest('.chip');
  if(chip){
    const box=chip.parentElement;
    if(chip.dataset.q){ box.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false')); chip.setAttribute('aria-pressed','true'); return; }
    box.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false')); chip.setAttribute('aria-pressed','true'); return;
  }
  if(e.target.id==='ageGo'){
    const v=document.getElementById('age').value;
    if(!v){ document.getElementById('ageMsg').textContent='Please choose your age first.'; return; }
    state.age=+v; store.set('age',v); render(); return;
  }
  if(e.target.id==='gateGo'){
    const n=+location.hash.slice(4);
    const pick=q=>{const b=app.querySelector(`.chip[data-q="${q}"][aria-pressed="true"]`);return b?b.dataset.v:null};
    const recent=pick('recent'), adult=pick('adult'), msg=document.getElementById('gateMsg');
    if(!recent||!adult){ msg.textContent='Please answer both questions.'; return; }
    if(adult==='no'){ msg.innerHTML='<b>Let us wait for a grown-up.</b> Heart wrote this letter to be read together. Please come back with a parent or another grown-up you trust.'; return; }
    state.gate[n]={ok:true,recent}; render(); return;
  }
});
lastView=(['home','letters','grownups',''].includes(location.hash.slice(1)))?'home':location.hash.slice(1);
render();
}
