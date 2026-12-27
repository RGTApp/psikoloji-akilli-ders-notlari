// Site içi PDF okuyucu. OKUYUCU.ac({dosya,sayfa,kap,degisti}) -> {git,yakin,kapat}
(()=>{
let motor;
const yukle=()=>motor||(motor=import(new URL('pdfjs/pdf.min.mjs',document.baseURI).href).then(m=>{m.GlobalWorkerOptions.workerSrc=new URL('pdfjs/pdf.worker.min.mjs',document.baseURI).href;return m}).catch(e=>{motor=null;throw e}));
window.OKUYUCU={async ac({dosya,sayfa=1,kap,degisti,ilerleme}){
  let bitti=false,belge,gozcu,olcek=1,simdi=0,bekle,hedef=null;const kutular=[],cizili=new Map();
  const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
  const kapat=()=>{bitti=true;gozcu?.disconnect();removeEventListener('scroll',kaydi);removeEventListener('resize',boyut);clearTimeout(bekle);cizili.forEach(k=>k.is?.cancel());gorev?.destroy()};
  let gorev;
  const ust=()=>(document.querySelector('.ok')?.offsetHeight||60)+8;
  const git=n=>{n=Math.min(kutular.length,Math.max(1,n));const k=kutular[n-1];if(k)scrollTo(0,k.getBoundingClientRect().top+scrollY-ust());hesapla()};
  const hesapla=()=>{if(bitti||!kutular.length)return;const y=ust()+(innerHeight-ust())*.25;let n=1;for(let i=0;i<kutular.length;i++){if(kutular[i].getBoundingClientRect().top<=y)n=i+1;else break}if(n!==simdi){simdi=n;degisti(n,kutular.length)}};
  let kare;const kaydi=()=>{if(!kare)kare=requestAnimationFrame(()=>{kare=0;hesapla()})};
  const sil=n=>{const k=cizili.get(n);if(!k)return;k.is?.cancel();cizili.delete(n);kutular[n-1].replaceChildren()};
  const ciz=async n=>{
    if(bitti||cizili.has(n))return;const kayit={};cizili.set(n,kayit);const kutu=kutular[n-1];
    try{
      const s=await belge.getPage(n);if(cizili.get(n)!==kayit||bitti)return;
      const w=kutu.clientWidth,ilk=s.getViewport({scale:1}),v=s.getViewport({scale:w/ilk.width}),px=Math.min(devicePixelRatio||1,3,Math.sqrt(9e6/(v.width*v.height)));
      const c=el('canvas');c.width=Math.floor(v.width*px);c.height=Math.floor(v.height*px);
      kayit.is=s.render({canvasContext:c.getContext('2d'),viewport:v,transform:px===1?null:[px,0,0,px,0,0]});await kayit.is.promise;
      if(cizili.get(n)!==kayit||bitti)return;
      const m=await yukle(),y=el('div','yazi-kat');y.style.setProperty('--scale-factor',v.scale);
      kutu.replaceChildren(c,y);
      new m.TextLayer({textContentSource:s.streamTextContent(),container:y,viewport:v}).render().catch(()=>{});
      for(const a of await s.getAnnotations()){
        if(a.subtype!=='Link'||!(a.dest||a.url))continue;
        const [x1,y1,x2,y2]=v.convertToViewportRectangle(a.rect),l=el('a','bag');
        l.style.cssText=`left:${Math.min(x1,x2)/v.width*100}%;top:${Math.min(y1,y2)/v.height*100}%;width:${Math.abs(x2-x1)/v.width*100}%;height:${Math.abs(y2-y1)/v.height*100}%`;
        if(a.url){l.href=a.url;l.target='_blank';l.rel='noopener'}
        else{l.href='#';l.setAttribute('aria-label','Konuya git');l.onclick=async e=>{e.preventDefault();e.stopPropagation();const d=typeof a.dest==='string'?await belge.getDestination(a.dest):a.dest;if(!d)return;
          const i=typeof d[0]==='number'?d[0]:await belge.getPageIndex(d[0]);git(i+1);
          if(d[1]?.name==='XYZ'&&d[3]!=null){const k=kutular[i],oran=1-d[3]/ilk.height;if(oran>.02&&oran<1)scrollBy(0,oran*k.offsetHeight-6)}}}
        if(cizili.get(n)===kayit)kutu.append(l)}
    }catch(e){if(e?.name!=='RenderingCancelledException'&&cizili.get(n)===kayit)cizili.delete(n)}
  };
  const izle=()=>{gozcu?.disconnect();gozcu=new IntersectionObserver(g=>g.forEach(x=>{const n=+x.target.dataset.n;x.isIntersecting?ciz(n):sil(n)}),{rootMargin:'120% 0px'});kutular.forEach(k=>gozcu.observe(k))};
  const yenile=()=>{const n=simdi||1,k=kutular[n-1],r=k.getBoundingClientRect(),o=(ust()-r.top)/r.height;[...cizili.keys()].forEach(sil);en();const s=k.getBoundingClientRect();scrollTo(0,s.top+scrollY-ust()+o*s.height);izle()};
  let gen=innerWidth;const boyut=()=>{if(innerWidth===gen)return;gen=innerWidth;clearTimeout(bekle);bekle=setTimeout(()=>!bitti&&yenile(),200)};
  const ic=el('div','sayfalar'),en=()=>ic.style.width=`calc(min(100%, 900px) * ${olcek})`;en();
  try{
    const m=await yukle();if(bitti)return;
    gorev=m.getDocument({url:new URL(dosya,document.baseURI).href,isEvalSupported:false});gorev.onProgress=p=>p.total&&ilerleme?.(Math.min(99,Math.round(p.loaded/p.total*100)));
    belge=await gorev.promise;const v=(await belge.getPage(1)).getViewport({scale:1});if(!kap.isConnected){kapat();return}
    for(let i=1;i<=belge.numPages;i++){const k=el('div','sayfa');k.dataset.n=i;k.style.aspectRatio=v.width+'/'+v.height;k.setAttribute('role','group');k.setAttribute('aria-label','Sayfa '+i);kutular.push(k);ic.append(k)}
    kap.replaceChildren(ic);git(sayfa);izle();addEventListener('scroll',kaydi,{passive:true});addEventListener('resize',boyut);
    return{git,kapat,yakin:d=>{const a=[.6,.8,1,1.25,1.5,2,2.5],i=a.indexOf(olcek)+d;if(a[i]){olcek=a[i];yenile()}return olcek}};
  }catch(e){kapat();throw e}
}};
})();
