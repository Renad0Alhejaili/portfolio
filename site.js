(() => {
 'use strict';
 const KEY='renad_portfolio_lang';
 const param=new URLSearchParams(location.search).get('lang');
 let saved='ar'; try { saved=localStorage.getItem(KEY)||'ar' } catch(e) {}
 let lang=(param==='en'||param==='ar')?param:(saved==='en'?'en':'ar');
 const $=(s)=>document.querySelector(s);
 const translate=()=>{
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='en'?'ltr':'rtl';
  document.body.classList.toggle('english',lang==='en');
  document.querySelectorAll('[data-ar][data-en]').forEach(n=>{n.textContent=n.getAttribute('data-'+lang)});
  document.querySelectorAll('[data-ar-label][data-en-label]').forEach(n=>n.setAttribute('aria-label',n.getAttribute('data-'+lang+'-label')));
  const curr=$('#currentlang'),next=$('#nextlang');
  if(curr)curr.textContent=lang==='ar'?'العربية':'English';
  if(next)next.textContent=lang==='ar'?'English':'العربية';
  if(document.body.classList.contains('case-body')){
   const heading=$('.case-head h1');if(heading)document.title=heading.textContent+' | Renad Alhejaili';
  }
  try {localStorage.setItem(KEY,lang)} catch(e) {}
  window.dispatchEvent(new CustomEvent('portfolio:languagechange',{detail:{lang}}));
 };
 const toggle=$('#langbtn');if(toggle)toggle.addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';translate()});
 translate();

 // Theme persists across page navigations and reloads, as required by the bootcamp.
 const THEME_KEY='renad_portfolio_theme';
 let theme='light'; try {theme=localStorage.getItem(THEME_KEY)==='dark'?'dark':'light'}catch(e){}
 const updateTheme=()=>{
  document.documentElement.setAttribute('data-theme',theme);
  const control=document.getElementById('themeToggle'),symbol=document.getElementById('themeIcon');
  if(control){control.setAttribute('aria-pressed',String(theme==='dark'));control.setAttribute('aria-label',theme==='dark'?(lang==='ar'?'تفعيل الوضع الفاتح':'Switch to light theme'):(lang==='ar'?'تفعيل الوضع الداكن':'Switch to dark theme'));}
  if(symbol)symbol.textContent=theme==='dark'?'☀':'☾';
  try {localStorage.setItem(THEME_KEY,theme)}catch(e){}
 };
 const themeControl=document.getElementById('themeToggle');
 if(themeControl)themeControl.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';updateTheme()});
 updateTheme();
 window.addEventListener('portfolio:languagechange',updateTheme);

 const phone=$('#phoneTrigger'),dialog=$('#phoneDialog'),close=$('#phoneClose');
 let lastFocused=null;
 const shut=()=>{if(!dialog)return;dialog.classList.remove('open');dialog.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocused)lastFocused.focus()};
 if(phone&&dialog){phone.addEventListener('click',()=>{lastFocused=document.activeElement;dialog.classList.add('open');dialog.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';if(close)close.focus()});if(close)close.addEventListener('click',shut);dialog.addEventListener('click',e=>{if(e.target===dialog)shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.classList.contains('open'))shut()})}
 // Preserve current language in cross-page links for private/incognito browsers too.
 document.querySelectorAll('a[href$=".html"],a[href*=".html#"]').forEach(a=>a.addEventListener('click',()=>{
  try {const url=new URL(a.getAttribute('href'),location.href);url.searchParams.set('lang',lang);a.setAttribute('href',url.href)} catch(e){}
 }));
})();