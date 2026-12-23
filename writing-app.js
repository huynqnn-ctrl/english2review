/* Writing section: sentence transformation, email, story — rendering and marking */
window.WR=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WKEY='ta2-writing-v1';
let W={sub:'st',emv:'theory',syv:'theory',drafts:{},best:{}};
try{Object.assign(W,JSON.parse(localStorage.getItem(WKEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(WKEY,JSON.stringify(W))}catch(e){}};
let samplerP=null;
const getSampler=()=>samplerP||(samplerP=(async()=>{
 if(window.API&&API.canGrade())return{json:p=>API.grade(p),server:true};
 if(window.claude&&window.claude.use){try{const s=await window.claude.use('sample');if(s)return s}catch(e){}}
 return null})());
const root=()=>$('#w-body');
const f2=n=>(+n).toFixed(2).replace('.',',');

/* ---------- helpers ---------- */
const words=t=>(String(t).trim().match(/[A-Za-z0-9À-ỹ'’-]+/g)||[]).length;
const nrm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const noArt=s=>s.replace(/\b(a|an|the)\b/g,' ').replace(/\s+/g,' ').trim();

/* ---------- sentence transformation ---------- */
function stMark(q,raw){
 let x=nrm(raw);const pre=nrm(q.pre),post=nrm(q.post||'');
 if(pre&&x.startsWith(pre+' '))x=x.slice(pre.length+1);
 if(post&&x.endsWith(' '+post))x=x.slice(0,-post.length-1);
 x=x.trim();
 if(!x)return{s:0,why:'Bỏ trống.'};
 const wc=x.split(' ').length;
 if(wc>6)return{s:0,why:`Điền ${wc} từ – quá 6 từ nên được 0 điểm theo quy định.`};
 const acc=q.a.map(nrm);
 if(acc.includes(x))return{s:.3,why:'Đúng cấu trúc và đủ nghĩa.'};
 for(const a of acc){
  if(noArt(a)===noArt(x)&&noArt(x))return{s:.15,why:`Đúng cấu trúc nhưng sai mạo từ. Đáp án: "${a}".`};
  const d=lev(a,x);if(d>0&&d<=Math.max(1,Math.floor(a.length*.12))&&Math.abs(a.split(' ').length-wc)<=1)return{s:.15,why:`Đúng cấu trúc nhưng có lỗi nhỏ (chính tả). Đáp án: "${a}".`};
 }
 return{s:0,why:'Chưa đúng cấu trúc hoặc đổi nghĩa câu.'};
}
function stList(){
 return `<div class="intro"><h2>Viết lại câu (Task 2.1)</h2><p>Hoàn thành câu thứ hai sao cho nghĩa không đổi, <b>không quá 6 từ</b>. Chấm như đề thi: đúng cấu trúc và đủ nghĩa 0,30; đúng cấu trúc nhưng sai lỗi nhỏ (chính tả, mạo từ) 0,15; còn lại hoặc quá 6 từ 0.</p></div>
 <div class="tests">${ST.map((t,i)=>{const b=W.best[t.id];return `<button class="tcard" data-go="st${i+1}"><span class="n">${i+1}</span><b>${esc(t.title)}</b><span>${esc(t.note)}</span><span class="best">${b!=null?'Điểm cao nhất: '+f2(b)+'/1,50':'Chưa làm'}</span></button>`}).join('')}</div>`;
}
function stOpen(i){
 const t=ST[i];if(!t)return false;
 root().innerHTML=`<div class="thead"><h2>Viết lại câu – ${esc(t.title)}</h2><button class="backbtn" data-go="writing">‹ Danh sách</button></div>
 <p class="ins">Finish each sentence so that it means the same as the sentence before it. Use no more than six words in each gap.</p><div id="wres"></div>
 ${t.qs.map((q,qi)=>`<div class="q stq"><p class="qt">${qi+1}. ${esc(q.s)}</p><div class="row strow"><span>${esc(q.pre)}</span><input class="gin wide" id="st${qi}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${qi+1}">${q.post?`<span>${esc(q.post)}</span>`:''}</div><div id="str${qi}"></div></div>`).join('')}
 <div class="submitbar"><span class="muted">Mỗi câu 0,30 điểm · tổng 1,50</span><div class="row"><button class="go alt" id="stAgain" hidden>Làm lại</button><button class="go" id="stSub">Nộp bài</button></div></div>`;
 $('#stSub').onclick=()=>{
  let tot=0;const rows=t.qs.map((q,qi)=>{const v=$('#st'+qi).value,m=stMark(q,v);tot+=m.s;$('#st'+qi).disabled=true;
   $('#str'+qi).innerHTML=`<div class="res${m.s===.3?'':m.s>0?' half':' no'}"><b>${f2(m.s)}/0,30 · ${esc(m.why)}</b>Cấu trúc: ${esc(q.g)}. ${esc(q.why)}<br><span class="muted">Đáp án chấp nhận: ${q.a.map(esc).join(' / ')}</span></div>`;return m});
  tot=Math.round(tot*100)/100;
  const miss=t.qs.filter((q,qi)=>rows[qi].s<.3).map(q=>q.g);
  $('#wres').innerHTML=`<div class="result"><span class="big">${f2(tot)}</span><div><p style="font-size:20px;font-weight:700">/ 1,50 điểm · ${rows.filter(r=>r.s===.3).length}/5 câu đúng hoàn toàn</p><p style="opacity:.85">${tot>=1.2?'Rất tốt, bạn nắm chắc các cấu trúc viết lại câu.':tot>=.75?'Khá. Ôn lại các cấu trúc còn sai bên dưới.':'Cần ôn lại các cấu trúc ngữ pháp Unit 2–8.'}</p></div>${miss.length?`<div class="tips"><b>Cần ôn</b><ul>${[...new Set(miss)].map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div>`:''}</div>`;
  if(W.best[t.id]==null||tot>W.best[t.id]){W.best[t.id]=tot;save()}
  window.API&&API.log({section:'writing',test:t.id,score:tot,total:1.5});
  $('#stSub').hidden=true;$('#stAgain').hidden=false;$('#wres').scrollIntoView({behavior:'smooth'});
 };
 $('#stAgain').onclick=()=>{stOpen(i);scrollTo(0,0)};
 return true;
}

/* ---------- theory + quick check ---------- */
function theory(kind){
 const qc=kind==='em'?QC_EMAIL:QC_STORY;
 return `<article class="theory">${kind==='em'?TH_EMAIL:TH_STORY}
 <h3>Kiểm tra nhanh</h3><div id="qc">${qc.map((q,i)=>`<div class="q"><p class="qt">${i+1}. ${esc(q.q)}</p><div class="ch" data-qc="${i}">${q.o.map((o,oi)=>`<label><input type="radio" name="qc${i}" value="${oi}"><span><b>${'ABC'[oi]}</b> ${esc(o)}</span></label>`).join('')}</div><div id="qcr${i}"></div></div>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button class="go" id="qcSub">Kiểm tra đáp án</button><button class="go alt" data-go="${kind==='em'?'em-practice':'sy-practice'}">Sang phần luyện viết ›</button></div></article>`;
}
function bindQC(kind){
 const qc=kind==='em'?QC_EMAIL:QC_STORY;
 $('#qcSub').onclick=()=>{let ok=0;qc.forEach((q,i)=>{const c=document.querySelector(`input[name=qc${i}]:checked`),v=c?+c.value:-1;if(v===q.a)ok++;
  document.querySelectorAll(`[data-qc="${i}"] label`).forEach((l,oi)=>{l.classList.toggle('right',oi===q.a);l.classList.toggle('wrong',oi===v&&v!==q.a)});
  $('#qcr'+i).innerHTML=`<div class="res${v===q.a?'':' no'}"><b>${v===q.a?'Đúng':'Sai'}</b>${esc(q.why)}</div>`});
  $('#qcSub').textContent=`Đúng ${ok}/${qc.length} · Làm lại`;$('#qcSub').onclick=()=>show(kind==='em'?'em-theory':'sy-theory')};
}

/* ---------- writing tasks ---------- */
function taskList(kind){
 const arr=kind==='em'?EM:SY;
 return `<div class="intro"><h2>${kind==='em'?'Luyện viết email (Option 1)':'Luyện viết truyện (Option 2)'}</h2><p>Viết khoảng 100 từ. Bấm "Chấm bài" để được chấm theo rubric của đề thi (tối đa 2,5 điểm) kèm nhận xét, lỗi cần sửa và bài viết tham khảo. Bài nháp được tự lưu trên trình duyệt.</p></div>
 <div class="tests">${arr.map((t,i)=>{const b=W.best[t.id];return `<button class="tcard" data-go="${kind}${i+1}"><span class="n">${i+1}</span><b>${esc(kind==='em'?t.title:'“'+t.first+'”')}</b><span>${esc(t.src)}${kind==='em'&&t.from?' · thư của '+esc(t.from):''}</span><span class="best">${b!=null?'Điểm cao nhất: '+f2(b)+'/2,5':W.drafts[t.id]?'Đang viết dở':'Chưa làm'}</span></button>`}).join('')}</div>`;
}
function notesOf(t){return t.lines?t.lines.filter(l=>l[1]).map(l=>l[1]):t.points}
function promptHtml(kind,t){
 if(kind==='sy')return `<div class="taskbox"><p>Your English teacher has asked you to write a story. Your story must begin with this sentence:</p><p class="first">${esc(t.first)}</p><p class="muted">Write about 100 words.${t.person?(t.person==='first'?' Câu mở đầu dùng "I" → viết ngôi thứ nhất.':' Câu mở đầu có tên nhân vật → viết ngôi thứ ba.'):''}</p></div>`;
 if(t.lines)return `<div class="taskbox"><p>Read this email from your English-speaking friend ${esc(t.from)} and the notes you have made. Write your email to ${esc(t.from)} using <b>all the notes</b>. Write about 100 words.</p>
  <div class="mail"><div class="mh"><span>From: <b>${esc(t.from)}</b></span><span>Subject: ${esc(t.subject)}</span></div>${t.lines.map(l=>`<div class="ml"><p>${esc(l[0]).replace(/\n/g,'<br>')}</p>${l[1]?`<span class="note">${esc(l[1])}</span>`:''}</div>`).join('')}</div></div>`;
 return `<div class="taskbox">${t.letter?`<p>You have received an email from your friend ${esc(t.from)}. Read this part of the email and write your reply (about 100 words).</p><div class="mail"><div class="ml"><p>${esc(t.letter).replace(/\n/g,'<br>')}</p></div></div>`:`<p>${esc(t.task)} Write about 100 words.</p>`}<p><b>In your email:</b></p><ul>${t.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`;
}
function taskOpen(kind,i){
 const t=(kind==='em'?EM:SY)[i];if(!t)return false;
 const d=W.drafts[t.id]||'';
 root().innerHTML=`<div class="thead"><h2>${kind==='em'?'Email '+(i+1)+': '+esc(t.title):'Story '+(i+1)}</h2><button class="backbtn" data-go="${kind}-practice">‹ Danh sách đề</button></div>
 <p class="src">Nguồn: ${esc(t.src)}</p>${promptHtml(kind,t)}
 ${t.focus?`<p class="hintline"><b>Gợi ý ngôn ngữ:</b> ${esc(t.focus)}</p>`:''}
 <label class="lbl" for="wtx">Bài viết của bạn</label>
 <textarea id="wtx" rows="12" spellcheck="false" placeholder="${kind==='em'?'Hi …,':'Bắt đầu bằng câu cho sẵn…'}">${esc(d)}</textarea>
 <div class="row wbar"><span id="wc" class="wc"></span>${kind==='sy'?'<button class="backbtn" id="ins">Chèn câu mở đầu</button>':''}<span style="flex:1"></span><button class="go" id="mark">Chấm bài</button></div>
 <div id="wout" aria-live="polite"></div>
 ${t.model?`<details class="script"><summary>Xem bài mẫu của đề</summary><pre>${esc(t.model)}</pre></details>`:''}`;
 const ta=$('#wtx');
 const upd=()=>{const n=words(ta.value);const c=$('#wc');c.textContent=n+' từ';c.className='wc '+(n<75?'bad':n<100?'mid':'ok');c.title=n<75?'Dưới 75 từ: trừ 0,5':n<100?'75–99 từ: trừ 0,25':'Đủ độ dài'};
 ta.oninput=()=>{upd();W.drafts[t.id]=ta.value;save()};upd();
 const ins=$('#ins');if(ins)ins.onclick=()=>{if(!ta.value.trim().startsWith(t.first)){ta.value=t.first+' '+ta.value.trim();ta.oninput()}ta.focus()};
 $('#mark').onclick=()=>mark(kind,t);
 return true;
}
function lengthDeduct(n){return n<75?.5:n<100?.25:0}
const STEP=(v,max)=>Math.max(0,Math.min(max,Math.round((+v||0)*4)/4));

async function mark(kind,t){
 const text=$('#wtx').value.trim(),n=words(text),out=$('#wout');
 if(n<10){out.innerHTML='<div class="res no"><b>Bài quá ngắn</b>Hãy viết khoảng 100 từ rồi bấm "Chấm bài". Bài bỏ trống được 0 điểm.</div>';return}
 const btn=$('#mark');btn.disabled=true;btn.textContent='Đang chấm…';
 out.innerHTML='<p class="muted">Đang chấm bài theo rubric… (khoảng 10–40 giây)</p>';
 let r=null,ai=false,errMsg='';
 const sample=await getSampler();
 if(sample){
  try{r=await sample.json(buildPrompt(kind,t,text,n),{modelTier:'default'});ai=!!r}catch(e){errMsg=(e&&e.message&&sample.server)?e.message:e&&e.code==='rate_limited'?'Đã chấm quá nhiều lần trong thời gian ngắn, hãy thử lại sau ít phút.':e&&e.code==='not_granted'?'Bạn chưa cho phép app dùng Claude để chấm.':'Không kết nối được máy chấm.'}
 }
 if(!r||typeof r!=='object'){r=heuristic(kind,t,text);ai=false}
 render(kind,t,text,n,r,ai,errMsg,!!sample);
 btn.disabled=false;btn.textContent='Chấm lại';
}
function buildPrompt(kind,t,text,n){
 const notes=notesOf(t)||[];
 const task=kind==='em'
  ?`TASK (informal email, about 100 words). ${t.lines?`The friend's email:\n${t.lines.map(l=>l[0]+(l[1]?`   [NOTE: ${l[1]}]`:'')).join('\n')}\nThe student must reply using ALL 4 notes.`:`${t.letter?'The friend\'s email:\n'+t.letter+'\n':'Task: '+t.task+'\n'}The reply must cover these points:\n- ${t.points.join('\n- ')}`}`
  :`TASK (story, about 100 words). The story must begin with this exact sentence: "${t.first}". It needs a clear beginning, development and ending, and should use past tenses (past simple, past continuous, past perfect).`;
 return `You are an examiner for "English 2", a university course in Vietnam at CEFR B1 level. Mark the student's ${kind==='em'?'email':'story'} with this rubric (maximum 2.5 points before a separate length deduction that the app applies itself, so do NOT deduct for length):
- content (0 to 1.0, in steps of 0.25): ${kind==='em'?'answers every note/point clearly and appropriately (about 0.25 per note); suitable for an email to a friend; relevant ideas.':'begins with the given sentence; has a beginning, development and ending; it is a story (not an article/letter); relevant ideas.'}
- organisation (0 to 0.5, steps of 0.25): coherent ideas, good linking, clear paragraphs${kind==='em'?'; suitable informal greeting and closing':''}.
- vocabulary (0 to 0.5, steps of 0.25): appropriate, varied, uses vocabulary from a B1 course.
- grammar (0 to 0.5, steps of 0.25): B1 grammar and spelling accuracy${kind==='sy'?'; correct past tenses':''}.
A completely off-topic text gets 0 for everything. Be fair to the B1 level: a clear answer that covers everything with only small errors can get full marks.

${task}

STUDENT'S TEXT (${n} words):
"""
${text}
"""

Reply with ONLY a JSON object, no other text, in this shape:
{"content":{"score":0,"comment":""},"points":[{"point":"","ok":true,"comment":""}],"organisation":{"score":0,"comment":""},"vocabulary":{"score":0,"comment":""},"grammar":{"score":0,"comment":""},"errors":[{"wrong":"","right":"","why":""}],"strengths":[""],"improve":[""],"better":""}
Rules: "points" lists ${kind==='em'?'each note/point in order':'these three checks: "Begins with the given sentence", "Beginning – development – ending", "Past tenses used correctly"'}. "errors": up to 8 of the most important mistakes, "wrong" copied exactly from the student's text, "right" the corrected words. "strengths": up to 3. "improve": up to 4 concrete tips. "better": an improved version of the student's own text, 100–120 words, keeping their ideas, B1 level. All comments, "why", strengths and tips must be written in Vietnamese, short and clear; "better" in English.`;
}
function heuristic(kind,t,text){
 const low=text.toLowerCase(),paras=text.split(/\n\s*\n/).filter(p=>p.trim()).length,uniq=new Set((low.match(/[a-z']+/g)||[])).size,tot=(low.match(/[a-z']+/g)||[]).length||1;
 const link=(low.match(/\b(and|but|because|so|although|when|while|then|after that|finally|in the end|suddenly|as soon as)\b/g)||[]).length;
 const pts=[];let content=0;
 if(kind==='em'){
  const greet=/^(hi|hello|dear|hey)\b/i.test(text.trim()),close=/(best wishes|love|take care|see you|bye|write soon|regards|all the best|cheers)/i.test(text);
  const notes=notesOf(t);const KW=[/thank|brilliant|great|love to|happy|excited|glad/,/prefer|rather|better|because|would like|i'd like|choose/,/but|afraid|sorry|can't|cannot|because/,/\?/];
  notes.forEach((nt,i)=>{const ok=t.lines?KW[Math.min(i,3)].test(low):true;pts.push({point:nt,ok,comment:ok?'Có dấu hiệu đã trả lời (kiểm tra sơ bộ).':'Chưa thấy câu trả lời rõ cho ghi chú này.'});if(ok)content+=.25});
  if(!t.lines)content=Math.min(1,.25*Math.min(4,Math.max(1,paras)));
  const org=(greet?.25:0)+(close&&paras>=3?.25:0);
  return{content:{score:content,comment:'Chấm sơ bộ bằng từ khóa, chưa đánh giá được nội dung thực sự.'},points:pts,organisation:{score:org,comment:(greet?'':'Thiếu lời chào (Hi …,). ')+(close?'':'Thiếu lời kết (Best wishes, …). ')+(paras<3?'Nên chia 3–4 đoạn ngắn.':'')},vocabulary:{score:uniq/tot>.55?.5:.25,comment:'Ước lượng theo độ đa dạng từ.'},grammar:{score:.25,comment:'Không chấm được ngữ pháp khi không có Claude; điểm tạm tính.'},errors:[],strengths:[],improve:['Đọc lại phần Lý thuyết và so với bài mẫu.','Kiểm tra mỗi ghi chú đã có ít nhất một câu trả lời.'],better:''};
 }
 const starts=nrm(text).startsWith(nrm(t.first).slice(0,Math.min(40,nrm(t.first).length)));
 const past=(low.match(/\b\w+ed\b|\b(was|were|had|went|saw|found|took|got|came|felt|made|said|told|thought|knew|ran|left|began|became|bought|caught|gave|heard|met|put|sat|stood|lost|won|ate|drank)\b/g)||[]).length;
 const end=/(in the end|finally|at last|the end|happy|relieved|never forget|smile)/.test(low);
 pts.push({point:'Begins with the given sentence',ok:starts,comment:starts?'Có câu mở đầu đúng.':'Chưa chép đúng câu mở đầu.'},{point:'Beginning – development – ending',ok:end&&paras>=2,comment:end?'Có dấu hiệu kết thúc.':'Chưa thấy phần kết thúc rõ.'},{point:'Past tenses used',ok:past>=6,comment:'Đếm sơ bộ '+past+' động từ quá khứ.'});
 content=(starts?.25:0)+(end?.25:0)+(paras>=2?.25:0)+(past>=6?.25:0);
 return{content:{score:content,comment:'Chấm sơ bộ theo dấu hiệu hình thức.'},points:pts,organisation:{score:(paras>=2?.25:0)+(link>=3?.25:0),comment:paras<2?'Nên chia 2–3 đoạn.':'Có chia đoạn.'},vocabulary:{score:uniq/tot>.55?.5:.25,comment:'Ước lượng theo độ đa dạng từ.'},grammar:{score:past>=6?.25:0,comment:'Không chấm được ngữ pháp khi không có Claude; điểm tạm tính.'},errors:[],strengths:[],improve:['Dùng past simple cho chuỗi sự việc, past continuous cho bối cảnh, past perfect cho việc xảy ra trước.','Thêm từ nối: then, suddenly, in the end.'],better:''};
}
function render(kind,t,text,n,r,ai,errMsg,had){
 const c={content:STEP(r.content?.score,1),organisation:STEP(r.organisation?.score,.5),vocabulary:STEP(r.vocabulary?.score,.5),grammar:STEP(r.grammar?.score,.5)};
 const raw=c.content+c.organisation+c.vocabulary+c.grammar,ded=raw?lengthDeduct(n):0,tot=Math.max(0,raw-ded);
 const rows=[['Nội dung & hoàn thành yêu cầu','content',1],['Tổ chức bài viết','organisation',.5],['Từ vựng','vocabulary',.5],['Ngữ pháp & chính tả','grammar',.5]];
 const L=a=>Array.isArray(a)?a.filter(x=>x):[];
 $('#wout').innerHTML=`<div class="result"><span class="big">${f2(tot)}</span><div><p style="font-size:20px;font-weight:700">/ 2,5 điểm${ded?` (đã trừ ${f2(ded)} vì bài ${n} từ)`:''}</p><p style="opacity:.85">${ai?'Chấm tự động bằng AI (Claude) theo rubric của đề thi. Điểm chỉ để tham khảo khi ôn luyện.':'<b>Chấm sơ bộ</b>'+(errMsg?' ('+esc(errMsg)+')':had?'':' (chưa bật chấm AI)')+'. Điểm chỉ dựa trên dấu hiệu hình thức, chưa đánh giá được nội dung và ngữ pháp.'}</p></div>
  <div class="tips"><table class="rub"><tbody>${rows.map(([lb,k,mx])=>`<tr><td>${lb}</td><td class="sc">${f2(c[k])}/${String(mx).replace('.',',')}</td><td>${esc(r[k]?.comment||'')}</td></tr>`).join('')}<tr><td>Trừ điểm độ dài</td><td class="sc">${ded?'–'+f2(ded):'0'}</td><td>${n} từ${n<75?' (dưới 75 từ: –0,5)':n<100?' (75–99 từ: –0,25)':' (đủ ~100 từ)'}</td></tr></tbody></table></div></div>
 ${L(r.points).length?`<h3 class="wh">${kind==='em'?'Các ghi chú / yêu cầu':'Yêu cầu của đề'}</h3><ul class="chk">${L(r.points).map(p=>`<li class="${p.ok?'y':'n'}"><b>${esc(p.point)}</b> – ${esc(p.comment||'')}</li>`).join('')}</ul>`:''}
 ${L(r.strengths).length?`<h3 class="wh">Điểm tốt</h3><ul>${L(r.strengths).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}
 ${L(r.errors).length?`<h3 class="wh">Lỗi cần sửa</h3><div class="errs">${L(r.errors).map(e=>`<div><s>${esc(e.wrong)}</s> → <b>${esc(e.right)}</b><span>${esc(e.why||'')}</span></div>`).join('')}</div>`:''}
 ${L(r.improve).length?`<h3 class="wh">Cần cải thiện</h3><ul>${L(r.improve).map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}
 ${r.better?`<details class="script" open><summary>Bài viết tham khảo (sửa từ bài của bạn)</summary><pre>${esc(r.better)}</pre></details>`:''}`;
 if(W.best[t.id]==null||tot>W.best[t.id]){W.best[t.id]=tot;save()}
 window.API&&API.log({section:'writing',test:t.id,score:tot,total:2.5,note:n+' từ; '+(ai?'AI':'sơ bộ')});
 $('#wout').scrollIntoView({behavior:'smooth',block:'start'});
}

/* ---------- routing inside Writing ---------- */
function subtabs(active){
 return `<div class="subtabs" role="tablist">${[['st','Viết lại câu','writing'],['em','Email','em-theory'],['sy','Story','sy-theory']].map(([k,l,g])=>`<button role="tab" data-go="${g}" aria-selected="${k===active}">${l}</button>`).join('')}</div>`;
}
function seg(kind,v){return `<div class="seg wseg"><button data-go="${kind}-theory" aria-pressed="${v==='theory'}">Lý thuyết</button><button data-go="${kind}-practice" aria-pressed="${v==='practice'}">Luyện viết</button></div>`}
function show(view){
 const box=$('#s-writing');let m;
 view=view||'writing';
 if(view==='writing')view={st:'writing',em:'em-'+W.emv,sy:'sy-'+W.syv}[W.sub]||'writing';
 let sub=view.startsWith('em')?'em':view.startsWith('sy')?'sy':'st';W.sub=sub;save();
 box.innerHTML=subtabs(sub)+(sub!=='st'&&!/\d$/.test(view)?seg(sub,view.endsWith('theory')?'theory':'practice'):'')+'<div id="w-body"></div>';
 if(m=view.match(/^st(\d)$/)){if(!stOpen(+m[1]-1))root().innerHTML=stList()}
 else if(sub==='st')root().innerHTML=stList();
 else if(m=view.match(/^(em|sy)(\d)$/)){if(!taskOpen(m[1],+m[2]-1))root().innerHTML=taskList(m[1])}
 else if(view.endsWith('practice')){W[sub+'v']='practice';save();root().innerHTML=taskList(sub)}
 else{W[sub+'v']='theory';save();root().innerHTML=theory(sub);bindQC(sub)}
}
document.addEventListener('click',e=>{const b=e.target.closest('#s-writing [data-go]');if(!b)return;e.preventDefault();const g=b.dataset.go;if(location.hash==='#'+g)show(g);else location.hash=g});
return{show,routes:/^(writing|st[1-4]|em[1-8]|sy[1-6]|em-theory|em-practice|sy-theory|sy-practice)$/};
})();
