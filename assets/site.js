// Mobile menu
(function(){
  var b=document.getElementById('menuBtn'),n=document.getElementById('mainNav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
})();
// Portfolio filters: the brands are in portfolio/index.html, this only shows and hides them
(function(){
  var f=document.getElementById('filters');if(!f)return;
  var cards=[].slice.call(document.querySelectorAll('.pcard')),count=document.getElementById('count');
  f.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var k=b.dataset.k,c=0;
    f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    cards.forEach(function(p){var d=p.dataset,on=k==='all'||(k==='exit'&&d.exit==='1')||k===d.fund||k==='c:'+d.cat;p.hidden=!on;if(on)c++});
    count.textContent=c+(c===1?' brand':' brands');
  });
})();
