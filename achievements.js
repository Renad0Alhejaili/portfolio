(() => {
  'use strict';
  const achievements=window.RENAD_ACHIEVEMENTS || [];
  const grid=document.getElementById('achievementGrid');
  const overlay=document.getElementById('achievementDialog');
  if(!grid||!overlay)return;
  const $=id=>document.getElementById(id);
  const locale=()=>document.documentElement.lang==='en'?'en':'ar';
  let activeItem=null,activeImage=0,lastFocus=null;
  const controls={close:$('achievementClose'),prev:$('achievementPrev'),next:$('achievementNext'),image:$('achievementImage'),imgLink:$('achievementFullImage'),caption:$('achievementCaption'),dots:$('achievementDots'),title:$('achievementDialogTitle'),summary:$('achievementDialogSummary'),kicker:$('achievementDialogKicker'),paper:$('achievementPaperLink'),zoom:$('achievementZoom')};
  function drawCards(){
    const frag=document.createDocumentFragment(),lang=locale();
    achievements.forEach(item=>{
      const card=document.createElement('button');card.type='button';card.className='achievement-card';
      card.dataset.achievement=item.id;
      card.setAttribute('aria-label',lang==='ar'?`تفاصيل ${item.title.ar}`:`View details of ${item.title.en}`);
      const media=document.createElement('div');media.className='achievement-card-media';
      const picture=document.createElement('img');picture.src=item.cover;picture.alt=item.images[0][lang];picture.loading='lazy';picture.decoding='async';
      media.append(picture);
      const n=document.createElement('span');n.className='achievement-number';n.textContent=item.number;
      media.append(n);
      const content=document.createElement('div');content.className='achievement-card-content';
      const category=document.createElement('span');category.className='achievement-category';category.textContent=item.category[lang];
      const title=document.createElement('h3');title.textContent=item.title[lang];
      const summary=document.createElement('p');summary.textContent=item.summary[lang];
      const footer=document.createElement('span');footer.className='achievement-card-cta';footer.textContent=lang==='ar'?'عرض الصور والتفاصيل':'View photos & details';
      const arrow=document.createElement('span');arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');
      footer.append(arrow);content.append(category,title,summary,footer);card.append(media,content);
      card.addEventListener('click',()=>openAchievement(item,card));frag.append(card);
    });grid.replaceChildren(frag);
  }
  function drawActive(){
    if(!activeItem)return;
    const lang=locale(),item=activeItem,entry=item.images[activeImage];
    controls.kicker.textContent=`${item.number} / ${item.category[lang]}`;
    controls.title.textContent=item.title[lang];controls.summary.textContent=item.detail[lang];
    controls.image.src=entry.src;controls.image.alt=entry[lang];controls.imgLink.href=entry.src;
    controls.imgLink.setAttribute('aria-label',lang==='ar'?'فتح الصورة الأصلية بالحجم الكامل':'Open the original image full size');
    controls.caption.textContent=entry[lang];
    controls.zoom.textContent=lang==='ar'?'↗ عرض الصورة بالحجم الكامل':'↗ View full-size image';
    controls.paper.hidden=!item.pdf;
    if(item.pdf){controls.paper.href=item.pdf;controls.paper.textContent=lang==='ar'?'↗ عرض الورقة البحثية (PDF)':'↗ View research paper (PDF)';}
    controls.prev.disabled=controls.next.disabled=item.images.length<2;
    controls.dots.replaceChildren();
    item.images.forEach((photo,k)=>{
      const b=document.createElement('button');b.type='button';b.className='achievement-mini'+(activeImage===k?' selected':'');
      b.setAttribute('aria-label',lang==='ar'?`عرض الصورة ${k+1}`:`Show photo ${k+1}`);
      b.setAttribute('aria-pressed',String(activeImage===k));
      const im=document.createElement('img');im.src=photo.src;im.alt='';im.loading='lazy';b.append(im);b.addEventListener('click',()=>{activeImage=k;drawActive()});controls.dots.append(b);
    });
    controls.close.setAttribute('aria-label',lang==='ar'?'إغلاق التفاصيل':'Close details');
    controls.prev.setAttribute('aria-label',lang==='ar'?'الصورة السابقة':'Previous image');
    controls.next.setAttribute('aria-label',lang==='ar'?'الصورة التالية':'Next image');
  }
  function openAchievement(item,trigger){
    lastFocus=trigger;activeItem=item;activeImage=0;drawActive();
    overlay.hidden=false;document.body.classList.add('achievement-modal-open');controls.close.focus();
  }
  function closeAchievement(){
    overlay.hidden=true;document.body.classList.remove('achievement-modal-open');activeItem=null;
    if(lastFocus?.isConnected)lastFocus.focus();
  }
  function shift(delta){if(!activeItem)return;activeImage=(activeImage+delta+activeItem.images.length)%activeItem.images.length;drawActive()}
  controls.close.addEventListener('click',closeAchievement);
  controls.prev.addEventListener('click',()=>shift(-1));controls.next.addEventListener('click',()=>shift(1));
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeAchievement()});
  document.addEventListener('keydown',e=>{
    if(overlay.hidden)return;
    if(e.key==='Escape'){e.preventDefault();closeAchievement()}
    else if(e.key==='ArrowLeft'){e.preventDefault();shift(locale()==='ar'?1:-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();shift(locale()==='ar'?-1:1)}
    else if(e.key==='Tab'){
      const nodes=[...overlay.querySelectorAll('button:not(:disabled),a:not([hidden])')].filter(n=>n.getClientRects().length>0);
      if(!nodes.length)return;
      const first=nodes[0],last=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  window.addEventListener('portfolio:languagechange',()=>{drawCards();if(activeItem)drawActive()});
  drawCards();
})();
