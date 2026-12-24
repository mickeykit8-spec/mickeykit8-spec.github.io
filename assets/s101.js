// SEO 101 by mickeyseo: progress, mini-games, filters and free tools (no libraries)
(function(){
var KEY='mickeyseo-seo101', still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var TASKS={1:{l1cards:20,l1q1:20,l1q2:20},2:{l2sim:20,l2q1:30,l2q2:30},3:{l3s1:25,l3s2:25,l3s3:25,l3s4:25},4:{l4links:30,l4q1:30,l4q2:30,l4q3:30}}, TOTAL=360;
var NAMES={1:'รู้จัก SEO และ Google',2:'พลังของ Keyword',3:'ปรับหน้าเว็บ On-Page',4:'ลิงก์และความน่าเชื่อถือ'};
var URLS={1:'seo-kue-arai',2:'keyword-research',3:'on-page-seo',4:'backlink-dofollow-nofollow'};
var REPLAY=false;
var S; try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.tasks=S.tasks||{}; S.hearts=S.hearts==null?3:S.hearts; S.streak=S.streak||0; S.chk=S.chk||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var DK=function(x){return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()};
(function(){var d=new Date(),t=DK(d),y=DK(new Date(d-864e5)); if(S.last&&S.last!==t&&S.last!==y)S.streak=0})();
function bump(){var d=new Date(),t=DK(d),y=DK(new Date(d-864e5)); if(S.last!==t){S.streak=S.last===y?S.streak+1:1; S.last=t}}
function xp(){var n=0;for(var l in TASKS)for(var id in TASKS[l])if(S.tasks[id])n+=TASKS[l][id];return n}
function lvDone(l){for(var id in TASKS[l])if(!S.tasks[id])return false;return true}
function lvXp(l){var n=0;for(var id in TASKS[l])if(S.tasks[id])n+=TASKS[l][id];return n}
function lvMax(l){var n=0;for(var id in TASKS[l])n+=TASKS[l][id];return n}
function done(){var n=0;for(var l=1;l<=4;l++)if(lvDone(l))n++;return n}
function next(){for(var l=1;l<=4;l++)if(!lvDone(l))return l;return 0}
var base=(function(){var s=$('script[src*="assets/s101.js"]');return s?s.getAttribute('src').replace(/assets\/s101\.js.*$/,''):''})();
function set(sel,v){$$(sel).forEach(function(e){e.textContent=v})}
function render(){
 var x=xp(),p=Math.round(x/TOTAL*100),d=done(),n=next();
 set('[data-xp]',x); set('[data-streak]',S.streak); set('[data-hearts]',S.hearts); set('[data-xp-text]',x+' / '+TOTAL); set('[data-done]',d);
 $$('[data-xpbar],[data-xp-fill]').forEach(function(e){e.style.setProperty('--p',p+'%')});
 set('[data-left]',d>=4?'ผ่านครบทั้ง 4 ด่านแล้ว':'เหลืออีก '+(4-d)+' ด่าน · ยังเก็บได้อีก '+(TOTAL-x)+' XP');
 for(var l=1;l<=4;l++){
  var q=$('.qn[data-q="'+l+'"]'),c=$('[data-chip="'+l+'"]'),b=$('[data-go="'+l+'"]');
  if(q)q.classList.toggle('done',lvDone(l));
  var st=lvDone(l)?2:(lvXp(l)?1:0); if(c){c.className='st8'+(st===2?' ok':(l===n?' now':''));c.textContent=st===2?'ผ่านแล้ว':(l===n?(st===1?'กำลังเล่น':(x?'ด่านต่อไป':'เริ่มที่นี่')):(st===1?'เล่นไปบางส่วน':'เปิดแล้ว'))}
  if(b)b.firstChild.nodeValue=st===2?'เล่นอีกครั้ง ':(st===1?'เล่นต่อ ':'เล่น ');
  set('[data-lvxp="'+l+'"]',lvXp(l)+' / '+lvMax(l));
 }
 $$('[data-continue]').forEach(function(a){a.setAttribute('href',n?base+'seo-101/'+URLS[n]+'/':base+'certificate/')});
 $$('[data-continue-label]').forEach(function(a){a.textContent=n?(lvXp(n)?'เล่นต่อด่านที่ '+n:(x?'เริ่มด่านที่ '+n:'เริ่มภารกิจ')):'รับใบประกาศ'});
 if(!REPLAY)$$('[data-task]').forEach(function(t){t.classList.toggle('won',!!S.tasks[t.getAttribute('data-task')])});
 $$('.prog-steps li[data-t]').forEach(function(li){var id=li.getAttribute('data-t'),t=$('[data-task="'+id+'"]'); li.classList.toggle('ok',REPLAY?!!(t&&t.classList.contains('won')):!!S.tasks[id])});
 var cert=$('.cert'); if(cert){cert.classList.toggle('open',d>=4); var nm=$('#cname'); var ok=d>=4&&nm&&nm.value.trim(); $$('[data-cert-dl],[data-cert-copy]').forEach(function(b){b.disabled=!ok})}
 var bl=+document.body.getAttribute('data-level'); if(bl)$$('[data-replay]').forEach(function(b){b.hidden=!lvXp(bl)});
 var BL0=+document.body.getAttribute('data-level'); $$('[data-next-cta]').forEach(function(a){if(d>=4&&(!BL0||BL0>=4)){a.setAttribute('href',base+'certificate/'); a.innerHTML='รับใบประกาศ'}});
 var BL=+document.body.getAttribute('data-level'); if(BL)document.body.classList.toggle('lvdone',!REPLAY&&lvDone(BL));
 $$('.kw').forEach(function(k){var b=k.closest('[data-task]'); if(b&&S.tasks[b.getAttribute('data-task')]){var o=$('[data-say-out]',b); if(o&&o.textContent==='แตะคำไหนก็ได้เพื่อเริ่ม')o.textContent='ดูครบทุกคำแล้ว แตะคำไหนก็ได้เพื่อเทียบอีกครั้ง'}});
 $$('[data-cert-dl]').forEach(function(x){if(x.dataset.made)x.lastChild.textContent=' ดาวน์โหลดอีกครั้ง'});
 $$('.kw').forEach(function(k){var b=k.closest('[data-task]'); if(!b||!S.tasks[b.getAttribute('data-task')]||$('.kw button[aria-pressed="true"]',b))return; var t=$$('.kw button',b).pop(); if(!t)return; t.setAttribute('aria-pressed','true'); ['v','c','i'].forEach(function(q){var v=+t.getAttribute('data-'+q),f=$('[data-mf="'+q+'"]',b),m=$('[data-m="'+q+'"]',b); if(f)f.style.setProperty('--fw',v+'%'); if(m)m.textContent=v>66?'สูง':v>33?'กลาง':'ต่ำ'})});
 $$('.task .th .x').forEach(function(x){var t=x.closest('.task'); if(!x.dataset.orig)x.dataset.orig=x.textContent; x.textContent=t.classList.contains('won')?'ได้ XP แล้ว ✓':(document.body.classList.contains('replaying')?'รอบทวน':x.dataset.orig)});
 $$('[data-name-out]').forEach(function(e){if(S.name)e.textContent=S.name});
 if(!REPLAY)$$('[data-done-text]').forEach(function(p){var l=+p.getAttribute('data-done-lv'); if(lvDone(l)&&!p.dataset.orig){p.dataset.orig=p.textContent; p.textContent=p.getAttribute('data-done-text')}});
 if(document.body.getAttribute('data-page')==='certificate')$$('[data-continue]').forEach(function(a){a.hidden=d>=4});
 set('[data-cert-state]',d>=4?(S.name?'ใบประกาศของคุณพร้อมแล้ว':'ผ่านครบ 4 ด่านแล้ว พิมพ์ชื่อของคุณเพื่อรับใบประกาศ'):'ผ่านแล้ว '+d+' จาก 4 ด่าน');
}
var say=$('p.bubble[data-say]'), small=window.matchMedia&&matchMedia('(max-width:1059px)');
function talk(t,m,quiet){if(say)say.textContent=t; if(!quiet&&small&&small.matches&&document.body.getAttribute('data-level')&&say&&(say.getBoundingClientRect().bottom<70||say.getBoundingClientRect().top>innerHeight-40))coach(t,m); $$('.mascot').forEach(function(b){b.classList.remove('happy','cheer','think','sad'); if(m){void b.getBoundingClientRect(); b.classList.add(m)}})}
function coach(t,m){var o=$('.coach'); if(o)o.parentNode.removeChild(o); var c=document.createElement('div'); c.className='coach'; c.setAttribute('role','status'); var mm=$('.side .mascot'); if(mm){var k=mm.cloneNode(true); k.removeAttribute('data-live'); k.setAttribute('class','mascot'+(m?' '+m:'')); c.appendChild(k)} var sp=document.createElement('span'); sp.textContent=t; c.appendChild(sp); document.body.appendChild(c); clearTimeout(coach.t); coach.t=setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},3400)}
function toast(t){var o=$('.toast'); if(o)o.remove(); var e=document.createElement('div'); e.className='toast'; e.setAttribute('role','status'); e.textContent=t; document.body.appendChild(e); setTimeout(function(){e.remove()},3200)}
function floatXp(n,el){if(!el)return; var r=el.getBoundingClientRect(),f=document.createElement('span'); f.className='xpf'; f.textContent='+'+n+' XP'; f.style.left=Math.max(8,Math.min(innerWidth-100,r.left+r.width/2-40))+'px'; f.style.top=Math.max(76,r.top-12)+'px'; document.body.appendChild(f); setTimeout(function(){f.remove()},1200)}
var cv=$('#confetti'),cx=null,parts=[],raf=0; try{cx=cv&&cv.getContext('2d')}catch(e){}
function confetti(n){if(still||!cx)return; cv.width=innerWidth; cv.height=innerHeight; var cols=['#C8F25A','#FF6F59','#2F55FF','#FFD84D','#FFFFFF'];
 for(var i=0;i<n;i++)parts.push({x:innerWidth*(.3+Math.random()*.4),y:innerHeight*.4,vx:(Math.random()-.5)*10,vy:-Math.random()*10-4,s:6+Math.random()*7,c:cols[i%5],r:Math.random()*6,vr:(Math.random()-.5)*.3,l:80+Math.random()*50});
 if(!raf)raf=requestAnimationFrame(tick)}
function tick(){cx.clearRect(0,0,cv.width,cv.height); parts=parts.filter(function(p){return p.l-->0}); parts.forEach(function(p){p.vy+=.3;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.strokeStyle='#1E1E1E';cx.lineWidth=1.5;cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);cx.strokeRect(-p.s/2,-p.s/3,p.s,p.s*.66);cx.restore()}); raf=parts.length?requestAnimationFrame(tick):0; if(!raf)cx.clearRect(0,0,cv.width,cv.height)}
function lvOf(id){for(var l in TASKS)if(id in TASKS[l])return +l;return 0}
function award(id,el){
 if(S.tasks[id]){if(REPLAY){var tk=$('[data-task="'+id+'"]'); if(tk)tk.classList.add('won'); talk('ถูกต้อง! (XP ข้อนี้ได้ไปแล้ว)','happy'); render(); var all=$$('[data-task]').filter(function(x){return !!TASKS[lvOf(x.getAttribute('data-task'))]}); if(all.length&&all.every(function(x){return x.classList.contains('won')})){REPLAY=false; document.body.classList.remove('replaying'); confetti(90); render(); talk('ทวนครบทั้งด่านอีกรอบแล้ว เก่งมาก!','happy')}}return} var l=lvOf(id),n=TASKS[l][id]; S.tasks[id]=1; bump(); save(); floatXp(n,el); confetti(26);
 if(lvDone(l)){confetti(120); track('level_complete',{level:l}); setTimeout(function(){win(l)},700); talk(done()>=4?'ผ่านครบทั้ง 4 ด่านแล้ว! ไปรับใบประกาศได้เลย':'ผ่านด่านที่ '+l+' แล้ว เยี่ยมมาก! ต่อด้วยด่านที่ '+next()+' กันเลย','cheer'); var nb=$('[data-next-cta]'); if(nb){nb.classList.add('lime'); nb.focus({preventScroll:true})}}
 else talk(['ถูกต้อง! ไปต่อกันเลย','เก่งมาก ได้ XP เพิ่มแล้ว','ใช่เลย! เหลืออีกนิดเดียว'][Math.floor(Math.random()*3)],'happy');
 render()}
function win(l){if($('.win'))return; var w=document.createElement('div'); w.className='win'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','ผ่านด่านที่ '+l);
 var mm=$('.side .mascot')||$('.mascot'); var nn=next(); var nx=nn?'<a class="btn lime" href="'+base+'seo-101/'+URLS[nn]+'/">'+(lvXp(nn)?'เล่นต่อด่านที่ ':'ไปด่านที่ ')+nn+'</a>':'<a class="btn lime" href="'+base+'certificate/">รับใบประกาศ</a><a class="btn" href="'+base+'seo-101/your-page/">ด่านพิเศษ: ตรวจเว็บคุณ</a>';
 w.innerHTML='<div class="card"><div class="mm"></div><p class="num" style="font-weight:700">+'+lvMax(l)+' XP</p><h2>ผ่านด่านที่ '+l+' แล้ว!</h2><p>'+(nn?'ผ่านแล้ว '+done()+' จาก 4 ด่าน เหลืออีก '+(4-done())+' ด่าน ก็ได้ใบประกาศ SEO 101 Master':'ครบทั้ง 4 ด่าน 360 XP ไปใส่ชื่อบนใบประกาศกันเลย')+'</p><div class="row">'+nx+'<button type="button" class="btn" data-x>อ่านบทความด่านนี้</button></div></div>';
 if(mm){var k=mm.cloneNode(true); k.removeAttribute('data-live'); k.setAttribute('class','mascot cheer'); $('.mm',w).appendChild(k)}
 document.body.appendChild(w); inert(true); var f=$('a,button',w); if(f)f.focus();
 function shut(){if(w.parentNode)w.parentNode.removeChild(w); inert(false); var r=$('[data-next-cta]'); if(r)r.focus({preventScroll:true})}
 $('[data-x]',w).addEventListener('click',function(){shut(); var r=$('#read'); if(r)r.scrollIntoView({behavior:still?'auto':'smooth'})}); w.addEventListener('click',function(e){if(e.target===w)shut()}); document.addEventListener('keydown',function k(e){if(e.key==='Escape'){shut();document.removeEventListener('keydown',k)}})}
function inert(on){$$('header,main,.bn,footer').forEach(function(e){if(on)e.setAttribute('inert','');else e.removeAttribute('inert')})}
function wrong(){if(REPLAY){talk('ยังไม่ใช่ รอบทวนไม่เสียหัวใจ ลองใหม่ได้เลย','think');return} S.hearts=Math.max(0,S.hearts-1); save(); render(); if(!S.hearts){out()} else talk('ยังไม่ใช่ ไม่เป็นไร ลองอ่านคำใบ้แล้วตอบใหม่นะ','sad')}
function out(){if($('.win'))return; talk('หัวใจหมดแล้ว อ่านสรุปของด่านนี้ก่อน แล้วค่อยลองใหม่นะ','sad',true); var w=document.createElement('div'); w.className='win'; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label','หัวใจหมดแล้ว');
 w.innerHTML='<div class="card"><p class="num" style="font:700 40px/1 var(--num)">0 ♥</p><h2>หัวใจหมดแล้ว</h2><p>ไม่เป็นไร อ่านสรุปของด่านนี้สั้น ๆ ก่อน แล้วครอว์ลี่จะเติมหัวใจให้ครบ 3 ดวง</p><div class="row"><button type="button" class="btn lime" data-r>อ่านสรุป แล้วเติมหัวใจ</button></div></div>';
 document.body.appendChild(w); inert(true); var b=$('[data-r]',w); b.focus(); b.addEventListener('click',function(){S.hearts=3; save(); render(); talk('เติมหัวใจครบ 3 ดวงแล้ว อ่านสรุปแล้วลองใหม่ได้เลย','happy',true); if(w.parentNode)w.parentNode.removeChild(w); inert(false); var r=$('.tldr')||$('#read'); if(r)r.scrollIntoView({behavior:still?'auto':'smooth',block:'center'}); toast('เติมหัวใจครบ 3 ดวงแล้ว')})}
function noHearts(){return S.hearts<=0}
// clicks
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('.flip,.opt,.kw button,.tog button,.term,.tabs button,.chk button,[data-copy-out]');
 if(!t){hideTip();return}
 if(t.matches('.term')){showTip(t);return}
 if(t.matches('.flip')){t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true'); t.dataset.seen=1; var b=t.closest('[data-task]'); var left=$$('.flip',b).filter(function(f){return !f.dataset.seen}).length; if(!left)award(b.getAttribute('data-task'),t); else talk('พลิกอีก '+left+' ใบ แล้วรับ XP','think'); return}
 if(t.matches('.opt')){answer(t);return}
 if(t.matches('.kw button')){kw(t);return}
 if(t.matches('.tog button')){var row=t.closest('.lrow'); $$('button',row).forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')}); juice(t.closest('[data-task]'),t); return}
 if(t.matches('.tabs button')){var g=t.closest('.tabs'); $$('button',g).forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')}); filter(g.getAttribute('data-for')); return}
 if(t.matches('.chk button')){t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true'); S.chk[t.getAttribute('data-c')]=t.getAttribute('aria-pressed')==='true'; save(); chk(); return}
 if(t.matches('[data-copy-out]')){var o=$(t.getAttribute('data-copy-out')); copy(o.textContent,t); return}
});
function copy(s,btn){var ok=function(){var l=btn.textContent; btn.textContent='คัดลอกแล้ว'; setTimeout(function(){btn.textContent=l},1600)};
 if(navigator.clipboard)navigator.clipboard.writeText(s).then(ok,function(){fallback()}); else fallback();
 function fallback(){var ta=document.createElement('textarea'); ta.value=s; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');ok()}catch(e){} ta.remove()}}
function answer(o){var q=o.closest('.quiz'); if(!q||o.disabled)return; if(noHearts()){out();return} var id=q.getAttribute('data-task'),fb=$('.fb',q),ok=o.hasAttribute('data-ok'),slot=q.getAttribute('data-slot');
 if(slot)set('[data-serp="'+slot+'"]',o.getAttribute('data-val'));
 if(ok){$$('.opt',q).forEach(function(x){x.disabled=true}); o.classList.add('right'); fb.className='fb show ok'; fb.textContent=fb.getAttribute('data-yes'); award(id,o); if(slot)health()}
 else{o.classList.add('wrong'); o.disabled=true; fb.className='fb show no'; fb.textContent=fb.getAttribute('data-no'); wrong(); if(slot)health(o)}
 if(!$('.win')){fb.setAttribute('tabindex','-1'); try{fb.focus({preventScroll:true})}catch(e){fb.focus()}}}
function health(){var qs=$$('[data-slot]'); if(!qs.length)return; var n=qs.filter(function(q){return !!$('.opt.right',q)}).length,h=20+n*20;
 $$('.ring').forEach(function(r){$('.fg',r).setAttribute('stroke-dashoffset',100-h); r.classList.toggle('good',h>=100)}); set('[data-health]',h+'%')}
function kw(t){var b=t.closest('[data-task]'); $$('.kw button',b).forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')}); t.classList.add('seen');
 ['v','c','i'].forEach(function(k){var v=+t.getAttribute('data-'+k); $('[data-mf="'+k+'"]',b).style.setProperty('--fw',v+'%'); $('[data-m="'+k+'"]',b).textContent=v>66?'สูง':v>33?'กลาง':'ต่ำ'});
 $('[data-say-out]',b).textContent=t.getAttribute('data-note');
 var left=$$('.kw button',b).filter(function(x){return !x.classList.contains('seen')}).length; if(!left)award(b.getAttribute('data-task'),t); else talk('ลองอีก '+left+' คำ แล้วเทียบกัน','think')}
function juice(b,el){if(!b)return; var w=$$('.lrow',b).reduce(function(a,r){var d=$('[data-t="do"]',r); return a+(d&&d.getAttribute('aria-pressed')==='true'?+r.getAttribute('data-w'):0)},0);
 $('[data-juice]',b).style.setProperty('--fw',w+'%'); set('[data-juice-n]',w+'%'); if(w>=100&&el)award(b.getAttribute('data-task'),el)}
// tooltips
var tip=null; function hideTip(){if(tip){tip.remove();tip=null}}
function showTip(t){var same=tip&&tip._f===t; hideTip(); if(same)return; tip=document.createElement('span'); tip.className='tip'; tip.setAttribute('role','tooltip'); tip.textContent=t.getAttribute('data-tip'); tip._f=t; document.body.appendChild(tip); var r=t.getBoundingClientRect(),w=tip.offsetWidth; tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+scrollX))+'px'; tip.style.top=(r.bottom+scrollY+8)+'px'}
document.addEventListener('keydown',function(e){if(e.key==='Escape')hideTip()});
// filters (library, tools, glossary)
function norm(x){return (x||'').toLowerCase().replace(/[\u0E48-\u0E4B]/g,'').replace(/ค์/g,'ก์').replace(/แบ็ค|แบค/g,'แบ็ก').replace(/\s+/g,' ')}
function filter(id){var root=$('#'+id); if(!root)return; var q=norm(($('[data-q-for="'+id+'"]')||{}).value||'').trim();
 var tabs=$$('.tabs[data-for="'+id+'"]'),keys={}; tabs.forEach(function(g){var on=$('button[aria-pressed=true]',g); keys[g.getAttribute('data-key')]=on?on.getAttribute('data-v'):''});
 var n=0; $$('[data-item]',root).forEach(function(it){var show=(!q||norm(it.textContent+' '+(it.getAttribute('data-alias')||'')).indexOf(q)>-1); for(var k in keys)if(keys[k]&&it.getAttribute('data-'+k)!==keys[k])show=false; it.hidden=!show; if(show)n++});
 set('[data-count="'+id+'"]',n); var em=$('[data-empty="'+id+'"]'); if(em)em.hidden=n>0}
$$('[data-q-for]').forEach(function(i){i.addEventListener('input',function(){filter(i.getAttribute('data-q-for'))})});
// readiness checklist
function chk(){var bs=$$('.chk button'); if(!bs.length)return; var n=bs.filter(function(b){return b.getAttribute('aria-pressed')==='true'}).length,p=Math.round(n/bs.length*100);
 set('[data-chk-n]',n); set('[data-chk-p]',p+'%'); $$('[data-chk-bar]').forEach(function(e){e.style.setProperty('--p',p+'%')});
 set('[data-chk-say]',p>=90?'พร้อมมาก เหลือแค่ทดสอบใน AI ทุกเดือน':p>=50?'มาได้ครึ่งทางแล้ว เก็บข้อที่เหลือทีละข้อ':'ยังต้องเก็บอีกหลายจุด เริ่มจากข้อที่ทำได้วันนี้')}
$$('.chk button').forEach(function(b){if(S.chk[b.getAttribute('data-c')])b.setAttribute('aria-pressed','true')}); chk();
// free tools
var THW=/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g;
function glen(s){return s.replace(THW,'').length}
function lenUI(inp,max,min){var n=glen(inp.value),c=$('[data-len="'+inp.id+'"]'),b=$('[data-lenbar="'+inp.id+'"]'); if(c){c.textContent=n+' / '+max; c.className='c '+(n>max||(min&&n&&n<min)?'bad':(n?'ok':''))} if(b){b.style.setProperty('--p',Math.min(100,n/max*100)+'%'); b.classList.toggle('bad',n>max)} return n}
var st=$('#t-title'),sd=$('#t-desc'),su=$('#t-url'),sk=$('#t-kw');
function serp(){if(!st)return; var tn=lenUI(st,60,30),dn=lenUI(sd,155,50),k=(sk.value||'').trim().toLowerCase(),t=st.value.trim(),d=sd.value.trim(),u=(su.value||'').trim()||'example.com';
 set('[data-sp="t"]',t||'ชื่อหน้าของคุณจะแสดงตรงนี้'); set('[data-sp="d"]',d||'คำอธิบายหน้าจะแสดงตรงนี้ ถ้าไม่เขียน Google จะดึงข้อความในหน้ามาแสดงเอง'); set('[data-sp="u"]',u.replace(/^https?:\/\//,''));
 var tips=[];
 tips.push([tn>=30&&tn<=60,tn?(tn>60?'ชื่อหน้ายาว '+tn+' ตัวอักษร อาจถูกตัดท้าย ลองให้เหลือไม่เกิน 60':(tn<30?'ชื่อหน้าสั้นไป ใส่จุดเด่นหรือชื่อแบรนด์เพิ่มได้':'ความยาวชื่อหน้าพอดี')):'ยังไม่ได้ใส่ชื่อหน้า']);
 tips.push([dn>=110&&dn<=155,dn?(dn>155?'คำอธิบายยาว '+dn+' ตัวอักษร อาจถูกตัด':(dn<50?'คำอธิบายสั้นไป บอกประโยชน์และชวนให้กดเพิ่มได้':(dn<110?'ใช้ได้ แต่ยังเพิ่มได้อีก ลองเขียนให้ได้ราว 110–155 ตัวอักษร':'ความยาวคำอธิบายพอดี'))):'ยังไม่ได้ใส่คำอธิบาย']);
 if(k){var p=t.toLowerCase().indexOf(k); tips.push([p>-1&&p<=20,p<0?'ชื่อหน้ายังไม่มีคีย์เวิร์ด "'+k+'"':(p>20?'คีย์เวิร์ดอยู่ท้ายชื่อหน้า ลองย้ายมาไว้ช่วงต้น':'คีย์เวิร์ดอยู่ช่วงต้นของชื่อหน้า ดีมาก')]); tips.push([d.toLowerCase().indexOf(k)>-1,d.toLowerCase().indexOf(k)>-1?'คำอธิบายมีคีย์เวิร์ด Google มักทำตัวหนาให้':'ลองใส่คีย์เวิร์ดในคำอธิบายด้วย'])}
 var ul=$('[data-sp-tips]'); ul.innerHTML=''; tips.forEach(function(x){var li=document.createElement('li'); if(!x[0])li.className='no'; li.textContent=x[1]; ul.appendChild(li)})}
[st,sd,su,sk].forEach(function(i){if(i)i.addEventListener('input',serp)}); serp();
// slug
var sl=$('#t-slug'); function slug(){if(!sl)return; var v=sl.value.trim().toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9\u0E00-\u0E7F]+/g,'-').replace(/^-+|-+$/g,'').replace(/-{2,}/g,'-'); var th=/[\u0E00-\u0E7F]/.test(v);
 set('#slug-out',v?'/'+v+'/':'/your-page/'); set('[data-slug-note]',th?'มีตัวอักษรไทยใน URL ใช้ได้ แต่เวลาแชร์ลิงก์จะยาวเป็นรหัส % แนะนำให้ใช้คำอังกฤษหรือคำอ่าน เช่น seo-kue-arai':'URL สั้น อ่านรู้เรื่อง ใช้ขีดกลางคั่นคำ')}
if(sl){sl.addEventListener('input',slug);slug()}
// faq schema
var fq=$('#t-faq'); function faq(){if(!fq)return; var rows=fq.value.split(/\n\s*\n/).map(function(b){var l=b.trim().split('\n');return {q:(l.shift()||'').replace(/^(ถาม|q)\s*[:：]\s*/i,'').trim(),a:l.join(' ').replace(/^(ตอบ|a)\s*[:：]\s*/i,'').trim()}}).filter(function(x){return x.q&&x.a});
 var all=fq.value.split(/\n\s*\n/).filter(function(b){return b.trim()}).length, wn=$('[data-faq-warn]'); if(wn){wn.hidden=all===rows.length; wn.textContent='มี '+(all-rows.length)+' ข้อที่ยังไม่มีคำตอบ ใส่คำตอบในบรรทัดถัดจากคำถาม'}
 var o={"@context":"https://schema.org","@type":"FAQPage","mainEntity":rows.map(function(x){return {"@type":"Question","name":x.q,"acceptedAnswer":{"@type":"Answer","text":x.a}}})};
 set('#faq-out','<script type="application/ld+json">\n'+JSON.stringify(o,null,2)+'\n<\/script>'); set('[data-faq-n]',rows.length)}
if(fq){fq.addEventListener('input',faq);faq()}
// intent sorter
var ki=$('#t-intent'); var RULES=[['ซื้อ',/(ซื้อ|ราคา|โปร|ส่วนลด|ส่งฟรี|สั่ง|จอง|ใกล้ฉัน|ใกล้ๆ|เปิดกี่โมง|buy|price|order|book|near me)/i],['เปรียบเทียบ',/(ดีไหม|ไหนดี|ยี่ห้อไหน|อันไหนดี|เทียบ|รีวิว|ที่สุด|แนะนำ|vs|best|review|top)/i],['หาข้อมูล',/(คืออะไร|วิธี|ทำไม|อย่างไร|ยังไง|ต่างกัน|เท่าไร|กี่|what|how|why|guide)/i]];
function intent(){if(!ki)return; var out={'ซื้อ':[],'เปรียบเทียบ':[],'หาข้อมูล':[],'ยังไม่แน่ใจ':[]}; ki.value.split('\n').map(function(s){return s.trim()}).filter(Boolean).forEach(function(k){for(var i=0;i<RULES.length;i++)if(RULES[i][1].test(k)){out[RULES[i][0]].push(k);return} out['ยังไม่แน่ใจ'].push(k)});
 var box=$('#intent-out'); box.innerHTML=''; Object.keys(out).forEach(function(g){if(g==='ยังไม่แน่ใจ'&&!out[g].length)return; var d=document.createElement('div'); d.className='box'; d.style.boxShadow='var(--sh2)'; var h=document.createElement('h3'); h.style.fontSize='17px'; h.textContent=g+' ('+out[g].length+')'; d.appendChild(h); var p=document.createElement('p'); p.className='small muted'; p.textContent={'ซื้อ':'ตอบด้วยหน้าสินค้า หน้าบริการ หรือหน้าจอง','เปรียบเทียบ':'ตอบด้วยหน้ารีวิวหรือหน้าเปรียบเทียบ','หาข้อมูล':'ตอบด้วยบทความหรือคู่มือ','ยังไม่แน่ใจ':'ลองค้นใน Google แล้วดูว่าหน้าที่ติดอันดับเป็นแบบไหน'}[g]; d.appendChild(p); var ul=document.createElement('ul'); ul.style.margin='8px 0 0'; ul.style.paddingLeft='20px'; out[g].forEach(function(k){var li=document.createElement('li'); li.textContent=k; ul.appendChild(li)}); d.appendChild(ul); box.appendChild(d)})}
if(ki){ki.addEventListener('input',intent);intent()}
function restore(){
 $$('.quiz').forEach(function(q){if(!S.tasks[q.getAttribute('data-task')])return; var o=$('.opt[data-ok]',q); $$('.opt',q).forEach(function(x){x.disabled=true}); o.classList.add('right'); var sl=q.getAttribute('data-slot'); if(sl)set('[data-serp="'+sl+'"]',o.getAttribute('data-val')); var fb=$('.fb',q); fb.className='fb show ok'; fb.textContent=fb.getAttribute('data-yes')});
 $$('[data-task]').forEach(function(b){if(!S.tasks[b.getAttribute('data-task')])return; $$('.flip',b).forEach(function(f){f.dataset.seen=1}); $$('.kw button',b).forEach(function(x){x.classList.add('seen')}); $$('.lrow',b).forEach(function(r){$$('button',r).forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-t')==='do'?'true':'false')})}); if($('.lrow',b))juice(b)})}
function replay(){
 $$('.quiz').forEach(function(q){$$('.opt',q).forEach(function(x){x.disabled=false; x.classList.remove('right','wrong')}); var fb=$('.fb',q); fb.className='fb'; fb.textContent=''; var sl=q.getAttribute('data-slot'); if(sl){var o=$$('.opt',q)[0]; set('[data-serp="'+sl+'"]',{title:'หน้าแรก',meta:'ยินดีต้อนรับสู่เว็บไซต์ของเรา',h1:'(ยังไม่มี H1)',alt:'IMG_2041.jpg'}[sl])}});
 $$('.flip').forEach(function(f){f.setAttribute('aria-pressed','false'); delete f.dataset.seen});
 $$('.kw button').forEach(function(x){x.classList.remove('seen'); x.setAttribute('aria-pressed','false')});
 $$('.lrow').forEach(function(r){$$('button',r).forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-t')==='no'?'true':'false')})}); $$('[data-task] .lrow').forEach(function(r){juice(r.closest('[data-task]'))});
 $$('[data-task]').forEach(function(t){t.classList.remove('won')}); $$('[data-done-text]').forEach(function(p){if(p.dataset.orig){p.textContent=p.dataset.orig; delete p.dataset.orig}}); REPLAY=true; document.body.classList.add('replaying'); health(); render()}
// certificate
var nm=$('#cname'),outn=$('[data-cert-name]'),msg=$('[data-cert-msg]'),prev=$('[data-cert-img]');
if(nm){nm.value=S.name||''; if(S.name&&outn)outn.textContent=S.name; nm.addEventListener('input',function(){S.name=nm.value.trim().slice(0,40); save(); if(outn)outn.textContent=S.name||'ชื่อของคุณ'; render()})}
function drawCert(){var c=document.createElement('canvas'); c.width=1200; c.height=840; var g=c.getContext('2d');
 g.fillStyle='#FAF9F6'; g.fillRect(0,0,1200,840); g.fillStyle='#1E1E1E'; rr(g,72,72,1068,708,40); g.fill(); g.fillStyle='#FFFFFF'; rr(g,60,60,1068,708,40); g.fill(); g.lineWidth=6; g.strokeStyle='#1E1E1E'; g.stroke();
 g.setLineDash([10,10]); g.lineWidth=3; g.strokeStyle='rgba(30,30,30,.35)'; rr(g,84,84,1020,660,28); g.stroke(); g.setLineDash([]);
 g.fillStyle='#C8F25A'; g.beginPath(); g.arc(600,200,72,0,7); g.fill(); g.lineWidth=6; g.strokeStyle='#1E1E1E'; g.stroke();
 g.fillStyle='#1E1E1E'; g.textAlign='center'; g.font='700 38px "Space Grotesk",Anuphan,sans-serif'; g.fillText('SEO',600,192); g.fillText('101',600,234);
 g.font='700 62px "Space Grotesk",Anuphan,sans-serif'; g.fillText('SEO 101 Master',600,358);
 g.font='500 30px Anuphan,sans-serif'; g.fillStyle='#4A4843'; g.fillText('ใบประกาศนี้มอบให้',600,420);
 g.fillStyle='#1E1E1E'; g.font='700 60px Anuphan,sans-serif'; g.fillText(S.name||'',600,500); g.fillRect(330,526,540,5);
 g.font='500 28px Anuphan,sans-serif'; g.fillStyle='#4A4843'; g.fillText('ผ่าน SEO 101: ผจญภัยโลกการค้นหา ครบ 4 ด่าน · 360 XP',600,590);
 g.fillStyle='#1E1E1E'; g.font='700 26px Anuphan,sans-serif'; g.fillText('ออกให้เมื่อ '+new Date().toLocaleDateString('th-TH-u-ca-gregory',{year:'numeric',month:'long',day:'numeric'}),600,648); g.font='500 24px Anuphan,sans-serif'; g.fillStyle='#4A4843'; g.fillText('Mickey (Pornparit K.) ที่ปรึกษา SEO · mickeyseo',600,690); return c}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
var dl=$('[data-cert-dl]'); if(dl)dl.addEventListener('click',function(){var c=drawCert(),u=c.toDataURL('image/png'); if(prev){prev.src=u; prev.hidden=false; track('cert_made'); var bt=$('[data-cert-dl]'); if(bt){bt.dataset.made=1; bt.lastChild.textContent=' ดาวน์โหลดอีกครั้ง'} var cw=prev.closest('.certw'); if(cw)cw.classList.add('made')}
 var a=document.createElement('a'); a.href=u; a.download='seo101-master.png'; document.body.appendChild(a); a.click(); a.remove(); if(msg)msg.textContent='สร้างใบประกาศแล้ว ถ้าไฟล์ไม่ดาวน์โหลดเอง '+(matchMedia('(hover:hover)').matches?'คลิกขวาที่รูปใบประกาศเพื่อบันทึก':'กดค้างที่รูปใบประกาศเพื่อบันทึก')+''});
var cp=$('[data-cert-copy]'); if(cp)cp.addEventListener('click',function(){copy((S.name||'ฉัน')+' เรียนจบ SEO 101: ผจญภัยโลกการค้นหา ครบ 4 ด่านแล้ว เรียนฟรีที่ '+location.origin+location.pathname.replace(/certificate\/.*$/,''),cp)});
if(document.fonts&&document.fonts.load){document.fonts.load('700 20px Anuphan');document.fonts.load('700 20px "Space Grotesk"')}
restore(); $$('[data-task] .lrow').forEach(function(r){juice(r.closest('[data-task]'))}); health(); render(); $$('.tabs').forEach(function(g){filter(g.getAttribute('data-for'))}); $$('[data-q-for]').forEach(function(i){filter(i.getAttribute('data-q-for'))});
var lv=document.body.getAttribute('data-level'); if(lv){lv=+lv; if(S.hlv!==lv){S.hlv=lv; S.hearts=3; save(); render()}
 var rp=$('[data-replay]'); if(rp){rp.hidden=!lvXp(lv); rp.addEventListener('click',function(){replay(); talk('เริ่มด่านนี้ใหม่แล้ว XP ที่ได้ไปแล้วยังอยู่ครบ','happy',true); var g=$('.box'); if(g)g.scrollIntoView({behavior:still?'auto':'smooth'})})} if(lvDone(lv))talk(next()?'ด่านนี้ผ่านแล้ว เล่นทวนได้ หรือไปด่านที่ '+next()+' ต่อเลยก็ได้':'ผ่านครบทุกด่านแล้ว อย่าลืมรับใบประกาศนะ','happy',true); else if(lvXp(lv))talk('กลับมาแล้ว! เก็บ XP ที่เหลือในด่านนี้กันต่อ','happy',true)}
else if(say&&xp()){talk(done()>=4?'ผ่านครบแล้ว! อย่าลืมรับใบประกาศนะ':'กลับมาแล้ว! ตอนนี้มี '+xp()+' XP ไปเล่นด่านที่ '+next()+' กันต่อ','happy')}
set('[data-y]',new Date().getFullYear());

(function(){var t=document.querySelectorAll('[data-today]');for(var i=0;i<t.length;i++)t[i].textContent=new Date().toLocaleDateString('th-TH-u-ca-gregory',{year:'numeric',month:'long',day:'numeric'})})();

// GA4 learning events (only if analytics is loaded)
function track(n,p){try{if(window.gtag)gtag('event',n,p||{})}catch(e){}}
// daily review
(function(){var R=$('#review'),B=$('#rbank'); if(!R||!B)return; var bank=JSON.parse(B.textContent),t=DK(new Date()); S.rev=S.rev||{};
 var seed=0; for(var i=0;i<t.length;i++)seed=(seed*31+t.charCodeAt(i))>>>0; var idx=[],n=bank.length; while(idx.length<3){seed=(seed*1103515245+12345)>>>0; var k=(seed>>>8)%n; if(idx.indexOf(k)<0)idx.push(k)}
 var left=3;
 idx.forEach(function(k,j){var q=bank[k],d=document.createElement('div'); d.className='task rq'; d.innerHTML='<div class="th"><b>ข้อ '+(j+1)+' จาก 3</b></div><p class="q"></p><div class="opts"></div><p class="fb" role="status"></p>'; $('.q',d).textContent=q.q;
  q.o.forEach(function(o,m){var b=document.createElement('button'); b.type='button'; b.className='opt'; b.innerHTML='<span class="k">'+'ABC'.charAt(m)+'</span><span></span>'; b.lastChild.textContent=o;
   b.addEventListener('click',function(){var fb=$('.fb',d); if(m===q.a){$$('.opt',d).forEach(function(x){x.disabled=true}); b.classList.add('right'); fb.className='fb show ok'; fb.textContent=q.e; left--; if(!left)finish()} else {b.classList.add('wrong'); b.disabled=true; fb.className='fb show no'; fb.textContent='ยังไม่ใช่ ลองอีกครั้ง รอบทวนไม่เสียหัวใจ'} fb.setAttribute('tabindex','-1'); try{fb.focus({preventScroll:true})}catch(e){}});
   $('.opts',d).appendChild(b)}); R.appendChild(d)});
 function finish(){var first=!S.rev[t]; if(first){S.rev[t]=1; bump(); save(); render(); confetti(70); track('review_done',{streak:S.streak})} set('[data-rev-state]','ทบทวนวันนี้ครบแล้ว วันติดกันตอนนี้ '+S.streak+' วัน พรุ่งนี้มี 3 ข้อใหม่'); toast(first?'ครบ 3 ข้อแล้ว วันติดกัน '+S.streak+' วัน':'ทบทวนครบอีกรอบแล้ว'); $$('.rv-side .mascot').forEach(function(m){m.classList.add('cheer')})}
 if(S.rev[t])set('[data-rev-state]','วันนี้ทบทวนแล้ว เล่นซ้ำได้ แต่วันติดกันนับวันละครั้ง');
})();
$$('[data-rev-home]').forEach(function(e){var t=DK(new Date()); e.textContent=(S.rev&&S.rev[t])?'วันนี้ทบทวนแล้ว พรุ่งนี้มีข้อใหม่':'3 ข้อของวันนี้รออยู่ ใช้เวลาไม่ถึง 2 นาที'});
// capstone: check your own page
(function(){var run=$('[data-cap-run]'); if(!run)return; var f=function(id){return $('#'+id)}, ti=f('c-title'),de=f('c-desc');
 [ti,de].forEach(function(x){x.addEventListener('input',function(){lenUI(ti,60,30); lenUI(de,155,50)})});
 var last='';
 run.addEventListener('click',function(){var u=f('c-url').value.trim(),k=f('c-kw').value.trim().toLowerCase(),t=ti.value.trim(),d=de.value.trim(),h=f('c-h1').value.trim(),tn=glen(t),dn=glen(d),R=[],sc=0;
  function add(ok,pts,good,bad){R.push([ok,ok?good:bad]); if(ok)sc+=pts}
  add(tn>=30&&tn<=60,20,'Title ยาว '+tn+' ตัวอักษร พอดี',t?'Title ยาว '+tn+' ตัวอักษร ควรอยู่ราว 30–60':'ยังไม่มี Title');
  add(!!k&&t.toLowerCase().indexOf(k)>=0,15,'Title มีคีย์เวิร์ดหลัก',k?'Title ยังไม่มีคีย์เวิร์ด "'+k+'"':'ใส่คีย์เวิร์ดหลักก่อน แล้วตรวจใหม่');
  add(dn>=110&&dn<=155,15,'Meta Description ยาว '+dn+' ตัวอักษร พอดี',d?'Meta Description ยาว '+dn+' ตัวอักษร ควรอยู่ราว 110–155':'ยังไม่มี Meta Description Google จะดึงข้อความในหน้ามาแสดงเอง');
  add(!!k&&d.toLowerCase().indexOf(k)>=0,10,'Meta Description มีคีย์เวิร์ด','Meta Description ยังไม่มีคีย์เวิร์ด');
  add(!!h&&h!==t,10,'มี H1 และไม่ซ้ำกับ Title ทุกตัวอักษร',h?'H1 เหมือน Title ทุกตัวอักษร ลองเขียนให้ต่างกันเล็กน้อย':'ยังไม่มี H1');
  add(!!k&&h.toLowerCase().indexOf(k)>=0,10,'H1 มีคีย์เวิร์ด','H1 ยังไม่มีคีย์เวิร์ด');
  var path=u.replace(/^https?:\/\/[^\/]+/,''); add(/^https:\/\//.test(u)&&path.length<=60&&!/[?=]/.test(path),10,'URL ใช้ https สั้น และอ่านง่าย',u?'URL ควรใช้ https สั้น และไม่มี ?p=':'ยังไม่ได้ใส่ URL');
  add(f('c-alt').checked,5,'รูปทุกรูปมี Alt Text','ใส่ Alt Text ให้ทุกรูป');
  add(f('c-gsc').checked,5,'ยืนยันใน Search Console แล้ว','ยืนยันเว็บใน Search Console เพื่อดูว่าหน้าไหนถูกจัดเก็บ');
  var out=$('[data-cap-out]'); out.hidden=false; set('[data-cap-score]',sc); $('.ring .fg',out).setAttribute('stroke-dashoffset',100-sc); $('.ring',out).classList.toggle('good',sc>=80);
  var L=$('[data-cap-list]'); L.innerHTML=''; R.sort(function(a,b){return a[0]-b[0]}).forEach(function(r){var li=document.createElement('li'); li.className=r[0]?'ok':'no'; li.textContent=(r[0]?'✓ ':'✗ ')+r[1]; L.appendChild(li)});
  last='ขอตรวจเว็บฟรีครับ/ค่ะ\nหน้า: '+(u||'-')+'\nคีย์เวิร์ด: '+(k||'-')+'\nคะแนนพื้นฐานจาก SEO 101: '+sc+'/100\nจุดที่ควรแก้: '+(R.filter(function(r){return !r[0]}).map(function(r){return r[1]}).join(' / ')||'ไม่มี');
  out.scrollIntoView({behavior:still?'auto':'smooth',block:'start'}); S.cap=sc; save(); track('capstone_done',{score:sc})});
 $('[data-cap-copy]').addEventListener('click',function(){copy(last,this)});
 $('[data-cap-line]').addEventListener('click',function(){track('contact_click',{method:'line',from:'capstone'})});
})();
})();
