(()=>{
"use strict";
const STORAGE="dar_store_v3_";
const WILAYAS=[
"01 - أدرار","02 - الشلف","03 - الأغواط","04 - أم البواقي","05 - باتنة","06 - بجاية","07 - بسكرة","08 - بشار","09 - البليدة","10 - البويرة","11 - تمنراست","12 - تبسة","13 - تلمسان","14 - تيارت","15 - تيزي وزو","16 - الجزائر","17 - الجلفة","18 - جيجل","19 - سطيف","20 - سعيدة","21 - سكيكدة","22 - سيدي بلعباس","23 - عنابة","24 - قالمة","25 - قسنطينة","26 - المدية","27 - مستغانم","28 - المسيلة","29 - معسكر","30 - ورقلة","31 - وهران","32 - البيض","33 - إليزي","34 - برج بوعريريج","35 - بومرداس","36 - الطارف","37 - تندوف","38 - تيسمسيلت","39 - الوادي","40 - خنشلة","41 - سوق أهراس","42 - تيبازة","43 - ميلة","44 - عين الدفلى","45 - النعامة","46 - عين تموشنت","47 - غرداية","48 - غليزان","49 - تيميمون","50 - برج باجي مختار","51 - أولاد جلال","52 - بني عباس","53 - عين صالح","54 - عين قزام","55 - تقرت","56 - جانت","57 - المغير","58 - المنيعة"
];
const categories=["living","bedroom","dining","workspace","decor"];
const productsSeed=[
{id:"dar-001",category:"living",price:89500,oldPrice:98000,stock:4,badge:"best",name:{ar:"أريكة لونا بثلاثة مقاعد",fr:"Canapé Luna trois places"},desc:{ar:"أريكة بتصميم هادئ ومقاعد عميقة تمنح غرفة المعيشة مساحة مريحة للجلوس اليومي. قماش ناعم بدرجة محايدة يسهل تنسيقه مع مختلف الألوان.",fr:"Un canapé aux lignes douces et aux assises profondes. Son tissu neutre s'accorde facilement à différents intérieurs."},material:"قماش كتاني · خشب زان",size:"220 × 88 × 82 سم",color:"بيج رملي",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-002",category:"living",price:24500,oldPrice:0,stock:7,badge:"simple",name:{ar:"طاولة قهوة أوري",fr:"Table basse Ori"},desc:{ar:"طاولة قهوة بخطوط نظيفة ومساحة عملية للكتب والضيافة. تصميم متوازن يناسب الأرائك الحديثة والمساحات المفتوحة.",fr:"Une table basse aux lignes épurées, pratique pour les livres et les moments de convivialité."},material:"خشب بلوط طبيعي",size:"100 × 55 × 38 سم",color:"بلوط فاتح",image:"https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-003",category:"bedroom",price:112000,oldPrice:0,stock:3,badge:"new",name:{ar:"سرير نوفا مزدوج",fr:"Lit double Nova"},desc:{ar:"سرير مزدوج بظهر مبطن يمنح غرفة النوم مظهراً هادئاً ومريحاً. قاعدة ثابتة وتصميم بسيط يسهل تنسيقه مع وحدات التخزين.",fr:"Un lit double avec tête de lit rembourrée, conçu pour une chambre calme et confortable."},material:"خشب هندسي · قماش مبطن",size:"160 × 200 سم",color:"رمادي دافئ",image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-004",category:"bedroom",price:18900,oldPrice:0,stock:9,badge:"practical",name:{ar:"خزانة جانبية ميلو",fr:"Table de chevet Milo"},desc:{ar:"وحدة جانبية بدرج ومساحة تخزين مفتوحة، مناسبة بجوار السرير أو في زاوية القراءة.",fr:"Une table de chevet avec tiroir et niche ouverte, idéale près du lit ou dans un coin lecture."},material:"خشب MDF عالي الكثافة",size:"45 × 40 × 52 سم",color:"خشبي طبيعي",image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-005",category:"dining",price:76500,oldPrice:0,stock:2,badge:"choice",name:{ar:"طاولة طعام آريا",fr:"Table à manger Aria"},desc:{ar:"طاولة طعام عائلية بمساحة مريحة لأربعة إلى ستة أشخاص، بسطح خشبي دافئ وقاعدة ثابتة.",fr:"Une table familiale accueillant quatre à six personnes, avec un plateau chaleureux et une base stable."},material:"خشب زان",size:"160 × 90 × 75 سم",color:"جوز طبيعي",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-006",category:"dining",price:14200,oldPrice:0,stock:12,badge:"match",name:{ar:"كرسي طعام إيلان",fr:"Chaise de salle à manger Ilan"},desc:{ar:"كرسي بتصميم مريح وظهر منحني، يناسب طاولة الطعام أو زاوية عمل صغيرة.",fr:"Une chaise confortable au dossier courbé, adaptée à la salle à manger ou à un petit espace de travail."},material:"خشب زان · قماش",size:"48 × 52 × 82 سم",color:"خشب طبيعي / عاجي",image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-007",category:"workspace",price:39800,oldPrice:0,stock:5,badge:"work",name:{ar:"مكتب سطر",fr:"Bureau Satr"},desc:{ar:"مكتب عملي بمساحة عمل واضحة وخطوط هادئة، مناسب للعمل من المنزل والدراسة.",fr:"Un bureau fonctionnel aux lignes sobres, pensé pour le télétravail et les études."},material:"خشب بلوط · معدن مطلي",size:"120 × 60 × 75 سم",color:"بلوط / أسود مطفي",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=88"},
{id:"dar-008",category:"decor",price:12500,oldPrice:0,stock:8,badge:"warm",name:{ar:"مصباح أرضي هالة",fr:"Lampadaire Hala"},desc:{ar:"مصباح أرضي يضيف إضاءة جانبية ناعمة لركن القراءة أو بجوار الأريكة.",fr:"Un lampadaire qui apporte une lumière douce près du canapé ou dans un coin lecture."},material:"معدن · قماش",size:"ارتفاع 150 سم",color:"أسود / عاجي",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1100&q=88"}
];
const i18n={
ar:{best:"الأكثر طلباً",simple:"تصميم بسيط",new:"جديد",practical:"قطعة عملية",choice:"اختيار مميز",match:"يمكن تنسيقه",work:"للعمل والدراسة",warm:"تفاصيل دافئة",navShop:"المتجر",navCollections:"التصنيفات",navAbout:"عن دار",navHelp:"المساعدة",announce:"قطع مختارة للبيت — تجربة متجر تجريبية، والطلبات للتوضيح فقط",heroKicker:"أثاث مختار بعناية",heroTitle:"مساحة أجمل،<br><em>وتفاصيل تشبهك.</em>",heroText:"قطع تجمع بين الراحة والبساطة، وتمنح كل زاوية في منزلك إحساساً هادئاً ومميزاً.",heroShop:"اكتشف التشكيلة",heroStory:"حكاية دار",meta1:"تصاميم هادئة",meta2:"تفاصيل مدروسة",meta3:"اختيارات للبيت",benefit1:"اختيارات منتقاة",benefit1s:"تصميم ووظيفة في توازن",benefit2:"تفاصيل واضحة",benefit2s:"معلومات المنتج أمامك",benefit3:"طلب سهل",benefit3s:"راجع طلبك قبل الإرسال",benefit4:"تواصل مباشر",benefit4s:"استفسر قبل تأكيد الطلب",catKicker:"اعثر على ما يناسبك",catTitle:"تسوق حسب المساحة",catDesc:"ابدأ بالغرفة التي تريد أن تمنحها إحساساً جديداً.",shopKicker:"تشكيلة دار",shopTitle:"قطع تستحق مكانها.",shopDesc:"استكشف التشكيلة واختر ما يناسب مساحتك.",searchPlaceholder:"ابحث عن قطعة...",all:"الكل",living:"غرفة المعيشة",bedroom:"غرفة النوم",dining:"غرفة الطعام",workspace:"المكتب",decor:"الإضاءة والديكور",sortFeatured:"ترتيب مقترح",sortLow:"السعر: الأقل",sortHigh:"السعر: الأعلى",sortName:"الاسم",add:"أضف للسلة",details:"التفاصيل",available:"متوفر",unavailable:"غير متوفر",left:"متبقي",emptyProducts:"لا توجد منتجات تطابق البحث. جرّب تصنيفاً آخر.",storyKicker:"فلسفة دار",storyTitle:"الأثاث ليس مجرد قطعة.<br>إنه جزء من يومك.",storyText:"نؤمن أن المنزل الجميل لا يحتاج إلى ازدحام؛ يحتاج إلى اختيارات مناسبة، خامات مريحة، وتفاصيل تعيش معك. اختر القطعة لأنها تخدم مساحتك وتعبّر عن ذوقك.",storyButton:"تصفح التشكيلة",promoTitle:"اجعل التفاصيل تصنع الفرق.",promoText:"تشكيلة تجمع بين البساطة والراحة — اختر ما ينسجم مع يومك.",promoTitle2:"ابدأ من زاوية واحدة.",promoText2:"قطعة مناسبة قد تغيّر إحساس المساحة كلها.",faqKicker:"قبل الطلب",faqTitle:"أسئلة تساعدك على الاختيار",faq1:"كيف أطلب منتجاً؟",faq1a:"أضف القطع إلى السلة، أدخل بيانات التوصيل، ثم راجع الطلب وأرسله عبر WhatsApp بعد ضبط رقم المتجر.",faq2:"هل الدفع إلكتروني؟",faq2a:"هذه النسخة التجريبية لا تعالج الدفع الإلكتروني. طريقة الدفع والتوصيل تُؤكد مع المتجر قبل تنفيذ أي طلب حقيقي.",faq3:"هل المنتجات والأسعار حقيقية؟",faq3a:"لا. الصور والمنتجات والأسعار والمخزون هنا تجريبية لعرض طريقة عمل المتجر، ويجب استبدالها ببيانات المتجر الحقيقية قبل الإطلاق.",faq4:"هل الطلب يصل إلى إدارة المتجر؟",faq4a:"في هذه النسخة، تُحفظ الطلبات داخل المتصفح وتُرسل للمحادثة عبر WhatsApp بعد ضبط الرقم. لا توجد قاعدة بيانات مشتركة أو لوحة إدارة آمنة بعد.",footerAbout:"أثاث مختار بعناية، لبيوت مليئة بالتفاصيل التي تحبونها.",footerShop:"تسوق",footerInfo:"معلومات",footerContact:"التواصل",delivery:"التوصيل والاستلام",payment:"طرق الدفع",returns:"الاستبدال والإرجاع",contact:"تواصل معنا",demoWarning:"هذه تجربة متجر تجريبية. المنتجات والأسعار والصور والمخزون بيانات افتراضية، ولا تمثل عروضاً أو مخزوناً حقيقياً.",adminLink:"إدارة المتجر (تجريبي)",cartTitle:"سلة التسوق",cartEmpty:"سلتك فارغة حالياً.",continue:"متابعة التسوق",subtotal:"المجموع",deliveryFee:"التوصيل",deliveryLater:"يُحدد بعد تأكيد البلدية",checkout:"متابعة إلى بيانات التوصيل",cart:"السلة",wishlist:"المفضلة",wishlistEmpty:"لم تضف أي قطعة إلى المفضلة بعد.",remove:"حذف",qty:"الكمية",checkoutTitle:"بيانات التوصيل",checkoutIntro:"أدخل معلومات صحيحة حتى يتواصل المتجر معك لتأكيد الطلب.",fullName:"الاسم واللقب",phone:"رقم الهاتف",wilaya:"الولاية",chooseWilaya:"اختر الولاية",city:"البلدية",address:"العنوان بالتفصيل",note:"ملاحظة إضافية (اختياري)",notePlaceholder:"الحي، الشارع، أقرب نقطة دالة...",paymentMethod:"طريقة الدفع",cod:"الدفع عند الاستلام — يُؤكد مع المتجر",confirm:"مراجعة الطلب",required:"هذا الحقل مطلوب",phoneInvalid:"أدخل رقم هاتف جزائري صحيحاً.",orderReview:"مراجعة الطلب",reviewText:"تأكد من المنتجات والكميات وبيانات التوصيل قبل الإرسال.",sendOrder:"إرسال الطلب عبر WhatsApp",copyOrder:"نسخ ملخص الطلب",orderSaved:"تم حفظ الطلب في هذا المتصفح.",whatsappMissing:"لم يُضبط رقم WhatsApp للمتجر. افتح إعدادات المتجر وأضف الرقم قبل الإرسال.",orderNo:"رقم الطلب",adminTitle:"إدارة دار",adminLocal:"لوحة تجريبية — البيانات محفوظة في هذا المتصفح فقط، وليست إدارة متجر حقيقية.",dashboard:"نظرة عامة",products:"المنتجات والمخزون",orders:"الطلبات",settings:"الإعدادات",totalProducts:"المنتجات",pendingOrders:"طلبات بانتظار التأكيد",totalOrders:"إجمالي الطلبات",noOrders:"لا توجد طلبات مسجلة بعد.",addProduct:"إضافة منتج",edit:"تعديل",delete:"حذف",product:"المنتج",price:"السعر",stock:"المخزون",status:"الحالة",customer:"العميل",date:"التاريخ",actions:"الإجراءات",pending:"بانتظار التأكيد",confirmed:"تم التأكيد",preparing:"قيد التجهيز",shipping:"قيد التوصيل",delivered:"مكتمل",cancelled:"ملغي",save:"حفظ",cancel:"إلغاء",settingsTitle:"إعدادات المتجر التجريبية",storeName:"اسم المتجر",whatsappNumber:"رقم WhatsApp مع مفتاح الدولة",whatsappHelp:"مثال: 2135XXXXXXXX. اتركه فارغاً ما لم يكن لديك رقم متجر مخصص.",notice:"شريط الإعلان",saveSettings:"حفظ الإعدادات",exportOrders:"تصدير الطلبات CSV",exportBackup:"تصدير نسخة JSON",restoreDemo:"إعادة بيانات العرض",productNameAr:"اسم المنتج بالعربية",productNameFr:"اسم المنتج بالفرنسية",category:"التصنيف",descriptionAr:"الوصف بالعربية",descriptionFr:"الوصف بالفرنسية",material:"الخامة",dimensions:"الأبعاد",color:"اللون",imageUrl:"رابط الصورة (HTTPS)",stockHelp:"العدد المتاح في بيانات العرض.",saved:"تم الحفظ",confirmDelete:"هل تريد حذف هذا المنتج؟",resetConfirm:"ستُحذف تغييرات هذا المتصفح وتُستعاد بيانات العرض. هل تتابع؟",orderStatusUpdated:"تم تحديث حالة الطلب",productSaved:"تم حفظ المنتج",productDeleted:"تم حذف المنتج",orderSent:"تم فتح WhatsApp بملخص الطلب.",copied:"تم نسخ الملخص",adminOnlyNote:"لا تستخدم هذه اللوحة لإدارة متجر حقيقي؛ لا توجد مصادقة أو مزامنة بين الأجهزة."},
fr:{best:"Le plus apprécié",simple:"Design épuré",new:"Nouveau",practical:"Pratique",choice:"Sélection",match:"À associer",work:"Travail & études",warm:"Ambiance douce",navShop:"Boutique",navCollections:"Collections",navAbout:"À propos",navHelp:"Aide",announce:"Sélection pour la maison — démonstration de boutique, commandes fictives",heroKicker:"Sélection soignée",heroTitle:"Un espace plus beau,<br><em>des détails qui vous ressemblent.</em>",heroText:"Des pièces qui associent confort et simplicité pour donner à votre intérieur une atmosphère personnelle.",heroShop:"Découvrir la collection",heroStory:"L'histoire de DAR",meta1:"Lignes apaisées",meta2:"Détails réfléchis",meta3:"Pour la maison",benefit1:"Sélection choisie",benefit1s:"Design et fonctionnalité",benefit2:"Détails clairs",benefit2s:"Informations visibles",benefit3:"Commande simple",benefit3s:"Vérifiez avant l'envoi",benefit4:"Contact direct",benefit4s:"Posez vos questions",catKicker:"Trouvez votre style",catTitle:"Acheter par espace",catDesc:"Commencez par la pièce que vous souhaitez transformer.",shopKicker:"La collection DAR",shopTitle:"Des pièces qui trouvent leur place.",shopDesc:"Parcourez la collection et choisissez ce qui convient à votre intérieur.",searchPlaceholder:"Rechercher un article...",all:"Tout",living:"Salon",bedroom:"Chambre",dining:"Salle à manger",workspace:"Bureau",decor:"Éclairage & déco",sortFeatured:"Sélection",sortLow:"Prix croissant",sortHigh:"Prix décroissant",sortName:"Nom",add:"Ajouter au panier",details:"Détails",available:"Disponible",unavailable:"Indisponible",left:"Restant",emptyProducts:"Aucun article ne correspond. Essayez une autre catégorie.",storyKicker:"La philosophie DAR",storyTitle:"Le mobilier n'est pas qu'un objet.<br>Il accompagne votre quotidien.",storyText:"Un intérieur harmonieux n'a pas besoin d'être chargé. Il a besoin de choix justes, de matières agréables et de détails durables.",storyButton:"Voir la collection",promoTitle:"Les détails font la différence.",promoText:"Une collection entre simplicité et confort.",promoTitle2:"Commencez par un seul espace.",promoText2:"Une pièce bien choisie peut transformer l'atmosphère.",faqKicker:"Avant de commander",faqTitle:"Questions utiles",faq1:"Comment commander ?",faq1a:"Ajoutez vos articles au panier, renseignez la livraison puis envoyez la commande via WhatsApp après configuration du numéro du magasin.",faq2:"Le paiement est-il en ligne ?",faq2a:"Cette démo ne traite pas les paiements en ligne. Le paiement et la livraison sont confirmés avec le magasin.",faq3:"Les produits et prix sont-ils réels ?",faq3a:"Non. Les produits, images, prix et stocks sont fictifs et doivent être remplacés avant le lancement réel.",faq4:"La commande arrive-t-elle à l'administration ?",faq4a:"Dans cette version, les commandes restent dans le navigateur et peuvent être envoyées par WhatsApp après configuration. Aucune base commune ni administration sécurisée n'est reliée.",footerAbout:"Mobilier choisi avec soin pour des maisons pleines de détails.",footerShop:"Boutique",footerInfo:"Informations",footerContact:"Contact",delivery:"Livraison",payment:"Paiement",returns:"Retours",contact:"Nous contacter",demoWarning:"Démonstration de boutique. Produits, prix, images et stocks fictifs ; aucune offre ou disponibilité réelle.",adminLink:"Administration (démo)",cartTitle:"Panier",cartEmpty:"Votre panier est vide.",continue:"Continuer les achats",subtotal:"Sous-total",deliveryFee:"Livraison",deliveryLater:"Confirmée selon la commune",checkout:"Continuer vers la livraison",cart:"Panier",wishlist:"Favoris",wishlistEmpty:"Vous n'avez pas encore de favoris.",remove:"Supprimer",qty:"Quantité",checkoutTitle:"Informations de livraison",checkoutIntro:"Renseignez vos coordonnées pour que le magasin puisse confirmer la commande.",fullName:"Nom complet",phone:"Téléphone",wilaya:"Wilaya",chooseWilaya:"Choisir la wilaya",city:"Commune",address:"Adresse détaillée",note:"Note (facultatif)",notePlaceholder:"Quartier, rue, repère...",paymentMethod:"Mode de paiement",cod:"Paiement à la livraison — à confirmer",confirm:"Vérifier la commande",required:"Champ obligatoire",phoneInvalid:"Entrez un numéro algérien valide.",orderReview:"Vérifier la commande",reviewText:"Vérifiez les articles, quantités et coordonnées avant l'envoi.",sendOrder:"Envoyer via WhatsApp",copyOrder:"Copier le récapitulatif",orderSaved:"Commande enregistrée dans ce navigateur.",whatsappMissing:"Le numéro WhatsApp du magasin n'est pas configuré.",orderNo:"Commande",adminTitle:"Administration DAR",adminLocal:"Démo locale — données enregistrées uniquement dans ce navigateur.",dashboard:"Vue d'ensemble",products:"Produits & stock",orders:"Commandes",settings:"Paramètres",totalProducts:"Produits",pendingOrders:"En attente",totalOrders:"Commandes",noOrders:"Aucune commande.",addProduct:"Ajouter un produit",edit:"Modifier",delete:"Supprimer",product:"Produit",price:"Prix",stock:"Stock",status:"Statut",customer:"Client",date:"Date",actions:"Actions",pending:"En attente",confirmed:"Confirmée",preparing:"En préparation",shipping:"En livraison",delivered:"Terminée",cancelled:"Annulée",save:"Enregistrer",cancel:"Annuler",settingsTitle:"Paramètres de démonstration",storeName:"Nom du magasin",whatsappNumber:"WhatsApp avec indicatif pays",whatsappHelp:"Exemple : 2135XXXXXXXX. Laissez vide sans numéro professionnel.",notice:"Bandeau d'annonce",saveSettings:"Enregistrer",exportOrders:"Exporter CSV",exportBackup:"Exporter JSON",restoreDemo:"Réinitialiser la démo",productNameAr:"Nom arabe",productNameFr:"Nom français",category:"Catégorie",descriptionAr:"Description arabe",descriptionFr:"Description française",material:"Matière",dimensions:"Dimensions",color:"Couleur",imageUrl:"Image (HTTPS)",stockHelp:"Quantité disponible dans la démo.",saved:"Enregistré",confirmDelete:"Supprimer ce produit ?",resetConfirm:"Les modifications locales seront supprimées. Continuer ?",orderStatusUpdated:"Statut mis à jour",productSaved:"Produit enregistré",productDeleted:"Produit supprimé",orderSent:"WhatsApp a été ouvert avec la commande.",copied:"Récapitulatif copié",adminOnlyNote:"N'utilisez pas cette interface pour un vrai magasin : aucune authentification ni synchronisation."}
};
const $=id=>document.getElementById(id);
const tr=(key)=> (i18n[state.lang]&&i18n[state.lang][key])||i18n.ar[key]||key;
const clone=o=>JSON.parse(JSON.stringify(o));
const safeParse=(key,fallback)=>{try{const raw=localStorage.getItem(STORAGE+key);return raw?JSON.parse(raw):fallback}catch{return fallback}};
const persist=()=>{try{localStorage.setItem(STORAGE+"products",JSON.stringify(state.products));localStorage.setItem(STORAGE+"orders",JSON.stringify(state.orders));localStorage.setItem(STORAGE+"wishlist",JSON.stringify(state.wishlist));localStorage.setItem(STORAGE+"cart",JSON.stringify(state.cart));localStorage.setItem(STORAGE+"settings",JSON.stringify(state.settings));localStorage.setItem(STORAGE+"lang",state.lang)}catch{toast("تعذر حفظ البيانات في هذا المتصفح.")}};
const state={products:safeParse("products",clone(productsSeed)),orders:safeParse("orders",[]),wishlist:safeParse("wishlist",[]),cart:safeParse("cart",{}),settings:safeParse("settings",{name:"DAR",whatsapp:"",notice:""}),lang:safeParse("lang","ar"),filter:"all",sort:"featured",query:"",detailId:null,detailQty:1,adminTab:"dashboard",editingId:null};
const money=n=>new Intl.NumberFormat(state.lang==="fr"?"fr-DZ":"ar-DZ",{maximumFractionDigits:0}).format(Number(n)||0)+" "+(state.lang==="fr"?"DA":"دج");
const imageUrl=u=>/^https:\/\//i.test(String(u||""))?String(u):"";
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const text=(obj)=>obj?.[state.lang]||obj?.ar||"";
const categoryName=k=>tr(k);
const getProduct=id=>state.products.find(p=>p.id===id);
let toastTimer;
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function openModal(id){$(id).classList.add("open");document.body.style.overflow="hidden";const first=$(id).querySelector("button,input,select,textarea");if(first)setTimeout(()=>first.focus(),40)}
function closeModal(id){$(id).classList.remove("open");if(!document.querySelector(".overlay.open"))document.body.style.overflow=""}
function renderLanguage(){
 document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(i18n[state.lang][k]!==undefined)el.innerHTML=i18n[state.lang][k]});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const k=el.dataset.i18nPlaceholder;if(i18n[state.lang][k]!==undefined)el.placeholder=i18n[state.lang][k]});
 document.querySelectorAll("[data-lang]").forEach(b=>{b.classList.toggle("active",b.dataset.lang===state.lang);b.setAttribute("aria-pressed",String(b.dataset.lang===state.lang))});
 document.title=state.lang==="fr"?"DAR | Mobilier et décoration":"دار | أثاث وديكور";
 $("announceText").textContent=state.settings.notice||tr("announce");
 renderProducts();renderCart();renderWishlist();persist();
}
function setLang(lang){if(!i18n[lang])return;state.lang=lang;renderLanguage()}
function productName(p){return text(p.name)}
function productDesc(p){return text(p.desc)}
function visibleProducts(){
 let list=state.products.filter(p=>{
   const category=state.filter==="all"||p.category===state.filter;
   const q=state.query.trim().toLocaleLowerCase();
   const words=[productName(p),productDesc(p),p.material,p.color,categoryName(p.category)].join(" ").toLocaleLowerCase();
   return category&&(!q||words.includes(q));
 });
 if(state.sort==="low")list.sort((a,b)=>a.price-b.price);
 if(state.sort==="high")list.sort((a,b)=>b.price-a.price);
 if(state.sort==="name")list.sort((a,b)=>productName(a).localeCompare(productName(b),state.lang));
 return list;
}
function renderProducts(){
 const list=visibleProducts();
 $("productGrid").innerHTML=list.length?list.map(p=>{
  const wished=state.wishlist.includes(p.id),available=p.stock>0;
  return `<article class="product-card">
   <div class="product-media">
    <img src="${escapeHtml(imageUrl(p.image))}" alt="${escapeHtml(productName(p))}" loading="lazy">
    <span class="product-badge">${escapeHtml(tr(p.badge)||categoryName(p.category))}</span>
    <button class="wish-button ${wished?"active":""}" data-action="wish" data-id="${escapeHtml(p.id)}" aria-label="Favorite">${wished?"♥":"♡"}</button>
    <button class="quick-view" data-action="detail" data-id="${escapeHtml(p.id)}">${tr("details")}</button>
   </div>
   <div class="product-info">
    <div class="product-category">${escapeHtml(categoryName(p.category))}</div>
    <h3 class="product-name">${escapeHtml(productName(p))}</h3>
    <div class="product-foot"><div><span class="price">${money(p.price)}</span>${p.oldPrice?'<span class="old-price">'+money(p.oldPrice)+'</span>':""}</div>
     <button class="add-button" data-action="add" data-id="${escapeHtml(p.id)}" ${available?"":"disabled"}>${available?tr("add"):tr("unavailable")}</button></div>
    <div class="stock-note">${available?tr("available")+(p.stock<=3?" · "+tr("left")+" "+p.stock:""):tr("unavailable")}</div>
   </div></article>`;
 }).join(""):`<div class="empty-state"><b>${tr("emptyProducts")}</b></div>`;
 $("productCount").textContent=String(list.length).padStart(2,"0");
 document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===state.filter));
}
function renderCart(){
 const entries=Object.entries(state.cart).filter(([id,q])=>getProduct(id)&&q>0);
 const count=entries.reduce((sum,[id,q])=>sum+q,0);
 $("cartCount").textContent=count;$("cartCount").hidden=!count;
 $("cartRows").innerHTML=entries.length?entries.map(([id,q])=>{const p=getProduct(id);return `<div class="cart-row">
  <img src="${escapeHtml(imageUrl(p.image))}" alt="">
  <div><h4>${escapeHtml(productName(p))}</h4><small>${money(p.price)} · ${escapeHtml(categoryName(p.category))}</small>
   <div class="cart-controls"><button data-action="qty-minus" data-id="${escapeHtml(id)}">−</button><span>${q}</span><button data-action="qty-plus" data-id="${escapeHtml(id)}">+</button><button class="remove" data-action="remove" data-id="${escapeHtml(id)}">${tr("remove")}</button></div>
  </div><strong class="price">${money(p.price*q)}</strong>
 </div>`}).join(""):`<div class="empty-state"><b>${tr("cartEmpty")}</b><button class="btn btn-primary" data-action="continue">${tr("continue")}</button></div>`;
 $("cartSubtotal").textContent=money(entries.reduce((s,[id,q])=>s+getProduct(id).price*q,0));
 $("cartContinue").disabled=!entries.length;
}
function renderWishlist(){
 const items=state.products.filter(p=>state.wishlist.includes(p.id));
 $("wishCount").textContent=items.length;$("wishCount").hidden=!items.length;
 $("wishlistRows").innerHTML=items.length?items.map(p=>`<div class="cart-row"><img src="${escapeHtml(imageUrl(p.image))}" alt=""><div><h4>${escapeHtml(productName(p))}</h4><small>${money(p.price)}</small><div class="cart-controls"><button data-action="add" data-id="${escapeHtml(p.id)}">${tr("add")}</button><button class="remove" data-action="wish" data-id="${escapeHtml(p.id)}">${tr("remove")}</button></div></div></div>`).join(""):`<div class="empty-state"><b>${tr("wishlistEmpty")}</b></div>`;
}
function addToCart(id,qty=1){
 const p=getProduct(id);if(!p||p.stock<=0)return toast(tr("unavailable"));
 const current=Number(state.cart[id]||0);
 if(current+qty>p.stock)return toast(tr("unavailable"));
 state.cart[id]=current+qty;persist();renderCart();toast(tr("add"));
}
function changeQty(id,delta){
 const p=getProduct(id);if(!p)return;
 const q=Number(state.cart[id]||0)+delta;
 if(q<=0)delete state.cart[id];
 else if(q>p.stock){state.cart[id]=p.stock;toast(tr("unavailable"))}
 else state.cart[id]=q;
 persist();renderCart();
}
function toggleWish(id){if(state.wishlist.includes(id))state.wishlist=state.wishlist.filter(x=>x!==id);else state.wishlist.push(id);persist();renderProducts();renderWishlist()}
function showProduct(id){
 const p=getProduct(id);if(!p)return;state.detailId=id;state.detailQty=1;
 $("detailBody").innerHTML=`<div class="detail-layout"><img class="detail-image" src="${escapeHtml(imageUrl(p.image))}" alt="${escapeHtml(productName(p))}">
 <div class="detail-copy"><div class="kicker">${escapeHtml(categoryName(p.category))}</div><h2>${escapeHtml(productName(p))}</h2><p>${escapeHtml(productDesc(p))}</p><div class="detail-price">${money(p.price)} ${p.oldPrice?'<small class="old-price">'+money(p.oldPrice)+'</small>':""}</div>
 <div class="specs"><div class="spec"><span>${tr("material")}</span><b>${escapeHtml(p.material)}</b></div><div class="spec"><span>${tr("dimensions")}</span><b>${escapeHtml(p.size)}</b></div><div class="spec"><span>${tr("color")}</span><b>${escapeHtml(p.color)}</b></div><div class="spec"><span>${tr("stock")}</span><b>${p.stock>0?tr("available"):"غير متوفر"}</b></div></div>
 <div class="detail-actions"><div class="qty"><button data-action="detail-minus">−</button><span id="detailQty">1</span><button data-action="detail-plus">+</button></div><button class="btn btn-primary" data-action="detail-add" ${p.stock>0?"":"disabled"}>${tr("add")}</button></div>
 <p class="stock-note">${escapeHtml(tr("demoWarning"))}</p></div></div>`;
 openModal("detailModal");
}
function cartSubtotal(){return Object.entries(state.cart).reduce((sum,[id,q])=>sum+(getProduct(id)?getProduct(id).price*q:0),0)}
function renderCheckout(){
 const entries=Object.entries(state.cart).filter(([id,q])=>getProduct(id)&&q>0);
 $("checkoutItems").innerHTML=entries.map(([id,q])=>{const p=getProduct(id);return `<div class="total-line"><span>${escapeHtml(productName(p))} × ${q}</span><strong>${money(p.price*q)}</strong></div>`}).join("");
 $("checkoutSubtotal").textContent=money(cartSubtotal());
 $("wilaya").innerHTML='<option value="">'+tr("chooseWilaya")+'</option>'+WILAYAS.map(w=>'<option value="'+escapeHtml(w)+'">'+escapeHtml(w)+'</option>').join("");
}
function buildOrderSummary(order){
 const lines=order.items.map(it=>"- "+it.name+" × "+it.quantity+" = "+money(it.price*it.quantity)).join("\n");
 return [
   "طلب جديد من متجر DAR (نسخة تجريبية)",
   "رقم الطلب: "+order.id,
   "الاسم: "+order.customer.name,
   "الهاتف: "+order.customer.phone,
   "الولاية: "+order.customer.wilaya,
   "البلدية: "+order.customer.city,
   "العنوان: "+order.customer.address,
   order.customer.note?"ملاحظة: "+order.customer.note:"",
   "",
   "المنتجات:",
   lines,
   "",
   "المجموع: "+money(order.subtotal),
   "التوصيل: يؤكد مع المتجر",
   "طريقة الدفع: الدفع عند الاستلام — بحاجة إلى تأكيد",
   "",
   "تنبيه: البيانات والأسعار في هذا المتجر تجريبية."
 ].filter(Boolean).join("\n");
}
function whatsappUrl(order){
 const digits=String(state.settings.whatsapp||"").replace(/\D/g,"");
 if(!/^213[567][0-9]{8}$/.test(digits))return "";
 return "https://wa.me/"+digits+"?text="+encodeURIComponent(buildOrderSummary(order));
}
function copyText(value){
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(value).then(()=>toast(tr("copied"))).catch(()=>fallbackCopy(value))}
 else fallbackCopy(value);
}
function fallbackCopy(value){const ta=document.createElement("textarea");ta.value=value;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast(tr("copied"))}catch{toast(value.slice(0,100))}ta.remove()}
let lastOrder=null;
function submitOrder(e){
 e.preventDefault();
 if(!Object.keys(state.cart).length)return toast(tr("cartEmpty"));
 const form=e.currentTarget;
 if(!form.reportValidity())return;
 const fd=new FormData(form);
 const phone=String(fd.get("phone")||"").replace(/[\s-]/g,"");
 if(!/^(0[567][0-9]{8}|\+?213[567][0-9]{8})$/.test(phone)){ $("phone").setCustomValidity(tr("phoneInvalid"));$("phone").reportValidity();return}
 $("phone").setCustomValidity("");
 const items=Object.entries(state.cart).map(([id,q])=>{const p=getProduct(id);return {id:p.id,name:productName(p),quantity:q,price:p.price}});
 const order={
  id:"DAR-"+new Date().toISOString().replace(/[-:TZ.]/g,"").slice(2,12),
  date:new Date().toLocaleString(state.lang==="fr"?"fr-DZ":"ar-DZ"),
  customer:{name:String(fd.get("name")).trim(),phone:String(fd.get("phone")).trim(),wilaya:String(fd.get("wilaya")),city:String(fd.get("city")).trim(),address:String(fd.get("address")).trim(),note:String(fd.get("note")||"").trim()},
  items,subtotal:cartSubtotal(),status:"pending",stockDeducted:false
 };
 state.orders.unshift(order);lastOrder=order;state.cart={};persist();renderCart();renderProducts();form.reset();closeModal("checkoutModal");showOrderSuccess(order);
}
function showOrderSuccess(order){
 const url=whatsappUrl(order);
 $("successBody").innerHTML=`<div class="empty-state"><b>${tr("orderNo")}: ${escapeHtml(order.id)}</b><p>${tr("orderSaved")}</p><p class="setting-note">${escapeHtml(tr("adminOnlyNote"))}</p></div>
 <div class="payment-note">${escapeHtml(tr("demoWarning"))}</div>
 <div class="form-grid"><button class="btn btn-primary" id="sendWhatsapp" ${url?"":"disabled"}>${tr("sendOrder")}</button><button class="btn" id="copyOrder">${tr("copyOrder")}</button></div>
 ${url?"":'<p class="setting-note">'+escapeHtml(tr("whatsappMissing"))+'</p>'}`;
 $("sendWhatsapp").addEventListener("click",()=>{const u=whatsappUrl(order);if(!u){toast(tr("whatsappMissing"));return}window.open(u,"_blank","noopener,noreferrer");toast(tr("orderSent"))});
 $("copyOrder").addEventListener("click",()=>copyText(buildOrderSummary(order)));
 openModal("successModal");
}
function renderAdmin(){
 document.querySelectorAll("[data-admin-tab]").forEach(b=>b.classList.toggle("active",b.dataset.adminTab===state.adminTab));
 const el=$("adminContent");
 if(state.adminTab==="dashboard"){
  const pending=state.orders.filter(o=>o.status==="pending").length;
  el.innerHTML=`<div class="admin-stats"><div class="admin-stat"><small>${tr("totalProducts")}</small><b>${state.products.length}</b></div><div class="admin-stat"><small>${tr("pendingOrders")}</small><b>${pending}</b></div><div class="admin-stat"><small>${tr("totalOrders")}</small><b>${state.orders.length}</b></div></div><p class="setting-note">${tr("adminLocal")} ${tr("adminOnlyNote")}</p><div class="admin-actions"><button class="btn" data-action="export-json">${tr("exportBackup")}</button><button class="btn" data-action="export-csv">${tr("exportOrders")}</button><button class="btn" data-action="reset-demo">${tr("restoreDemo")}</button></div>`;
 } else if(state.adminTab==="products"){
  el.innerHTML=`<div class="admin-actions"><button class="btn btn-primary" data-action="new-product">+ ${tr("addProduct")}</button></div><div class="table-wrap"><table class="admin-table"><thead><tr><th>${tr("product")}</th><th>${tr("price")}</th><th>${tr("stock")}</th><th>${tr("actions")}</th></tr></thead><tbody>${state.products.map(p=>`<tr><td>${escapeHtml(productName(p))}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><button data-action="edit-product" data-id="${escapeHtml(p.id)}">${tr("edit")}</button> <button data-action="delete-product" data-id="${escapeHtml(p.id)}">${tr("delete")}</button></td></tr>`).join("")}</tbody></table></div>`;
 } else if(state.adminTab==="orders"){
  el.innerHTML=state.orders.length?`<div class="table-wrap"><table class="admin-table"><thead><tr><th>${tr("orderNo")}</th><th>${tr("customer")}</th><th>${tr("phone")}</th><th>${tr("subtotal")}</th><th>${tr("status")}</th></tr></thead><tbody>${state.orders.map(o=>`<tr><td>${escapeHtml(o.id)}</td><td>${escapeHtml(o.customer.name)}</td><td>${escapeHtml(o.customer.phone)}</td><td>${money(o.subtotal)}</td><td><select data-action="order-status" data-id="${escapeHtml(o.id)}">${["pending","confirmed","preparing","shipping","delivered","cancelled"].map(v=>'<option value="'+v+'" '+(o.status===v?'selected':'')+'>'+tr(v)+'</option>').join("")}</select></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty-state"><b>${tr("noOrders")}</b></div>`;
 } else if(state.adminTab==="settings"){
  el.innerHTML=`<form id="settingsForm" class="form-grid">
   <div class="field full"><label>${tr("storeName")}</label><input name="name" value="${escapeHtml(state.settings.name||"DAR")}" required></div>
   <div class="field full"><label>${tr("whatsappNumber")}</label><input name="whatsapp" value="${escapeHtml(state.settings.whatsapp||"")}" placeholder="2135XXXXXXXX" inputmode="numeric"><small>${tr("whatsappHelp")}</small></div>
   <div class="field full"><label>${tr("notice")}</label><input name="notice" value="${escapeHtml(state.settings.notice||"")}"></div>
   <div class="field full"><button class="btn btn-primary" type="submit">${tr("saveSettings")}</button></div>
  </form><p class="setting-note">${tr("adminOnlyNote")}</p>`;
  $("settingsForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);state.settings={name:String(d.get("name")).trim()||"DAR",whatsapp:String(d.get("whatsapp")).replace(/\D/g,""),notice:String(d.get("notice")).trim()};persist();$("announceText").textContent=state.settings.notice||tr("announce");toast(tr("saved"));});
 }
}
function editProduct(id=null){
 const p=id?getProduct(id):null;state.editingId=id;
 $("productForm").innerHTML=`<form id="productEditForm" class="form-grid">
 <div class="field"><label>${tr("productNameAr")}</label><input name="nameAr" value="${escapeHtml(p?.name?.ar||"")}" required></div>
 <div class="field"><label>${tr("productNameFr")}</label><input name="nameFr" value="${escapeHtml(p?.name?.fr||"")}" required></div>
 <div class="field"><label>${tr("category")}</label><select name="category">${categories.map(k=>'<option value="'+k+'" '+(p?.category===k?'selected':'')+'>'+tr(k)+'</option>').join("")}</select></div>
 <div class="field"><label>${tr("price")}</label><input name="price" type="number" min="1" step="1" value="${p?.price||""}" required></div>
 <div class="field"><label>${tr("stock")}</label><input name="stock" type="number" min="0" step="1" value="${p?.stock??0}" required></div>
 <div class="field"><label>${tr("material")}</label><input name="material" value="${escapeHtml(p?.material||"")}" required></div>
 <div class="field"><label>${tr("dimensions")}</label><input name="size" value="${escapeHtml(p?.size||"")}" required></div>
 <div class="field"><label>${tr("color")}</label><input name="color" value="${escapeHtml(p?.color||"")}" required></div>
 <div class="field full"><label>${tr("imageUrl")}</label><input name="image" type="url" pattern="https://.*" value="${escapeHtml(p?.image||"")}" required></div>
 <div class="field full"><label>${tr("descriptionAr")}</label><textarea name="descAr" required>${escapeHtml(p?.desc?.ar||"")}</textarea></div>
 <div class="field full"><label>${tr("descriptionFr")}</label><textarea name="descFr" required>${escapeHtml(p?.desc?.fr||"")}</textarea></div>
 <div class="field full"><button class="btn btn-primary" type="submit">${tr("save")}</button></div></form>`;
 openModal("productModal");
 $("productEditForm").addEventListener("submit",e=>{
  e.preventDefault();const d=new FormData(e.currentTarget);
  const record={id:state.editingId||("dar-"+Date.now()),category:String(d.get("category")),price:Number(d.get("price")),oldPrice:p?.oldPrice||0,stock:Number(d.get("stock")),badge:p?.badge||"new",name:{ar:String(d.get("nameAr")).trim(),fr:String(d.get("nameFr")).trim()},desc:{ar:String(d.get("descAr")).trim(),fr:String(d.get("descFr")).trim()},material:String(d.get("material")).trim(),size:String(d.get("size")).trim(),color:String(d.get("color")).trim(),image:imageUrl(d.get("image"))};
  if(!record.image||!Number.isFinite(record.price)||record.price<=0||!Number.isInteger(record.stock)||record.stock<0)return toast("راجع بيانات المنتج.");
  if(state.editingId){state.products=state.products.map(x=>x.id===state.editingId?record:x)}else state.products.unshift(record);
  persist();renderProducts();renderAdmin();closeModal("productModal");toast(tr("productSaved"));
 });
}
function setOrderStatus(id,status){
 const o=state.orders.find(x=>x.id===id);if(!o)return;
 if(status==="confirmed"&&!o.stockDeducted){
  for(const it of o.items){const p=getProduct(it.id);if(!p||p.stock<it.quantity){toast(tr("unavailable"));renderAdmin();return}}
  for(const it of o.items){const p=getProduct(it.id);p.stock-=it.quantity}
  o.stockDeducted=true;
 }
 if(status==="cancelled"&&o.stockDeducted){for(const it of o.items){const p=getProduct(it.id);if(p)p.stock+=it.quantity}o.stockDeducted=false}
 o.status=status;persist();renderAdmin();renderProducts();toast(tr("orderStatusUpdated"));
}
function downloadFile(name,content,type){
 const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}
function exportBackup(){downloadFile("dar-store-backup.json",JSON.stringify({products:state.products,orders:state.orders,wishlist:state.wishlist,settings:state.settings},null,2),"application/json;charset=utf-8")}
function exportOrders(){
 const rows=[["Order","Date","Customer","Phone","Wilaya","City","Address","Products","Subtotal","Status"],...state.orders.map(o=>[o.id,o.date,o.customer.name,o.customer.phone,o.customer.wilaya,o.customer.city,o.customer.address,o.items.map(i=>i.name+" x"+i.quantity).join(" | "),o.subtotal,o.status])];
 const csv="\uFEFF"+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
 downloadFile("dar-orders.csv",csv,"text/csv;charset=utf-8");
}
function handleAction(target){
 const b=target.closest("[data-action]");if(!b)return;
 const a=b.dataset.action,id=b.dataset.id;
 if(a==="add")addToCart(id);
 if(a==="wish"){toggleWish(id);renderWishlist()}
 if(a==="detail")showProduct(id);
 if(a==="qty-minus")changeQty(id,-1);
 if(a==="qty-plus")changeQty(id,1);
 if(a==="remove"){delete state.cart[id];persist();renderCart()}
 if(a==="continue"){closeModal("cartModal");$("shop").scrollIntoView({behavior:"smooth"})}
 if(a==="detail-minus"){state.detailQty=Math.max(1,state.detailQty-1);$("detailQty").textContent=state.detailQty}
 if(a==="detail-plus"){const p=getProduct(state.detailId);if(p&&state.detailQty<p.stock)state.detailQty++;$("detailQty").textContent=state.detailQty}
 if(a==="detail-add"){addToCart(state.detailId,state.detailQty);closeModal("detailModal")}
 if(a==="new-product")editProduct();
 if(a==="edit-product")editProduct(id);
 if(a==="delete-product"){if(!confirm(tr("confirmDelete")))return;state.products=state.products.filter(p=>p.id!==id);delete state.cart[id];state.wishlist=state.wishlist.filter(x=>x!==id);persist();renderAdmin();renderProducts();renderCart();toast(tr("productDeleted"))}
 if(a==="export-json")exportBackup();
 if(a==="export-csv")exportOrders();
 if(a==="reset-demo"){if(!confirm(tr("resetConfirm")))return;state.products=clone(productsSeed);state.orders=[];state.cart={};state.wishlist=[];state.settings={name:"DAR",whatsapp:"",notice:""};persist();renderAdmin();renderProducts();renderCart();$("announceText").textContent=tr("announce")}
}
document.addEventListener("click",e=>{
 const action=e.target.closest("[data-action]");if(action){handleAction(action);return}
 const filter=e.target.closest("[data-filter]");if(filter){state.filter=filter.dataset.filter;document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b===filter));renderProducts();return}
 const cat=e.target.closest("[data-category]");if(cat){state.filter=cat.dataset.category;document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===state.filter));renderProducts();$("shop").scrollIntoView({behavior:"smooth"});return}
 const close=e.target.closest("[data-close]");if(close){closeModal(close.dataset.close);return}
 
});
document.querySelectorAll(".overlay").forEach(el=>el.addEventListener("click",e=>{if(e.target===el)closeModal(el.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".overlay.open").forEach(el=>closeModal(el.id))}});
$("searchInput").addEventListener("input",e=>{state.query=e.target.value;renderProducts()});
$("sortSelect").addEventListener("change",e=>{state.sort=e.target.value;renderProducts()});
$("checkoutStart").addEventListener("click",()=>{if(!Object.keys(state.cart).length)return;renderCheckout();closeModal("cartModal");openModal("checkoutModal")});
$("checkoutForm").addEventListener("submit",submitOrder);
$("cartOpen").addEventListener("click",()=>{renderCart();openModal("cartModal")});
$("wishlistOpen").addEventListener("click",()=>{renderWishlist();openModal("wishlistModal")});
$("adminOpen").addEventListener("click",()=>{state.adminTab="dashboard";renderAdmin();openModal("adminModal")});
$("menuToggle").addEventListener("click",()=>{const n=$("nav");const open=n.classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open))});
$("nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
document.querySelectorAll("[data-admin-tab]").forEach(b=>b.addEventListener("click",()=>{state.adminTab=b.dataset.adminTab;renderAdmin()}));
document.addEventListener("change",e=>{const el=e.target.closest("[data-action=order-status]");if(el)setOrderStatus(el.dataset.id,el.value)});
document.documentElement.dataset.theme="light";
$("themeToggle").addEventListener("click",()=>document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark");
$("checkoutIntro").textContent=tr("checkoutIntro");
const navPhone=$("phone");
navPhone?.addEventListener("input",()=>navPhone.setCustomValidity(""));
renderLanguage();renderCart();renderWishlist();
})();