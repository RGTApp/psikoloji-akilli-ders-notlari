// Akıllı notların site içindeki çerçevesi: geri dönüş, tam ekran ve kaldığın yer. Notun içeriğine dokunmaz.
(()=>{
const ad=location.pathname.split('/').pop().replace(/\.html$/,'');
if(parent===self){location.replace('../#'+ad+'-final');return}
const P=parent,K=P.AKILLI;if(!K)return;
const st=document.createElement('style');st.textContent=`
.g-tam,.g-cizgi{display:none!important}
.su-b{width:42px;height:42px;border-radius:50%;border:1.5px solid #161616;background:#fff;color:#161616;display:grid;place-items:center;padding:0;cursor:pointer;flex:none}
.su-b:hover{background:#161616;color:#fff}.su-b:focus-visible{outline:3px solid #6E56CF;outline-offset:2px}.su-b svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#su{position:fixed;left:0;right:0;top:0;height:50px;z-index:41;display:flex;align-items:center;gap:10px;padding:0 12px;background:#fff;border-bottom:1px solid rgba(22,22,22,.14);color:#161616;transition:transform .22s}
#su b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px;font-weight:600}#su .su-b{width:38px;height:38px;border-color:transparent;background:#F1EFE9}#su .su-b:hover{background:#161616}
@media screen and (max-width:1199px){body{padding-top:50px}.topbar{top:50px;transition:top .22s}html{scroll-padding-top:126px}body.su-gizli #su{transform:translateY(-100%)}body.su-gizli .topbar{top:0}body.prova-acik #su{display:none}}
@media screen and (min-width:1200px){#su{position:static;display:contents}#su b{display:none}#su .su-b{position:fixed;top:9px;z-index:41;width:42px;height:42px;border-color:#161616;background:#fff}#su .su-b:hover{background:#161616}#su [data-su=geri]{left:16px}#su [data-su=tam]{right:max(16px,calc(100vw - 100% + 16px))}body.menu-acik #su [data-su=geri],body.prova-acik #su .su-b{visibility:hidden}}
@media (prefers-reduced-motion:reduce){#su,.topbar{transition:none!important}}@media print{#su{display:none!important}}`;
document.head.append(st);
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,su=document.createElement('div');su.id='su';
su.innerHTML=`<button class="su-b" type="button" data-su="geri" aria-label="Derse dön" title="Derse dön">${ic('M15 5l-7 7 7 7')}</button><b>${K.ad}</b>${P.document.fullscreenEnabled?'<button class="su-b" type="button" data-su="tam"></button>':''}`;
document.body.prepend(su);
const tb=su.querySelector('[data-su=tam]'),tamda=()=>!!P.document.fullscreenElement;
// tek tam ekran var, o da sitenin: not ikinci bir tam ekran açmaz, yalnızca kendi açtığını kapatır
if(P.document.fullscreenEnabled){let acan=0;
  Object.defineProperty(document,'fullscreenElement',{configurable:true,get:()=>tamda()?document.documentElement:null});
  document.documentElement.requestFullscreen=async()=>{if(!tamda()){await P.document.documentElement.requestFullscreen({navigationUI:'hide'});acan=1}};
  document.exitFullscreen=async()=>{if(acan&&tamda())await P.document.exitFullscreen();acan=0}}
const uy=()=>{if(!tb)return;const t=tamda();tb.innerHTML=ic(t?'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5':'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5');tb.title=t?'Tam ekrandan çık':'Tam ekran';tb.setAttribute('aria-label',tb.title)};
uy();P.document.addEventListener('fullscreenchange',uy);addEventListener('pagehide',()=>P.document.removeEventListener('fullscreenchange',uy));
su.addEventListener('click',e=>{const b=e.target.closest('[data-su]');if(!b)return;if(b.dataset.su==='geri')return K.cik();K.tam()});
// kaldığın yer
const sinav=()=>document.body.dataset.s,no=x=>+(x.dataset.sn||x.dataset.p),sayfalar=s=>[...document.querySelectorAll(`#sinav-${s} :is(.syf,.syf-kapak,.sayfa)`)].filter(no);
let l={},son='',eskiY=scrollY,bek;
const bul=()=>{const s=sinav(),d=l[s]||(l[s]=sayfalar(s));if(!d.length)return;let n;
  if(document.body.classList.contains('tekli')){const o=d.find(x=>x.classList.contains('on'));n=o?no(o):1}
  else{const y=innerHeight*.45;let a=0,b=d.length-1;while(a<b){const m=(a+b+1)>>1;d[m].getBoundingClientRect().top<=y?a=m:b=m-1}n=no(d[a])}
  const k=s+n;if(k!==son){son=k;K.yer(s==='vize'?'Vize':'Final',n,no(d[d.length-1]))}};
const kay=()=>{const y=scrollY;if(Math.abs(y-eskiY)>8){document.body.classList.toggle('su-gizli',y>eskiY&&y>120);eskiY=y}clearTimeout(bek);bek=setTimeout(bul,140)};
const basla=()=>{addEventListener('scroll',kay,{passive:true});document.querySelector('.sekme')?.addEventListener('click',()=>setTimeout(()=>document.body.classList.remove('su-gizli'),80));new MutationObserver(()=>{clearTimeout(bek);bek=setTimeout(bul,140)}).observe(document.body,{attributes:true,attributeFilter:['data-s','class']});
  document.querySelector('main').addEventListener('animationend',()=>{clearTimeout(bek);bek=setTimeout(bul,60)});addEventListener('keyup',()=>{clearTimeout(bek);bek=setTimeout(bul,140)});bul();K.hazir()};
// çerçevenin zemini notun zeminiyle aynı kalır
const cer=P.document.querySelector('.akf'),zem=()=>{cer.style.backgroundColor=getComputedStyle(document.body).getPropertyValue('--zm')};zem();new MutationObserver(zem).observe(document.body,{attributes:true,attributeFilter:['data-zemin']});
const p=K.sayfa>1&&sayfalar(sinav()).find(x=>no(x)===K.sayfa);
if(!p)basla();
else if(document.body.classList.contains('tekli')){history.replaceState(null,'','#'+p.id);const a=document.createElement('a');a.href='#'+p.id;a.hidden=true;document.body.append(a);a.click();a.remove();basla()}
else{const git=()=>p.scrollIntoView({behavior:'instant',block:'start'});git();Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>{if(Math.abs(p.getBoundingClientRect().top)<innerHeight)git();basla()})}
})();
