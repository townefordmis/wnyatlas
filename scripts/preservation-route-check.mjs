import fs from 'node:fs';
import assert from 'node:assert/strict';
const base=process.env.ATLAS_URL??'http://127.0.0.1:3130';
const rows=[];
for(const [original,expected]of [['/sites','/places'],['/sites/diaz-chemical','/sites/diaz-chemical-holley'],['/research/radiological','/research/radiological-industry-fill']]){
  let url=base+original,chain=[];
  for(let i=0;i<6;i++){
    const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(10000)});
    const location=response.headers.get('location');
    chain.push({url,status:response.status,location});
    if(response.status>=300&&response.status<400&&location){await response.body?.cancel();url=new URL(location,url).href;continue;}
    assert.equal(response.status,200);
    assert.equal(new URL(url).pathname,expected);
    const html=await response.text();
    assert(html.includes(`https://www.wnyatlas.com${expected}`),'Correct canonical destination');
    break;
  }
  assert.equal(chain[0].status,308,'Permanent legacy redirect');
  assert.equal(chain.at(-1).status,200);
  rows.push({original,expected,chain});
}
for(const route of ['/sites/nonexistent-preservation-control','/communities/nonexistent-preservation-control','/discoveries/nonexistent-preservation-control']){
  const response=await fetch(base+route,{signal:AbortSignal.timeout(10000)});
  assert.equal(response.status,404,'Unknown record must not become generic HTTP 200');
  await response.body?.cancel();rows.push({route,status:response.status});
}
fs.mkdirSync('tmp/preservation',{recursive:true});
fs.writeFileSync('tmp/preservation/redirects.json',JSON.stringify(rows,null,2));
console.log('PASS exact legacy redirect chains and unknown-record 404s.');
