import {parse} from 'parse5';
export function publicPage(html){
 const document=parse(html),nodes=[];const attrs=n=>Object.fromEntries((n.attrs??[]).map(a=>[a.name,a.value]));
 function walk(n,parent){n.up=parent;n.attributes=attrs(n);nodes.push(n);for(const c of n.childNodes??[])walk(c,n);n.descendantBlocks=(n.childNodes??[]).some(c=>['p','li','td','th'].includes(c.tagName)||c.descendantBlocks);}walk(document,null);
 const ancestors=n=>{const all=[];for(let p=n;p;p=p.up)all.push(p);return all;};
 const excluded=n=>ancestors(n).some(p=>['nav','footer','script','style','noscript','template','button','select','form'].includes(p.tagName)||/(?:^|\s)(?:discovery-header|archive-home-groups|discovery-hero-copy|page-reading-tools|share-control|atlas-fact|preview-banner|discovery-results)(?:\s|$)/.test(p.attributes?.class??''));
 function text(n){if(['script','style','template'].includes(n.tagName))return '';if(n.nodeName==='#text')return n.value;return (n.childNodes??[]).map(c=>text(c)+(c.tagName==='br'?' ':['p','li','td','th','h1','h2','h3','h4'].includes(c.tagName)?' ':'')).join('').replace(/\s+/g,' ').trim();}
 const inMain=n=>ancestors(n).some(p=>p.tagName==='main');
 const blocks=nodes.filter(n=>inMain(n)&&!excluded(n)&&['p','td','th','h2','h3','h4'].includes(n.tagName));
 // Keep leaf list items too, without repeating their nested paragraphs/tables.
 for(const n of nodes)if(inMain(n)&&!excluded(n)&&['li','figcaption','blockquote'].includes(n.tagName)&&!n.descendantBlocks)blocks.push(n);
 const links=nodes.filter(n=>n.tagName==='a'&&inMain(n)&&!excluded(n)&&n.attributes.href).map(n=>({href:n.attributes.href,label:text(n),section:ancestors(n).find(p=>p.attributes?.id)?.attributes.id??''}));
 const headings=new Map();for(const n of nodes)if(['h2','h3','h4'].includes(n.tagName))for(const p of ancestors(n))if(!headings.has(p))headings.set(p,text(n));
 const citations=new Map();for(const link of links)if(/^https?:/.test(link.href)){if(!citations.has(link.section))citations.set(link.section,new Set());citations.get(link.section).add(link.href);}
 function inlineSources(n){const found=[];function visit(p){if(p.tagName==='a'&&/^https?:/.test(p.attributes.href??''))found.push(p.attributes.href);for(const c of p.childNodes??[])visit(c);}visit(n);return [...new Set(found)];}
 const sections=blocks.filter(n=>text(n)).map(n=>{const parent=ancestors(n).find(p=>p.attributes?.id&&!/^_R_/.test(p.attributes.id));const id=parent?.attributes.id??'';return {id,title:parent?.attributes?.['data-archive-heading']??(id==='main-content'?ancestors(n).find(p=>p.tagName==='main')?.attributes?.['data-archive-heading']:undefined)??headings.get(parent)??'',text:text(n),sources:inlineSources(n)};});
 return {title:text(nodes.find(n=>n.tagName==='h1')??{}),description:nodes.find(n=>n.tagName==='meta'&&n.attributes.name==='description')?.attributes.content??'',sections,links,ids:nodes.map(n=>n.attributes?.id).filter(Boolean)};
}
