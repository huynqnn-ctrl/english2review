/* Đăng nhập sinh viên + gửi kết quả về Google Apps Script (Sheets) + chấm Writing qua Apps Script */
window.API=(()=>{
const C=window.APP_CONFIG||{};
const KEY='ta2-user-v1',QKEY='ta2-queue-v1';
let user=null;try{user=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
const online=()=>!!C.API_URL;
async function call(payload,timeout=20000){
 if(!online())throw{code:'no_api',message:'Chưa cấu hình API_URL'};
 const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),timeout);
 try{
  const r=await fetch(C.API_URL,{method:'POST',body:JSON.stringify(payload),headers:{'Content-Type':'text/plain;charset=utf-8'},signal:ctl.signal,redirect:'follow'});
  const j=await r.json();if(!j.ok)throw{code:j.code||'server',message:j.message||'Lỗi máy chủ'};return j;
 }catch(e){if(e&&e.code)throw e;throw{code:'network',message:'Không kết nối được máy chủ'}}finally{clearTimeout(t)}
}
function validate(email,mssv,cls){
 email=String(email).trim().toLowerCase();mssv=String(mssv).trim();cls=String(cls).trim().toUpperCase().replace(/\s+/g,'');
 const dom=(C.EMAIL_DOMAIN||'ldxh.edu.vn').replace(/\./g,'\\.');
 const err={};
 if(!new RegExp('^[a-z0-9._%+-]+@'+dom+'$').test(email))err.email=`Email phải có đuôi @${C.EMAIL_DOMAIN||'ldxh.edu.vn'}`;
 if(!new RegExp('^\\d{'+(C.MSSV_LENGTH||12)+'}$').test(mssv))err.mssv=`MSSV gồm đúng ${C.MSSV_LENGTH||12} chữ số`;
 if(!new RegExp(C.CLASS_PATTERN||'^[A-Z0-9]{3,12}$').test(cls))err.cls='Mã lớp chưa đúng (ví dụ: D25BT)';
 return{email,mssv,cls,err};
}
async function login(email,mssv,cls){
 const v=validate(email,mssv,cls);if(Object.keys(v.err).length)throw{code:'invalid',fields:v.err};
 let token='';
 if(online()){const j=await call({action:'login',email:v.email,mssv:v.mssv,cls:v.cls,ua:navigator.userAgent.slice(0,120)});token=j.token||''}
 user={email:v.email,mssv:v.mssv,cls:v.cls,token,at:Date.now()};
 try{localStorage.setItem(KEY,JSON.stringify(user))}catch(e){}
 flush();return user;
}
function logout(){user=null;try{localStorage.removeItem(KEY)}catch(e){}}
function queue(){try{return JSON.parse(localStorage.getItem(QKEY)||'[]')}catch(e){return[]}}
function setQueue(q){try{localStorage.setItem(QKEY,JSON.stringify(q.slice(-200)))}catch(e){}}
async function flush(){
 if(!online()||!user||!user.token)return;
 let q=queue();if(!q.length)return;
 try{await call({action:'log',mssv:user.mssv,token:user.token,items:q});setQueue([])}catch(e){}
}
function log(item){
 if(!user||!online())return;
 const q=queue();q.push(Object.assign({ts:new Date().toISOString()},item));setQueue(q);flush();
}
async function grade(prompt){
 if(!user||!user.token)throw{code:'not_granted'};
 const j=await call({action:'grade',mssv:user.mssv,token:user.token,prompt},90000);
 return j.result;
}
const canGrade=()=>online()&&!!(user&&user.token);
if(user)setTimeout(flush,1500);
addEventListener('online',flush);
return{get user(){return user},login,logout,log,grade,canGrade,validate,online};
})();
