(()=>{const d=document.getElementById('cv-modal'),v=document.getElementById('cv-view'),c=document.getElementById('cv-close');if(!d||!v||!c)return;
const localize=()=>{let l=document.documentElement.lang;d.querySelectorAll('[data-x]').forEach(el=>{if(translations[l]?.[el.dataset.x])el.textContent=translations[l][el.dataset.x]})};
localize();new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
v.addEventListener('click',()=>{localize();if(typeof d.showModal==='function'){d.showModal();document.body.style.overflow='hidden'}else window.open('josette-maroun-cv.pdf','_blank','noopener')});
c.addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{document.body.style.overflow='';v.focus()});
})();
