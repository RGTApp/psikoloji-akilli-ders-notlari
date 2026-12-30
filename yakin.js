// Akıllı notlarda parmakla (ya da Ctrl + tekerlekle) yakınlaştırma: normal görünüm, sayfa modu ve sınav provası.
// Satırlar yeniden dizilmez, sayfa olduğu gibi büyür (uzun notta da hızlı kalır); üst çubuk yerinde durur.
(()=>{
if(parent===self)return;
const H=document.documentElement,D=document.body,$=s=>document.querySelector(s),AZ=.5,COK=4,sin=v=>Math.min(COK,Math.max(AZ,v));
const st=document.createElement('style');st.textContent=`@media screen{
html{overscroll-behavior:none}html,body{touch-action:pan-x pan-y}body.tekli{touch-action:pan-y}
html.yk-m main.wrap{transform:translateX(var(--ykmx)) scale(var(--ykm));transform-origin:0 0;margin-bottom:var(--ykmh)}
html.yk-p #prova-ic>div{transform:translateX(var(--ykpx)) scale(var(--ykp));transform-origin:0 0;margin-bottom:var(--ykph)}html.yk-p #prova-ic{overflow:auto}
html.yk-genis body{padding-top:var(--ykt)}html.yk-genis body.tekli{overflow-x:visible;touch-action:pan-x pan-y}html.yk-genis .topbar{position:fixed;left:0;right:0}
#yk-y{position:fixed;left:50%;bottom:78px;z-index:130;transform:translateX(-50%);padding:9px 16px;border-radius:999px;background:#161616;color:#fff;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;pointer-events:none;opacity:0;transition:opacity .2s}#yk-y.ac{opacity:1}}
@media print{#yk-y{display:none}}`;document.head.append(st);
const et=document.createElement('div');et.id='yk-y';et.setAttribute('aria-hidden','true');D.append(et);let etT;
const goster=v=>{et.textContent='%'+Math.round(v*100);et.classList.add('ac');clearTimeout(etT);etT=setTimeout(()=>et.classList.remove('ac'),900)};
// iki yüzey: notun kendisi ve sınav provası
const M={k:'m',e:1,x:0,el:()=>$('main.wrap'),kay:()=>H},V={k:'p',e:1,x:0,el:()=>$('#prova-ic>div'),kay:()=>$('#prova-ic')};
const yuzey=()=>D.classList.contains('menu-acik')?null:D.classList.contains('prova-acik')?(V.el()?V:null):M;
const carp=x=>{let z=1;for(;x&&x!==H;x=x.parentElement)z*=parseFloat(getComputedStyle(x).zoom)||1;return z};
const cerceve=y=>{if(y===M)return{l:0,t:0,w:H.clientWidth,p:0};const k=y.kay(),r=k.getBoundingClientRect();return{l:r.left,t:r.top,w:k.clientWidth,p:parseFloat(getComputedStyle(k).paddingLeft)*carp(k)||0}};
// yüzeyin büyütülmemiş ölçüsü ve yeri; sol: verilen boyda sayfanın duracağı yer
const olc=y=>{const x=y.el(),r=x.getBoundingClientRect(),k=y.kay();y.w=r.width/y.e;y.h=r.height/y.e;y.L=r.left+k.scrollLeft-y.x;y.T=r.top+k.scrollTop;y.b=carp(x);y.f=cerceve(y)};
const sol=(y,W)=>{const f=y.f,ic=f.w-2*f.p;return f.l+f.p+Math.max(0,(ic-W)/2)};
const boy=y=>H.style.setProperty('--yk'+y.k+'h',y.h*(y.e-1)/y.b+'px');
const go=new ResizeObserver(()=>{for(const y of[M,V]){const x=y.el();if(y.e!==1&&x&&!g){const h=x.getBoundingClientRect().height/y.e;if(Math.abs(h-y.h)>1){y.h=h;boy(y)}}}});
// üst çubuktaki yüzde
let taban=100;const dg=()=>[...document.querySelectorAll('.tsboy')],oku=()=>{const b=$('.tsboy [data-b="0"]');taban=b&&parseInt(b.textContent)||100};
const yaz=()=>{if(M.e===1||!D.classList.contains('tekli'))return;dg().forEach(k=>{k.querySelector('[data-b="0"]').textContent=Math.round(taban*M.e)+'%';k.querySelector('[data-b="-1"]').disabled=M.e<=AZ;k.querySelector('[data-b="1"]').disabled=M.e>=COK})};
const tb=$('.topbar');
function uygula(y,e){
  olc(y);if(y===M&&y.e===1&&e!==1)oku();
  const once=y.e;y.e=e;y.x=e===1?0:sol(y,y.w*e)-y.L;H.style.setProperty('--yk'+y.k,e);H.style.setProperty('--yk'+y.k+'x',y.x/y.w*100+'%');boy(y);H.classList.toggle('yk-'+y.k,e!==1);
  go.disconnect();if(e!==1)go.observe(y.el());
  if(y===M){const gn=e!==1&&y.w*e>H.clientWidth+1;
    if(gn&&!H.classList.contains('yk-genis'))H.style.setProperty('--ykt',parseFloat(getComputedStyle(D).paddingTop)+tb.getBoundingClientRect().height+'px');
    H.classList.toggle('yk-genis',gn);acik=gn?$('.sinav .on'):null;if(e===1&&once!==1)dispatchEvent(new Event('resize'));else yaz()}
}
// parmağın altındaki yer, yakınlaşınca da parmağın altında kalır
function capa(y,px,py){const x=y.el(),r=x.getBoundingClientRect();let n=document.elementFromPoint(px,py);
  if(!n||!x.contains(n)||n===x){n=null;for(const d of[0,60,-60,140,-140]){const a=document.elementFromPoint(Math.min(r.right-20,Math.max(r.left+20,px)),py+d);if(a&&a!==x&&x.contains(a)){n=a;break}}n=n||x}
  const q=n.getBoundingClientRect();return{n,x:(px-q.left)/(q.width||1),y:(py-q.top)/(q.height||1)}}
function tut(y,c,px,py){const q=c.n.getBoundingClientRect(),k=y.kay();k.scrollTo({left:k.scrollLeft+q.left+c.x*q.width-px,top:k.scrollTop+q.top+c.y*q.height-py,behavior:'instant'})}
// hareket sürerken yalnızca görüntü ölçeklenir, bırakınca sayfa o boyda yeniden çizilir
let g=null,kare=0,acik=null;
function basla(px,py){const y=yuzey();if(!y||g)return!!g;const x=y.el();document.querySelectorAll('.sinav .on').forEach(s=>s.style.transform='');
  olc(y);const r=x.getBoundingClientRect();g={y,x,e:y.e,s:y.e,c:capa(y,px,py),ax:(px-r.left)/y.e,ay:(py-r.top)/y.e,px,py};
  x.style.willChange='transform';x.style.transformOrigin='0 0';return true}
function surdur(s,px,py){if(!g)return;g.s=sin(s);g.px=px;g.py=py;goster(g.s);if(!kare)kare=requestAnimationFrame(()=>{kare=0;ciz()})}
function ciz(){if(!g)return;const{y,s}=g,k=y.kay(),f=y.f,W=y.w*s,L=y.L-k.scrollLeft,T=y.T-k.scrollTop;let l=g.px-g.ax*s;const t=Math.min(y.T,g.py-g.ay*s);
  l=W<=f.w-2*f.p?sol(y,W):Math.min(f.l+f.p,Math.max(f.l+f.w-f.p-W,l));
  g.x.style.transform=`translate(${(l-L)/y.w*100}%,${(t-T)/y.h*100}%) scale(${s})`}
function bitir(){if(!g)return;const o=g;g=null;cancelAnimationFrame(kare);kare=0;for(const a of['transform','transformOrigin','willChange'])o.x.style[a]='';
  let e=Math.round(o.s*100)/100;if(Math.abs(e-1)<.06)e=1;goster(e);if(e!==o.y.e)uygula(o.y,e);tut(o.y,o.c,o.px,o.py)}
function tek(e,px=innerWidth/2,py=innerHeight/2){const y=yuzey();if(!y||g)return;e=Math.round(sin(e)*100)/100;if(Math.abs(e-1)<.03)e=1;const c=capa(y,px,py);if(e!==y.e)uygula(y,e);tut(y,c,px,py);goster(e)}
const sifirla=()=>{if(M.e!==1)tek(1)};
// dokunma
const iki=t=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2,u:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1});
let kis=null,dok=null,son=null,yol=0;const genis=()=>H.classList.contains('yk-genis')&&D.classList.contains('tekli')&&!D.classList.contains('prova-acik');
const kenarda=d=>d>0?H.scrollLeft>=H.scrollWidth-H.clientWidth-2:H.scrollLeft<=2;
addEventListener('touchstart',e=>{yol=0;
  if(e.touches.length===2){if(e.target.closest?.('.g-panel,.drawer'))return;const p=iki(e.touches);if(basla(p.x,p.y)){if(e.cancelable)e.preventDefault();kis={u:p.u,z:g.e}}dok=son=null}
  else if(e.touches.length===1)dok={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};else dok=null},{capture:true,passive:false});
addEventListener('touchmove',e=>{
  if(kis){e.stopPropagation();if(e.cancelable)e.preventDefault();if(e.touches.length>1){const p=iki(e.touches);surdur(kis.z*p.u/kis.u,p.x,p.y)}return}
  if(!dok&&!yol)return;
  if(dok){const dx=e.touches[0].clientX-dok.x,dy=e.touches[0].clientY-dok.y;if(Math.hypot(dx,dy)<10)return;dok=null;yol=genis()&&!(Math.abs(dx)>2*Math.abs(dy)&&kenarda(-dx))?2:1}
  if(yol===2)e.stopPropagation()},{capture:true,passive:!('ongesturestart'in window)});
addEventListener('touchend',e=>{
  if(kis){if(e.touches.length<2){kis=null;bitir()}dok=null;return}
  const d=dok;dok=null;if(!d||e.touches.length||Date.now()-d.t>300||getComputedStyle(e.target).cursor==='pointer'||e.target.closest('button,a,input,label,summary,.topbar,#su,#altsol')||!yuzey()?.el().contains(e.target)){son=null;return}
  if(son&&Date.now()-son.t<300&&Math.hypot(d.x-son.x,d.y-son.y)<36){son=null;if(e.cancelable)e.preventDefault();tek(yuzey().e===1?2:1,d.x,d.y)}else son={...d,t:Date.now()}},{capture:true,passive:false});
addEventListener('touchcancel',()=>{if(kis){kis=null;bitir()}dok=son=null},true);
addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
// tekerlek ve dokunmatik yüzey
let tkT,kilit=0;
addEventListener('wheel',e=>{const b=e.deltaMode===1?33:e.deltaMode===2?innerHeight:1,dy=e.deltaY*b;
  if(e.ctrlKey||e.metaKey){e.preventDefault();e.stopPropagation();if(!dy||kis||!basla(e.clientX,e.clientY))return;surdur(g.s*Math.exp(-Math.max(-120,Math.min(120,dy))*(Math.abs(dy)<40?.01:.0016)),e.clientX,e.clientY);clearTimeout(tkT);tkT=setTimeout(()=>{if(!kis)bitir()},170);return}
  if(genis()&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){const t=Date.now();if(!kenarda(e.deltaX)||t-kilit<200){kilit=t;e.stopPropagation()}}},{capture:true,passive:false});
// notun kendi düğmeleriyle uyum
addEventListener('click',e=>{const b=e.target.closest?.('.tsboy [data-b]');
  if(b&&M.e!==1){if(b.dataset.b==='0')sifirla();else{e.stopPropagation();tek(M.e*(b.dataset.b>0?1.15:1/1.15))}return}
  if(e.target.closest?.('.tsbtn'))sifirla();else if(e.target.closest?.('[data-g=kucult],[data-g=buyut],[data-g=sifirla]')){sifirla();if(V.e!==1)V.el()&&uygula(V,1)}},true);
addEventListener('keydown',e=>{if(M.e===1||e.ctrlKey||e.altKey||e.metaKey||D.classList.contains('prova-acik')||!D.classList.contains('tekli'))return;
  if(e.key==='Escape'&&!document.fullscreenElement)sifirla();else if('+=-'.includes(e.key)){e.preventDefault();e.stopPropagation();tek(M.e*(e.key==='-'?1/1.15:1.15))}},true);
let gen=innerWidth;addEventListener('resize',()=>{if(innerWidth===gen)return;gen=innerWidth;for(const y of[M,V])if(y.e!==1&&y.el()){const e=y.e;H.classList.remove('yk-'+y.k);if(y===M)H.classList.remove('yk-genis');y.e=1;y.x=0;uygula(y,e)}});
// yakınken sayfa değişince yeni sayfa sol baştan açılır; prova kapanınca boyutu sıfırlanır
new MutationObserver(()=>{if(!genis())return;const o=$('.sinav .on');if(o&&o!==acik){if(acik)H.scrollTo({left:0,behavior:'instant'});acik=o}}).observe($('main.wrap'),{subtree:true,attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if(V.e!==1&&!D.classList.contains('prova-acik'))V.el()&&uygula(V,1)}).observe(D,{attributes:true,attributeFilter:['class']});
})();
