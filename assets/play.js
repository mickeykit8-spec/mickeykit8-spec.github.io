// SEO 101 play-to-learn: progress, levels, mini-games and certificate (no libraries)
(function(){
  var KEY='mickeyseo-seo101', still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var S; try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
  S.xp=S.xp||0; S.tasks=S.tasks||{}; S.hearts=S.hearts==null?3:S.hearts; S.streak=S.streak||0;
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  // daily streak
  (function(){var d=new Date(), t=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); var y=new Date(d-864e5), ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
    if(S.last!==t){S.streak=(S.last===ys)?S.streak+1:1; S.last=t; save()}})();
  var TOTAL=360, LV={};
  $$('[data-task]').forEach(function(el){var l=el.getAttribute('data-level'); (LV[l]=LV[l]||[]).push(el)});
  function lvDone(l){return (LV[l]||[]).length>0&&LV[l].every(function(e){return S.tasks[e.getAttribute('data-task')]})}
  function lvXp(l){return (LV[l]||[]).reduce(function(a,e){return a+(S.tasks[e.getAttribute('data-task')]?+e.getAttribute('data-xp'):0)},0)}
  function doneCount(){var n=0;for(var i=1;i<=4;i++) if(lvDone(i)) n++; return n}
  var home=!!$('#map .map');
  function render(){
    var p=Math.min(100,Math.round(S.xp/TOTAL*100)), dc=doneCount();
    $$('[data-xp-text]').forEach(function(e){e.textContent=S.xp+' / '+TOTAL});
    $$('[data-xp-fill]').forEach(function(e){e.style.setProperty('--p',p+'%')});
    $$('[data-xp]').forEach(function(e){if(!e.hasAttribute('data-task')) e.textContent=S.xp});
    $$('[data-streak]').forEach(function(e){e.textContent=S.streak});
    $$('[data-hearts]').forEach(function(e){e.textContent=S.hearts});
    $$('[data-lv]').forEach(function(e){e.textContent=dc>=4?'Master':'Lv.'+(dc+1)});
    $$('[data-left]').forEach(function(e){e.textContent=dc>=4?'ผ่านครบทุกด่านแล้ว':'เหลืออีก '+(4-dc)+' ด่าน'});
    $$('[data-done]').forEach(function(e){e.textContent=dc});
    $$('[data-wait]').forEach(function(e){var w=TOTAL-S.xp; e.textContent=w>0?'+'+w+' XP รออยู่':'ครบ 360 XP แล้ว'});
    for(var i=1;i<=4;i++){var d=lvDone(i), q=$('.q[data-q="'+i+'"]'), c=$('[data-chip="'+i+'"]');
      if(q) q.classList.toggle('done',d);
      if(c){c.className='chip'+(d?' ok':(i===nextLevel()?' now':'')); c.textContent=d?'ผ่านแล้ว':(i===nextLevel()?(S.xp?'เล่นต่อตรงนี้':'เริ่มตรงนี้'):'เปิดแล้ว')}
      $$('[data-lvxp="'+i+'"]').forEach(function(e){e.textContent=lvXp(i)})}
    var all=dc>=4, nm=($('#cname')||{}).value;
    $$('[data-cert-dl],[data-cert-copy]').forEach(function(b){b.disabled=!(all&&nm&&nm.trim())});
    var lock=$('[data-cert-lock]'); if(lock&&all) lock.textContent='ผ่านครบ 4 ด่านแล้ว พิมพ์ชื่อของคุณ แล้วดาวน์โหลดใบประกาศได้เลย';
  }
  function nextLevel(){for(var i=1;i<=4;i++) if(!lvDone(i)) return i; return 0}
  // bot speech
  var say=$('[data-say]');
  function talk(html,mood){if(say) say.innerHTML=html; $$('.bot').forEach(function(b){b.classList.remove('happy','curious','cheer','sad','wave'); if(mood) {void b.offsetWidth; b.classList.add(mood)}})}
  // feedback: floating XP + confetti
  function floatXp(n,el){if(still||!el) return; var r=el.getBoundingClientRect(), f=document.createElement('span'); f.className='xpfloat'; f.textContent='+'+n+' XP';
    f.style.left=Math.max(8,Math.min(innerWidth-110,r.left+r.width/2-40))+'px'; f.style.top=Math.max(70,r.top-10)+'px'; document.body.appendChild(f); setTimeout(function(){f.remove()},1200)}
  var cv=$('#confetti'), cx=null, parts=[], raf=0; try{cx=cv&&cv.getContext('2d')}catch(e){}
  function confetti(n){if(still||!cx) return; cv.width=innerWidth; cv.height=innerHeight; var cols=['#C8F25A','#FF6F59','#2F55FF','#1E1E1E','#FFFFFF'];
    for(var i=0;i<n;i++) parts.push({x:innerWidth/2+(Math.random()-.5)*innerWidth*.5,y:innerHeight*.35,vx:(Math.random()-.5)*9,vy:-Math.random()*9-4,s:6+Math.random()*7,c:cols[i%5],r:Math.random()*6,vr:(Math.random()-.5)*.3,l:90+Math.random()*40});
    if(!raf) raf=requestAnimationFrame(tick)}
  function tick(){cx.clearRect(0,0,cv.width,cv.height); parts=parts.filter(function(p){return p.l-->0});
    parts.forEach(function(p){p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.strokeStyle='#1E1E1E';cx.lineWidth=1.5;cx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);cx.strokeRect(-p.s/2,-p.s/3,p.s,p.s*.66);cx.restore()});
    raf=parts.length?requestAnimationFrame(tick):0; if(!raf) cx.clearRect(0,0,cv.width,cv.height)}
  function award(id,xp,el){
    if(S.tasks[id]) return false; var l=(document.querySelector('[data-task="'+id+'"]')||{}).getAttribute; S.tasks[id]=true; S.xp=Math.min(TOTAL,S.xp+xp); save(); floatXp(xp,el); confetti(28);
    var lvl=document.querySelector('[data-task="'+id+'"]').getAttribute('data-level');
    if(lvDone(lvl)){confetti(110); talk(+lvl<4?'ผ่านด่านที่ '+lvl+' แล้ว! เก่งมาก ไปต่อด่านที่ '+(+lvl+1)+' กันเลย':'ผ่านครบทุกด่านแล้ว! รับใบประกาศได้เลย','cheer')}
    render(); return true}
  function loseHeart(){S.hearts=Math.max(0,S.hearts-1); if(S.hearts===0){S.hearts=3; toast('หัวใจหมดแล้ว น้องบอทเติมให้ 3 ดวง ลองใหม่ได้เลย')} save(); render()}
  var tt=0; function toast(m){talk(m,'curious')}
  // sheets (levels)
  var lastFocus=null;
  function openLv(n,push){var s=$('#level-'+n); if(!s) return; $$('.sheet.open').forEach(function(o){o.classList.remove('open');o.hidden=true});
    lastFocus=document.activeElement; s.hidden=false; s.classList.add('open'); s.scrollTop=0; document.documentElement.style.overflow='hidden';
    var h=$('h2',s); if(h){h.setAttribute('tabindex','-1'); h.focus({preventScroll:true})}
    talk(['','มาดูกันว่า Google ทำงานกี่ขั้น','คำไหนที่ลูกค้าพิมพ์จริง?','ช่วยซ่อมหน้าเว็บร้านกาแฟหน่อย!','ด่านบอสแล้ว สู้ ๆ!'][n],'curious');
    if(push!==false&&location.hash!=='#level-'+n) history.pushState({lv:n},'','#level-'+n)}
  function closeLv(back){var s=$('.sheet.open'); if(!s) return; s.classList.remove('open'); s.hidden=true; document.documentElement.style.overflow='';
    if(lastFocus&&lastFocus.focus) lastFocus.focus({preventScroll:true}); if(back!==false&&/^#level-/.test(location.hash)) history.pushState({},'',location.pathname+location.search+'#map')}
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-open],[data-close],[data-next],[data-continue],.flip,.opt,.kw-chips button,.tog button,.term');
    if(!t){hideTip();return}
    if(t.matches('[data-open]')) {openLv(+t.getAttribute('data-open'));return}
    if(t.matches('[data-next]')) {openLv(+t.getAttribute('data-next'));return}
    if(t.matches('[data-continue]')) {var n=nextLevel(); if(n) openLv(n); else {closeLv(); var c=$('#cert'); if(c) c.scrollIntoView({behavior:still?'auto':'smooth'})} return}
    if(t.matches('[data-close]')) {var href=t.getAttribute('href'); closeLv(); if(href&&href.charAt(0)==='#'){e.preventDefault(); var g=$(href); if(g){history.pushState({},'',href); g.scrollIntoView({behavior:still?'auto':'smooth'})}} return}
    if(t.matches('.term')) {showTip(t); return}
    if(t.matches('.flip')) {t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true'); t.dataset.seen='1';
      var box=t.closest('[data-task]'); if($$('.flip',box).every(function(f){return f.dataset.seen})) award(box.getAttribute('data-task'),+box.getAttribute('data-xp'),t); return}
    if(t.matches('.kw-chips button')) {var b=t.closest('[data-task]'); $$('.kw-chips button',b).forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')});
      ['v','c','i'].forEach(function(k){var v=+t.getAttribute('data-'+k); $('[data-mf="'+k+'"]',b).style.setProperty('--w',v+'%'); $('[data-m="'+k+'"]',b).textContent=v>66?'สูง':v>33?'กลาง':'ต่ำ'});
      $('[data-say-out]',b).textContent=t.getAttribute('data-say'); t.dataset.seen='1';
      if($$('.kw-chips button',b).every(function(x){return x.dataset.seen})) award(b.getAttribute('data-task'),+b.getAttribute('data-xp'),t); return}
    if(t.matches('.tog button')) {var row=t.closest('.lg-row'); $$('button',row).forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')}); juice(t.closest('[data-task]'),t); return}
    if(t.matches('.opt')) {answer(t); return}
  });
  function answer(o){var q=o.closest('.quiz'); if(!q||o.disabled) return; var id=q.getAttribute('data-task'), fb=$('.fb',q), ok=o.hasAttribute('data-ok'), slot=q.getAttribute('data-slot');
    if(slot){var tgt=$('[data-serp="'+slot+'"]'); if(tgt) tgt.textContent=o.getAttribute('data-val')}
    if(ok){$$('.opt',q).forEach(function(x){x.disabled=true}); o.classList.add('right'); fb.className='fb show ok'; fb.textContent=fb.getAttribute('data-yes');
      award(id,+q.getAttribute('data-xp'),o); if(slot) health(); if(!lvDone(q.getAttribute('data-level'))) talk('ถูกต้อง! ไปข้อต่อไปกันเลย','happy')}
    else{o.classList.add('wrong'); o.disabled=true; fb.className='fb show no'; fb.textContent=fb.getAttribute('data-no'); loseHeart(); if(S.hearts) talk('ไม่เป็นไร ลองอีกครั้งนะ','sad')}}
  function health(){var n=$$('[data-slot]').filter(function(q){return S.tasks[q.getAttribute('data-task')]}).length, h=20+n*20, r=$('.health .ring');
    if(!r) return; $('.fg',r).setAttribute('stroke-dashoffset',100-h); r.classList.toggle('good',h>=100); $('[data-health]').textContent=h+'%'}
  function juice(box,el){if(!box) return; var w=$$('.lg-row',box).reduce(function(a,r){return a+($('[data-t="do"]',r).getAttribute('aria-pressed')==='true'?+r.getAttribute('data-w'):0)},0);
    $('[data-juice]',box).style.setProperty('--w',w+'%'); $('[data-juice-n]',box).textContent=w+'%';
    if(w>=100&&el) award(box.getAttribute('data-task'),+box.getAttribute('data-xp'),el)}
  // tooltips
  var tip=null; function hideTip(){if(tip){tip.remove();tip=null}}
  function showTip(t){var same=tip&&tip._for===t; hideTip(); if(same) return; tip=document.createElement('span'); tip.className='tip'; tip.setAttribute('role','tooltip'); tip.textContent=t.getAttribute('data-tip'); tip._for=t;
    document.body.appendChild(tip); var r=t.getBoundingClientRect(), w=tip.offsetWidth; tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+scrollX))+'px'; tip.style.top=(r.bottom+scrollY+8)+'px'}
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){hideTip(); closeLv()}});
  window.addEventListener('popstate',function(){var m=/^#level-(\d)/.exec(location.hash); if(m) openLv(+m[1],false); else closeLv(false)});
  // restore answered state
  $$('.quiz').forEach(function(q){if(S.tasks[q.getAttribute('data-task')]){var o=$('.opt[data-ok]',q); $$('.opt',q).forEach(function(x){x.disabled=true}); o.classList.add('right'); var s=q.getAttribute('data-slot'); if(s){var tg=$('[data-serp="'+s+'"]'); if(tg) tg.textContent=o.getAttribute('data-val')}}});
  health();
  // certificate
  var nm=$('#cname'), out=$('[data-cert-name]'), msg=$('[data-cert-msg]');
  if(nm){nm.value=S.name||''; if(S.name&&out) out.textContent=S.name;
    nm.addEventListener('input',function(){S.name=nm.value.trim().slice(0,40); save(); if(out) out.textContent=S.name||'ชื่อของคุณ'; render()})}
  var dl=$('[data-cert-dl]'); if(dl) dl.addEventListener('click',function(){
    var c=document.createElement('canvas'); c.width=1200; c.height=800; var g=c.getContext('2d');
    g.fillStyle='#FAF9F6'; g.fillRect(0,0,1200,800); g.lineWidth=8; g.strokeStyle='#1E1E1E'; g.fillStyle='#FFFFFF';
    if(g.roundRect){g.beginPath();g.roundRect(60,60,1080,680,40);g.fill();g.stroke()} else {g.fillRect(60,60,1080,680);g.strokeRect(60,60,1080,680)}
    g.fillStyle='#C8F25A'; g.beginPath(); g.arc(600,190,70,0,7); g.fill(); g.stroke();
    g.fillStyle='#1E1E1E'; g.textAlign='center'; g.font='700 40px "Space Grotesk", Anuphan, sans-serif'; g.fillText('SEO 101',600,204);
    g.font='700 64px Anuphan, sans-serif'; g.fillText('SEO 101 Master',600,340);
    g.font='400 32px Anuphan, sans-serif'; g.fillStyle='#55534E'; g.fillText('ใบนี้มอบให้',600,410);
    g.fillStyle='#1E1E1E'; g.font='700 60px Anuphan, sans-serif'; g.fillText(S.name||'',600,490);
    g.fillRect(330,515,540,5); g.font='400 30px Anuphan, sans-serif'; g.fillStyle='#55534E'; g.fillText('ผ่าน SEO 101: ผจญภัยโลกการค้นหา ครบ 4 ด่าน',600,585);
    g.fillStyle='#1E1E1E'; g.font='700 30px "Space Grotesk", Anuphan, sans-serif'; g.fillText('mickeyseo · '+new Date().toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'}),600,660);
    c.toBlob(function(b){var a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download='seo101-master.png'; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500); if(msg) msg.textContent='ดาวน์โหลดใบประกาศแล้ว'})});
  var cp=$('[data-cert-copy]'); if(cp) cp.addEventListener('click',function(){var t=(S.name||'ฉัน')+' ผ่าน SEO 101: ผจญภัยโลกการค้นหา ครบ 4 ด่านแล้ว เรียนฟรีที่ '+location.origin+location.pathname;
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){msg.textContent='คัดลอกข้อความแล้ว'},function(){msg.textContent=t})});
  render();
  if(home){var m=/^#level-(\d)/.exec(location.hash); if(m) openLv(+m[1],false); else if(S.xp) talk('กลับมาแล้ว! ตอนนี้มี '+S.xp+' XP ไปต่อกันเลย','happy')}
  var y=$('#y'); if(y) y.textContent=new Date().getFullYear();
})();
