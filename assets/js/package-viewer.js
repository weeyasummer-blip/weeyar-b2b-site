(() => {
 const hero=document.querySelector('main .detail-visual img,main .pd-gallery img');
 if(!hero || !window.HTMLDialogElement) return;
 const photos=[...new Map([...document.querySelectorAll('main img[src*="/catalog/"]')].reverse().map(i=>[i.src,i])).values()];
 photos.sort((a,b)=>Number(b===hero)-Number(a===hero));
 const viewer=document.createElement('dialog');
 viewer.setAttribute('aria-label','Product photos');
 viewer.style.cssText='margin:auto;padding:0;border:0;border-radius:16px;max-width:96vw;background:white;color:#281a47';
 viewer.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 12px"><button type="button">Zoom in</button><button type="button" autofocus>Close ×</button></div><div style="overflow:auto;max-height:68dvh"><img style="display:block;width:min(90vw,68dvh,900px);max-width:none;height:auto;margin:auto"></div><div style="display:flex;justify-content:center;align-items:center;gap:16px"><button type="button">← Prev</button><span></span><button type="button">Next →</button></div>';
 document.body.append(viewer);
 const [zoom,close,prev,next]=viewer.querySelectorAll('button'),pic=viewer.querySelector('img'),counter=viewer.querySelector('span');
 const open=document.createElement('button');
 open.type='button';
 open.textContent=photos.length>1?'View photos ('+photos.length+')':'Zoom in';
 for(const b of [open,zoom,close,prev,next]) b.style.cssText='background:#f3efff;color:#492890;border:none;border-radius:24px;min-height:44px;padding:8px 16px;font:600 15px Arial;cursor:pointer';
 const css=document.createElement('style');
 css.textContent='main .pd-grid .pd-gallery{position:relative;top:auto}main .detail-v2-grid .detail-visual{position:relative!important;top:auto!important}';
 document.head.append(css);
 open.style.cssText+=';position:absolute;bottom:2px;right:4px;box-shadow:0 2px 12px #25114a26';
 hero.after(open);
 let index=0;
 function show(i){
  index=(i+photos.length)%photos.length;
  pic.src=photos[index].src;
  pic.alt=photos[index].alt;
  pic.style.width='min(90vw,68dvh,900px)';
  pic.parentElement.scrollTo(0,0);
  zoom.textContent='Zoom in';
  counter.textContent=(index+1)+' / '+photos.length;
 }
 if(photos.length===1)counter.parentElement.hidden=true,counter.parentElement.style.display='none';
 hero.style.cursor='zoom-in';
 hero.onclick=open.onclick=()=>{viewer.showModal();show(0)};
 zoom.onclick=()=>{const more=zoom.textContent==='Zoom in';pic.style.width=more?'min(180vw,136dvh,1800px)':'min(90vw,68dvh,900px)';zoom.textContent=more?'Zoom out':'Zoom in';const box=pic.parentElement;box.scrollTo((box.scrollWidth-box.clientWidth)/2,(box.scrollHeight-box.clientHeight)/2)};
 close.onclick=()=>viewer.close();
 prev.onclick=()=>show(index-1);
 next.onclick=()=>show(index+1);
 viewer.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
})();