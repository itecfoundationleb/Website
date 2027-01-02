/* ITEC Passport portal entry. All cards use the same institute-owned path. */
(()=>{"use strict";
const words={
 en:{kicker:"NEW · SELF-PACED LEARNING",title:"ITEC Soft Skills Passport",desc:"Explore ten essential soft skills, fifty interactive modules and a personal passport that records every achievement.",free:"Free introduction + Module 1",modules:"10 skills · 50 modules",cert:"Individual certificates",open:"Explore Soft Skills",name:"ITEC Soft Skills Passport",project:"Created by ITEC",projectDesc:"A digital learning journey where you choose your own skills, collect achievement stamps and earn verifiable certificates.",book:"SOFT SKILLS",passport:"PASSPORT",chapter:"YOUR NEXT CHAPTER",sample:"SKILL COLLECTION",communication:"Communication",team:"Teamwork",lead:"Leadership",time:"Time Management"},
 fr:{kicker:"NOUVEAU · FORMATION À VOTRE RYTHME",title:"ITEC Soft Skills Passport",desc:"Découvrez dix compétences essentielles, cinquante modules interactifs et un passeport personnel qui retrace chaque réussite.",free:"Introduction et module 1 gratuits",modules:"10 compétences · 50 modules",cert:"Certificats individuels",open:"Découvrir les compétences",name:"ITEC Soft Skills Passport",project:"Conçu par ITEC",projectDesc:"Un parcours numérique qui vous laisse choisir vos compétences, collectionner vos tampons et obtenir des certificats vérifiables.",book:"COMPÉTENCES",passport:"PASSEPORT",chapter:"VOTRE PROCHAIN CHAPITRE",sample:"VOS COMPÉTENCES",communication:"Communication",team:"Travail en équipe",lead:"Leadership",time:"Gestion du temps"},
 ar:{kicker:"جديد · تعلّم وفق وتيرتك",title:"ITEC Soft Skills Passport",desc:"استكشف عشر مهارات أساسية وخمسين وحدة تفاعلية، مع جواز مهارات شخصي يوثّق إنجازاتك.",free:"المقدّمة والوحدة الأولى مجّاناً",modules:"10 مهارات · 50 وحدة",cert:"شهادات فردية",open:"استكشف المهارات الشخصية",name:"ITEC Soft Skills Passport",project:"من تصميم آيتك",projectDesc:"رحلة تعلّم رقمية تختار فيها مهاراتك بنفسك، وتجمع أختام الإنجاز وتحصل على شهادات قابلة للتحقّق.",book:"المهارات",passport:"جواز",chapter:"فصلك المقبل",sample:"مجموعة المهارات",communication:"التواصل",team:"العمل الجماعي",lead:"القيادة",time:"إدارة الوقت"}
};
const path="/softskills";
const tag=(w,key,cls='')=>'<span class="'+cls+'" data-ps-text="'+key+'">'+w[key]+'</span>';
function visual(w){return '<div class="ps-visual" aria-hidden="true"><div class="ps-stage"><div class="ps-book-shadow"></div><div class="ps-book"><div class="ps-leaf"><div class="ps-leaf-label">'+tag(w,"sample")+'</div><div class="ps-stamps">'+["communication","team","lead","time"].map(k=>'<span class="ps-stamp"><i>ITEC</i>'+tag(w,k)+'</span>').join('')+'</div></div><div class="ps-cover"><span class="ps-cover-top">'+tag(w,"book")+'<br>'+tag(w,"passport")+'</span><img src="asset-logo-light.png" alt=""><span class="ps-cover-bottom">'+tag(w,"chapter")+'</span></div></div><div class="ps-ticket"><span class="ps-ticket-title">ITEC / BOARDING PASS</span><b>'+tag(w,"communication")+'</b><small>≈ 4–5 h</small><span class="ps-ticket-stripes"></span></div></div></div>'}
function card(w,home){return '<a class="ps-feature '+(home?'ps-home-feature':'ps-project-feature')+'" href="'+path+'"><div class="ps-copy">'+tag(w,home?"kicker":"project","ps-kicker")+'<h2>'+tag(w,home?"title":"name")+'</h2><p>'+tag(w,home?"desc":"projectDesc")+'</p><div class="ps-meta">'+["free","modules","cert"].map(k=>tag(w,k,"ps-pill")).join("")+'</div><span class="ps-cta">'+tag(w,"open")+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span></div>'+visual(w)+'</a>'}
function draw(){
 const l=document.documentElement.lang||"en",w=words[l]||words.en;
 const home=document.querySelector("#passportPortal");if(home&&!home.querySelector(".ps-feature"))home.innerHTML=card(w,true);
 if(document.body.dataset.page==="projects"){
   const grid=document.querySelector("#pageContent .inside-grid");
   if(grid&&!document.querySelector("#passportProjectSpotlight")){let x=document.createElement("section");x.id="passportProjectSpotlight";x.innerHTML=card(w,false);grid.before(x)}
 }
 document.querySelectorAll("[data-ps-text]").forEach(e=>{let value=w[e.dataset.psText];if(value&&e.textContent!==value)e.textContent=value});
 document.querySelectorAll('#programGrid a[href="programs.html#skills"],#skills .inside-actions a[href="./#contact"]').forEach(a=>{a.href=path;a.classList.add("ps-program-entry");a.textContent=w.open});
 document.querySelectorAll(".ps-program-entry").forEach(a=>{if(a.textContent!==w.open)a.textContent=w.open});
}
draw();
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
const content=document.querySelector("#pageContent");if(content)new MutationObserver(draw).observe(content,{childList:true});
const programs=document.querySelector("#programGrid");if(programs)new MutationObserver(draw).observe(programs,{childList:true});
})();
