// Mobile menu + copy-email buttons
(function(){
  // Google Analytics loads only after the visitor accepts
  var GA_ID='G-ZMQT40XG8J', KEY='mickey-consent', en=document.documentElement.lang==='en';
  var me=document.querySelector('script[src*="assets/site.js"]'), base=me?me.getAttribute('src').replace(/assets\/site\.js.*$/,''):'';
  function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    if(window.gtag) return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments)};
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',GA_ID,{allow_google_signals:false});
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID; document.head.appendChild(s);
  }
  function track(method){if(window.gtag) gtag('event','contact_click',{method:method,transport_type:'beacon'})}
  function clearCookies(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim(); if(n.indexOf('_ga')===0) ['',';domain='+location.hostname,';domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d})})}
  function ask(){
    if(document.querySelector('.consent')) return;
    var d=document.createElement('section'); d.className='consent'; d.setAttribute('aria-label',en?'Cookie choice':'ตัวเลือกคุกกี้');
    d.innerHTML='<p>'+(en?'May I use Google Analytics cookies to see which pages help visitors? ':'ขอใช้คุกกี้ Google Analytics เพื่อดูว่าหน้าไหนมีประโยชน์กับผู้เข้าชมได้ไหม ')+'<a href="'+base+'privacy/'+(en?'#en':'')+'">'+(en?'Privacy':'นโยบายความเป็นส่วนตัว')+'</a></p><div><button type="button" class="btn btn-ghost" data-c="no">'+(en?'Decline':'ไม่ยอมรับ')+'</button><button type="button" class="btn btn-ghost" data-c="yes">'+(en?'Accept':'ยอมรับ')+'</button></div>';
    d.addEventListener('click',function(e){
      var c=e.target.getAttribute('data-c'); if(!c) return;
      var was=saved(); save(c); d.remove(); document.body.classList.remove('asking');
      if(c==='yes') load(); else {clearCookies(); if(was==='yes') location.reload()}
    });
    document.body.appendChild(d); document.body.classList.add('asking');
  }
  if(saved()==='yes') load(); else if(saved()!=='no') ask();
  document.querySelectorAll('[data-consent]').forEach(function(b){b.addEventListener('click',ask)});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    if(a.href.indexOf('mailto:')===0) track('email');
    else if(/line\.me|lin\.ee/.test(a.href)) track('line');
    else if(a.href.indexOf('fastwork.com')>0) track('fastwork');
    else if(a.href.indexOf('linkedin.com')>0) track('linkedin');
  });
  var btn=document.querySelector('.menu-btn'), nav=document.querySelector('.nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)})}
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      track('copy_email'); var t=b.getAttribute('data-copy'), label=b.innerHTML;
      var en=document.documentElement.lang==='en';
      var done=function(){b.textContent=en?'Copied':'คัดลอกแล้ว';b.classList.add('done');setTimeout(function(){b.innerHTML=label;b.classList.remove('done')},1800)};
      if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){prompt('คัดลอกอีเมล',t)})}else{prompt('คัดลอกอีเมล',t)}
    });
  });
  document.querySelectorAll('form.lead').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var body=[].map.call(f.querySelectorAll('input'),function(i){return f.querySelector('label[for="'+i.id+'"]').textContent+': '+i.value}).join('\r\n');
      track('form');
      location.href='mailto:mickeykit8@gmail.com?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(body);
    });
  });
  var m=document.querySelector('.m-cta'), c=document.getElementById('contact');
  if(m&&c&&'IntersectionObserver' in window){new IntersectionObserver(function(x){m.classList.toggle('off',x[0].isIntersecting)}).observe(c)}
  // v4 motion: count up, draw charts, play loops only when seen
  document.documentElement.classList.add('js');
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite=navigator.connection&&navigator.connection.saveData;
  if('IntersectionObserver' in window){
    var once=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting) return; var el=e.target; once.unobserve(el);
      if(el.classList.contains('count')){
        var to=+el.getAttribute('data-to'); if(calm||!to) return;
        var t0=performance.now(), d=1100;
        (function tick(now){var p=Math.min(1,(now-t0)/d); p=1-Math.pow(1-p,3);
          el.textContent=Math.round(to*p).toLocaleString('en-US'); if(p<1) requestAnimationFrame(tick);})(t0);
      } else el.classList.add('drawn');
    })},{rootMargin:'0px 0px -10% 0px'});
    document.querySelectorAll('.chart').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight*.9) el.classList.add('armed')});
    document.querySelectorAll('.count[data-to], .chart').forEach(function(el){once.observe(el)});
    if(!calm&&!lite){
      var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
        if(e.isIntersecting){ if(v.preload==='none') v.preload='auto'; var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
        else v.pause();
      })},{threshold:.2});
      document.querySelectorAll('video[data-auto]').forEach(function(v){vio.observe(v)});
    }
  } else document.querySelectorAll('.chart').forEach(function(el){el.classList.add('drawn')});
  setTimeout(function(){document.querySelectorAll('.chart').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight) el.classList.add('drawn')})},2500);
  // light journey: steps light up as they enter the screen (no pinning)
  var jys=document.querySelectorAll('.jy');
  if(jys.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.documentElement.classList.add('anim');
    var list=document.querySelector('.jy-list'), total=jys.length;
    var jio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');
      var n=document.querySelectorAll('.jy.in').length; if(list) list.style.setProperty('--jp',n/total);}})},{rootMargin:'0px 0px -25% 0px'});
    jys.forEach(function(j){jio.observe(j)});
  }
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
})();

// v9: flipping headline and before/after slider
(function(){
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Flipping headline: the real heading text stays in .flip-src for Google and screen readers
  document.querySelectorAll('.flip-line').forEach(function(line){
    var box=line.querySelector('.flip'), h=line.closest('h1'); if(!box||!h||still) return;
    var words=box.getAttribute('data-words').split('|'), els=words.map(function(w){var s=document.createElement('span');s.className='fw';s.setAttribute('data-w',w);box.appendChild(s);return s});
    els[0].classList.add('cur'); line.classList.add('on');
    var fits=true;
    function check(){line.classList.add('on'); fits=box.getBoundingClientRect().width<=h.getBoundingClientRect().width+1;
      if(!fits){line.classList.remove('on'); els.forEach(function(e){e.classList.remove('cur','in','out')}); els[0].classList.add('cur'); i=0}}
    var i=0, t=null, seen=true;
    check(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(check);
    var rt; window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(check,150)});
    function step(){
      if(document.hidden||!seen||!fits) return;
      var a=els[i]; i=(i+1)%els.length; var b=els[i];
      a.classList.remove('cur','in'); a.classList.add('out');
      setTimeout(function(){a.classList.remove('out');b.classList.add('cur','in');setTimeout(function(){b.classList.remove('in')},360)},190);
    }
    t=setInterval(step,2600);
    if('IntersectionObserver' in window) new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(h);
  });
  // Before/after slider: drag sideways, tap, or use the arrow keys
  document.querySelectorAll('[data-ba]').forEach(function(f){
    var st=f.querySelector('.ba-stage'), r=f.querySelector('.ba-range'), touched=false;
    function set(p){p=Math.max(3,Math.min(97,p)); st.style.setProperty('--pos',p+'%'); r.value=Math.round(p)}
    function at(e){var b=st.getBoundingClientRect(); return (e.clientX-b.left)/b.width*100}
    r.addEventListener('input',function(){touched=true;set(+r.value)});
    var x0=0,y0=0,drag=false,down=false;
    st.addEventListener('pointerdown',function(e){down=true;drag=false;x0=e.clientX;y0=e.clientY;touched=true});
    st.addEventListener('pointermove',function(e){
      if(!down) return;
      var dx=e.clientX-x0, dy=e.clientY-y0;
      if(!drag&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)){drag=true;try{st.setPointerCapture(e.pointerId)}catch(_){}}
      if(drag){e.preventDefault();set(at(e))}
    });
    st.addEventListener('pointerup',function(e){if(down&&!drag&&Math.abs(e.clientX-x0)<6&&Math.abs(e.clientY-y0)<6) set(at(e)); down=false;drag=false});
    st.addEventListener('pointercancel',function(){down=false;drag=false});
    if(still||!('IntersectionObserver' in window)) return;
    var io=new IntersectionObserver(function(e){
      if(!e[0].isIntersecting) return; io.disconnect();
      var t0=null; function frame(ts){ if(touched) return; if(t0===null) t0=ts; var k=(ts-t0)/1600; if(k>=1){set(50);return}
        set(50-14*Math.sin(k*Math.PI*2)*(1-k*.3)); requestAnimationFrame(frame)}
      setTimeout(function(){requestAnimationFrame(frame)},400);
    },{threshold:.6});
    io.observe(st);
  });
})();
