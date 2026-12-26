const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('../atlas/core.js'),M=require('../atlas/metadata.js'),V=require('../atlas/public-views.js'),Consent=require('../atlas/consent.js');
const D=require('./atlas-data.cjs').loadAtlasData();
test('canonical public routes roundtrip including historical links and encoded filters',()=>{
 for(const [route,path]of Object.entries(C.publicPaths)){assert.equal(C.canonicalHref('/#/'+route),path);assert.deepEqual(C.locationRoute(path,'','').parts,[route]);assert.equal(C.isAtlasPath(path),true);assert.equal(C.isAtlasPath(path+'index.html'),true);}
 for(const domain of D.domains){const target=C.canonicalHref('/#/atlas?d='+domain.id+'&q=%C3%A9nergie');assert.equal(target,'/domaines/'+domain.id+'/?q=%C3%A9nergie');const r=C.locationRoute('/domaines/'+domain.id+'/','?q=%C3%A9nergie','');assert.deepEqual(r.parts,['domaine',domain.id]);assert.equal(r.params.get('q'),'énergie');}
 for(const p of D.paths){const target=C.canonicalHref('#/parcours/'+p.id);assert.equal(target,'/parcours/'+p.id+'/');assert.deepEqual(C.locationRoute(target,'','').parts,['parcours',p.id]);}
 assert.equal(C.isAtlasPath('/domaines/invente/'),false);assert.deepEqual(C.locationRoute('/inconnu/','','').parts,['introuvable']);assert.equal(C.canonicalHref('../index.html#/sources'),'/sources/');assert.equal(C.canonicalHref('https://other.test/#/atlas'),'https://other.test/#/atlas');
});
test('public HTML contains the real homepage content, all definitions and pathways without JavaScript',()=>{
 const v=V.create(D),home=v.home();assert.ok(home.includes('horizon-title'));assert.ok(!home.includes('href="#/'));for(const q of D.questions.filter(q=>q.researched))assert.ok(home.includes(C.questionPath(q.id)));
 const glossary=v.page(['glossaire']);for(const t of D.glossary){assert.ok(glossary.includes(C.escape(t.term)));assert.ok(glossary.includes(C.escape(t.definition)));}
 for(const p of D.paths){const html=v.page(['parcours',p.id]);for(const step of p.steps)assert.ok(html.includes(step.type==='question'?C.questionPath(step.id):`href="/${step.id}/`));}
 assert.ok(v.page(['sources']).includes(D.sources.html));assert.ok(v.page(['methode']).includes(D.method.html));
 for(const d of D.domains){const html=v.domain(d.id);for(const q of D.questions.filter(q=>q.domain===d.id))assert.ok(html.includes(C.questionPath(q.id)));}
});
test('structured metadata matches canonical URLs and visible breadcrumb destinations, without invented authors',()=>{
 for(const parts of [['accueil'],['atlas'],['glossaire'],['parcours'],...D.domains.map(d=>['domaine',d.id]),...D.paths.map(p=>['parcours',p.id]),...D.questions.map(q=>['question',String(q.id)])]){
  const m=M.pageMetadata(D,parts),graph=M.structuredData(m,'https://the42laws.fr/')['@graph'],page=graph.find(x=>x['@id'].endsWith('#webpage'));
  assert.equal(page.url,'https://the42laws.fr'+m.path);assert.equal(page.name,m.title);assert.equal(page.description,m.description);assert.ok(!JSON.stringify(graph).includes('"@type":"Person"'));assert.ok(!page.author);
  const crumb=graph.find(x=>x['@type']==='BreadcrumbList');if(crumb){assert.equal(crumb.itemListElement.at(-1).item,page.url);assert.deepEqual(crumb.itemListElement.map(x=>x.position),crumb.itemListElement.map((_,i)=>i+1));}
  assert.equal(m.robots,parts[0]==='question'&&!D.questions.find(q=>q.id===Number(parts[1])).researched?'noindex,follow':'index,follow');
 }
 const bad=M.pageMetadata(D,['domaine','unknown']);assert.equal(bad.robots,'noindex,follow');
 assert.ok(!M.structuredMarkup({...M.pageMetadata(D,['accueil']),title:'</script><script>bad</script>'},'https://the42laws.fr/').includes('</script><script>'));
});
test('search filters do not contaminate canonical paths or analytics page locations',()=>{
 for(const path of Object.values(C.publicPaths)){
  const route=C.locationRoute(path,'?q=mes%20notes',''),m=M.pageMetadata(D,route.parts,route.params);assert.equal(m.robots,'noindex,follow');assert.ok(!m.path.includes('?'));
  assert.equal(Consent.safePage({origin:'https://the42laws.fr',pathname:path,hash:'',search:'?q=mes%20notes'}),'https://the42laws.fr'+path);
 }
 assert.equal(Consent.safePage({origin:'https://the42laws.fr',pathname:'/',hash:'#/carnet',search:''}),null);
});
const Reader=require('../atlas/dossier.js');
test('editorial responses keep uncertainty, cited references and metadata together',()=>{
 for(const id of [10,29,33,41]){
  const q=D.questions.find(x=>x.id===id),a=q.answer,html=Reader.fullDocument(q,D);
  assert.ok(q.researched);assert.ok(html.includes(C.escape(a.response)));assert.ok(html.includes(C.escape(a.limit)));
  assert.equal(M.pageMetadata(D,['question',String(id)]).description,a.description);
  for(const s of a.sources){assert.ok(q.html.includes(s.url.replaceAll('&','&amp;')));assert.ok(html.includes(s.url.replaceAll('&','&amp;')));}
 }
 assert.equal(Reader.answer({...D.questions[28],researched:false}),'');
 const q={researched:true,answer:{response:'<script>bad</script>',limit:'&',sources:[{label:'<b>',url:'https://example.test/?a=1&b=2'}]}};
 assert.ok(!Reader.answer(q).includes('<script>'));assert.ok(Reader.answer(q).includes('&amp;'));
 const draft={...D,questions:D.questions.map(x=>x.id===28?{...x,researched:false,status:'À explorer'}:x)};assert.equal(M.pageMetadata(draft,['question','28']).robots,'noindex,follow');assert.equal(M.pageMetadata(D,['question','29']).robots,'index,follow');
});
test('contextual reading links show editorial reasons, publication states and unique destinations',()=>{
 for(const q of D.questions){
  const html=Reader.related(q,D),destinations=[...html.matchAll(/href="(\/dossiers\/[a-z0-9-]+\/)"/g)].map(m=>C.questionId(m[1]));
  assert.equal(destinations.length,new Set(destinations).size);assert.ok(destinations.length<=4);
  for(const id of destinations){const edge=D.connections.find(e=>(e.from===q.id&&e.to===id)||(e.to===q.id&&e.from===id));assert.ok(edge);assert.ok(html.includes(C.escape(edge.label)));assert.notEqual(id,q.id);}
 }
 const html=Reader.related(D.questions[28],D);assert.ok(html.includes(C.questionPath(25)));assert.ok(!html.includes('À EXPLORER'));assert.ok(html.includes('SYNTHÈSE DISPONIBLE'));
 const mixed={...D,questions:D.questions.map(x=>x.id===21?{...x,researched:false}:x)};assert.ok(Reader.related(mixed.questions[28],mixed).includes('À EXPLORER'));
});
test('short uppercase glossary abbreviations do not hijack scientific mixed-case names',()=>{
 const names=[{text:'IA',id:'intelligence-artificielle'},{text:'Énergie noire',id:'energie-noire'},{text:'ARN',id:'arn'}];
 assert.equal(C.glossaryMatch(names,'Ia'),undefined);assert.equal(C.glossaryMatch(names,'IA').id,'intelligence-artificielle');
 assert.equal(C.glossaryMatch(names,'energie noire').id,'energie-noire');assert.equal(C.glossaryMatch(names,'ARN').id,'arn');
});
test('stable descriptive dossier routes preserve numeric bookmarks, modes and fragments',()=>{
 assert.equal(C.questionPath(29),'/dossiers/matiere-noire-energie-noire/');assert.equal(C.questionPath(33),'/dossiers/origine-vie-abiogenese/');
 for(const q of D.questions){const canonical=C.questionPath(q.id);assert.equal(C.questionId(canonical),q.id);assert.equal(C.questionId(canonical+'index.html'),q.id);assert.equal(C.isAtlasPath(canonical),true);assert.deepEqual(C.locationRoute(canonical,'?lecture=sources','#part-2').parts,['question',String(q.id)]);
  for(const suffix of ['', '/', '/index.html'])assert.equal(C.canonicalHref(`/dossiers/${q.id}${suffix}?lecture=complet#part-2`),canonical+'?lecture=complet#part-2');
  assert.equal(C.canonicalHref(`../index.html#/question/${q.id}?lecture=sources`),canonical+'?lecture=sources');
  assert.equal(Consent.safePage(new URL('https://the42laws.fr'+canonical+'?q=private')), 'https://the42laws.fr'+canonical);
  assert.equal(Consent.safePage(new URL('https://the42laws.fr'+canonical+'#/carnet')),null);
 }
 assert.equal(C.isAtlasPath('/dossiers/invente/'),false);assert.equal(C.questionId('/dossiers/999/'),null);assert.equal(C.canonicalHref('https://example.com/dossiers/29/'),'https://example.com/dossiers/29/');
});
test('all page intentions have specific metadata and permanent redirects without self loops',()=>{
 const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));assert.equal(config.redirects.length,274);assert.equal(config.trailingSlash,undefined);
 const paths=new Set(),titles=new Set(),descriptions=new Set();
 for(const q of D.questions){const m=M.pageMetadata(D,['question',String(q.id)]);assert.equal(m.path,C.questionPath(q.id));assert.equal(m.title,C.pageTitle(D.seo.questions[q.id].title));assert.equal(m.description,D.seo.questions[q.id].description);assert.ok(m.title.length<=60);assert.ok(m.description.length<=160);assert.ok(!titles.has(m.title));titles.add(m.title);assert.ok(!descriptions.has(m.description));descriptions.add(m.description);paths.add(m.path);
  for(const source of [`/dossiers/${q.id}`,`/dossiers/${q.id}/`,`/dossiers/${q.id}/index.html`]){const rule=config.redirects.find(x=>x.source===source);assert.equal(rule.destination,m.path);assert.equal(rule.permanent,true);assert.notEqual(rule.source,rule.destination);assert.ok(!config.redirects.some(x=>x.source===rule.destination));}
 }
 for(const [path,item] of Object.entries(D.seo.routes)){assert.ok(!titles.has(C.pageTitle(item.title)));titles.add(C.pageTitle(item.title));assert.ok(!descriptions.has(item.description));descriptions.add(item.description);if(path.includes('#'))continue;assert.ok(!paths.has(path));paths.add(path);}
 assert.equal(paths.size,74);
 const alias=config.redirects.find(x=>x.source==='/notes/navier-stokes-2026.md');assert.equal(alias?.destination,'/notes/navier-stokes-2026/');assert.equal(alias.permanent,true);
 const cache=config.headers.find(h=>h.has?.some(c=>c.type==='query'&&c.key==='v'));assert.equal(cache?.headers.find(h=>h.key==='Cache-Control')?.value,'public, max-age=31536000, immutable');
 for(const destination of paths){const sources=destination==='/'?['/index.html']:[destination.slice(0,-1),destination+'index.html'];for(const source of sources){const rule=config.redirects.find(x=>x.source===source);assert.equal(rule.destination,destination);assert.equal(rule.permanent,true);assert.ok(!config.redirects.some(x=>x.source===destination));}}
 assert.equal(new Set(config.redirects.map(x=>x.source)).size,config.redirects.length);
});
test('laboratory links go straight to the canonical address, keeping guides and fragments',()=>{
 for(const lab of D.labs){
  for(const source of [lab.url,'/'+lab.url,'../'+lab.url,lab.id+'/'])assert.equal(C.canonicalHref(source),`/${lab.id}/`);
  assert.equal(C.canonicalHref(`../${lab.url}?guide=x#guide`),`/${lab.id}/?guide=x#guide`);
 }
 assert.equal(C.canonicalHref('photon/lab.js'),'photon/lab.js');assert.equal(C.canonicalHref('https://other.test/photon/index.html'),'https://other.test/photon/index.html');
 for(const q of D.questions)assert.ok(!/href="(?!https?:)[^"]*index\.html/.test(Reader.fullDocument(q,D)),`Dossier ${q.id} links to index.html`);
});
test('every dossier links its laboratories and glossary words without JavaScript',()=>{
 for(const q of D.questions){
  const html=Reader.fullDocument(q,D);assert.ok(html.includes('href="/glossaire/"')&&html.includes('href="/laboratoires/"'));
  for(const lab of D.labs)assert.equal(html.includes(`class="reader-lab" href="/${lab.id}/"`),lab.questions.includes(q.id));
  for(const term of D.glossary.filter(t=>t.questions.includes(q.id)))assert.ok(q.terms.includes(term.id));
  for(const id of q.terms)assert.ok(D.glossary.some(t=>t.id===id)&&html.includes(`href="/glossaire/#${id}"`));
 }
 for(const lab of D.labs)assert.ok(D.questions.filter(q=>Reader.fullDocument(q,D).includes(`href="/${lab.id}/"`)).length>=3);
});
test('titles keep the brand only when it fits and each dossier has its own share image',()=>{
 assert.equal(C.pageTitle('Court'),'Court — The42laws');assert.equal(C.pageTitle('x'.repeat(49)),'x'.repeat(49));
 const images=new Set();
 for(const q of D.questions){const m=M.pageMetadata(D,['question',String(q.id)]),head=M.headMarkup(m,'https://the42laws.fr/',C.escape);
  assert.ok(fs.existsSync('.'+m.image.path));images.add(m.image.path);assert.ok(head.includes(`property="og:image" content="https://the42laws.fr${m.image.path}"`));assert.ok(head.includes('property="og:type" content="article"'));
  assert.ok(Reader.essential(q).includes(`alt="${C.escape(D.seo.questions[q.id].imageAlt)}"`));}
 assert.equal(images.size,42);
 const home=M.headMarkup(M.pageMetadata(D,['accueil']),'https://the42laws.fr/',C.escape);assert.ok(home.includes('brand-share-black-hole.png')&&home.includes('property="og:type" content="website"')&&!home.includes('article:'));
});
test('dossier articles declare the visible credit, real dates and visible sources, never a review or a person',()=>{
 for(const q of D.questions){
  const graph=M.structuredData(M.pageMetadata(D,['question',String(q.id)]),'https://the42laws.fr/')['@graph'],article=graph.find(x=>x['@type']==='Article'),html=Reader.fullDocument(q,D);
  assert.equal(article.author['@id'],'https://the42laws.fr/#organization');assert.ok(graph.some(x=>x['@type']==='Organization'&&x['@id']===article.author['@id']));
  assert.equal(article.creditText,q.learning.author);assert.equal(article.dateModified,q.learning.revised);assert.ok(article.datePublished<=article.dateModified);assert.ok(article.datePublished>='2026-09-12');
  assert.ok(!('reviewedBy' in article));assert.ok(article.citation.length);for(const c of article.citation)if(c.url)assert.ok(html.includes(C.escape(c.url)),`${q.id}: ${c.url}`);
 }
});
test('IndexNow only reports pages whose indexed content changed',async()=>{
 const os=require('node:os'),path=require('node:path'),{changedURLs,signature,INDEXNOW_KEY}=await import('../scripts/indexnow.mjs');assert.match(INDEXNOW_KEY,/^[0-9a-f]{32}$/);
 const page=(title,text,version)=>`<title>${title}</title><meta name="description" content="d"><script src="/a.js?v=${version}"></script><main id="main"><img src="/b.png?v=${version}">${text}</main>`;
 assert.equal(signature(page('a','b','0123456789ab')),signature(page('a','b','ba9876543210')));assert.notEqual(signature(page('a','b','0123456789ab')),signature(page('a','c','0123456789ab')));
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'indexnow-'));
 try{
  const make=(name,entries)=>{const dir=path.join(root,name);for(const [url,html]of Object.entries(entries)){fs.mkdirSync(path.join(dir,url),{recursive:true});fs.writeFileSync(path.join(dir,url,'index.html'),html);}fs.writeFileSync(path.join(dir,'sitemap.xml'),Object.keys(entries).map(u=>`<loc>https://the42laws.fr${u}</loc>`).join(''));return dir;};
  const a='0123456789ab',b='ba9876543210',before=make('before',{'/':page('h','x',a),'/old/':page('o','x',a),'/same/':page('s','x',a)}),after=make('after',{'/':page('h','y',b),'/same/':page('s','x',b),'/new/':page('n','x',b)});
  const {changed,removed}=await changedURLs(before,after);assert.deepEqual(changed,['https://the42laws.fr/','https://the42laws.fr/new/']);assert.deepEqual(removed,['https://the42laws.fr/old/']);
 }finally{fs.rmSync(root,{recursive:true});}
});
test('glossary words come from the subject of a dossier, not from credits or everyday vocabulary',async()=>{
 const {glossaryTerms}=await import('../scripts/build-atlas.mjs');
 const body='<p>Les quarks et un quark. Un boson. Une question élémentaire, vraiment élémentaire.</p>',end='<h2 id="s">Sources vérifiées</h2><p>Synthèse assistée par IA. Relecture par IA.</p>';
 assert.deepEqual(glossaryTerms(D.glossary,body+end,0),['quark']);
 for(const q of D.questions.filter(q=>![14,23,36,39,41].includes(q.id)))assert.ok(!q.terms.includes('intelligence-artificielle'),`Dossier ${q.id}`);
});
