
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
})();
