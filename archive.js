'use strict';
const by=id=>document.getElementById(id);
const allShots=games.flatMap(g=>g.images);
const pixel=name=>'<i aria-hidden="true" class="pixel '+name+'"></i>';
let shots,photo,current;
function showShot(n){
  photo=(n+shots.length)%shots.length;
  const [file,label]=shots[photo];
  by('shot').src='images/'+file;
  by('shot').alt=label;
  by('caption').textContent=label+' · '+(photo+1)+'/'+shots.length;
}
function showGallery(list){
  shots=list;
  showShot(0);
  by('gallery').showModal();
}
by('album').onclick=()=>showGallery(allShots);
by('prev').onclick=()=>showShot(photo-1);
by('next').onclick=()=>showShot(photo+1);
by('gallery').onkeydown=e=>{
  if(e.key==='ArrowLeft')showShot(photo-1);
  if(e.key==='ArrowRight')showShot(photo+1);
};
function showVersion(n){
  const v=current.versions[n];
  [...by('options').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
  const links=v.links?'<div class="dependencies">'+v.links.map(([label,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join('')+'</div>':'';
  by('info').innerHTML='<h3>'+v.target+'</h3><p>'+v.note+'</p>'+links+'<h3>安装步骤</h3><ol>'+
    v.steps.map(s=>'<li>'+s+'</li>').join('')+
    '</ol><a class="cta" download href="'+(v.url)+'">'+pixel('down')+
    '下载'+v.kind+' · '+v.size+' MiB</a><details><summary>文件名与 SHA-256 校验值</summary><code>'+
    v.file+'</code><code>'+v.sha+'</code></details>';
}
function openDetail(g,version=0){
  current=g;
  by('title').textContent=g.name;
  by('options').replaceChildren();
  if(g.versions.length>1)g.versions.forEach((v,i)=>{
    const b=document.createElement('button');
    b.textContent=v.label;
    b.onclick=()=>showVersion(i);
    by('options').append(b);
  });
  showVersion(version);
  by('detail').showModal();
  by('detail').scrollTop=0;
}
const zh=new Intl.Collator('zh-Hans-CN-u-co-pinyin',{numeric:true,sensitivity:'base'});
const en=new Intl.Collator('en',{numeric:true,sensitivity:'base'});
const normalize=text=>text.normalize('NFKC').toLowerCase().replace(/[\s’'_():·-]+/g,'');
const compare={
  latest:(a,b)=>b.updated.localeCompare(a.updated),
  earliest:(a,b)=>a.updated.localeCompare(b.updated),
  zh:(a,b)=>zh.compare(a.game.name,b.game.name),
  zhBack:(a,b)=>zh.compare(b.game.name,a.game.name),
  en:(a,b)=>en.compare(a.game.en,b.game.en),
  enBack:(a,b)=>en.compare(b.game.en,a.game.en)
};
let selected=null,view='grid';
function saveSettings(){
  try{localStorage.setItem('patch-catalog-v1',JSON.stringify({view,sort:by('sort').value}));}catch{}
}
try{
  const saved=JSON.parse(localStorage.getItem('patch-catalog-v1'));
  if(saved?.view==='list')view='list';
  if(Object.hasOwn(compare,saved?.sort))by('sort').value=saved.sort;
}catch{}
function createEntry(g){
  const updated=g.versions.map(v=>v.updated||'').sort().at(-1);
  const date=updated?'<time datetime="'+updated+'">'+updated+'</time>':'日期未录入';
  const item=document.createElement('button');
  if(g.parent)item.className='module-item';
  item.innerHTML=pixel('file')+(g.parent?'模组 · ':'')+g.name;
  item.onclick=()=>selectGame(g);
  const title='<button class="openGame">'+g.name+'</button>';
  const status='<span class="badge '+(g.parent?'mod':g.test?'':'green')+'">'+g.status+'</span>';
  const description=g.en===g.name?'':'<div class="en" lang="en">'+g.en+'</div>';
  const card=document.createElement('article');
  const preview='截图';
  const content='<img loading="lazy" alt="'+g.images[0][1]+'" src="images/'+g.images[0][0]+'"><span>[ '+(g.imageLabel||'查看截图')+' · '+g.images.length+' 张 ]</span>';
  card.innerHTML='<button class="cover" aria-label="查看'+g.name+preview+'">'+content+'</button>'+
    '<div class="card"><div class="row"><h3>'+title+'</h3><span class="badge '+
    (g.parent?'mod':g.test?'':'green')+'">'+g.status+'</span></div>'+description+
    '<dl class="facts"><dt>汉化范围</dt><dd>'+g.desc+'</dd><dt>存档方式</dt><dd>'+g.save+'</dd></dl>'+
    '<div class="actions"><div class="metadata"><span>'+g.platform+'</span>'+date+'</div><button class="cta">'+pixel('down')+
    '版本与下载</button></div></div>';
  if(!g.imageLabel)card.querySelector('.cover').classList.add('uncropped');
  if(g.imageLabel)card.querySelector('.cover').classList.add('fullFrame');
  const row=document.createElement('tr');
  row.innerHTML='<th scope="row">'+title+' '+(g.test||g.parent?status:'')+description+'</th><td class="platform">'+g.platform+'</td>'+
    '<td class="date">'+date+'</td><td><div class="shortcuts"><button class="pictures" aria-label="查看'+g.name+preview+'">'+preview+'</button>'+
    '<button class="cta" aria-label="'+g.name+'版本与下载">'+pixel('down')+'下载</button></div></td>';
  const common=[g.name,g.en,g.parent||'',...(g.aliases||[]),g.platform,g.status].map(normalize);
  const versions=g.versions.map(v=>[v.file,v.label,v.target,v.kind,v.updated,...(v.keywords||[])].filter(Boolean).map(normalize));
  const entry={game:g,updated,item,card,row,common,versions,preferred:0};
  for(const node of [row,card]){
    node.querySelector('.cover,.pictures').onclick=()=>showGallery(g.images);
    node.querySelector('.openGame').onclick=node.querySelector('.cta').onclick=()=>openDetail(g,entry.preferred);
  }
  return entry;
}
const entries=games.map(createEntry);
function matches(entry,terms){
  entry.preferred=0;
  // Prefer a specific version if its own metadata matches the version terms.
  const versionTerms=terms.filter(t=>entry.versions.some(fields=>fields.some(f=>f.includes(t))));
  const preferred=entry.versions.findIndex(fields=>versionTerms.every(t=>fields.some(f=>f.includes(t))));
  if(preferred>=0)entry.preferred=preferred;
  return terms.every(t=>entry.common.some(f=>f.includes(t))||versionTerms.includes(t));
}
function render(){
  const order=by('sort').value;
  const query=by('query').value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const filtered=entries.filter(e=>matches(e,query));
  const parentOf=e=>filtered.find(p=>p.game.name===e.game.parent)||e;
  const results=filtered.sort((a,b)=>{
    const pa=parentOf(a),pb=parentOf(b);
    return compare[order](pa,pb)||compare.zh(pa,pb)||Number(!!a.game.parent)-Number(!!b.game.parent)||compare.zh(a,b);
  });
  const chosen=results.filter(e=>!selected||e.game===selected);
  const root=by('tree').firstElementChild;
  root.setAttribute('aria-pressed',selected===null);
  for(const e of results)e.item.setAttribute('aria-pressed',e.game===selected);
  const tree=by('tree');
  if(tree.childElementCount!==results.length+1||results.some((e,i)=>tree.children[i+1]!==e.item))tree.replaceChildren(root,...results.map(e=>e.item));
  const list=view==='list';
  by('grid').setAttribute('aria-pressed',!list);
  by('list').setAttribute('aria-pressed',list);
  by('cards').hidden=list;
  by('compact').hidden=!list||!chosen.length;
  by('empty').hidden=chosen.length>0;
  by('cards').replaceChildren(...(list?[]:chosen.map(e=>e.card)));
  by('rows').replaceChildren(...(list?chosen.map(e=>e.row):[]));
  for(const [id,ascending,descending] of [['byName','zh','zhBack'],['byDate','earliest','latest']]){
    const btn=by(id),dir=order===ascending?'ascending':order===descending?'descending':'none';
    btn.parentElement.setAttribute('aria-sort',dir);
    btn.querySelector('span').textContent=dir==='ascending'?'▲':dir==='descending'?'▼':'↕';
  }
  const mods=chosen.filter(e=>e.game.parent).length;
  const total=chosen.reduce((sum,e)=>sum+e.game.versions.length,0);
  by('count').textContent=[chosen.length>mods?(chosen.length-mods)+' 款游戏':'',mods?mods+' 个模组':'',total+' 个补丁包'].filter(Boolean).join(' / ');
}
function selectGame(game){
  selected=game;
  if(!game)by('query').value='';
  render();
}
by('tree').firstElementChild.onclick=by('home').onclick=by('all').onclick=by('reset').onclick=()=>selectGame(null);
by('query').oninput=()=>{selected=null;render();};
by('search').onsubmit=e=>{e.preventDefault();selected=null;render();by('catalog').scrollIntoView({block:'nearest'});};
function setOrder(order){
  by('sort').value=order;
  render();
  saveSettings();
}
by('sort').onchange=()=>setOrder(by('sort').value);
by('byName').onclick=()=>setOrder(by('sort').value==='zh'?'zhBack':'zh');
by('byDate').onclick=()=>setOrder(by('sort').value==='latest'?'earliest':'latest');
for(const id of ['grid','list'])by(id).onclick=()=>{view=id;render();saveSettings();};
by('query').value=new URLSearchParams(location.search).get('q')||'';
render();
document.querySelectorAll('[data-help]').forEach(button=>button.onclick=()=>{
  const n=Number(button.dataset.help);
  const parts=by('helpBox').querySelectorAll('section');
  parts.forEach((s,i)=>s.classList.toggle('chosen',i===n-1));
  by('helpBox').showModal();
  by('helpBox').scrollTop=n?Math.max(0,parts[n-1].offsetTop-60):0;
});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let size=15;
function changeSize(delta){
  size=Math.min(19,Math.max(14,size+delta));
  document.documentElement.style.fontSize=size+'px';
  by('smaller').disabled=size===14;
  by('bigger').disabled=size===19;
}
by('smaller').onclick=()=>changeSize(-1);
by('bigger').onclick=()=>changeSize(1);
