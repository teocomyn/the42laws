import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
// IndexNow (indexnow.org) : signale à Bing et aux moteurs participants les pages dont le contenu a changé.
// Google n’utilise pas ce protocole. La clé est publique : build-public la sert à la racine du site comme preuve
// de propriété. Usage dans .github/workflows/quality.yml, après publication :
//   node scripts/indexnow.mjs <build précédent> <build courant> [--dry-run]
export const INDEXNOW_KEY='25ed4c40acc0216da02c4f64509d9a51';
const ENDPOINT='https://api.indexnow.org/indexnow';
const locations=xml=>[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replaceAll('&amp;','&'));
// Ce qu’un moteur indexe : titre, description et contenu principal. Les empreintes d’assets (?v=) sont ignorées,
// pour qu’un changement de style ou de script ne fasse pas signaler tout le site.
export function signature(html){
 const pick=re=>html.match(re)?.[1]||'';
 return [pick(/<title>([\s\S]*?)<\/title>/),pick(/<meta name="description" content="([^"]*)"/),pick(/<main[^>]*>([\s\S]*?)<\/main>/).replace(/\?v=[0-9a-f]{12}/g,'')].join('\n');
}
async function pages(directory){
 const urls=locations(await readFile(resolve(directory,'sitemap.xml'),'utf8'));
 return new Map(await Promise.all(urls.map(async url=>[url,signature(await readFile(resolve(directory,'.'+decodeURIComponent(new URL(url).pathname),'index.html'),'utf8'))])));
}
export async function changedURLs(previous,current){
 const [before,after]=await Promise.all([pages(previous),pages(current)]);
 return {changed:[...after].filter(([url,text])=>before.get(url)!==text).map(([url])=>url),removed:[...before.keys()].filter(url=>!after.has(url)),after};
}
const wait=ms=>new Promise(done=>setTimeout(done,ms));
// Vercel publie pendant que ce script tourne : attendre que la clé et chaque page modifiée soient réellement en ligne.
// Au-delà du délai, les pages déjà en ligne sont signalées et les autres font échouer la tâche.
async function waitForDeployment(origin,urls,after,minutes=12){
 const live=async url=>{try{const response=await fetch(url,{headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(20000)});return response.ok?await response.text():'';}catch{return '';}};
 const pending=new Set(urls),deadline=Date.now()+minutes*60000;let key=false;
 while(true){
  key=key||(await live(new URL(INDEXNOW_KEY+'.txt',origin).href)).trim()===INDEXNOW_KEY;
  const last=Date.now()>deadline;
  for(const url of [...pending])if(signature(await live(url))===after.get(url))pending.delete(url);else if(!last)break;
  if(key&&(last||!pending.size))return [...pending];
  if(last)throw Error(`IndexNow key not visible after ${minutes} minutes.`);
  await wait(15000);
 }
}
async function submit(host,urlList){
 for(let attempt=1;;attempt++){
  const response=await fetch(ENDPOINT,{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify({host,key:INDEXNOW_KEY,urlList}),signal:AbortSignal.timeout(30000)});
  // 200 : reçu ; 202 : reçu, vérification de la clé en cours.
  if(response.status===200||response.status===202)return response.status;
  if(attempt===3||![429,500,502,503,504].includes(response.status))throw Error(`IndexNow refused the submission: ${response.status} ${(await response.text()).slice(0,300)}`);
  await wait(attempt*20000);
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [previous,current]=process.argv.slice(2).filter(a=>!a.startsWith('--'));
 if(!previous||!current)throw Error('Usage: node scripts/indexnow.mjs <previous build> <current build> [--dry-run]');
 const {changed,removed,after}=await changedURLs(resolve(previous),resolve(current)),urls=[...changed,...removed];
 console.log(`${changed.length} changed and ${removed.length} removed pages.${urls.length?'\n'+urls.join('\n'):' Nothing to submit.'}`);
 if(urls.length&&!process.argv.includes('--dry-run')){
  const origin=new URL([...after.keys()][0]).origin;
  const late=await waitForDeployment(origin,changed,after),ready=urls.filter(url=>!late.includes(url));
  if(ready.length)console.log(`IndexNow answered ${await submit(new URL(origin).host,ready)} for ${ready.length} URLs.`);
  if(late.length){console.error('Not live yet, not submitted:\n'+late.join('\n'));process.exitCode=1;}
 }
}
