// Run from the repository root with Node 22+. Only the current public, approved
// directory is published to Pages. Neither the review queue nor the source
// screenshots are checked into Git. Any incomplete refresh keeps the last deploy.
import fs from 'node:fs/promises'
import path from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'

const site='https://shefixes.blue-betta-4984.chatgpt.site'
const url='https://11233ghhjkk.github.io/shefixes/'
const preferred='https://www.shefixes.space/'
// Both public Pages hosts should have an independent reachable fallback.
const backupLite=url===preferred?new URL('/shefixes/lite/','https://11233ghhjkk.github.io').href:preferred+'lite/'
// Public IndexNow ownership file. Only the canonical host serves it.
const indexNowFile='c4b0f5ca982a45a8beb26fac95b66c9d'
const files=['index.html','map.css','map.js','women.webp','favicon.svg','mark.svg','read.js','chinese.txt','credits.txt','shefixes-share.jpg']
const dist=await fs.mkdtemp(path.join(process.cwd(),'_pages-'))
const output=async k=>{if(process.env.GITHUB_OUTPUT)await fs.appendFile(process.env.GITHUB_OUTPUT,k+'\n')}
async function get(rel,kind){
 for(let attempt=0;attempt<3;attempt++){
  try{
   const r=await fetch(site+rel,{redirect:'error',headers:{accept:kind},signal:AbortSignal.timeout(24000)})
   if(!r.ok||!r.headers.get('content-type')?.toLowerCase().startsWith(kind))throw Error('Unexpected public response: '+r.status)
   const buf=Buffer.from(await r.arrayBuffer())
   assert(buf.length>0&&buf.length<14000000)
   return buf
  }catch(e){if(attempt===2)throw e;await delay((attempt+1)*1300)}
 }
}
const read=async()=>{
 const b=JSON.parse((await get('/api/map','application/json')).toString())
 assert(b.owner===false&&!('queue' in b)&&!('hidden' in b)&&Array.isArray(b.profiles))
 const ids=new Set()
 const profiles=b.profiles.map(item=>{
  assert(/^[a-z0-9-]{1,60}$/.test(item.id)&&!ids.has(item.id)&&!item.hidden);ids.add(item.id)
  const p={}
  for(const key of ['id','name','type','icon','intro','note','updated','guide','contact','consult','status']){
   if(item[key]!==undefined){assert(typeof item[key]==='string'&&item[key].length<=700);p[key]=item[key]}
  }
  for(const key of ['cities','tags']){assert(Array.isArray(item[key])&&item[key].every(x=>typeof x==='string'&&x.length<=100));p[key]=item[key]}
  assert(p.name)
  if(item.face){
   assert(/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(item.face))
   p.face=item.face
  }
  if(item.panel){
   assert.equal(item.panel,'/api/sheets/'+p.id+'.jpg')
   p.panel='./sheets/'+p.id+'.jpg'
   p.excerpt=!!item.excerpt
  }
  return p
 })
 const wishes=Object.fromEntries(Object.entries(b.wishes).filter(([city,n])=>/^[\u3400-\u9fff·]{2,18}$/.test(city)&&Number.isSafeInteger(n)&&n>0))
 return {profiles,wishes}
}
// Public, text-only rendering for slow connections. No images, trackers or JavaScript.
function liteDirectory(profiles,pages){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const groups=new Map();
 for(const p of profiles){
  if(p.hidden)continue;
  const names=p.status||!p.cities.length?['城市待定']:[...new Set(p.cities)];
  for(const name of names){if(!groups.has(name))groups.set(name,[]);groups.get(name).push(p)}
 }
 const ordered=Array.from(groups).sort(([a],[b])=>a==='城市待定'?1:b==='城市待定'?-1:a.localeCompare(b,'zh-CN'));
 const nav=ordered.map(([city,items],i)=>'<a href="#c'+i+'">'+esc(city)+' <small>'+items.length+'</small></a>').join('');
 const rows=ordered.map(([city,items],i)=>'<section id="c'+i+'"><h2>'+esc(city)+'<a href="#top">选城市</a></h2>'+items.map(p=>
  '<article><strong>'+esc(p.name)+'</strong><p>'+esc(p.tags.join(' · ')||'服务项目请查看主页')+'</p>'+
  (p.consult?'<p>预约请核对小红书昵称「'+esc(p.consult)+'」</p>':'')+
  '<a href="../#scope-'+encodeURIComponent(p.id)+'">本人修改业务范围</a></article>').join('')+'</section>').join('');
 const alt=pages?backupLite:'https://www.shefixes.space/lite/';
 return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex,follow"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';style-src \'unsafe-inline\';base-uri \'none\';form-action \'none\'"><title>她在修 · 轻量名录</title>'+
 '<style>*{box-sizing:border-box}body{max-width:45rem;margin:auto;padding:1.2rem;background:#fbf9ff;color:#352549;font:1rem/1.6 system-ui,sans-serif}a{color:#6337af;text-underline-offset:.2em}h1{font-size:1.7rem;margin:1.5rem 0 .4rem}h2{display:flex;align-items:center;justify-content:space-between;font-size:1.25rem;margin:1.6rem 0 .45rem}h2 a,article a,small{font-size:.91rem;font-weight:400}nav{display:flex;gap:.45rem;flex-wrap:wrap;margin:1rem 0}nav a{border:1px solid #dfd1f6;border-radius:1.4rem;background:white;text-decoration:none;padding:.46rem .8rem}section{scroll-margin:1rem}article{padding:.9rem 1rem;margin:.5rem 0;border-radius:1rem;background:white;border:1px solid #eae3f5;overflow-wrap:anywhere}p{margin:.28rem 0;color:#564867}footer{margin:2rem 0}</style></head>'+
 '<body id="top"><a href="../">打开完整地图</a>　<a href="'+alt+'">换个入口</a><h1>她在修 · 轻量名录</h1><p>无需登录。选城市，复制昵称到小红书搜索，核对主页和服务范围。也可以用浏览器的「在页面中查找」搜工种。</p><nav aria-label="按城市查找">'+nav+'</nav><main>'+rows+'</main><footer>公益信息导航，查询和收录免费。收录不代表资质认证。多地服务账号会在不同城市出现。<p><a href="#top">回到城市列表</a></p></footer></body></html>';
}

const {profiles,wishes}=await read()
const key=createHash('sha256').update(JSON.stringify({profiles,wishes,template:'origin-review-16'})).digest('hex')
let skip=false
if(process.env.GITHUB_EVENT_NAME==='schedule'){
 try{
  const prev=await fetch(url+'sync.json',{signal:AbortSignal.timeout(8000),redirect:'error'})
  if(prev.ok){const s=await prev.json();skip=s.hash===key&&Date.now()-s.time<24*3600000}
 }catch{}
}
await output('publish='+(!skip))
if(skip){console.log('Public data unchanged.');process.exit(0)}
for(const n of files)await fs.copyFile(path.join('web',n),path.join(dist,n))
await fs.mkdir(path.join(dist,'sheets'))
let images=0
for(let idx=0;idx<profiles.length;idx+=4){
 await Promise.all(profiles.slice(idx,idx+4).filter(p=>p.panel).map(async p=>{
  const buf=await get('/api/sheets/'+p.id+'.jpg','image/jpeg')
  assert(buf[0]===255&&buf[1]===216&&buf[buf.length-2]===255&&buf[buf.length-1]===217)
  await fs.writeFile(path.join(dist,p.panel),buf);images++
 }))
}
const second=await read()
assert.deepEqual(second.profiles,profiles,'Public directory changed mid-build. Retry with the latest list.')
const stamp=new Date().toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'}).slice(0,16)
await fs.writeFile(path.join(dist,'directory.json'),JSON.stringify({profiles,wishes,stamp}))
// Make the first view a single self-contained document. A slow or failed secondary
// request must never leave the map or the public directory blank.
const safeData=JSON.stringify({profiles,wishes,stamp}).replace(/</g,'\\u003c')
const readText=async name=>(await fs.readFile(path.join('web',name),'utf8')).replace(/\r\n?/g,'\n').replaceAll('https://shefixes.space/lite/',backupLite)
const publicScript=await readText('map.js')
await fs.writeFile(path.join(dist,'map.js'),publicScript)
const script=publicScript.replace('const init=await request();',()=> 'const init='+safeData+';')
assert(!script.includes('const init=await request();')&&!/<\/script\b/i.test(script))
const hash=createHash('sha256').update(script).digest('base64')
const css=await readText('map.css')
const webp=await fs.readFile('web/women.webp')
const favicon=await fs.readFile('web/mark.svg')
// The same city list is visible before and after the map becomes interactive.
const places=[...new Set(profiles.filter(p=>!p.status).flatMap(p=>p.cities))]
 .filter(c=>/^[\u3400-\u9fff·]{2,18}$/.test(c)).sort((a,b)=>a.localeCompare(b,'zh-CN'))
const coverage=places.length?'<p style="margin:.4rem 0">已点亮的城市有'+places.join('、')+'。</p>':''
const html=(await readText('index.html'))
 .replace('   </section>\n   <noscript>',coverage+'\n   </section>\n   <noscript>')
 .replace('href="./mark.svg"','href="data:image/svg+xml;base64,'+favicon.toString('base64')+'"')
 .replace("script-src 'self' 'wasm-unsafe-eval';","script-src 'self' 'wasm-unsafe-eval' 'sha256-"+hash+"';")
 .replace('<link rel="stylesheet" href="./map.css?v=pages1">',()=>'<style>'+css+'</style>')
 .replace('src="./women.webp"','src="data:image/webp;base64,'+webp.toString('base64')+'"')
 .replace('<script src="./map.js?v=pages1" defer></script>',()=>'<script>'+script+'</script>')
assert(html.includes(backupLite)&&!html.includes('https://shefixes.space/lite/'))
assert(html.includes(hash)&&html.includes('const init='+safeData)&&html.includes('<style>')&&!html.includes('?v=pages1'))
await fs.writeFile(path.join(dist,'index.html'),html)
await fs.mkdir(path.join(dist,'lite'))
await fs.writeFile(path.join(dist,'lite','index.html'),liteDirectory(profiles,true))
// A fixed destination only. No account data, query string or arbitrary return URL is forwarded.
if(url===preferred){
 const admin=site+'/review'
 const page='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\';style-src \'unsafe-inline\';base-uri \'none\';form-action \'none\'"><meta http-equiv="refresh" content="0;url='+admin+'"><title>她在修 · 整理者后台</title></head><body style="font:1rem/1.7 system-ui,sans-serif;color:#352549;background:#fbf9ff;margin:3rem auto;max-width:32rem;padding:1rem"><h1 style="font-size:1.55rem">她在修 · 整理者后台</h1><p>正在打开原站审核后台。跳转后请使用站长账号登录。</p><a style="color:#623598" rel="noreferrer" href="'+admin+'">手动打开审核后台</a><p>查找或推荐师傅无需登录。<a href="/">回到地图</a></p></body></html>'
 await fs.mkdir(path.join(dist,'review'))
 await fs.writeFile(path.join(dist,'review','index.html'),page)
}
await fs.writeFile(path.join(dist,'sync.json'),JSON.stringify({hash:key,time:Date.now()}))
await fs.writeFile(path.join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+preferred+'</loc></url></urlset>\n')
assert(html.includes('rel="canonical" href="'+preferred+'"')&&html.includes(coverage))
await fs.writeFile(path.join(dist,'robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: '+preferred+'sitemap.xml\n')
if(url===preferred)await fs.writeFile(path.join(dist,indexNowFile+'.txt'),indexNowFile)
await output('directory='+path.basename(dist))
console.log('Built',profiles.length,'public profiles,',images,'local images in',path.basename(dist))
