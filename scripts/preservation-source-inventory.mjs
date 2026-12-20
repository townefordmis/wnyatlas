import fs from 'node:fs';
import path from 'node:path';
import {createRequire,registerHooks} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
const root=path.resolve(process.argv[2]??'.'),output=process.argv[3]??'tmp/preservation/source.json',require=createRequire(import.meta.url),ts=require('typescript');
registerHooks({resolve(specifier,context,next){if(specifier.startsWith('@/')||(/^\.\.?\//.test(specifier)&&context.parentURL?.startsWith('file:'))){const stem=specifier.startsWith('@/')?path.join(root,'src',specifier.slice(2)):fileURLToPath(new URL(specifier,context.parentURL)),file=[stem,stem+'.ts',stem+'.tsx',stem+'.json',path.join(stem,'index.ts')].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile());if(file)return next(pathToFileURL(file).href,context);if(specifier.startsWith('@/'))throw Error('Missing alias '+specifier);}return next(specifier,context);},load(url,context,next){if(url.startsWith('file:')&&url.endsWith('.json'))return {format:'module',shortCircuit:true,source:`export default ${fs.readFileSync(fileURLToPath(url),'utf8')}`};if(url.startsWith('file:')&&url.endsWith('.tsx')){let source=fs.readFileSync(fileURLToPath(url),'utf8');if(url.endsWith('/components/historical-aerial-evidence.tsx'))source+='\nexport const auditHistoricalAerials = histories;\n';return {format:'module',shortCircuit:true,source:ts.transpileModule('import __auditReact from \"react\";\n'+source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.React,jsxFactory:'__auditReact.createElement',jsxFragmentFactory:'__auditReact.Fragment'}}).outputText};}return next(url,context);}});
const sha=value=>createHash('sha256').update(value).digest('hex');
const files=execFileSync('git',['ls-tree','-r','--name-only','HEAD'],{cwd:root,encoding:'utf8'}).trim().split(/\r?\n/);
const modules={},failures=[];
for(const file of files.filter(f=>/^src\/data\/.*\.ts$/.test(f))){try{const exports=require(path.join(root,file));modules[file]=JSON.parse(JSON.stringify(exports,(_key,value)=>typeof value==='function'?undefined:value));}catch(error){failures.push({file,error:error.message});}}
const records=[];
const add=(type,id,value,url)=>records.push({key:`${type}:${id}`,type,id,url,hash:sha(JSON.stringify(value)),value});
for(const site of modules['src/data/featured-sites.ts']?.featuredSites??[])add('place',site.id,site,`/sites/${site.id}`);
for(const community of modules['src/data/communities.ts']?.communities??[])add('community',community.id,community,`/communities/${community.slug}`);
for(const story of modules['src/data/accountability.ts']?.accountabilityStories??[])add('accountability',story.id,story,`/accountability/${story.id}`);
for(const trail of modules['src/data/trails.ts']?.trails??[])add('trail',trail.slug,trail,`/trails/${trail.slug}`);
for(const fact of modules['src/data/atlas-facts.ts']?.atlasFacts??[])add('discovery',fact.id,fact,`/discoveries/${fact.id}`);
for(const update of modules['src/data/research-updates.ts']?.researchUpdates??[])add('update',`${update.date}:${update.title}`,update,update.href);
let aerials=null;const aerialFile=path.join(root,'src/components/historical-aerial-evidence.tsx');if(fs.existsSync(aerialFile))try{const source=fs.readFileSync(aerialFile,'utf8'),tree=ts.createSourceFile(aerialFile,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX),constants=tree.statements.filter(ts.isVariableStatement).map(s=>s.getText(tree)).join('\n'),code=ts.transpileModule(constants,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;aerials=JSON.parse(runInNewContext(code+'\nJSON.stringify(histories)',{URLSearchParams},{timeout:2000}));}catch(error){failures.push({file:'historical-aerial-evidence.tsx',error:error.message});}
const controlled=files.filter(f=>/^(src\/(data|types)\/|public\/|database\/)/.test(f)||/^(pnpm-lock.yaml|next.config.ts)$/.test(f)).map(file=>{const bytes=fs.readFileSync(path.join(root,file));return {file,bytes:bytes.length,sha256:sha(bytes)};});
const manifest={revision:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),root,records,modules,aerials,controlled,failures};fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(manifest,null,2));console.log(JSON.stringify({revision:manifest.revision,records:records.length,types:records.reduce((a,r)=>(a[r.type]=(a[r.type]??0)+1,a),{}),modules:Object.keys(modules).length,controlled:controlled.length,aerialCollections:aerials?Object.keys(aerials).length:null,failures}));
