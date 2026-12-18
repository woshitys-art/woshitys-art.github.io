document.querySelectorAll('.deck').forEach(function(d){
  var t=d.querySelector('.track'),s=t.querySelectorAll('.slide'),c=d.querySelector('.count'),p=d.querySelector('[data-prev]'),n=d.querySelector('[data-next]'),i=0;
  function cur(){var best=0,bd=1e9,mid=t.scrollLeft+t.clientWidth/2;s.forEach(function(e,k){var dd=Math.abs(e.offsetLeft+e.offsetWidth/2-mid);if(dd<bd){bd=dd;best=k}});return best}
  function upd(){i=cur();c.textContent=(i+1)+' of '+s.length;p.disabled=i===0;n.disabled=i===s.length-1}
  function go(k){k=Math.max(0,Math.min(s.length-1,k));s[k].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',inline:'center',block:'nearest'})}
  p.onclick=function(){go(cur()-1)};n.onclick=function(){go(cur()+1)};
  t.addEventListener('scroll',function(){clearTimeout(t._w);t._w=setTimeout(upd,60)});
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
  window.addEventListener('resize',upd);upd();
});

(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.documentElement.classList.add('js');
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  function sp(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
  addEventListener('scroll',sp,{passive:true});sp();
  // hero letters
  var h=document.querySelector('.hero h1');
  if(h){var i=0;h.querySelectorAll('.a,.d').forEach(function(sp){var t=sp.textContent;sp.textContent='';t.split('').forEach(function(c){var e=document.createElement('span');e.className='ch';e.style.setProperty('--i',i++);e.textContent=c;sp.appendChild(e)})});
    var hero=document.querySelector('.hero');[[-40,'12%',160,'8%'],[260,'60%',110,'0%'],[0,'80%',70,'30%']].forEach(function(p,k){var b=document.createElement('span');b.className='blob';b.style.cssText='width:'+p[2]+'px;height:'+p[2]+'px;top:'+(k*18+10)+'%;left:'+p[1]+';animation-delay:'+(-k*4)+'s';hero.appendChild(b)})}
  // stars
  var art=document.querySelector('.art');
  if(art){for(var k=0;k<46;k++){var s=document.createElement('span');s.className='star';s.style.cssText='left:'+(Math.random()*100)+'%;top:'+(Math.random()*100)+'%;--t:'+(2+Math.random()*4)+'s;--w:'+(-Math.random()*5)+'s';art.appendChild(s)}}
  // route lengths
  document.querySelectorAll('.route polyline.route').forEach(function(p){var L=p.getTotalLength?p.getTotalLength():1200;p.style.setProperty('--len',L)});
  document.querySelectorAll('.route svg').forEach(function(svg){var n=0;svg.querySelectorAll('.stop,.st,.sub,.pin,.pinsc,.pindot,.ring,.spur').forEach(function(e){if(e.classList.contains('stop')||e.classList.contains('ring'))n++;e.style.setProperty('--sd',(.3+n*.38)+'s')})});
  // reveal targets
  var sel='.intro>div,.work>h2,.work>.sub,.work>.lead,.work>.cap,.work>.note,.deck,.cols>*,.numbers>div,.chips li,.flow li,.insights li,.stamps li,.solo,.route,.art .kick,.art h2,.artlead,.gal figure,.artfoot';
  var els=[].slice.call(document.querySelectorAll(sel));
  els.forEach(function(e){var sibs=e.parentNode?[].indexOf.call(e.parentNode.children,e):0;e.setAttribute('data-r','');e.style.setProperty('--d',Math.min(sibs,6)*.09+'s')});
  document.querySelectorAll('.rank li').forEach(function(li,k){li.style.setProperty('--k',k)});
  function counter(el){var m=el.textContent.match(/^(\d+)/);if(!m||rm)return;var end=+m[1],t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f);else el.textContent=end})(t0)}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var e=en.target;e.classList.add('in');io.unobserve(e);e.querySelectorAll&&e.querySelectorAll('.numbers b').forEach(counter);if(e.parentNode&&e.parentNode.classList.contains('numbers'))counter(e.querySelector('b'))})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
