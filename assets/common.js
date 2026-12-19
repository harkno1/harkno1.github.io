
(function(){
  var saved=localStorage.getItem('theme');
  if(saved)document.documentElement.dataset.theme=saved;
  else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';
  window.toggleTheme=function(){
    var d=document.documentElement.dataset.theme==='dark'?'light':'dark';
    document.documentElement.dataset.theme=d;localStorage.setItem('theme',d);
    var b=document.getElementById('themeBtn');if(b)b.textContent=d==='dark'?'☀️':'🌙';
  };
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.getElementById('themeBtn');
    if(b)b.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙';
    var top=document.getElementById('toTop');
    addEventListener('scroll',function(){top.classList.toggle('show',scrollY>600)});
    top.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
    var lb=document.getElementById('lightbox');
    document.querySelectorAll('.content img').forEach(function(img){
      img.addEventListener('click',function(){
        lb.querySelector('img').src=img.src.replace(/\/s\d+\//,'/s1600/');
        lb.classList.add('open');
      });
    });
    lb.onclick=function(){lb.classList.remove('open')};
    document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});
  });

  // 分享按鈕
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-share]'); if(!b) return;
    var url=encodeURIComponent(location.href);
    var title=encodeURIComponent(document.title.replace(/ — 美食看這裡$/,''));
    var links={
      facebook:'https://www.facebook.com/sharer/sharer.php?u='+url,
      line:'https://social-plugins.line.me/lineit/share?url='+url,
      threads:'https://www.threads.net/intent/post?text='+title+'%20'+url,
      x:'https://twitter.com/intent/tweet?text='+title+'&url='+url
    };
    var kind=b.dataset.share;
    if(links[kind]){ window.open(links[kind],'_blank','width=640,height=560,noopener'); return; }
    if(kind==='native'){
      if(navigator.share){ navigator.share({title:document.title,url:location.href}).catch(function(){}); }
      else { copyLink(b); }
      return;
    }
    if(kind==='copy') copyLink(b);
  });
  function copyLink(b){
    var done=function(){ var o=b.textContent; b.textContent='✓ 已複製'; setTimeout(function(){b.textContent=o},1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(location.href).then(done).catch(function(){fallback()}); }
    else fallback();
    function fallback(){ var t=document.createElement('textarea'); t.value=location.href; document.body.appendChild(t); t.select(); try{document.execCommand('copy');done()}catch(e){} t.remove(); }
  }
})();
