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
  var save=navigator.connection&&navigator.connection.saveData;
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
    if(!calm&&!save){
      var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
        if(e.isIntersecting){ if(v.preload==='none') v.preload='auto'; var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
        else v.pause();
      })},{threshold:.2});
      document.querySelectorAll('video[data-auto]').forEach(function(v){vio.observe(v)});
    }
  } else document.querySelectorAll('.chart').forEach(function(el){el.classList.add('drawn')});
  setTimeout(function(){document.querySelectorAll('.chart').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight) el.classList.add('drawn')})},2500);
  // scroll story: each step sets the stage state (CSS does the motion)
  var sx=document.querySelector('.sx'), steps=document.querySelectorAll('.st');
  if(sx&&steps.length){
    if('IntersectionObserver' in window){
      var setS=function(n){sx.setAttribute('data-s',n);steps.forEach(function(st){st.classList.toggle('on',st.getAttribute('data-step')===String(n))})};
      setS(1);
      var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting) setS(e.target.getAttribute('data-step'))})},{rootMargin:'-58% 0px -30% 0px'});
      steps.forEach(function(st){sio.observe(st)});
      if(innerWidth>=960){ sio.disconnect(); sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting) setS(e.target.getAttribute('data-step'))})},{rootMargin:'-45% 0px -45% 0px'}); steps.forEach(function(st){sio.observe(st)}); }
    } else document.documentElement.classList.add('no-io');
  }
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
})();
