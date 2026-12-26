(function(root){
 'use strict';
 const C=typeof module==='object'&&module.exports?require('./core.js'):root.AtlasCore;
 // Aperçu social : la carte de la question ou du laboratoire, sinon le trou noir commun.
 const defaultImage={path:'/atlas/brand-share-black-hole.png',alt:'The42laws — un atlas du réel autour d’un trou noir'};
 function shareImage(key,title,alt){return alt?{path:C.shareCard(key),alt:`${title} — ${alt}`}:defaultImage;}
 const home={title:'The42laws — Un atlas du réel',description:'42 questions pour explorer la réalité. Un atlas de recherche, des expériences interactives et un carnet pour penser par soi-même.',path:'/',robots:'index,follow'};
 function pageMetadata(data,parts=['accueil'],params=new URLSearchParams()){
  const route=parts[0],seo=data.seo||C.seo;let m={...home};
  const pages={atlas:['Les 42 questions','Une carte des 42 questions, réparties en sept domaines, avec leurs synthèses et leur état de recherche.'],laboratoires:['Laboratoires','Sept expériences interactives pour explorer les modèles et leurs limites.'],particules:['Tableau des particules','Les familles du Modèle standard, leurs propriétés et leurs expériences.'],liens:['Carte des liens','Relier les 42 questions et suivre leurs connexions éditoriales.'],parcours:['Parcours guidés','Cinq itinéraires pour apprendre en reliant dossiers et expériences.'],glossaire:['Glossaire','Des définitions pour mieux comprendre les dossiers de The42laws.'],methode:['Notre méthode','Distinguer observation, résultat mathématique, modèle, hypothèse et argument philosophique.'],sources:['Registre des sources','Les références de The42laws, leurs dates et leurs niveaux de consultation.'],apropos:['Le projet','The42laws : un atlas de recherche et un carnet pour explorer le réel.'],carnet:['Mon carnet','Vos lectures, favoris, notes et expériences conservés dans ce navigateur.'],confidentialite:['Confidentialité et cookies','Comprendre le stockage du carnet, la mesure d’audience et vos choix de confidentialité.'], 'mentions-legales':['Mentions légales','Informations sur l’édition, l’hébergement et les contenus de The42laws.']};
  if(route==='question'){
   const q=data.questions.find(q=>q.id===Number(parts[1]));
   if(!q)return {...m,title:'Page introuvable — The42laws',description:'Cette question n’existe pas.',robots:'noindex,follow'};
   const editorial=seo.questions[q.id];
   return {...m,question:q.id,label:q.title,domain:q.domain,domainName:q.domainName,updated:q.learning?.revised||q.updated,published:q.published,image:shareImage(q.id,q.title,q.researched&&editorial?.imageAlt),article:q.researched&&q.published?{credit:q.learning?.author,sources:q.answer?.sources||q.citations||[],illustration:C.questionArt(q.id)}:null,title:C.pageTitle(editorial?.title||q.title),description:editorial?.description||q.researched&&q.answer?.description||`Question ${q.id} — ${q.status}. ${q.learning?.goal||'Un dossier à explorer dans The42laws.'}`,path:C.questionPath(q.id),robots:q.researched?'index,follow':'noindex,follow'};
  }
  if(pages[route]){const [title,description]=pages[route];m={...m,title:C.pageTitle(title),description};}
  const publicPaths=C.publicPaths;
  if(publicPaths[route])m.path=publicPaths[route];
  if(route==='atlas')m.path='/dossiers/';
  if(route==='domaine'){const d=data.domains.find(d=>d.id===parts[1]);if(d)m={...m,title:C.pageTitle(`${d.name} : ${d.subtitle}`),description:`${d.description} Les questions et synthèses de The42laws sur ${d.name.toLowerCase()}.`,path:`/domaines/${d.id}/`,domain:d.id,domainName:d.name};else m.robots='noindex,follow';}
  if(route==='parcours'&&parts[1]){const p=data.paths.find(p=>p.id===parts[1]);if(p)m={...m,title:C.pageTitle(p.title),description:p.description,path:`/parcours/${p.id}/`};else m.robots='noindex,follow';}
  if(route==='confidentialite'||route==='mentions-legales')m.path=`/${route}/`;
  if(route==='mentions-legales'&&!data.legal?.complete)m.robots='noindex,follow';
  const editorial=seo.routes[route==='carnet'?'/#/carnet':m.path];
  if(editorial)m={...m,title:C.pageTitle(editorial.title),description:editorial.description};
  if(route==='carnet'||params.get('q'))m.robots='noindex,follow';
  if(!pages[route]&&route!=='accueil'&&route!=='domaine')m={...m,title:'Page introuvable — The42laws',description:'Cette page n’existe pas.',robots:'noindex,follow'};
  return m;
 }
 function breadcrumbs(meta){
  const result=[{name:'Accueil',path:'/'}];
  if(meta.path==='/')return result;
  if(/^\/(neutrino|antimatiere|photon|temps|navier-stokes|relativite|trou-noir)\/$/.test(meta.path))result.push({name:'Laboratoires',path:'/laboratoires/'});
  if(meta.question){result.push({name:'Les 42 questions',path:'/dossiers/'},{name:meta.domainName,path:`/domaines/${meta.domain}/`});}
  else if(meta.domain)result.push({name:'Les 42 questions',path:'/dossiers/'});
  else if(/^\/parcours\/.+\/$/.test(meta.path))result.push({name:'Parcours guidés',path:'/parcours/'});
  result.push({name:meta.label||meta.title.replace(/ — The42laws$/,''),path:meta.path});return result;
 }
 function structuredData(meta,base){
  if(!base)return null;
  const url=new URL(meta.path,base).href,site=new URL('/',base).href;
  const page={'@type':meta.path==='/dossiers/'||meta.domain&&!meta.question||meta.path==='/parcours/'?'CollectionPage':'WebPage','@id':url+'#webpage',url,name:meta.title,description:meta.description,inLanguage:'fr-FR',isPartOf:{'@id':site+'#website'}};
  if(/^\d{4}-\d{2}-\d{2}$/.test(meta.updated||''))page.dateModified=meta.updated;
  const publisher={'@id':site+'#organization'},image=new URL((meta.image||defaultImage).path,base).href;
  page.primaryImageOfPage={'@type':'ImageObject',url:image};
  const graph=[{'@type':'WebSite','@id':site+'#website',url:site,name:'The42laws',description:home.description,inLanguage:'fr-FR',publisher},{'@type':'Organization','@id':site+'#organization',name:'The42laws',url:site,logo:new URL('/atlas/favicon-42-180.png',base).href,description:'Atlas de recherche en français sur 42 questions, avec dossiers sourcés et laboratoires interactifs.'},page];
  // Auteur : l’organisation, avec le crédit affiché sur la page. Aucune personne ni relecture scientifique n’est revendiquée.
  if(meta.article){
   const a=meta.article;page.datePublished=meta.published;
   graph.push({'@type':'Article','@id':url+'#article',headline:meta.label,description:meta.description,url,mainEntityOfPage:{'@id':url+'#webpage'},inLanguage:'fr-FR',isAccessibleForFree:true,articleSection:meta.domainName,datePublished:meta.published,dateModified:meta.updated,author:publisher,publisher,...(a.credit?{creditText:a.credit}:{}),image:[image,new URL(a.illustration,base).href],...(a.sources.length?{citation:a.sources.map(s=>({'@type':'CreativeWork',name:s.label,...(s.url?{url:s.url}:{})}))}:{})});
  }
  if(meta.path!=='/'){page.breadcrumb={'@id':url+'#breadcrumbs'};graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:breadcrumbs(meta).map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:new URL(item.path,base).href}))});}
  return {'@context':'https://schema.org','@graph':graph};
 }
 function structuredMarkup(meta,base){const data=structuredData(meta,base);return data?'<script type="application/ld+json" id="atlas-structured-data">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>':'';}
 // Balises sociales propres à la page, partagées par le HTML statique et le routeur.
 function socialTags(meta,base){
  const {path,alt}=meta.image||defaultImage,image=new URL(path,base).href;
  return {property:{'og:type':meta.article?'article':'website','og:image':image,'og:image:secure_url':image,'og:image:alt':alt,...(meta.article?{'article:published_time':meta.published,'article:modified_time':meta.updated,'article:section':meta.domainName}:{})},name:{'twitter:image':image,'twitter:image:alt':alt}};
 }
 function headMarkup(meta,base='',escape=s=>s){
  const tag=(key,value,property=false)=>`<meta ${property?'property':'name'}="${key}" content="${escape(value)}">`;
  let html=tag('description',meta.description)+tag('robots',meta.robots)+tag('og:title',meta.title,true)+tag('og:description',meta.description,true)+(base?'':tag('og:type',meta.article?'article':'website',true))+tag('og:locale','fr_FR',true)+tag('twitter:card','summary_large_image')+tag('twitter:title',meta.title)+tag('twitter:description',meta.description);
  if(base){const url=new URL(meta.path,base).href,social=socialTags(meta,base);html+=`<link rel="canonical" href="${escape(url)}">`+tag('og:url',url,true)+Object.entries(social.property).map(([key,value])=>tag(key,value,true)).join('')+tag('og:image:type','image/png',true)+tag('og:image:width','1200',true)+tag('og:image:height','630',true)+Object.entries(social.name).map(([key,value])=>tag(key,value)).join('');}
  return html+structuredMarkup(meta,base);
 }
 function applyMetadata(document,meta){
  document.title=meta.title;
  function set(selector,attributes){let el=document.querySelector(selector);if(!el){el=document.createElement('meta');document.head.append(el);}for(const [key,value]of Object.entries(attributes))el.setAttribute(key,value);}
  for(const [name,content]of Object.entries({description:meta.description,robots:meta.robots,'twitter:title':meta.title,'twitter:description':meta.description}))set(`meta[name="${name}"]`,{name,content});
  for(const [property,content]of Object.entries({'og:title':meta.title,'og:description':meta.description}))set(`meta[property="${property}"]`,{property,content});
  const canonical=document.querySelector('link[rel="canonical"]');if(canonical){canonical.href=new URL(meta.path,canonical.href).href;set('meta[property="og:url"]',{property:'og:url',content:canonical.href});
   if(!meta.article)document.querySelectorAll?.('meta[property^="article:"]').forEach(el=>el.remove());
   for(const [kind,tags]of Object.entries(socialTags(meta,canonical.href)))for(const [key,content]of Object.entries(tags))set(`meta[${kind}="${key}"]`,{[kind]:key,content});
   let graph=document.querySelector('#atlas-structured-data');if(!graph){graph=document.createElement('script');graph.setAttribute('type','application/ld+json');graph.setAttribute('id','atlas-structured-data');document.head.append(graph);}graph.textContent=JSON.stringify(structuredData(meta,canonical.href));}
 }
 const api={shareImage,breadcrumbs,structuredData,structuredMarkup,pageMetadata,headMarkup,applyMetadata};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AtlasMetadata=api;
})(globalThis);
