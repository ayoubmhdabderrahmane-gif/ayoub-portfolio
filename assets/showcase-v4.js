const words = {
 ar:{skip:"تجاوز إلى المحتوى",navWork:"الأعمال",navServices:"الخدمات",navProcess:"طريقة العمل",navContact:"التواصل",language:"اللغة",start:"ابدأ مشروعك",availability:"مطور ويب مستقل · تلمسان، الجزائر",heroTitle:"أصمّم حضورك الرقمي <em>بوضوح وأناقة.</em>",heroText:"أصمّم وأطوّر مواقع ومتاجر وواجهات عملية تساعد نشاطك على تقديم خدماته بوضوح، على الهاتف والحاسوب.",viewWork:"استكشف الأعمال",talk:"ناقش مشروعك",heroFoot:"تصميم · تطوير · تجربة مستخدم",selected:"معرض الأعمال",workTitle:"أعمال مختارة",workIntro:"نماذج من قطاعات مختلفة، تعرض الأفكار والواجهات التي يمكن تطويرها لكل نشاط.",all:"الكل",web:"مواقع تعريفية",shop:"متاجر",app:"لوحات وأنظمة",conceptNote:"المعروض نماذج تصوّرية ومعاينات توضيحية ببيانات افتراضية. تتوفر تجربة تفاعلية لبعض النماذج داخل التفاصيل.",serviceTitle:"ما الذي أقدّمه؟",s1:"مواقع تعريفية",s1d:"صفحات واضحة تعرض نشاطك وخدماتك وتسهّل التواصل معك.",s2:"واجهات المتاجر",s2d:"تجارب لعرض المنتجات وتنظيم التصنيفات ومسار الطلب.",s3:"واجهات الأنظمة",s3d:"تصميم لوحات متابعة ومواعيد وبيانات تناسب سير العمل.",offer:"تفاصيل باقة الصفحة التعريفية",processTitle:"من الفكرة إلى المعاينة",p1:"فهم المشروع",p1d:"نحدد الجمهور والهدف والمحتوى المطلوب.",p2:"تصميم الواجهة",p2d:"أرتّب المحتوى وأختار الاتجاه البصري المناسب.",p3:"التطوير والمراجعة",p3d:"أبني المعاينة وأراجعها على الشاشات المختلفة.",contactTitle:"لديك فكرة لمشروع؟",contactText:"أرسل لي وصفًا مختصرًا لنشاطك وما تحتاجه، ونناقش الخطوة التالية.",whatsapp:"تواصل عبر واتساب",email:"أرسل بريدًا إلكترونيًا",back:"العودة للأعلى ↑",office:"خدمات الملفات",openDemo:"افتح التجربة التفاعلية",details:"تفاصيل النموذج",concept:"نموذج تصوّري · بيانات افتراضية",visual:"معاينة بصرية توضيحية · نموذج تصوّري"},
 fr:{skip:"Aller au contenu",navWork:"Projets",navServices:"Services",navProcess:"Méthode",navContact:"Contact",language:"Langue",start:"Parler du projet",availability:"Développeur web indépendant · Tlemcen, Algérie",heroTitle:"Je crée votre présence numérique <em>avec clarté et élégance.</em>",heroText:"Je conçois et développe des sites, boutiques et interfaces pratiques pour présenter votre activité sur mobile et ordinateur.",viewWork:"Découvrir les projets",talk:"Parlons de votre projet",heroFoot:"Design · Développement · UX",selected:"Portfolio",workTitle:"Projets sélectionnés",workIntro:"Des concepts de différents secteurs pour illustrer les idées et interfaces possibles.",all:"Tout",web:"Sites vitrine",shop:"Boutiques",app:"Tableaux de bord",conceptNote:"Ces concepts et aperçus illustratifs utilisent des données fictives. Certains proposent une démo interactive dans les détails.",serviceTitle:"Mes services",s1:"Sites vitrine",s1d:"Des pages claires pour présenter votre activité et faciliter le contact.",s2:"Boutiques en ligne",s2d:"Des interfaces pour les produits, les catégories et les commandes.",s3:"Interfaces de gestion",s3d:"Des tableaux de bord adaptés aux données et aux rendez-vous.",offer:"Détails de l’offre vitrine",processTitle:"De l’idée à la maquette",p1:"Comprendre",p1d:"Définir le public, l’objectif et le contenu.",p2:"Concevoir",p2d:"Structurer le contenu et choisir une direction visuelle.",p3:"Développer et vérifier",p3d:"Créer et vérifier la prévisualisation sur différents écrans.",contactTitle:"Vous avez un projet ?",contactText:"Envoyez une courte description de votre activité pour en discuter.",whatsapp:"Contacter sur WhatsApp",email:"Envoyer un e-mail",back:"Retour en haut ↑",office:"Services bureautiques",openDemo:"Ouvrir la démo interactive",details:"Voir le concept",concept:"Concept · données fictives",visual:"Aperçu illustratif · concept"},
 en:{skip:"Skip to content",navWork:"Work",navServices:"Services",navProcess:"Process",navContact:"Contact",language:"Language",start:"Start a project",availability:"Independent web developer · Tlemcen, Algeria",heroTitle:"Digital experiences <em>with clarity and style.</em>",heroText:"I design and develop websites, storefronts and practical interfaces that present your business clearly on mobile and desktop.",viewWork:"Explore work",talk:"Discuss your project",heroFoot:"Design · Development · UX",selected:"Portfolio",workTitle:"Selected work",workIntro:"Concepts across different sectors, showing ideas and interfaces tailored to each business.",all:"All",web:"Websites",shop:"Stores",app:"Dashboards",conceptNote:"These concepts and illustrative previews use fictional data. Interactive demos are available for some projects in their details.",serviceTitle:"What I offer",s1:"Business websites",s1d:"Clear pages to present your business and make contact easy.",s2:"Storefront interfaces",s2d:"Product browsing, categories and ordering experiences.",s3:"Management interfaces",s3d:"Dashboards for tracking data and appointments.",offer:"Website package details",processTitle:"From idea to preview",p1:"Understand",p1d:"Define the audience, goal and content.",p2:"Design",p2d:"Structure the content and choose a visual direction.",p3:"Develop and review",p3d:"Build the preview and check it across screen sizes.",contactTitle:"Have a project in mind?",contactText:"Send a short description of your business and what you need.",whatsapp:"Contact on WhatsApp",email:"Send an email",back:"Back to top ↑",office:"Office services",openDemo:"Open interactive demo",details:"View concept",concept:"Concept · fictional data",visual:"Illustrative preview · concept"}
};
const projects = [
 ["DAR Home","shop","dar","متجر أثاث مع كتالوج وتصنيفات ومسار طلب.","Boutique de mobilier avec catalogue et parcours de commande.","Furniture storefront with a catalog, categories and ordering flow.","demos/commerce.html"],
 ["Clinic Flow","app","clinic","لوحة لتصور إدارة المواعيد والمرضى والفواتير.","Tableau de bord pour les rendez-vous, patients et factures.","A dashboard concept for appointments, patients and invoices.","demos/clinic.html"],
 ["Estate Hub","app","estate","واجهة لتتبع العقارات والعملاء والزيارات.","Interface de suivi des biens, clients et visites.","An interface for tracking properties, clients and visits.","demos/estate.html"],
 ["ChahineTour","web","chahine","تصوّر لموقع كراء السيارات وعرض المركبات.","Concept de site de location automobile et de présentation des véhicules.","A car rental website concept with vehicle presentation."],
 ["NB Detailing Center","web","detailing","واجهة تعريفية لخدمات العناية بالسيارات.","Site vitrine pour les services de soin automobile.","A business website concept for vehicle detailing services."],
 ["EAT CLUB","web","eatclub","تصوّر لقائمة مطعم رقمية وعرض الأصناف.","Concept de menu numérique et de présentation des plats.","A digital restaurant menu and food presentation concept."],
 ["Alger Nuitée","web","nuit","واجهة لعرض الإقامات والشقق المفروشة.","Interface de présentation de logements meublés.","A concept for presenting furnished apartments and stays."],
 ["AZ Elec & Clim","web","electric","موقع تعريفي لخدمات الكهرباء والتكييف.","Site vitrine pour les services électriques et la climatisation.","A website concept for electrical and air-conditioning services."],
 ["DZ1 Football Academy","web","football","واجهة تعريفية لأكاديمية كرة القدم وبرامج التدريب.","Site vitrine pour une académie de football et ses entraînements.","A football academy website concept for training programs."]
];
Object.assign(words.ar,{heroTitle:"أيوب <em>محمدي</em>",heroStatement:"أصمّم حضورك الرقمي بوضوح وأناقة.",more:"عرض التصورات الإضافية ↓",less:"إخفاء التصورات الإضافية ↑",caseTitle:"ما الذي يمكنك تجربته؟",demoTag:"لقطة من نموذج تفاعلي",conceptTag:"تصوّر بصري",direct:"جرّب النموذج"});
Object.assign(words.fr,{heroTitle:"Ayoub <em>Mohammedi</em>",heroStatement:"Je crée votre présence numérique avec clarté et élégance.",more:"Voir les concepts supplémentaires ↓",less:"Masquer les concepts ↑",caseTitle:"À explorer",demoTag:"Capture de la démo",conceptTag:"Concept visuel",direct:"Tester la démo"});
Object.assign(words.en,{heroTitle:"Ayoub <em>Mohammedi</em>",heroStatement:"Digital experiences with clarity and style.",more:"Show more concepts ↓",less:"Hide extra concepts ↑",caseTitle:"What you can explore",demoTag:"Interactive demo screenshot",conceptTag:"Visual concept",direct:"Try the demo"});
const screens=["commerce","clinic","estate"];
const features=[
 {ar:["تصفح التصنيفات والمنتجات","إضافة منتجات إلى السلة","تجربة مسار الطلب التجريبي"],fr:["Parcourir les catégories","Ajouter au panier","Tester le parcours de commande"],en:["Browse categories and products","Add products to the cart","Try the sample order flow"]},
 {ar:["استعراض جدول المواعيد","إضافة موعد تجريبي","التنقل بين المرضى والفواتير"],fr:["Consulter les rendez-vous","Ajouter un rendez-vous fictif","Parcourir patients et factures"],en:["Review the appointment schedule","Add a sample appointment","Browse patients and billing"]},
 {ar:["تصفية قائمة العقارات","متابعة العملاء والزيارات","استعراض مراحل الصفقات"],fr:["Filtrer les biens","Suivre les clients et visites","Consulter les étapes des transactions"],en:["Filter property listings","Track leads and visits","Review deal stages"]}
];
const briefs=[
 {ar:["تسهيل اكتشاف الأثاث والانتقال من الكتالوج إلى الطلب.","واجهة متجر بتصنيفات وبحث وسلة قابلة للتجربة."],fr:["Faciliter la découverte des meubles et le passage à la commande.","Une boutique avec catégories, recherche et panier interactif."],en:["Help visitors discover furniture and move from catalog to order.","A storefront with categories, search and an interactive cart."]},
 {ar:["جمع معلومات المواعيد والمرضى في مساحة واحدة واضحة.","لوحة تجريبية تربط جدول اليوم بملفات المرضى والفواتير."],fr:["Réunir les rendez-vous et les dossiers dans un espace clair.","Un tableau de bord de démonstration pour le planning, les patients et la facturation."],en:["Bring appointments and patient information into one clear workspace.","A demo dashboard connecting the daily schedule, patient records and billing."]},
 {ar:["تنظيم متابعة العقارات والمهتمين والزيارات لفريق الوكالة.","لوحة داكنة تعرض المؤشرات والقوائم ومراحل الصفقات."],fr:["Organiser le suivi des biens, des prospects et des visites.","Un tableau de bord sombre avec indicateurs, listes et étapes des transactions."],en:["Organize property, lead and visit tracking for an agency.","A dark dashboard with summaries, listings and deal stages."]}
];
Object.assign(words.ar,{brief:"الهدف والتصميم"});
Object.assign(words.fr,{brief:"Objectif et approche"});
Object.assign(words.en,{brief:"Goal and approach"});
Object.assign(words.ar,{packageNav:"الباقة",packageView:"شاهد الباقة والسعر",packageTitle:"صفحة تعريفية لنشاطك",packageIntro:"باقة محددة لأصحاب المحلات ومقدّمي الخدمات الذين يريدون عرض نشاطهم بوضوح وسهولة التواصل معهم.",pkg1:"صفحة واحدة حتى 6 أقسام",pkg2:"العربية والفرنسية وتصميم متجاوب",pkg3:"معرض صور وأزرار تواصل",pkg4:"جولة تعديل واحدة وتسليم الملفات",pkgScope:"الدومين والاستضافة والمتاجر ولوحات الإدارة خارج الباقة. تُناقش الإضافات قبل الاتفاق.",pkgPriceLabel:"السعر المعلن",pkgCurrency:"دج",pkgTime:"خلال 72 ساعة بعد الاتفاق واستلام المواد اللازمة.",pkgCta:"استفسر عن الباقة عبر واتساب",pkgDetails:"تفاصيل الباقة كاملة ←",pkgMessage:"السلام عليكم، أود الاستفسار عن باقة الصفحة التعريفية بسعر 15,000 دج. طبيعة نشاطي هي "});
Object.assign(words.fr,{packageNav:"Offre",packageView:"Voir l’offre et le tarif",packageTitle:"Un site vitrine pour votre activité",packageIntro:"Une offre définie pour les commerces et prestataires qui souhaitent présenter leur activité et faciliter le contact.",pkg1:"Une page, jusqu’à 6 sections",pkg2:"Arabe, français et design responsive",pkg3:"Galerie photo et boutons de contact",pkg4:"Une révision et livraison des fichiers",pkgScope:"Domaine, hébergement, boutiques et tableaux de bord sont hors forfait. Les ajouts sont à convenir avant le début.",pkgPriceLabel:"Tarif annoncé",pkgCurrency:"DA",pkgTime:"Sous 72 heures après accord et réception des éléments nécessaires.",pkgCta:"Demander des détails sur WhatsApp",pkgDetails:"Voir tous les détails ←",pkgMessage:"Bonjour, je souhaite des informations sur l’offre de site vitrine à 15 000 DA. Mon activité est "});
Object.assign(words.en,{packageNav:"Package",packageView:"View package and price",packageTitle:"A website for your business",packageIntro:"A defined package for shops and service providers who want to present their business and make contact easy.",pkg1:"One page, up to 6 sections",pkg2:"Arabic, French and responsive design",pkg3:"Photo gallery and contact buttons",pkg4:"One revision and project files",pkgScope:"Domain, hosting, stores and dashboards are outside the package. Additions are agreed before starting.",pkgPriceLabel:"Listed price",pkgCurrency:"DA",pkgTime:"Within 72 hours after agreement and receipt of the required materials.",pkgCta:"Ask about the package on WhatsApp",pkgDetails:"See full package details →",pkgMessage:"Hello, I would like to ask about the 15,000 DA business website package. My business is "});
Object.assign(words.ar,{share:"نسخ رابط المشروع",copied:"تم نسخ الرابط",copyFallback:"يمكنك نسخ الرابط من الحقل"});
Object.assign(words.fr,{share:"Copier le lien du projet",copied:"Lien copié",copyFallback:"Copiez le lien dans le champ"});
Object.assign(words.en,{share:"Copy project link",copied:"Link copied",copyFallback:"Copy the link from the field"});
function projectUrl(i){
 const url=new URL(location.href);
 url.searchParams.set("project",projects[i][2]);
 url.searchParams.set("lang",lang);
 return url;
}
let lang="ar",filter="all",current=null,showAll=false;
const dialog=document.querySelector("#project-dialog");
const t=k=>words[lang][k]||k;
function render(){
 const root=document.querySelector("#projects");
 root.replaceChildren();
 projects.forEach((p,i)=>{
  if(filter!=="all"&&p[1]!==filter)return;
  if(filter==="all"&&!showAll&&i>=3)return;
  const card=document.createElement("article");card.className="project";
  const visual=document.createElement("button");visual.className="project-visual";visual.type="button";visual.setAttribute("aria-label",t("details")+" · "+p[0]);
  const img=document.createElement("img");img.src=i<3?"assets/screens/"+screens[i]+".png":"assets/visuals/"+p[2]+".svg";img.alt=p[0];img.loading="lazy";visual.append(img);
  const body=document.createElement("div");body.className="project-body";
  const meta=document.createElement("div");meta.className="project-meta";
  const category=document.createElement("span");category.textContent=t(i<3?"demoTag":"conceptTag");
  const num=document.createElement("span");num.className="number";num.textContent=String(i+1).padStart(2,"0");meta.append(category,num);
  const title=document.createElement("h3");title.dir="ltr";title.textContent=p[0];
  const desc=document.createElement("p");desc.textContent=p[({ar:3,fr:4,en:5})[lang]];
  const open=document.createElement("a");open.className="project-open";open.href=projectUrl(i).href;open.textContent=t("details");
  const arrow=document.createElement("span");arrow.textContent="↗";open.append(arrow);
  visual.onclick=()=>show(i);
  open.onclick=e=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();show(i)}};
  body.append(meta,title,desc,open);
  if(p[6]){const link=document.createElement("a");link.className="direct-demo";link.href=p[6];link.textContent=t("direct")+" ↗";body.append(link)}
  card.append(visual,body);root.append(card);
 });
 const more=document.querySelector("#more-projects");
 more.hidden=filter!=="all";more.textContent=t(showAll?"less":"more");more.setAttribute("aria-expanded",String(showAll));
}
function show(i,syncUrl=true){
 current=i;const p=projects[i];
 document.querySelector("#dialog-image").src=i<3?"assets/screens/"+screens[i]+".png":"assets/visuals/"+p[2]+".svg";
 document.querySelector("#dialog-image").alt=p[0];
 document.querySelector("#dialog-category").textContent=t(p[1]);
 const title=document.querySelector("#dialog-title");title.dir="ltr";title.textContent=p[0];
 document.querySelector("#dialog-description").textContent=p[({ar:3,fr:4,en:5})[lang]];
 document.querySelector("#dialog-note").textContent=t(p[6]?"concept":"visual");
 const list=document.querySelector("#case-features");list.replaceChildren();
 if(features[i]){
  const briefHeading=document.createElement("h3");briefHeading.textContent=t("brief");
  const brief=document.createElement("p");brief.textContent=briefs[i][lang].join(" ");
  const heading=document.createElement("h3");heading.textContent=t("caseTitle");
  const ul=document.createElement("ul");
  features[i][lang].forEach(f=>{const li=document.createElement("li");li.textContent=f;ul.append(li)});
  list.append(briefHeading,brief,heading,ul);
 }
 const link=document.querySelector("#demo-link");link.hidden=!p[6];if(p[6])link.href=p[6];
 document.querySelector("#share-status").textContent="";
 document.querySelector("#share-url").hidden=true;
 if(syncUrl&&new URL(location.href).searchParams.get("project")!==p[2]){
  history.pushState({portfolioDialog:true},"",projectUrl(i));
 }
 if(!dialog.open)dialog.showModal();
}
function setLanguage(value){
 lang=Object.hasOwn(words,value)?value:"ar";
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(el=>{const key=el.dataset.t;if(key==="heroTitle")el.innerHTML=t(key);else el.textContent=t(key)});
 document.title=lang==="ar"?"أيوب محمدي | تصميم وتطوير الويب":"Ayoub Mohammedi | Web Studio";
 document.querySelector("#language").value=lang;
 const packageContact=document.querySelector("[data-package-contact]");
 if(packageContact)packageContact.href="https://wa.me/213799756985?text="+encodeURIComponent(t("pkgMessage"));
 render();if(dialog.open&&current!==null){
  history.replaceState(history.state,"",projectUrl(current));show(current,false);
 }
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
 filter=b.dataset.filter;
 document.querySelectorAll("[data-filter]").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});render();
}));
document.querySelector("#language").addEventListener("change",e=>setLanguage(e.target.value));
document.querySelector("#more-projects").onclick=()=>{showAll=!showAll;render()};
function closeProject(){
 if(history.state?.portfolioDialog){history.back();return}
 const url=new URL(location.href);url.searchParams.delete("project");
 history.replaceState(history.state,"",url);dialog.close();
}
function syncProject(){
 const id=new URL(location.href).searchParams.get("project");
 const i=projects.findIndex(p=>p[2]===id);
 if(i>=0)show(i,false);
 else if(dialog.open)dialog.close();
}
document.querySelector(".close").onclick=closeProject;
dialog.addEventListener("cancel",e=>{e.preventDefault();closeProject()});
dialog.addEventListener("click",e=>{if(e.target===dialog)closeProject()});
window.addEventListener("popstate",syncProject);
document.querySelector("#share-project").onclick=async()=>{
 if(current===null)return;
 const url=projectUrl(current).href,status=document.querySelector("#share-status");
 try{
  if(!navigator.clipboard)throw new Error("Clipboard unavailable");
  await navigator.clipboard.writeText(url);status.textContent=t("copied");
 }catch{
  const field=document.querySelector("#share-url");field.value=url;field.hidden=false;
  field.focus();field.select();status.textContent=t("copyFallback");
 }
};
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.onclick=()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))};
nav.querySelectorAll("a").forEach(a=>a.onclick=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")});
document.querySelector("#year").textContent=new Date().getFullYear();
setLanguage(new URL(location.href).searchParams.get("lang")||"ar");
syncProject();
