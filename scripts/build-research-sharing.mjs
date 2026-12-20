// Read existing public metadata; add only companion previews and canonical sharing controls.
import fs from'node:fs';import path from'node:path';import{createRequire}from'node:module';const require=createRequire(import.meta.url),ts=require('typescript');const entries=[];
function visit(dir){for(const file of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,file.name);if(file.isDirectory())visit(p);else if(file.name==='page.tsx'){
 let source=fs.readFileSync(p,'utf8');const already=source.includes('socialMetadata(');
 const tree=ts.createSourceFile(p,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);let metadata;for(const statement of tree.statements)if(ts.isVariableStatement(statement))for(const d of statement.declarationList.declarations)if(d.name.getText(tree)==='metadata'&&d.initializer&&ts.isObjectLiteralExpression(d.initializer))metadata=d.initializer;
 if(!metadata){if(source.includes('permanentRedirect('))continue;throw Error('Review metadata manually: '+p);}const values={};for(const prop of metadata.properties)if(ts.isPropertyAssignment(prop)&&ts.isStringLiteralLike(prop.initializer))values[prop.name.getText(tree)]=prop.initializer.text;
 if(!values.title||!values.description)throw Error('Missing literal public metadata: '+p);
 const route='/'+path.relative('src/app',path.dirname(p)).replaceAll('\\','/'),id=route.slice('/research/'.length).replaceAll('/','--');entries.push({id,path:route,title:values.title,description:values.description});
 if(!already){const insertion=metadata.getStart(tree)+1;source=source.slice(0,insertion)+`\n  ...socialMetadata(${JSON.stringify(values.title)}, ${JSON.stringify(values.description)}, ${JSON.stringify(route)}, ${JSON.stringify('/social/research/'+id)}),`+source.slice(insertion);source='import { socialMetadata } from "@/lib/social-metadata";\n'+source;fs.writeFileSync(p,source);}
}}}
visit('src/app/research');entries.sort((a,b)=>a.path.localeCompare(b.path));fs.writeFileSync('src/data/research-social-catalog.json',JSON.stringify(entries,null,2)+'\n');console.log('Added social previews to',entries.length,'existing research articles.');
