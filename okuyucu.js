// Site içi PDF okuyucu.
// OKUYUCU.ac({dosya,sayfa,kap,mod:'asagi'|'yana',yakin:{asagi,yana},teker:'kaydir'|'yakin',degisti,olcekDegisti,dokun,ilerleme}) -> {git,cevir,z,olcekle,mod,kapat}
(()=>{
let motor;
const yukle=()=>motor||(motor=import(new URL('pdfjs/pdf.min.mjs',document.baseURI).href).then(m=>{m.GlobalWorkerOptions.workerSrc=new URL('pdfjs/pdf.worker.min.mjs',document.baseURI).href;return m}).catch(e=>{motor=null;throw e}));
const AZ=.5,COK=4,sinir=z=>Math.min(COK,Math.max(AZ,z));
window.OKUYUCU={AZ,COK,async ac({dosya,sayfa=1,kap,mod='asagi',yakin={},teker='kaydir',degisti,olcekDegisti,dokun,ilerleme}){
  let bitti=false,gorev,belge,gozcu,boy,simdi=0,hedef=0,oran=.707,w=0,z=1,netle,kare;
  const kutular=[],slaytlar=[],cizili=new Map(),dur=new AbortController(),dinle=(t,f,o)=>kap.addEventListener(t,f,{signal:dur.signal,...o});
  const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},ic=el('div','sayfalar'),yana=()=>mod==='yana';
  const kapat=()=>{bitti=true;dur.abort();gozcu?.disconnect();boy?.disconnect();clearTimeout(netle);cizili.forEach(k=>k.is?.cancel());gorev?.destroy()};
  // ---- ölçü ve konum
  const genislik=()=>{const p=innerWidth<700?16:32,cw=kap.clientWidth-p,ch=kap.clientHeight-p;return Math.max(80,Math.round((yana()?Math.min(cw,ch*oran):Math.min(cw,900))*z))};
  const kay=()=>yana()?slaytlar[simdi-1]:kap;
  const capa=(x,y)=>{let k=kutular[simdi-1];if(!yana()){let en=1e9;for(const b of kutular){const r=b.getBoundingClientRect(),u=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0;if(u<en){en=u;k=b}else if(r.top>y)break}}
    const r=k.getBoundingClientRect();return{k,x:(x-r.left)/r.width,y:(y-r.top)/r.height}};
  const tut=(c,x,y)=>{const r=c.k.getBoundingClientRect(),s=kay();s.scrollLeft+=r.left+c.x*r.width-x;s.scrollTop+=r.top+c.y*r.height-y};
  const yay=()=>{w=genislik();ic.style.setProperty('--w',w+'px')};
  const orta=()=>{const r=kap.getBoundingClientRect();return[r.left+kap.clientWidth/2,r.top+kap.clientHeight/2]};
  const netlestir=()=>{clearTimeout(netle);netle=setTimeout(()=>{if(!bitti)[...cizili.keys()].forEach(ciz)},170)};
  const olcekle=(yeni,x,y,c)=>{yeni=sinir(yeni);if(x==null)[x,y]=orta();c=c||capa(x,y);if(yeni!==z){z=yakin[mod]=yeni;yay();olcekDegisti?.(z,mod)}tut(c,x,y);netlestir()};
  const git=(n,yumusak)=>{n=Math.min(kutular.length,Math.max(1,n));if(!n)return;hedef=n;
    if(yana()){slaytlar[n-1].scrollTo(0,0);kap.scrollTo({left:slaytlar[n-1].offsetLeft,behavior:yumusak?'smooth':'instant'})}
    else kap.scrollTo({top:kap.scrollTop+slaytlar[n-1].getBoundingClientRect().top-kap.getBoundingClientRect().top-8,behavior:'instant'});
    if(!yumusak)hesapla()};
  const cevir=d=>git((yana()&&hedef||simdi)+d,!matchMedia('(prefers-reduced-motion:reduce)').matches&&document.documentElement.dataset.hareket!=='yok');
  const hesapla=()=>{if(bitti||!kutular.length)return;let n=1;
    if(yana())n=Math.min(kutular.length,Math.max(1,Math.round(kap.scrollLeft/(kap.clientWidth||1))+1));
    else{const y=kap.getBoundingClientRect().top+kap.clientHeight*.25;for(let i=0;i<slaytlar.length;i++){if(slaytlar[i].getBoundingClientRect().top<=y)n=i+1;else break}}
    if(n!==simdi){simdi=n;degisti(n,kutular.length)}};
  // ---- sayfa çizimi
  const sil=n=>{const k=cizili.get(n);if(!k)return;k.no=-1;k.is?.cancel();cizili.delete(n);kutular[n-1].replaceChildren()};
  let sira=0;
  const ciz=async n=>{
    let k=cizili.get(n);if(bitti||k&&k.w===w)return;if(!k)cizili.set(n,k={});k.is?.cancel();const no=k.no=++sira,kutu=kutular[n-1],gen=k.w=w,eski=()=>bitti||k.no!==no;
    try{
      const s=await belge.getPage(n);if(eski())return;
      const ilk=s.getViewport({scale:1}),v=s.getViewport({scale:gen/ilk.width}),enCok=matchMedia('(pointer:coarse)').matches?9e6:15e6,px=Math.min(devicePixelRatio||1,3,Math.sqrt(enCok/(v.width*v.height)));
      kutu.style.aspectRatio=ilk.width+'/'+ilk.height;
      const c=el('canvas');c.width=Math.floor(v.width*px);c.height=Math.floor(v.height*px);
      k.is=s.render({canvasContext:c.getContext('2d'),viewport:v,transform:px===1?null:[px,0,0,px,0,0]});await k.is.promise;
      if(eski())return;
      const m=await yukle(),y=el('div','yazi-kat');y.style.setProperty('--scale-factor',v.scale);
      kutu.replaceChildren(c,y);
      new m.TextLayer({textContentSource:s.streamTextContent(),container:y,viewport:v}).render().catch(()=>{});
      for(const a of await s.getAnnotations()){
        if(eski())return;
        if(a.subtype!=='Link'||!(a.dest||a.url))continue;
        const [x1,y1,x2,y2]=v.convertToViewportRectangle(a.rect),l=el('a','bag');l.draggable=false;
        l.style.cssText=`left:${Math.min(x1,x2)/v.width*100}%;top:${Math.min(y1,y2)/v.height*100}%;width:${Math.abs(x2-x1)/v.width*100}%;height:${Math.abs(y2-y1)/v.height*100}%`;
        if(a.url){l.href=a.url;l.target='_blank';l.rel='noopener'}
        else{l.href='#';l.setAttribute('aria-label','Konuya git');l.onclick=async e=>{e.preventDefault();e.stopPropagation();const d=typeof a.dest==='string'?await belge.getDestination(a.dest):a.dest;if(!d)return;
          const i=typeof d[0]==='number'?d[0]:await belge.getPageIndex(d[0]);git(i+1);
          if(d[1]?.name==='XYZ'&&d[3]!=null){const o=1-d[3]/ilk.height;if(o>.02&&o<1)kay().scrollTop+=o*kutular[i].offsetHeight-6}}}
        kutu.append(l)}
    }catch(e){if(e?.name!=='RenderingCancelledException'&&k.no===no)cizili.delete(n)}
  };
  // ---- parmak: iki parmakla yakınlaştırma, çift dokunma, tek dokunma
  let kis=null,dok=null,sonDok=0,dokZ;
  const iki=t=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2,u:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1});
  dinle('touchstart',e=>{if(e.touches.length===2){if(e.cancelable)e.preventDefault();const p=iki(e.touches);kis={z,u:p.u,c:capa(p.x,p.y)};dok=null}
    else if(e.touches.length===1)dok={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:false});
  dinle('touchmove',e=>{if(kis&&e.touches.length>=2){if(e.cancelable)e.preventDefault();const p=iki(e.touches);olcekle(kis.z*p.u/kis.u,p.x,p.y,kis.c)}
    else if(dok&&Math.hypot(e.touches[0].clientX-dok.x,e.touches[0].clientY-dok.y)>10)dok=null},{passive:false});
  dinle('touchend',e=>{if(kis){if(e.touches.length<2)kis=null;dok=null;return}
    if(!dok||Date.now()-dok.t>350||e.target.closest('.bag')){dok=null;return}
    const {x,y}=dok;dok=null;clearTimeout(dokZ);
    if(Date.now()-sonDok<300){sonDok=0;if(e.cancelable)e.preventDefault();olcekle(z>1.05?1:2,x,y)}else{sonDok=Date.now();dokZ=setTimeout(()=>!bitti&&dokun?.(),300)}},{passive:false});
  dinle('touchcancel',()=>{kis=dok=null});dinle('gesturestart',e=>e.preventDefault());
  // ---- fare tekerleği
  let kilit=0,birik=0;
  kap.parentElement.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey&&e.target.closest('.ok'))return;const b=e.deltaMode===1?33:e.deltaMode===2?kap.clientHeight:1,dy=e.deltaY*b,t=Date.now();
    if(e.ctrlKey||e.metaKey||teker==='yakin'&&!e.shiftKey){e.preventDefault();if(dy)olcekle(z*Math.exp(-Math.max(-120,Math.min(120,dy))*(Math.abs(dy)<40?.01:.0016)),e.clientX,e.clientY);return}
    if(!yana()||e.shiftKey||Math.abs(e.deltaX)>Math.abs(dy))return;
    const s=kay();if(dy>0?s.scrollTop+s.clientHeight<s.scrollHeight-2:s.scrollTop>1){kilit=t+220;birik=0;return}
    e.preventDefault();if(t<kilit)return;birik+=dy;if(Math.abs(birik)<50)return;const d=Math.sign(birik);birik=0;kilit=t+380;cevir(d);if(d<0){const o=slaytlar[hedef-1];o.scrollTop=o.scrollHeight}},{passive:false,signal:dur.signal});
  // ---- tekerlek yakınlaştırırken sayfa fareyle tutulup sürüklenir
  if(teker==='yakin'){let s=null;kap.classList.add('tutma');
    dinle('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!(e.offsetX>e.target.clientWidth&&e.target===kap))s={x:e.clientX,y:e.clientY,l:kay().scrollLeft,t:kay().scrollTop,k:kay()}});
    dinle('pointermove',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.a&&Math.hypot(dx,dy)<5)return;if(!s.a){s.a=1;kap.setPointerCapture(e.pointerId);kap.classList.add('tutuyor')}s.k.scrollLeft=s.l-dx;s.k.scrollTop=s.t-dy});
    const birak=e=>{if(!s)return;const o=s,dx=e.clientX-s.x;s=null;kap.classList.remove('tutuyor');if(o.a&&yana()&&o.k.scrollWidth<=o.k.clientWidth+1&&Math.abs(dx)>60)cevir(dx<0?1:-1)};
    dinle('pointerup',birak);dinle('pointercancel',birak);dinle('dragstart',e=>e.preventDefault())}
  const modYap=m=>{mod=m;z=sinir(+yakin[m]||1);kap.classList.toggle('yana',yana());yay();olcekDegisti?.(z,mod)};
  try{
    const m=await yukle();if(bitti)return;
    gorev=m.getDocument({url:new URL(dosya,document.baseURI).href,isEvalSupported:false});gorev.onProgress=p=>p.total&&ilerleme?.(Math.min(99,Math.round(p.loaded/p.total*100)));
    belge=await gorev.promise;const v=(await belge.getPage(1)).getViewport({scale:1});if(!kap.isConnected){kapat();return}
    oran=v.width/v.height;
    for(let i=1;i<=belge.numPages;i++){const s=el('div','slayt'),k=el('div','sayfa');s.dataset.n=i;k.style.aspectRatio=v.width+'/'+v.height;k.setAttribute('role','group');k.setAttribute('aria-label','Sayfa '+i);s.append(k);kutular.push(k);slaytlar.push(s);ic.append(s)}
    kap.replaceChildren(ic);modYap(mod);git(sayfa);
    gozcu=new IntersectionObserver(g=>g.forEach(x=>{const n=+x.target.dataset.n;x.isIntersecting?ciz(n):sil(n)}),{root:kap,rootMargin:'110%'});slaytlar.forEach(s=>gozcu.observe(s));
    dinle('scroll',()=>{if(!kare)kare=requestAnimationFrame(()=>{kare=0;hesapla()})},{passive:true});dinle('scrollend',()=>{hesapla();hedef=simdi});
    let bw=kap.clientWidth,bh=kap.clientHeight;
    boy=new ResizeObserver(()=>{if(bitti||bw===kap.clientWidth&&bh===kap.clientHeight)return;bw=kap.clientWidth;bh=kap.clientHeight;if(!bw)return;
      const r=kap.getBoundingClientRect(),x=r.left+bw/2,y=r.top+8,c=yana()?null:capa(x,y),n=simdi;yay();if(c)tut(c,x,y);else{kap.scrollTo({left:slaytlar[n-1].offsetLeft,behavior:'instant'})}netlestir()});boy.observe(kap);
    return{git,cevir,kapat,z:()=>z,olcekle:o=>olcekle(o),mod:m=>{const n=simdi;modYap(m);git(n);netlestir()}};
  }catch(e){kapat();throw e}
}};
})();
