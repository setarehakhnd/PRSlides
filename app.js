(() => {
 const slides=window.DECK||[]; let current=0;
 const $=s=>document.querySelector(s);
 const fa=n=>new Intl.NumberFormat('fa-IR').format(n);
 const content=$('#slideContent');
 function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function render(){
  const s=slides[current]; const has=!!s.visual;
  content.className='slide-content'+(has?' has-visual':'');
  const bullets=(s.body||[]).map(t=>`<p class="bullet">${esc(t)}</p>`).join('');
  const visual=has?`<div class="visual-frame"><img src="${esc(s.visual)}" alt="تصویر و نمودار اسلاید ${fa(s.n)}"></div>`:'';
  const isCover=current===0, isEnd=current===slides.length-1;
  content.innerHTML=`<div class="copy"><div class="eyebrow">${isCover?'ارائه‌ی پژوهشی':isEnd?'سپاس از توجه شما':`بخش ${fa(current+1)} · ارائه‌ی پژوهشی`}</div><h1 class="slide-title">${esc(s.title)}</h1><div class="slide-body">${bullets}</div></div>${visual}`;
  $('#counter').textContent=`${String(current+1).padStart(2,'0')} / ${slides.length}`;
  $('#slideNum').textContent=fa(current+1);
  $('#progress').style.width=((current+1)/slides.length*100)+'%';
  $('#progressText').textContent=`${fa(current+1)} از ${fa(slides.length)}`;
  $('#prev').disabled=current===0; $('#next').disabled=current===slides.length-1;
  $('#prev').style.opacity=current===0?'.35':'1';$('#next').style.opacity=current===slides.length-1?'.35':'1';
  document.title=s.title+' — ارائه';
 }
 function go(n){current=Math.max(0,Math.min(slides.length-1,n));render();history.replaceState(null,'','#slide-'+(current+1));}
 $('#prev').addEventListener('click',()=>go(current-1));$('#next').addEventListener('click',()=>go(current+1));
 document.addEventListener('keydown',e=>{
  if($('#overview').classList.contains('open')){if(e.key==='Escape')closeOverview();return;}
  if(['ArrowLeft',' ','PageDown'].includes(e.key)){e.preventDefault();go(current+1);}
  if(['ArrowRight','PageUp'].includes(e.key)){e.preventDefault();go(current-1);}
  if(e.key==='Home')go(0);if(e.key==='End')go(slides.length-1);
  if(e.key.toLowerCase()==='f')toggleFull();
  if(e.key==='Escape'&&document.fullscreenElement)document.exitFullscreen();
 });
 function toggleFull(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.();}
 $('#fullscreenBtn').addEventListener('click',toggleFull);
 const grid=$('#thumbGrid');
 grid.innerHTML=slides.map((s,i)=>`<button class="thumb" data-i="${i}"><small>اسلاید ${fa(i+1)}</small>${esc(s.title)}</button>`).join('');
 grid.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){go(+b.dataset.i);closeOverview();}});
 function openOverview(){$('#overview').classList.add('open');$('#overview').setAttribute('aria-hidden','false');}
 function closeOverview(){$('#overview').classList.remove('open');$('#overview').setAttribute('aria-hidden','true');}
 $('#overviewBtn').addEventListener('click',openOverview);$('#closeOverview').addEventListener('click',closeOverview);
 render();
 if(location.hash.startsWith('#slide-'))go(parseInt(location.hash.slice(7),10)-1||0);
})();