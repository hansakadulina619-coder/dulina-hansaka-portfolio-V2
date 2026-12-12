const paths={
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4',
 moon:'M20.8 14A9.2 9.2 0 0 1 10 3.2a9 9 0 1 0 10.8 10.8Z',
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8Z',
 menu:'M3 5h18M3 12h18M3 19h18',
 mail:'M2 4h20v16H2z M2 5l10 8 10-8',
 monitor:'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M12 17v4M8 21h8',
 server:'M4 3h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M4 14h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2v-3q0-2 2-2M6 6.5h.2M6 17.5h.2',
 cloud:'M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.7 10 4.6 4.6 0 0 1 18 19Z',
 wifi:'M2 8Q12 0 22 8M5 12Q12 6 19 12M8.5 16Q12 13 15.5 16M12 20h.1',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 download:'M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5',
 linkedin:'M4 9v11M4 4h.1M10 9v11m0-6c0-7 10-7 10 0v6',
 building:'M4 21V3h12v18M16 9h5v12H2M8 7h.5M12 7h.5M8 11h.5M12 11h.5M9 21v-5h3v5',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6',
 phone:'M3 3h5l2 5-3 3q2 4 6 6l3-3 5 2v5Q4 21 3 3Z'
};
document.querySelectorAll('[data-icon]').forEach(el=>{
 const name=el.dataset.icon;
 el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='linkedin'?3.5:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
});
const menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const jobs=document.querySelectorAll('.choices button');
function selectJob(selected){
 jobs.forEach(btn=>{
   btn.setAttribute('aria-pressed',btn===selected);
   document.getElementById(btn.getAttribute('aria-controls')).hidden=btn!==selected;
 });
}
jobs.forEach(btn=>btn.onclick=()=>{selectJob(btn);highlight()});
selectJob(jobs[0]);
const links=[...nav.querySelectorAll("a:not(.mobileContact)")];
function highlight(){
 document.querySelector('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
 let current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<140).pop();
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=links.at(-1);
 links.forEach(a=>a.classList.toggle('active',a===current));
}
addEventListener('scroll',highlight,{passive:true});highlight();

// Preferences are local to this browser. The site also works with storage disabled.
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function preference(id,cls,on,off,initial){
 const button=document.getElementById(id);
 const key='dh-'+id;
 function render(value){
   root.classList.toggle(cls,value);
   button.title=value?on:off;
   button.setAttribute('aria-label',button.title);
 }
 try{initial=JSON.parse(localStorage.getItem(key))??initial}catch{}
 render(initial);
 button.onclick=()=>{
   render(!root.classList.contains(cls));
   try{localStorage.setItem(key,JSON.stringify(root.classList.contains(cls)))}catch{}
 };
 return render;
}
preference('theme','dark','Switch to light mode','Switch to dark mode',true);
const setPaused=preference('motion','paused','Play animations','Pause animations',reduced.matches);
if(reduced.matches)setPaused(true);
reduced.addEventListener('change',event=>setPaused(event.matches));
const wave=document.querySelector('.waves');
const lines=Array.from({length:32},(_,j)=>{
 const d='M0 '+(230+j*6)+' C330 '+(580-j*9)+' 530 '+(-150+j*21)+' 920 '+(225+j*4)+' S1350 '+(630-j*13)+' 1700 '+(80+j*8);
 return '<path d="'+d+'"/>';
});
wave.innerHTML='<svg viewBox="0 0 1700 600" preserveAspectRatio="none" fill="none" stroke="currentColor">'+lines.join('')+'</svg>';
if('IntersectionObserver' in window){
 const enter=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){target.classList.add('arrive');enter.unobserve(target)}
 }),{threshold:.06});
 document.querySelectorAll('section:not(#home) .wrap > h2,.grid article,#education article,.choices,footer .wrap').forEach(el=>enter.observe(el));
}
const art=document.querySelector('.art');
art.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||root.classList.contains('paused'))return;
 const box=art.getBoundingClientRect();
 art.style.setProperty('--x',((event.clientX-box.left)/box.width-.5)*18+'px');
 art.style.setProperty('--y',((event.clientY-box.top)/box.height-.5)*18+'px');
});
art.addEventListener('pointerleave',()=>{art.style.removeProperty('--x');art.style.removeProperty('--y')});
addEventListener('resize',highlight);
