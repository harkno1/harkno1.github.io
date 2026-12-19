
(function(){
  var PAGE=24, shown=PAGE, filtered=POSTS.slice();
  var q=document.getElementById('q'),year=document.getElementById('year'),tag=document.getElementById('tag'),
      sort=document.getElementById('sort'),grid=document.getElementById('grid'),
      count=document.getElementById('count'),empty=document.getElementById('empty'),
      more=document.getElementById('moreBtn');
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function card(p){
    var cover=p.cover?'<img src="'+esc(p.cover)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.innerHTML=\'<span class=noimg>🍜</span>\'">':'<span class="noimg">🍜</span>';
    return '<article class="card"><a class="cover" href="posts/'+p.slug+'.html">'+cover+'</a>'+
      '<div class="body"><div class="meta"><span>📅 '+p.date+'</span>'+(p.region?'<span>📍 '+esc(p.region)+'</span>':'')+
      (p.images?'<span>📷 '+p.images+'</span>':'')+'</div>'+
      '<h3><a href="posts/'+p.slug+'.html">'+esc(p.title)+'</a></h3><p>'+esc(p.excerpt)+'</p>'+
      '<div class="tags">'+p.tags.map(function(t){return '<a class="tag" href="?tag='+encodeURIComponent(t)+'">'+esc(t)+'</a>'}).join('')+'</div></div></article>';
  }
  function apply(){
    var kw=q.value.trim().toLowerCase();
    filtered=POSTS.filter(function(p){
      if(year.value&&p.year!==year.value)return false;
      if(tag.value&&p.tags.indexOf(tag.value)<0)return false;
      if(kw&&(p.title+' '+p.text+' '+p.tags.join(' ')).toLowerCase().indexOf(kw)<0)return false;
      return true;
    });
    filtered.sort(function(a,b){return sort.value==='old'?a.date.localeCompare(b.date):b.date.localeCompare(a.date)});
    shown=PAGE;render();
    document.querySelectorAll('#chips .chip').forEach(function(c){c.classList.toggle('on',c.dataset.tag===tag.value)});
    var params=new URLSearchParams();
    if(kw)params.set('q',q.value.trim());if(year.value)params.set('year',year.value);if(tag.value)params.set('tag',tag.value);
    history.replaceState(null,'',params.toString()?'?'+params.toString():location.pathname);
  }
  function render(){
    grid.innerHTML=filtered.slice(0,shown).map(card).join('');
    count.textContent='共 '+filtered.length+' 篇'+(filtered.length>shown?'，已顯示 '+shown+' 篇':'');
    empty.hidden=filtered.length>0;
    more.style.display=filtered.length>shown?'':'none';
  }
  var timer;
  q.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(apply,180)});
  [year,tag,sort].forEach(function(el){el.addEventListener('change',apply)});
  document.querySelectorAll('#chips .chip').forEach(function(c){
    c.onclick=function(){tag.value=(tag.value===c.dataset.tag?'':c.dataset.tag);apply()};
  });
  more.onclick=function(){shown+=PAGE;render()};
  document.getElementById('clearBtn').onclick=function(){q.value='';year.value='';tag.value='';sort.value='new';apply()};
  document.getElementById('randomBtn').onclick=function(){
    var pool=filtered.length?filtered:POSTS;
    location.href='posts/'+pool[Math.floor(Math.random()*pool.length)].slug+'.html';
  };
  var params=new URLSearchParams(location.search);
  if(params.get('q'))q.value=params.get('q');
  if(params.get('year'))year.value=params.get('year');
  if(params.get('tag'))tag.value=params.get('tag');
  apply();
})();
