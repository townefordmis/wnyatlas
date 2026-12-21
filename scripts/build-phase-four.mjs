import fs from'node:fs';import{spawn,spawnSync}from'node:child_process';import{createRequire}from'node:module';
const require=createRequire(import.meta.url),next=require.resolve('next/dist/bin/next');
fs.mkdirSync('src/data/generated',{recursive:true});
if(!fs.existsSync('src/data/generated/archive-index.json'))fs.writeFileSync('src/data/generated/archive-index.json',JSON.stringify({version:'building',inputHash:'building',generatedAt:'',records:[],coverage:{pages:0,sourceReferences:0,localDocuments:0,warnings:[]}}));
if(!fs.existsSync('src/data/generated/archive-version.ts'))fs.writeFileSync('src/data/generated/archive-version.ts','export const archiveVersion="building";\n');
function build(){const r=spawnSync(process.execPath,[next,'build','--webpack'],{stdio:'inherit',windowsHide:true,env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});if(r.status!==0)process.exit(r.status??1);}
console.log('Build content pages before extracting their public search text.');build();
fs.mkdirSync('tmp/phase-four',{recursive:true});const log=fs.openSync('tmp/phase-four/index-server.log','a');
const server=spawn(process.execPath,[next,'start','--hostname','127.0.0.1','-p','3137'],{stdio:['ignore',log,log],windowsHide:true,env:{...process.env,VERCEL_ENV:'preview',NEXT_TELEMETRY_DISABLED:'1'}});
try{let ready=false;for(let i=0;i<100;i++){try{const r=await fetch('http://127.0.0.1:3137/sitemap.xml');if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,300));}if(!ready)throw Error('Content build server did not start');const {generateArchiveIndex}=await import('./generate-archive-index.mjs');await generateArchiveIndex('http://127.0.0.1:3137');}finally{server.kill();fs.closeSync(log);}
console.log('Build pages and the matching generated index together.');build();

if(process.argv.includes("--dev")){const dev=spawn(process.execPath,[next,"dev"],{stdio:"inherit",windowsHide:true,env:process.env});dev.on("exit",code=>process.exit(code??0));}
