/* Grammar section: review + exercises for Units 1–8 */
window.GRA=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='ta2-grammar-v1';
let G={u:1,best:{}};try{Object.assign(G,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const nrm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"]/g,' ').replace(/\s+/g,' ').trim();
const AB='ABC';

function head(u,view){
 const g=GR[u-1];
 return `<div class="units gunits" role="group" aria-label="Chọn unit">${GR.map(x=>{const b=G.best[x.u];return `<button data-go="g${x.u}${view==='ex'?'-ex':''}" aria-pressed="${x.u===u}">Unit ${x.u}${b!=null?` <small>${b}/${x.ex.length}</small>`:''}</button>`}).join('')}</div>
 <div class="intro" style="margin-top:6px"><h2>Unit ${u}. ${esc(g.title)}</h2><p>${esc(g.points)}</p></div>
 <div class="seg wseg"><button data-go="g${u}" aria-pressed="${view==='review'}">Grammar Review</button><button data-go="g${u}-ex" aria-pressed="${view==='ex'}">Exercises</button></div>`;
}
function review(u){
 const g=GR[u-1];
 return `<article class="theory">${g.review}<div class="row" style="margin-top:18px"><button class="go" data-go="g${u}-ex">Làm bài tập Unit ${u} ›</button></div></article>`;
}
function exercises(u){
 const g=GR[u-1];
 return `<p class="ins">Choose the correct answer or write the correct form. Bấm "Nộp bài" để xem điểm và giải thích.</p><div id="gres"></div>
 ${g.ex.map((q,i)=>`<div class="q"><p class="qt">${i+1}. ${esc(q.q).replace('___','<span class="blank">______</span>')}</p>${q.t==='gap'
  ?`<input class="gin wide" id="gq${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${i+1}">`
  :`<div class="ch inline" data-gq="${i}">${q.o.map((o,oi)=>`<label><input type="radio" name="gq${i}" value="${oi}"><span><b>${AB[oi]}</b> ${esc(o)}</span></label>`).join('')}</div>`}<div id="gr${i}"></div></div>`).join('')}
 <div class="submitbar"><span class="muted" id="gprog"></span><div class="row"><button class="go alt" id="gAgain" hidden>Làm lại</button><button class="go" id="gSub">Nộp bài</button></div></div>`;
}
function bindEx(u){
 const g=GR[u-1],box=$('#s-grammar');
 const val=i=>{const q=g.ex[i];if(q.t==='gap')return $('#gq'+i).value.trim();const c=box.querySelector(`input[name=gq${i}]:checked`);return c?c.value:''};
 const prog=()=>{const d=g.ex.filter((q,i)=>val(i)!=='').length;$('#gprog').textContent=`Đã làm ${d}/${g.ex.length} câu`};
 box.oninput=box.onchange=prog;prog();
 $('#gSub').onclick=()=>{
  let sc=0;const wrong=[];
  g.ex.forEach((q,i)=>{
   const v=val(i);let ok;
   if(q.t==='gap'){ok=v!==''&&q.a.map(nrm).includes(nrm(v));$('#gq'+i).disabled=true}
   else{ok=v!==''&&+v===q.a;box.querySelectorAll(`[data-gq="${i}"] label`).forEach((l,oi)=>{if(oi===q.a)l.classList.add('right');else if(String(oi)===v)l.classList.add('wrong')});box.querySelectorAll(`input[name=gq${i}]`).forEach(x=>x.disabled=true)}
   if(ok)sc++;else wrong.push(i+1);
   const ans=q.t==='gap'?q.a[0]:AB[q.a]+' – '+q.o[q.a];
   const your=v===''?'(bỏ trống)':q.t==='gap'?v:AB[+v];
   $('#gr'+i).innerHTML=`<div class="res${ok?'':' no'}"><b>${ok?'Đúng':'Sai'} · Bạn chọn: ${esc(your)}${ok?'':' · Đáp án: '+esc(ans)}</b>${esc(q.why)}</div>`;
  });
  const n=g.ex.length,pct=Math.round(sc/n*100);
  $('#gres').innerHTML=`<div class="result"><span class="big">${sc}/${n}</span><div><p style="font-size:20px;font-weight:700">${pct}% · ${pct>=85?'Rất tốt! Bạn nắm chắc ngữ pháp Unit '+u+'.':pct>=60?'Khá. Xem lại giải thích các câu sai.':'Cần ôn lại phần Grammar Review rồi làm lại.'}</p><p style="opacity:.85">Điểm quy đổi thang 10: ${(sc/n*10).toFixed(1).replace('.',',')}</p></div>${wrong.length?`<div class="tips"><b>Câu cần xem lại:</b> ${wrong.join(', ')}. <button class="backbtn" data-go="g${u}" style="margin-left:6px;color:#fff;border-color:rgba(255,255,255,.5);background:transparent">Xem Grammar Review</button></div>`:''}</div>`;
  if(G.best[u]==null||sc>G.best[u]){G.best[u]=sc;save()}
  window.API&&API.log&&API.log({section:'grammar',test:'G'+u,score:sc,total:n});
  $('#gSub').hidden=true;$('#gAgain').hidden=false;$('#gprog').textContent=`Kết quả: ${sc}/${n}`;
  $('#gres').scrollIntoView({behavior:'smooth',block:'start'});
  box.querySelectorAll('.gunits small').forEach(()=>{});
 };
 $('#gAgain').onclick=()=>{show('g'+u+'-ex');scrollTo(0,0)};
}
function show(view){
 let m=String(view||'').match(/^g([1-8])(-ex)?$/),u=m?+m[1]:G.u,ex=m?!!m[2]:false;
 G.u=u;save();
 const box=$('#s-grammar');
 box.innerHTML=head(u,ex?'ex':'review')+(ex?exercises(u):review(u));
 if(ex)bindEx(u);
}
document.addEventListener('click',e=>{const b=e.target.closest('#s-grammar [data-go]');if(!b)return;e.preventDefault();const g=b.dataset.go;if(location.hash==='#'+g)show(g);else location.hash=g});
return{show,routes:/^(grammar|g[1-8](-ex)?)$/};
})();
