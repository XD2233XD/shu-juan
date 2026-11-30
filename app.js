
/* ===== 静态版本地数据层：复刻 server.py 全部接口，localStorage 持久化 ===== */
const SEED = {"books":[{"id":"seed001","title":"材料科学基础","author":"石德珂","course":"材料科学基础","category":"二手课本","sub_category":"材料类","condition":"九成新","price":15,"pickup":"长清校区 7 号宿舍楼下","contact":"QQ 123456（演示数据，非真实）","tags":["材料","考研","划重点"],"cover":"📗","desc":"大三用过，笔记划了重点，期末和考研都能用。书角有一点折痕，不影响阅读。","owner":"学长A","created_at":"2026-11-18T09:12:00+08:00"},{"id":"seed002","title":"高等数学（上册）","author":"同济大学","course":"高等数学","category":"二手课本","sub_category":"公共课","condition":"八成新","price":10,"pickup":"图书馆一楼大厅","contact":"微信 demo_gaoshu（演示数据）","tags":["高数","新生","习题全"],"cover":"📘","desc":"大一教材，完整无缺页，前后几页有轻微笔记。给学弟学妹接着用。","owner":"学姐B","created_at":"2026-11-18T08:30:00+08:00"},{"id":"seed003","title":"C 程序设计（谭浩强）","author":"谭浩强","course":"C 语言程序设计","category":"二手课本","sub_category":"计算机","condition":"九成新","price":12,"pickup":"信息楼门口","contact":"QQ 654321（演示数据）","tags":["C语言","二级","代码"],"cover":"📙","desc":"配一张自己整理的语法速查表，谁要一起给。课程设计参考很实用。","owner":"同学C","created_at":"2026-11-17T20:15:00+08:00"},{"id":"seed004","title":"大学英语精读 3","author":"上海外语教育出版社","course":"大学英语","category":"二手课本","sub_category":"外语","condition":"全新","price":8,"pickup":"文科楼 302","contact":"微信 demo_eng（演示数据）","tags":["英语","四级","全新"],"cover":"📕","desc":"买多了没用过，全新。四级备考的同学拿去。","owner":"同学D","created_at":"2026-11-17T16:00:00+08:00"},{"id":"seed005","title":"毛泽东思想和中国特色社会主义理论体系概论","author":"高等教育出版社","course":"毛概","category":"二手课本","sub_category":"公共课","condition":"九成新","price":6,"pickup":"一食堂门口","contact":"QQ 111222（演示数据）","tags":["毛概","公共课","背诵"],"cover":"📔","desc":"划了重点，期末背诵范围都标出来了。六块钱一杯奶茶钱，帮书找个新主人。","owner":"学长E","created_at":"2026-11-16T11:20:00+08:00"},{"id":"seed006","title":"线性代数（同济第六版）","author":"同济大学","course":"线性代数","category":"二手课本","sub_category":"公共课","condition":"八成新","price":9,"pickup":"长清校区体育场","contact":"微信 demo_la（演示数据）","tags":["线代","考研","行列式"],"cover":"📓","desc":"线代教材，配合网课学很顺。有需要的同学微博私信我也行。","owner":"学姐F","created_at":"2026-11-16T09:00:00+08:00"},{"id":"seed007","title":"2025 期末《材料力学》试卷（含答案）","author":"课程组","course":"材料力学","category":"试卷","sub_category":"材料类","condition":"电子版","price":0,"pickup":"线上分享","contact":"QQ 888999（演示数据）","tags":["期末","真题","含答案"],"cover":"📝","desc":"自己整理的期末复习卷，含详细解答，帮学弟学妹少走弯路。请仅用于学习参考。","owner":"学长I","created_at":"2026-11-15T14:00:00+08:00"},{"id":"seed008","title":"《论语》公版电子书 + 我的读书笔记","author":"公版 / 学习者整理","course":"课外阅读","category":"电子书","sub_category":"人文经典","condition":"电子版","price":0,"pickup":"线上分享","contact":"微信 demo_ebook（演示数据）","tags":["公版书","读书笔记","公益分享"],"cover":"💡","desc":"《论语》为公版书，附上我自己整理的读书笔记。仅分享合法内容，不做任何交易。","source_url":"https://zh.wikisource.org/wiki/論語","owner":"学姐J","created_at":"2026-11-14T10:00:00+08:00"},{"id":"seed009","title":"《高等数学》期末复习笔记（基于国家智慧教育平台公开课）","author":"学习者整理（演示数据）","course":"高等数学","category":"笔记","sub_category":"公共课","condition":"电子版","price":0,"pickup":"线上分享","contact":"QQ 233344（演示数据）","tags":["笔记","高数","期末复习"],"cover":"📒","desc":"根据公开课整理的高数复习笔记，仅用于学习交流，来源合法。","source_url":"https://www.smartedu.cn/","owner":"同学K","created_at":"2026-11-19T09:00:00+08:00"},{"id":"seed010","title":"《论语》导读笔记（公版原文整理）","author":"学习者整理（演示数据）","course":"课外阅读","category":"笔记","sub_category":"人文经典","condition":"电子版","price":0,"pickup":"线上分享","contact":"微信 demo_note（演示数据）","tags":["笔记","公版书","导读"],"cover":"📜","desc":"基于公版书原文整理的导读笔记，来源合法，仅供学习交流。","source_url":"https://zh.wikisource.org/wiki/論語","owner":"同学L","created_at":"2026-11-19T10:30:00+08:00"}],"requests":[{"id":"seedreq001","title":"线性代数 同济第六版","course":"线性代数","category":"二手课本","note":"想找一本八成新以上的线代教材，长清校区自提，谢谢！","contact":"微信 demo_seek（演示数据）","user":"学弟H","created_at":"2026-11-18T11:00:00+08:00","fulfilled":false,"fulfilled_by":"","fulfilled_at":"","status":"open","fulfill_pending_by":""}],"claims":[{"book_id":"seed004","to_user":"学妹G","owner":"同学D","at":"2026-11-18T10:00:00+08:00","note":"谢谢学长！四级一起加油"}],"users":{"同学D":{"kindness":15},"学妹G":{"kindness":3}},"buddies":[{"id":"seedbuddy001","book_id":"seed001","title":"材料科学基础","proposer":"学弟M（演示数据）","partner":"","status":"pending","note":"想找同学一起复习材料科学基础，线下自习互相抽查重点。","created_at":"2026-11-19T12:00:00+08:00","confirmed_at":""}],"downloads":[],"identities":{}};
const LS_KEY = 'shujuan.static.v1';
function _loadDB(){
  try{ const s=JSON.parse(localStorage.getItem(LS_KEY)); if(s&&Array.isArray(s.books)) return s; }catch(e){}
  const d=JSON.parse(JSON.stringify(SEED));
  d.claims=d.claims||[]; d.requests=d.requests||[]; d.users=d.users||{};
  d.identities=d.identities||{}; d.downloads=d.downloads||[]; d.buddies=d.buddies||[];
  d.books.forEach(b=>{b.downloads=b.downloads||0;});
  return d;
}
function _saveDB(d){ localStorage.setItem(LS_KEY, JSON.stringify(d)); }
function _now(){ const d=new Date(); return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,19); }
function _uid(){ return Math.random().toString(16).slice(2,12); }
const LEGACY={教材教辅:'二手课本',外语考证:'二手课本',公共课:'二手课本',课外读物:'其他'};
function normCat(c){ return LEGACY[c]||c||'其他'; }
function _bigrams(s){ const g=[]; for(const seg of String(s||'').toLowerCase().match(/[\u4e00-\u9fff]+/g)||[]){ if(seg.length===1)g.push(seg); else for(let i=0;i<seg.length-1;i++)g.push(seg.slice(i,i+2)); } return g; }
function _fieldHit(q,text,w){ q=String(q||'').trim().toLowerCase(); text=String(text||'').toLowerCase(); if(!q||!text)return 0; if(text.includes(q))return w; const gs=_bigrams(q); if(gs.length){let h=0; for(const g of gs)if(text.includes(g))h++; if(h)return w*h/gs.length;} return 0; }
function relevance(q,b){ let s=_fieldHit(q,b.title||'',10)+_fieldHit(q,b.course||'',5)+_fieldHit(q,b.author||'',2)+_fieldHit(q,b.desc||'',1); const ts=(b.tags||[]).map(t=>_fieldHit(q,t,3)); s+=Math.max(0,...ts); return s; }
function pubBook(b,d){ const o=JSON.parse(JSON.stringify(b)); o.category=normCat(o.category); const cs=d.claims.filter(c=>c.book_id===b.id); o.claimed=cs.length>0; o.claim_count=cs.length; o.downloads=d.downloads.filter(x=>x.book_id===b.id).length; return o; }
function addKind(d,u,n){ if(!u)return; d.users[u]=d.users[u]||{kindness:0}; d.users[u].kindness=(d.users[u].kindness||0)+n; }

/* 统一返回：{code, body}；Promise 包装保持与 fetch 版一致 */
function route(path, method, payload){
  const d=_loadDB(); const params={}; const qidx=path.indexOf('?');
  if(qidx>=0){ new URLSearchParams(path.slice(qidx+1)).forEach((v,k)=>params[k]=v); path=path.slice(0,qidx); }
  const P=payload||{};
  const R=(code,body)=>({code,body});
  const ok=(body,msg)=>R(200,Object.assign({ok:true},body,msg?{message:msg}:{}));
  const err=(code,msg)=>R(code,{ok:false,error:msg});
  const q=(params.q||'').trim().toLowerCase(), cat=(params.category||'').trim();
  let m;

  /* ---- GET ---- */
  if(method==='GET' && path==='/api/auth/me'){
    const uid=params.user||''; const ident=d.identities[uid]; const bound=!!ident;
    const sid=bound?ident.student_id:'';
    return ok({bound,nickname:bound?ident.nickname:'',student_id_masked:sid?(sid.slice(0,2)+'****'+sid.slice(-2)):'',kindness:(d.users[uid]||{}).kindness||0});
  }
  if(method==='GET' && path==='/api/books'){
    let items=d.books.map(b=>pubBook(b,d));
    if(q) items=items.filter(b=>relevance(q,b)>0);
    if(cat&&cat!=='全部') items=items.filter(b=>b.category===cat);
    if(q) items.forEach(b=>b.score=+relevance(q,b).toFixed(2));
    const sortGiven=Object.prototype.hasOwnProperty.call(params,'sort'); const sort=params.sort||'new';
    if(q&&!(sortGiven&&(sort==='price'||sort==='new'))) items.sort((a,b)=>(b.score||0)-(a.score||0));
    else if(sort==='price') items.sort((a,b)=>(a.price||0)-(b.price||0));
    else items.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
    return ok({total:items.length,books:items});
  }
  if(method==='GET' && (m=path.match(/^\/api\/books\/([^/]+)$/))){
    const b=d.books.find(x=>x.id===m[1]); if(!b)return err(404,'书不存在');
    const o=pubBook(b,d); o.contact=b.contact||''; o.claims_detail=d.claims.filter(c=>c.book_id===b.id);
    return ok({book:o});
  }
  if(method==='GET' && path==='/api/requests'){
    let items=d.requests.map(r=>Object.assign({},r,{category:normCat(r.category)}));
    if(q) items=items.filter(r=>(String(r.title)+String(r.course)+String(r.note)).toLowerCase().includes(q));
    if(cat&&cat!=='全部') items=items.filter(r=>r.category===cat);
    items.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
    return ok({total:items.length,requests:items});
  }
  if(method==='GET' && path==='/api/buddies'){
    const bid=params.book_id||'', user=params.user||'';
    let items=d.buddies.filter(bb=>(!bid||bb.book_id===bid)&&(!user||user===bb.proposer||user===bb.partner)).map(x=>Object.assign({},x));
    items.forEach(x=>x.title=x.title||(d.books.find(b=>b.id===x.book_id)||{}).title||'');
    items.sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||'')));
    return ok({total:items.length,buddies:items});
  }
  if(method==='GET' && path==='/api/stats'){
    const returned=new Set(d.claims.map(c=>c.book_id)).size; const cats={};
    d.books.forEach(b=>{const c=normCat(b.category);cats[c]=(cats[c]||0)+1;});
    return ok({stats:{books:d.books.length,claimed:returned,carbon_kg:+(returned*1.2).toFixed(1),categories:cats,
      requests:d.requests.length,fulfilled_requests:d.requests.filter(r=>r.fulfilled).length,
      notes:d.books.filter(b=>normCat(b.category)==='笔记').length,buddies:d.buddies.length,downloads:d.downloads.length,
      kindness_total:Object.values(d.users).reduce((s,u)=>s+(u.kindness||0),0)||returned*5}});
  }
  if(method==='GET' && path==='/api/users'){
    const users=Object.keys(d.users).map(n=>({name:n,kindness:d.users[n].kindness||0})).sort((a,b)=>b.kindness-a.kindness);
    return ok({users});
  }
  if(method==='GET' && path==='/api/me'){
    const name=params.user||'';
    const mine=d.books.filter(b=>b.owner===name).map(b=>pubBook(b,d));
    const got=d.books.filter(b=>d.claims.some(c=>c.book_id===b.id&&c.to_user===name)).map(b=>pubBook(b,d));
    const titles={}; d.books.forEach(b=>titles[b.id]=b.title||'');
    const myDownloads=d.downloads.filter(x=>x.user_id===name).map(x=>Object.assign({},x,{title:x.title||titles[x.book_id]||''}));
    const myBuddies=d.buddies.filter(x=>x.proposer===name||x.partner===name).map(x=>Object.assign({},x,{title:x.title||titles[x.book_id]||''}));
    return ok({me:{name,kindness:(d.users[name]||{}).kindness||0,published:mine.length,received:got.length,
      mine,received_books:got,my_requests:d.requests.filter(r=>r.user===name),
      fulfilled_by_me:d.requests.filter(r=>r.fulfilled_by===name),my_downloads:myDownloads,my_buddies:myBuddies}});
  }

  /* ---- POST ---- */
  if(method==='POST' && path==='/api/auth/bind'){
    const sid=String(P.student_id||'').trim();
    if(!sid||sid.length>20||!/^[A-Za-z0-9]+$/.test(sid))return err(400,'学号须为 1-20 位字母或数字');
    const nick=String(P.nickname||'').trim()||sid;
    d.identities[sid]={student_id:sid,nickname:nick,bound_at:_now()};
    addKind(d,sid,0); _saveDB(d);
    return R(201,{ok:true,user_id:sid,nickname:nick});
  }
  if(method==='POST' && path==='/api/books'){
    const title=String(P.title||'').trim(); if(!title)return err(400,'书名不能为空');
    const cat=normCat(P.category||'二手课本'); let price=parseFloat(P.price)||0;
    if(cat==='笔记'||cat==='电子书')price=0;
    const b={id:_uid(),title:title.slice(0,60),author:String(P.author||'').slice(0,40),course:String(P.course||'').slice(0,40),
      category:cat,sub_category:String(P.sub_category||'').slice(0,20),condition:P.condition||'九成新',price,
      source_url:String(P.source_url||'').slice(0,300),pickup:P.pickup||'校内自提',contact:String(P.contact||'').slice(0,60),
      tags:(P.tags||[]).slice(0,6),cover:P.cover||'',desc:String(P.desc||'').slice(0,300),
      owner:String(P.owner||'').trim()||'匿名同学',created_at:_now()};
    d.books.unshift(b); addKind(d,b.owner,5); _saveDB(d);
    return R(201,{ok:true,book:b,message:(cat==='笔记'||cat==='电子书')?'发布成功，爱心值 +5（公益分享，价格固定 0，请确认合法来源）':'发布成功，爱心值 +5'});
  }
  if(method==='POST' && (m=path.match(/^\/api\/books\/([^/]+)\/claim$/))){
    const to=String(P.to_user||'').trim()||'匿名同学'; const b=d.books.find(x=>x.id===m[1]);
    if(!b)return err(404,'书不存在'); if(d.claims.some(c=>c.book_id===b.id))return err(409,'这本书已经被接走啦');
    const c={book_id:b.id,to_user:to,owner:b.owner,at:_now(),note:String(P.note||'').slice(0,100)};
    d.claims.push(c); addKind(d,to,3); addKind(d,b.owner,10); _saveDB(d);
    return R(201,{ok:true,claim:c,message:'接书成功！这本书继续发光了，转出者 +10 爱心值'});
  }
  if(method==='POST' && (m=path.match(/^\/api\/notes\/([^/]+)\/download$/))){
    const bid=m[1]; const user=String(P.user_id||'').trim()||'匿名同学'; const b=d.books.find(x=>x.id===bid);
    if(!b)return err(404,'书不存在'); if(!['笔记','电子书'].includes(normCat(b.category)))return err(400,'只有笔记/电子书可下载');
    const already=d.downloads.some(x=>x.book_id===bid&&x.user_id===user);
    if(!already){d.downloads.push({book_id:bid,user_id:user,at:_now()});addKind(d,user,2);}
    const total=d.downloads.filter(x=>x.book_id===bid).length; _saveDB(d);
    return ok({downloads:total},already?'你已下载过这份资料，不重复加分':'下载成功，爱心值 +2（请仅用于个人学习，勿商用传播）');
  }
  if(method==='POST' && path==='/api/requests'){
    const title=String(P.title||'').trim(); if(!title)return err(400,'想找的书不能为空');
    const r={id:_uid(),title:title.slice(0,60),course:String(P.course||'').slice(0,40),category:normCat(P.category||'二手课本'),
      note:String(P.note||'').slice(0,200),contact:String(P.contact||'').slice(0,60),user:String(P.user||'').trim()||'匿名同学',
      created_at:_now(),status:'open',fulfill_pending_by:'',fulfilled:false,fulfilled_by:'',fulfilled_at:''};
    d.requests.unshift(r); _saveDB(d);
    return R(201,{ok:true,request:r,message:'求购已发布！有书的同学看到就能来帮你'});
  }
  if(method==='POST' && (m=path.match(/^\/api\/requests\/([^/]+)\/fulfill$/))){
    const r=d.requests.find(x=>x.id===m[1]); if(!r)return err(404,'求购不存在');
    if(r.status!=='open')return err(409,'这条求购已被申请或已满足');
    r.status='pending'; r.fulfill_pending_by=String(P.by_user||'').trim()||'匿名同学'; _saveDB(d);
    return R(201,{ok:true,request:r,message:'已申请，等求书人确认后双方加分'});
  }
  if(method==='POST' && (m=path.match(/^\/api\/requests\/([^/]+)\/confirm$/))){
    const r=d.requests.find(x=>x.id===m[1]); if(!r)return err(404,'求购不存在');
    const user=String(P.user||'').trim()||'匿名同学';
    if(r.user!==user)return err(403,'只有求书人本人能确认'); if(r.status!=='pending')return err(409,'当前状态不允许确认');
    const f=r.fulfill_pending_by||'匿名同学'; r.status='confirmed'; r.fulfilled=true; r.fulfilled_by=f; r.fulfilled_at=_now();
    addKind(d,f,5); addKind(d,user,2); _saveDB(d);
    return ok({request:r},'已确认！'+f+' +5、你 +2 爱心值');
  }
  if(method==='POST' && (m=path.match(/^\/api\/requests\/([^/]+)\/cancel$/))){
    const r=d.requests.find(x=>x.id===m[1]); if(!r)return err(404,'求购不存在');
    if(r.status!=='pending')return err(409,'只有待确认的申请可撤销');
    if(r.fulfill_pending_by!==String(P.by_user||'').trim())return err(403,'只能撤销自己的申请');
    r.status='open'; r.fulfill_pending_by=''; _saveDB(d); return ok({request:r},'已撤销申请');
  }
  if(method==='POST' && path==='/api/buddies'){
    const book_id=String(P.book_id||'').trim(); if(!book_id)return err(400,'缺少 book_id');
    const b=d.books.find(x=>x.id===book_id); if(!b)return err(404,'书不存在');
    const bb={id:_uid(),book_id,title:b.title||'',proposer:String(P.proposer||'').trim()||'匿名同学',partner:'',status:'pending',
      note:String(P.note||'').slice(0,200),created_at:_now(),confirmed_at:''};
    d.buddies.push(bb); _saveDB(d); return R(201,{ok:true,buddy:bb,message:'搭子申请已发出，等书主确认'});
  }
  if(method==='POST' && (m=path.match(/^\/api\/buddies\/([^/]+)\/confirm$/))){
    const bb=d.buddies.find(x=>x.id===m[1]); if(!bb)return err(404,'搭子申请不存在');
    if(bb.status!=='pending')return err(409,'该申请已处理');
    const b=d.books.find(x=>x.id===bb.book_id); if(!b)return err(404,'对应书不存在');
    const user=String(P.user||'').trim()||'匿名同学'; if(b.owner!==user)return err(403,'只有书主本人能确认搭子');
    bb.status='confirmed'; bb.partner=bb.proposer||'匿名同学'; bb.confirmed_at=_now();
    addKind(d,bb.proposer,3); addKind(d,user,3); _saveDB(d);
    return ok({buddy:bb},'搭子已确认！双方 +3 爱心值，注意线下见面安全');
  }
  if(method==='POST' && (m=path.match(/^\/api\/buddies\/([^/]+)\/cancel$/))){
    const bb=d.buddies.find(x=>x.id===m[1]); if(!bb)return err(404,'搭子申请不存在');
    if(bb.status!=='pending')return err(409,'只有待确认的申请可撤销');
    if(bb.proposer!==String(P.proposer||'').trim())return err(403,'只能撤销自己的申请');
    bb.status='cancelled'; _saveDB(d); return ok({buddy:bb},'已撤销搭子申请');
  }
  return err(404,'未知接口');
}
function localApi(path,opts){
  const method=(opts&&opts.method)||'GET';
  let payload={}; try{ payload=opts&&opts.body?JSON.parse(opts.body):{}; }catch(e){}
  let r; try{ r=route(path,method,payload); }catch(e){ r={code:500,body:{ok:false,error:String(e)}}; }
  // 直接返回数据对象（与原始 api() 的 fetch().then(r=>r.json()) 语义一致）
  // 附带非枚举的 __code 仅供自审读取，不影响前端逻辑
  if(r.body && typeof r.body==='object') Object.defineProperty(r.body,'__code',{value:r.code,enumerable:false});
  return Promise.resolve(r.body);
}

/* 书涓 · 前端逻辑（原生 JS，零依赖） */
const API = '';  // 同源
const $ = s => document.querySelector(s);
let UID = localStorage.getItem('shujuan_uid') || '';   // 身份绑定：学号（user_id）
let USER = localStorage.getItem('shujuan_user') || ''; // 昵称（展示用）
let TAB = 'books';
let showToken = 0;

function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(u){ const s=String(u||'').trim(); return /^https?:\/\//i.test(s)?s:''; }
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),3200); }
/* ---------- 页面切换（.leaving → 180ms 后切 active） ---------- */
function show(name){
  const token = ++showToken;
  const cur = document.querySelector('.page.active');
  const apply = () => {
    if(token !== showToken) return;
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active','leaving'));
    const el = document.getElementById(name);
    if(el) el.classList.add('active');
    document.getElementById('mainNav').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
    if(name==='impact') loadImpact();
    if(name==='me') loadMe();
    if(name==='buddy') loadBuddies();
    if(name==='auth') refreshAuthMe();
  };
  if(cur && cur.id !== name){ cur.classList.add('leaving'); setTimeout(apply, 180); }
  else apply();
}
function toggleMenu(){ document.getElementById('mainNav').classList.toggle('open'); }

/* ---------- 身份绑定 ---------- */
function requireAuth(action){
  if(UID) return true;
  toast('请先绑定身份' + (action ? '，再' + action : '') + ' 🔐');
  show('auth');
  openAuthModal();
  return false;
}
function refreshIdentityUI(){
  $('#topUser').textContent = USER || '同学';
  $('#meNameInput').value = UID || USER || '';
}
function openAuthModal(){ $('#authModal').style.display = 'grid'; }
function closeAuthModal(){
  $('#authModal').style.display = 'none';
  try{ sessionStorage.setItem('shujuan_auth_skipped', '1'); }catch(e){}
}
async function refreshAuthMe(){
  const box = $('#authMe');
  if(!UID){ box.textContent = '尚未绑定身份，请在上方填写学号与昵称。'; return; }
  const d = await localApi('/api/auth/me?user='+encodeURIComponent(UID));
  if(!d.ok){ box.textContent = d.error || '身份信息读取失败'; return; }
  USER = d.nickname || USER;
  refreshIdentityUI();
  box.innerHTML = `✅ 已绑定：<b>${esc(d.nickname||USER)}</b>（学号 ${esc(d.student_id_masked||'****')}）· 爱心值 ${esc(d.kindness||0)}`;
}
async function bindAuth(fromModal){
  const sidInput = fromModal ? $('#modalStudentId') : $('#authStudentId');
  const nickInput = fromModal ? $('#modalNickname') : $('#authNickname');
  const msg = fromModal ? $('#modalAuthMsg') : $('#authMsg');
  const student_id = (sidInput.value||'').trim();
  const nickname = (nickInput.value||'').trim();
  if(!student_id || !nickname){ msg.textContent = '请填写学号和昵称'; return; }
  const data = await localApi('/api/auth/bind', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({student_id, nickname})
  });
  if(!data.ok){ msg.textContent = data.error || '绑定失败'; return; }
  UID = data.user_id || student_id;
  USER = data.nickname || nickname;
  localStorage.setItem('shujuan_uid', UID);
  localStorage.setItem('shujuan_user', USER);
  refreshIdentityUI();
  closeAuthModal();
  toast('🎉 绑定成功，开始做好事吧');
  refreshAuthMe();
  loadBooks(); loadRequests(); loadMe();
}

/* ---------- 书市 / 求购 分区切换 ---------- */
function switchTab(tab){
  TAB = tab;
  document.querySelectorAll('.zone-tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  $('#tabBooks').style.display = tab==='books' ? '' : 'none';
  $('#tabRequests').style.display = tab==='requests' ? '' : 'none';
  if(tab==='requests') loadRequests();
}

/* ---------- 首页书目 ---------- */
async function loadBooks(){
  const q = encodeURIComponent($('#searchInput').value.trim());
  const cat = encodeURIComponent($('#catSelect').value);
  const sort = $('#sortSelect').value;
  const grid = $('#bookGrid');
  grid.innerHTML = '<div class="loading">加载中…</div>';
  const data = await localApi(`/api/books?q=${q}&category=${cat}&sort=${sort}`);
  const books = data.books || [];
  if(!books.length){ grid.innerHTML='<div class="empty">还没有符合条件的书，换个关键词试试，或成为第一个转书的人 🌱</div>'; return; }
  grid.innerHTML = books.map(b => {
    const isFree = b.category==='笔记' || b.category==='电子书';
    return `
    <div class="book-card" onclick="openDetail('${esc(b.id)}')">
      <span class="cat-badge cat-${esc(b.category)}">${esc(b.category)}</span>
      ${b.claimed?'<span class="claimed-badge">已被接走 · 已闭环</span>':''}
      <div class="book-cover">${esc(b.cover||'📗')}</div>
      <h3>${esc(b.title)}</h3>
      <div class="book-meta">${esc(b.sub_category||b.course||b.category)} · ${esc(b.condition)}</div>
      <div class="book-price">${isFree?'🆓 公益分享':'¥'+esc(b.price)} <small>${esc(b.pickup||'')}</small></div>
      <div>${(b.tags||[]).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    </div>`;
  }).join('');
}

/* ---------- 求购广场（双确认：fulfill → pending → confirm → confirmed） ---------- */
async function loadRequests(){
  const q = encodeURIComponent($('#reqSearch').value.trim());
  const cat = encodeURIComponent($('#reqCat').value);
  const grid = $('#reqGrid');
  grid.innerHTML = '<div class="loading">加载中…</div>';
  const data = await localApi(`/api/requests?q=${q}&category=${cat}`);
  const list = data.requests || [];
  if(!list.length){ grid.innerHTML='<div class="empty">还没有求购，去「我要求书」发布一个，让有书的同学来帮你 🔎</div>'; return; }
  grid.innerHTML = list.map(r => {
    const st = r.status || (r.fulfilled ? 'confirmed' : 'open');
    const isMine = !!UID && r.user === UID;
    const isApplicant = !!UID && r.fulfill_pending_by === UID;
    let statusHtml = '', actionHtml = '';
    if(st === 'confirmed'){
      statusHtml = '<span class="status-badge status-confirmed">✅ 已找到</span>';
      actionHtml = `<div class="claim-list">✅ 已找到 · ${esc(r.fulfilled_by||'好心同学')} 帮了 TA</div>`;
    } else if(st === 'pending'){
      statusHtml = '<span class="status-badge status-pending">⏳ 等待确认</span>';
      if(isMine){
        actionHtml = `<div class="claim-list">待你确认 ✓ · ${esc(r.fulfill_pending_by||'同学')} 申请帮你</div>
          <button class="btn primary block" onclick="confirmReq('${esc(r.id)}')">✓ 确认 TA 帮了我</button>`;
      } else {
        actionHtml = '<div class="claim-list">已申请·待求书人确认' + (isApplicant?'（你的申请）':'') + '</div>';
      }
    } else {
      actionHtml = `<button class="btn ghost block" onclick="fulfillReq('${esc(r.id)}')">🤝 我来满足</button>`;
    }
    return `
    <div class="req-card ${st==='confirmed'?'req-done':''}" data-req-id="${esc(r.id)}">
      <span class="cat-badge cat-${esc(r.category)}">${esc(r.category)}</span>
      ${statusHtml}
      <h3>🔎 ${esc(r.title)}</h3>
      <div class="book-meta">${esc(r.course||'')} · 求书人：${esc(r.user)}</div>
      <p class="req-note">${esc(r.note||'')}</p>
      ${actionHtml}
    </div>`;
  }).join('');
}
async function fulfillReq(id){
  if(!requireAuth('满足求购')) return;
  const data = await localApi('/api/requests/'+encodeURIComponent(id)+'/fulfill', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({by_user: UID})
  });
  if(!data.ok){ toast(data.error || '申请失败'); loadRequests(); return; }
  toast('🎉 '+(data.message||'已申请，等待求书人确认'));
  const card = Array.prototype.find.call(document.querySelectorAll('.req-card'), c=>c.dataset.reqId===id);
  if(card){ card.classList.add('vanishing'); setTimeout(()=>loadRequests(), 500); }
  else loadRequests();
}
async function confirmReq(id){
  if(!requireAuth('确认求购')) return;
  const data = await localApi('/api/requests/'+encodeURIComponent(id)+'/confirm', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({user: UID})
  });
  if(!data.ok){ toast(data.error || '确认失败'); return; }
  toast('🎉 '+(data.message||'确认成功，感谢互相帮助'));
  loadRequests(); loadMe();
}

async function submitRequest(e){
  e.preventDefault();
  if(!requireAuth('发布求购')) return;
  const f = e.target, fd = new FormData(f);
  const payload = {
    title: fd.get('title'), course: fd.get('course'), category: fd.get('category'),
    note: fd.get('note'), contact: fd.get('contact'), user: UID
  };
  const data = await localApi('/api/requests', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
  if(!data.ok){ $('#reqMsg').textContent=data.error; return; }
  $('#reqMsg').textContent='✅ '+data.message+'　即将跳转…';
  f.reset();
  setTimeout(()=>{ show('home'); switchTab('requests'); loadRequests(); toast('🎉 求购已发布'); }, 900);
}

/* ---------- 详情 & 接书 & 下载 & 搭子 ---------- */
async function openDetail(id){
  const data = await localApi('/api/books/'+encodeURIComponent(id));
  if(!data.ok){ toast(data.error); return; }
  const b = data.book;
  const isFree = b.category==='笔记' || b.category==='电子书';
  const src = safeUrl(b.source_url);
  const downloadBox = isFree ? `
    <div class="download-guide">
      <b>📄 合法来源与下载指引</b>
      <p class="muted">${src
        ? '来源外链：<a href="'+esc(src)+'" target="_blank" rel="noopener noreferrer">'+esc(src)+'</a>'
        : '发布者未填写来源外链，请谨慎获取。'}</p>
      <p class="muted">💡 本条目为公益分享（公版书 / 自有笔记 / 授权资料），请通过正规来源获取，尊重原作者版权，不用于商业用途，详见<a href="#notice" onclick="show(\'notice\');return false;" style="color:var(--green);text-decoration:underline">用户须知</a>。</p>
      <p class="muted">累计下载：<b>${esc(b.downloads||0)}</b> 次 · 下载爱心值 +2（同一本书只计一次）</p>
      <button class="btn primary" onclick="downloadNote('${esc(b.id)}')">📥 下载笔记（爱心值 +2）</button>
    </div>` : '';
  $('#detailBody').innerHTML = `
    <button class="btn ghost" onclick="show('home');switchTab('books')" style="margin-bottom:16px">← 返回书市</button>
    <div class="detail-wrap">
      <div class="detail-cover">${esc(b.cover||'📗')}</div>
      <div class="detail-info card" style="padding:24px">
        <span class="cat-badge cat-${esc(b.category)}">${esc(b.category)}</span>
        <h1 style="margin-top:8px">${esc(b.title)}</h1>
        <div class="muted">${esc(b.author||'佚名')} · ${esc(b.sub_category||b.category)}</div>
        <div class="price">${isFree?'🆓 公益分享':'¥'+esc(b.price)}</div>
        <div class="kv"><b>课程/用途</b><span>${esc(b.course||b.sub_category||'—')}</span></div>
        <div class="kv"><b>新旧</b><span>${esc(b.condition)}</span></div>
        ${!isFree?`<div class="kv"><b>自提</b><span>${esc(b.pickup)}</span></div>`:''}
        <div class="kv"><b>标签</b><span>${(b.tags||[]).map(t=>'<span class="tag">'+esc(t)+'</span>').join('')}</span></div>
        <p style="margin:14px 0;font-size:14px">${esc(b.desc||'这本书在等一个新主人。')}</p>
        ${downloadBox}
        <div class="contact-box">💬 联系方式：<b>${esc(b.contact||'留言给转书人')}</b><br><small class="muted">（演示数据，请勿当真）</small></div>
        ${b.claimed
          ? `<div class="claim-list"><b>✅ 这本书已被接走</b>${(b.claims_detail||[]).map(c=>`<div>💛 ${esc(c.to_user)} 说：${esc(c.note||'谢谢！')}</div>`).join('')}</div>`
          : `<div class="row" style="gap:10px">
               <input id="claimUser" placeholder="你的昵称" value="${esc(USER)}" style="flex:1;border:1px solid var(--line);border-radius:8px;padding:10px">
               <button class="btn primary" onclick="claimBook('${esc(b.id)}')">接住这本书 🤝</button>
             </div><p class="muted" style="margin-top:8px">接书后转书人 +10 爱心值，你 +3，并留下一条感谢。</p>`}
        <button class="btn ghost block" onclick="proposeBuddy('${esc(b.id)}')" style="margin-top:12px">🤝 找同学搭子</button>
      </div>
    </div>`;
  show('detail');
}
async function claimBook(id){
  if(!requireAuth('接书')) return;
  const note = prompt('给转书人留一句话吧（可留空）：','谢谢！书会继续发光的 🌱');
  const data = await localApi('/api/books/'+encodeURIComponent(id)+'/claim', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({to_user: UID, note: note||''})
  });
  if(!data.ok){ toast(data.error); return; }
  toast('🎉 '+data.message);
  openDetail(id);
}
async function downloadNote(id){
  if(!requireAuth('下载笔记')) return;
  const data = await localApi('/api/notes/'+encodeURIComponent(id)+'/download', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({user_id: UID})
  });
  if(!data.ok){ toast(data.error || '下载失败'); return; }
  toast('🎉 '+(data.message||'下载成功，爱心值 +2'));
  openDetail(id);
}
async function proposeBuddy(id){
  if(!requireAuth('找同学搭子')) return;
  const note = prompt('给转书人留一句话（约着一起看书的想法，可留空）：','同学你好，想约着一起看这本书～');
  const data = await localApi('/api/buddies', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({book_id: id, proposer: UID, note: note||''})
  });
  if(!data.ok){ toast(data.error || '发起搭子失败'); return; }
  toast('🎉 '+(data.message||'搭子申请已发起，等待转书人确认'));
  show('buddy');
}

/* ---------- 发布 ---------- */
function onPubCatChange(){
  const cat = $('#pubCat').value;
  const isFree = cat==='笔记' || cat==='电子书';
  $('#ebookTip').style.display = isFree ? '' : 'none';
  $('#priceLabel').style.display = isFree ? 'none' : '';
  $('#pickupRow').style.display = isFree ? 'none' : '';
  $('#sourceUrlLabel').style.display = isFree ? '' : 'none';
  $('#copyrightRow').style.display = isFree ? '' : 'none';
}
async function submitBook(e){
  e.preventDefault();
  if(!requireAuth('发布书')) return;
  const f = e.target, fd = new FormData(f);
  const cat = fd.get('category');
  const isFree = cat==='笔记' || cat==='电子书';
  if(isFree){
    if(!$('#copyrightOk').checked){ $('#formMsg').textContent='请先勾选版权承诺'; return; }
    if(!String(fd.get('source_url')||'').trim()){ $('#formMsg').textContent='请填写合法来源外链'; return; }
  }
  const payload = {
    title: fd.get('title'), author: fd.get('author'), course: fd.get('course'),
    category: cat, sub_category: fd.get('sub_category'),
    condition: fd.get('condition'), price: isFree ? 0 : fd.get('price'),
    pickup: fd.get('pickup'), cover: fd.get('cover'),
    source_url: isFree ? String(fd.get('source_url')||'').trim() : '',
    tags: String(fd.get('tags')||'').split(/[,，]/).map(s=>s.trim()).filter(Boolean),
    contact: fd.get('contact'), owner: UID, desc: fd.get('desc')
  };
  const data = await localApi('/api/books', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
  if(!data.ok){ $('#formMsg').textContent=data.error; return; }
  $('#formMsg').textContent='✅ '+data.message+'　即将跳转…';
  f.reset(); onPubCatChange();
  setTimeout(()=>{ show('home'); switchTab('books'); loadBooks(); toast('🎉 发布成功，你的书开始流转啦'); }, 1000);
}

/* ---------- 同学搭子 ---------- */
async function loadBuddies(){
  const box = $('#buddyList');
  box.innerHTML = '<div class="loading">加载中…</div>';
  const [bd, bk] = await Promise.all([api('/api/buddies'), api('/api/books')]);
  const books = bk.books || [];
  const map = {};
  books.forEach(b=>{ map[b.id]=b; });
  const sel = $('#buddyBookFilter');
  const cur = sel.value;
  sel.innerHTML = '<option value="">全部书目</option>' + books.map(b=>`<option value="${esc(b.id)}">${esc(b.title)}</option>`).join('');
  sel.value = cur;
  const list = (bd.buddies||[]).filter(x=>!cur || x.book_id===cur);
  if(!list.length){ box.innerHTML='<div class="empty">还没有搭子申请，去详情页找同学搭子吧 🤝</div>'; return; }
  box.innerHTML = list.map(b=>{
    const st = b.status || 'pending';
    const book = map[b.book_id] || {};
    let action = '';
    if(st==='pending' && book.owner===UID) action = `<button class="btn primary" onclick="confirmBuddy('${esc(b.id)}')">✓ 确认搭子</button>`;
    if(st==='pending' && b.proposer===UID) action = `<button class="btn ghost" onclick="cancelBuddy('${esc(b.id)}')">撤销申请</button>`;
    const stText = st==='confirmed' ? '✅ 已确认' : st==='cancelled' ? '已撤销' : '⏳ 待确认';
    return `<div class="buddy-card">
      <h3>🤝 ${esc(book.title||b.title||b.book_id)}</h3>
      <div class="muted">发起人：${esc(b.proposer)} · 状态：${esc(stText)}</div>
      <div class="muted">伙伴：${esc(b.partner||'待确认')} · 申请时间：${esc(b.created_at||'—')}</div>
      ${b.note?`<p style="font-size:13px;margin:8px 0">${esc(b.note)}</p>`:''}
      ${action}
    </div>`;
  }).join('');
}
async function confirmBuddy(id){
  if(!requireAuth('确认搭子')) return;
  const data = await localApi('/api/buddies/'+encodeURIComponent(id)+'/confirm', {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({user: UID})
  });
  if(!data.ok){ toast(data.error || '确认失败'); return; }
  toast('🎉 '+(data.message||'搭子已确认，双方爱心值 +3'));
  loadBuddies(); loadMe();
}
async function cancelBuddy(id){
  if(!requireAuth('撤销搭子')) return;
  const data = await localApi('/api/buddies/'+encodeURIComponent(id)+'/cancel', {
    method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({proposer: UID})
  });
  if(!data.ok){ toast(data.error || '撤销失败'); return; }
  toast('已撤销搭子申请');
  loadBuddies(); loadMe();
}

/* ---------- 公益成果 ---------- */
async function loadImpact(){
  const d = await localApi('/api/stats');
  const s = d.stats || {};
  $('#impactStats').innerHTML = `
    <div class="stat-box"><b>${s.books||0}</b><span>在流转的书</span></div>
    <div class="stat-box"><b>${s.claimed||0}</b><span>被接走 · 帮到了人</span></div>
    <div class="stat-box"><b>${s.fulfilled_requests||0}</b><span>求购被满足</span></div>
    <div class="stat-box"><b>${s.carbon_kg||0}kg</b><span>估算减少碳排放</span></div>
    <div class="stat-box"><b>${s.kindness_total||0}</b><span>累计爱心值</span></div>
    <div class="stat-box"><b>${s.notes||0}</b><span>笔记 / 电子书</span></div>
    <div class="stat-box"><b>${s.downloads||0}</b><span>公益下载</span></div>
    <div class="stat-box"><b>${s.buddies||0}</b><span>搭子申请</span></div>`;
  const users = await localApi('/api/users');
  const list = (users.users||[]).sort((a,b)=>b.kindness-a.kindness);
  $('#rankingList').innerHTML = list.map((u,i)=>`
    <div class="rank-row"><div class="rank-no">${i+1}</div><div class="rank-name">${esc(u.name)}</div>
    <div class="rank-score">${u.kindness} 分</div></div>`).join('') || '<p class="muted">还没有记录，成为第一个做好事的人吧！</p>';
}

/* ---------- 我的 ---------- */
async function loadMe(){
  const name = ($('#meNameInput').value||UID||'').trim();
  if(!name){ $('#mineList').innerHTML='<p class="muted">输入昵称查看</p>'; return; }
  if(!UID || name===UID){ USER=name; localStorage.setItem('shujuan_user',name); $('#topUser').textContent=name; }
  const d = await localApi('/api/me?user='+encodeURIComponent(name));
  const m = d.me || {};
  $('#meName').textContent=m.name || name;
  $('#meBadge').textContent = m.kindness>=20?'爱心大使 🌟':m.kindness>=10?'暖心传递者 💚':m.kindness>0?'做好事的人 💛':'爱心新手';
  $('#meKindness').textContent=m.kindness||0;
  $('#mineList').innerHTML = (m.mine||[]).map(b=>`<div class="mini-item" onclick="openDetail('${esc(b.id)}')">📗 ${esc(b.title)} ${b.claimed?'· 已被接走 ✓':''}</div>`).join('')||'<p class="muted">还没发布过书</p>';
  $('#receivedList').innerHTML = (m.received_books||[]).map(b=>`<div class="mini-item" onclick="openDetail('${esc(b.id)}')">🎁 ${esc(b.title)}</div>`).join('')||'<p class="muted">还没接过书</p>';
  $('#myReqList').innerHTML = (m.my_requests||[]).map(r=>`<div class="mini-item">🔎 ${esc(r.title)} ${r.status==='confirmed'||r.fulfilled?'· 已找到 ✓':r.status==='pending'?'· 待确认 ⏳':''}</div>`).join('')||'<p class="muted">还没发布求购</p>';
  $('#myFulfillList').innerHTML = (m.fulfilled_by_me||[]).map(r=>`<div class="mini-item">🤝 帮 ${esc(r.user)} 找到《${esc(r.title)}》</div>`).join('')||'<p class="muted">还没满足过别人的求购</p>';
  $('#myDownloadsList').innerHTML = (m.my_downloads||[]).map(x=>`<div class="mini-item">📥 ${esc(x.title||x.book_id||'笔记')} ${x.downloads?'· '+esc(x.downloads)+' 次':''}</div>`).join('')||'<p class="muted">还没下载过笔记</p>';
  $('#myBuddiesList').innerHTML = (m.my_buddies||[]).map(x=>`<div class="mini-item">👯 ${esc(x.title||x.book_id||'搭子')} · ${esc(x.proposer||'')} → ${esc(x.partner||'待确认')} · ${esc(x.status==='confirmed'?'已确认':'待确认')}</div>`).join('')||'<p class="muted">还没发起或参与搭子</p>';
}

/* ---------- 首页 hero 公益数据条 ---------- */
async function loadHeroStats(){
  const el = $('#heroStats');
  if(!el) return;
  try{
    const d = await localApi('/api/stats');
    const s = d.stats || {};
    el.innerHTML = `已流转 <b>${s.books||0}</b> 本 · 帮到 <b>${s.claimed||0}</b> 人 · 减碳 <b>${s.carbon_kg||0}kg</b> · <b>${s.kindness_total||0}</b> 爱心值`;
  }catch(e){ el.textContent = '公益数据加载失败'; }
}

/* ---------- 启动 ---------- */
refreshIdentityUI();
let _authSkipped = false;
try{ _authSkipped = sessionStorage.getItem('shujuan_auth_skipped') === '1'; }catch(e){}
if(!UID && !_authSkipped) openAuthModal();   // 未绑定且本次会话未跳过：显示引导弹窗
loadBooks();
loadImpact();
loadHeroStats();

/* ---------- 留言墙（纯本地演示，localStorage，不上传、不接后端） ---------- */
const WALL_KEY = 'shujuan.wall.v1';
/* 初始示例：取自齐鲁工大在校生论坛真实求购/出书帖（昵称与时间保留原样） */
const WALL_SEED = [
  {nick:'芕梦',     text:'数一超越5+5 8元（一点没做），张宇基础30讲 5元。', time:'2026-11-19 19:27'},
  {nick:'神秘同学890870933', text:'高价真诚收一本六级书（可以接受小涂抹，但不要全部涂抹）', time:'2026-11-18 17:34'},
  {nick:'义气的大雁', text:'出刘晓燕英语六级书，共三本，有题目和精讲视频，价格可议', time:'2026-11-14 09:02'},
  {nick:'笨笨的玫瑰', text:'有可以上门收教材的联系方式吗，按斤称的那种', time:'2026-11-21 18:13'},
  {nick:'自由的小羊', text:'出书 5r一本 2号楼自取', time:'2026-11-16 18:24'},
  {nick:'迅速的小懒虫', text:'出各科往年真题资料复习', time:'2026-11-11 00:01'}
];
function _wallLoad(){
  try{ const s=JSON.parse(localStorage.getItem(WALL_KEY)); if(s && Array.isArray(s.list)) return s.list; }catch(e){}
  const list = WALL_SEED.map((x,i)=>({id:'seed'+i, nick:x.nick, text:x.text, time:x.time, mine:false}));
  _wallSave(list);
  return list;
}
function _wallSave(list){ try{ localStorage.setItem(WALL_KEY, JSON.stringify({list:list})); }catch(e){} }
function _wallNow(){
  const d=new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+
         ' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
}
function loadWall(){
  const el=$('#wallList'); if(!el) return;
  const list=_wallLoad();
  const cnt=$('#wallCount'); if(cnt) cnt.textContent='共 '+list.length+' 条留言';
  el.innerHTML = list.slice().reverse().map(x=>`
    <div class="wall-item${x.mine?' mine':''}">
      <div class="wall-item-head">
        <span class="wall-avatar">${esc(String(x.nick||'同学').slice(0,1))}</span>
        <b class="wall-nick">${esc(x.nick)}</b>
        ${x.mine?'<span class="wall-tag-me">本机</span>':''}
        <time class="wall-time">${esc(x.time)}</time>
      </div>
      <p class="wall-text">${esc(x.text)}</p>
    </div>`).join('');
}
function submitWall(e){
  e.preventDefault();
  const nickEl=$('#wallNick'), textEl=$('#wallText');
  const nick=(nickEl.value||'').trim(), text=(textEl.value||'').trim();
  if(!nick || !text){ toast('请填写昵称和内容'); return; }
  const list=_wallLoad();
  list.push({id:'w'+Date.now()+Math.random().toString(16).slice(2,6), nick:nick, text:text,
             time:_wallNow(), mine:true, sync:'pending', tries:0});
  _wallSave(list);
  textEl.value='';
  loadWall();
  if(window.WallSync){ WallSync.syncNow(); }
  toast(WallSync && WallSync.getBackend() ? '已贴上留言墙，正在后台同步…' : '已贴上留言墙（仅保存在本机）');
}
function clearWall(){
  try{ localStorage.removeItem(WALL_KEY); }catch(e){}
  loadWall();
  toast('已重置为初始示例留言');
}
loadWall();   // 常量定义完成后再初始化（避免暂时性死区）

/* ---------- 留言墙同步层接入（本地缓冲 + 断线重试 + 双向） ---------- */
function toggleSyncCfg(){
  const box=$('#syncCfgBox'); if(!box) return;
  const show=box.style.display==='none';
  box.style.display=show?'block':'none';
  if(show && $('#backendUrl')) $('#backendUrl').value=WallSync.getBackend();
}
function saveBackend(){
  const u=$('#backendUrl')?$('#backendUrl').value:'';
  WallSync.setBackend(u);
  toast(u?'已保存后端地址，正在同步…':'已回到纯本机模式');
}
if(window.WallSync){
  WallSync.init({
    wall:'shujuan', storageKey:WALL_KEY,
    load:_wallLoad, save:_wallSave, esc:esc, render:loadWall,
    toast:toast,
    onStatus:function(s){ const el=$('#wallSyncStatus'); if(el) el.textContent=s; }
  });
}
