/* Unified static-figure viewer for Lot E. Original files and page layouts are unchanged. */
(() => {
  const initialise = () => {
    const figures = [...document.querySelectorAll('img[data-fea-zoom]')];
    if (!figures.length || document.querySelector('#fea-figure-viewer')) return;
    const style = document.createElement('style');
    style.textContent = `
      img[data-fea-zoom]{cursor:zoom-in}
      img[data-fea-zoom]:focus-visible{outline:2px solid #17628c;outline-offset:3px}
      #fea-figure-viewer{box-sizing:border-box;position:fixed;inset:0;margin:0;padding:0;border:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:rgba(12,25,34,.94);color:white;overflow:hidden}
      #fea-figure-viewer:not([open]){display:none}
      #fea-figure-viewer::backdrop{background:transparent}
      #fea-figure-viewer .fea-figure-toolbar{height:64px;box-sizing:border-box;display:flex;align-items:center;justify-content:flex-end;gap:12px;padding:10px 16px}
      #fea-figure-viewer button{font:16px/1.2 system-ui;padding:10px 14px;min-height:44px;color:#173849;background:white;border:1px solid #b8c3c9;border-radius:3px;cursor:pointer}
      #fea-figure-viewer button:focus-visible{outline:3px solid #f5cb67;outline-offset:2px}
      #fea-figure-viewer .fea-figure-stage{position:absolute;inset:64px 0 0;overflow:auto;padding:16px;box-sizing:border-box;overscroll-behavior:contain}
      #fea-figure-viewer .fea-figure-canvas{position:relative;margin:auto;background:white;flex:none}
      #fea-figure-viewer .fea-figure-canvas img{position:absolute;display:block;margin:0;padding:0;border:0;max-width:none;max-height:none;object-fit:fill}
      @media(max-width:500px){#fea-figure-viewer .fea-figure-toolbar{padding:8px;gap:8px}#fea-figure-viewer .fea-figure-stage{padding:10px}}
    `;
    document.head.append(style);
    const dialog = document.createElement('dialog');
    dialog.id = 'fea-figure-viewer';
    dialog.setAttribute('aria-label','Enlarged technical figure');
    const toolbar = document.createElement('div'); toolbar.className='fea-figure-toolbar';
    const zoom = document.createElement('button'); zoom.type='button'; zoom.textContent='Original size'; zoom.setAttribute('aria-pressed','false');
    const close = document.createElement('button'); close.type='button'; close.textContent='Close'; close.setAttribute('aria-label','Close enlarged figure');
    const stage = document.createElement('div'); stage.className='fea-figure-stage';
    const canvas = document.createElement('div'); canvas.className='fea-figure-canvas';
    toolbar.append(zoom,close); stage.append(canvas); dialog.append(toolbar,stage); document.body.append(dialog);
    let active=null, original=false, naturalWidth=0, naturalHeight=0, previousOverflow='';
    const size=()=>{
      if(!dialog.open || !naturalWidth) return;
      const pad=innerWidth<=500?20:32;
      const scale=original?1:Math.min((stage.clientWidth-pad)/naturalWidth,(stage.clientHeight-pad)/naturalHeight);
      canvas.style.width=naturalWidth*scale+'px'; canvas.style.height=naturalHeight*scale+'px';
      zoom.textContent=original?'Fit to screen':'Original size'; zoom.setAttribute('aria-pressed',String(original));
    };
    const finish=()=>{canvas.replaceChildren(); document.body.style.overflow=previousOverflow; active?.focus({preventScroll:true}); active=null;};
    close.addEventListener('click',()=>dialog.close()); dialog.addEventListener('close',finish);
    dialog.addEventListener('click',event=>{if(event.target===stage || event.target===dialog) dialog.close();});
    zoom.addEventListener('click',()=>{original=!original;size();stage.scrollTop=0;stage.scrollLeft=0;});
    window.addEventListener('resize',size);
    const open=async(image)=>{
      if(dialog.open) return;
      if(!image.complete || !image.naturalWidth){
        image.loading='eager';
        try{await image.decode();}catch{return;}
      }
      active=image.closest('button,a,[role="button"]')||image;
      original=false; canvas.replaceChildren();
      naturalWidth=image.naturalWidth; naturalHeight=image.naturalHeight;
      const bounds=image.getBoundingClientRect();
      const wrap=image.closest('.stress-image-wrap');
      const layers=wrap?[image,...wrap.querySelectorAll('img.axis-overlay')]:[image];
      for(const layer of layers){
        const copy=document.createElement('img');copy.src=layer.currentSrc||layer.src;copy.alt=layer.alt;
        const r=layer.getBoundingClientRect();
        copy.style.left=100*(r.left-bounds.left)/bounds.width+'%';copy.style.top=100*(r.top-bounds.top)/bounds.height+'%';
        copy.style.width=100*r.width/bounds.width+'%';copy.style.height=100*r.height/bounds.height+'%';
        canvas.append(copy);
      }
      previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
      dialog.showModal();size();close.focus();
    };
    for(const image of figures){
      if(!image.closest('button,a,[role="button"]')){image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label','Enlarge figure: '+(image.alt||'technical illustration'));}
    }
    const selected=target=>{
      if(!(target instanceof Element)||target.closest('#fea-figure-viewer'))return null;
      if(target.matches('img[data-fea-zoom]'))return target;
      if(target.matches('img.axis-overlay'))return target.parentElement.querySelector('img[data-fea-zoom]');
      return target.closest('button,a,[data-round2-lightbox]')?.querySelector('img[data-fea-zoom]');
    };
    // Capture only audited static-figure triggers, before legacy per-page viewers.
    document.addEventListener('click',event=>{const image=selected(event.target);if(!image)return;event.preventDefault();event.stopImmediatePropagation();open(image);},true);
    document.addEventListener('keydown',event=>{if(event.key!=='Enter'&&event.key!==' ')return;const image=selected(event.target);if(!image)return;event.preventDefault();event.stopImmediatePropagation();open(image);},true);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialise,{once:true});else initialise();
})();
