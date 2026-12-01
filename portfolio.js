(() => {
 'use strict';
 const data=window.PORTFOLIO_DATA;
 if(!data) return;
 const $=(s)=>document.querySelector(s);
 const locale=()=>document.documentElement.lang==='en'?'en':'ar';
 let filter='all';
 const grid=$('#projectGrid'),tpl=$('#projectTemplate'),filters=$('#projectFilters');
 const count=$('#projectCount');
 function renderProjects(){
   if(!grid||!tpl) return;
   const lang=locale();
   const projects=data.projects.filter(p=>filter==='all'||p.category===filter);
   const batch=document.createDocumentFragment();
   for(const p of projects){
    const card=tpl.content.firstElementChild.cloneNode(true);
    card.href=p.path+'?lang='+lang;
    card.setAttribute('aria-label',lang==='ar'?'تفاصيل مشروع '+p.title.ar:'View '+p.title.en+' case study');
    const img=card.querySelector('.project-cover');
    img.src=p.image;img.alt=p.title[lang];
    card.querySelector('.p-number').textContent=String(p.order).padStart(2,'0');
    card.querySelector('.p-discipline').textContent=p.discipline[lang];
    card.querySelector('.p-title').textContent=p.title[lang];
    card.querySelector('.p-summary').textContent=p.summary[lang];
    card.querySelector('.p-action').textContent=lang==='ar'?'تفاصيل المشروع':'View case study';
    batch.append(card);
   }
   grid.replaceChildren(batch);
   if(count)count.textContent=lang==='ar'?`${projects.length} من أصل ${data.projects.length} مشاريع`:`${projects.length} of ${data.projects.length} projects`;
 }
 function renderSkills(){
  const host=$('#skillsGrid'),template=$('#skillTemplate');if(!host||!template)return;
  const lang=locale(),batch=document.createDocumentFragment();
  for(const group of data.skills){
   const el=template.content.firstElementChild.cloneNode(true);
   el.querySelector('.skill-title').textContent=group.title[lang];
   el.querySelector('.skill-subtitle').textContent=group.subtitle[lang];
   const tags=el.querySelector('.skill-tags');
   for(const item of group.items){const tag=document.createElement('span');tag.textContent=item;tags.append(tag)}
   batch.append(el);
  }
  host.replaceChildren(batch);
 }
 if(filters)filters.addEventListener('click',event=>{
  const b=event.target.closest('button[data-filter]');if(!b||!filters.contains(b))return;
  filter=b.dataset.filter;
  filters.querySelectorAll('button').forEach(n=>{const active=n===b;n.classList.toggle('active',active);n.setAttribute('aria-pressed',String(active))});
  renderProjects();
 });
 window.addEventListener('portfolio:languagechange',()=>{renderProjects();renderSkills();drawGallery()});
 renderProjects();renderSkills();

 // Reveal project and skill cards without hiding content for reduced-motion users.
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');obs.unobserve(entry.target)}},{threshold:0.06});
   document.querySelectorAll('#projects .project-toolbar, #skills .skill-panel').forEach(el=>{el.classList.add('can-reveal');obs.observe(el)});
 }
})();
