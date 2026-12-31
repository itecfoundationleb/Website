'use strict';
(()=>{
 const header=document.querySelector('.header,.about-header');
 if(!header)return;
 function render(){header.classList.toggle('is-scrolled',window.scrollY>45)}
 window.addEventListener('scroll',render,{passive:true});
 render();
})();
