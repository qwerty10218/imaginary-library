import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const script=fileURLToPath(new URL('../scripts/check-release.mjs',import.meta.url));
const openings=['我穿越了。','退朝後，我一溜煙鑽進了御花園。','當晚，暢音閣。'];

async function fixture(t,{count=3,status='serializing',unpublished=false,badOpening=false,missingCover=false}={}) {
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'imaginary-release-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const source=path.join(root,'content/works/zhen-du-chuanyue');
  const cover='assets/covers/test.webp';
  await fs.mkdir(path.join(source,'chapters'),{recursive:true});
  await fs.mkdir(path.join(root,'dist/assets/covers'),{recursive:true});
  const chapters=[];
  for(let index=0;index<count;index++) {
    const id=String(index+1).padStart(3,'0');
    chapters.push({id,published:!(unpublished && index===1)});
    const opening=badOpening && index===1?'錯誤開頭。':openings[index]||'新增章節。';
    await fs.writeFile(path.join(source,'chapters',`${id}.md`),`# 測試章節\n\n${opening}${'測試文字'.repeat(150)}`);
  }
  await fs.writeFile(path.join(source,'metadata.json'),JSON.stringify({cover,status,chapters}));
  if(!missingCover) await fs.writeFile(path.join(root,'dist',cover),'fixture');
  const result=spawnSync(process.execPath,[script],{cwd:root,encoding:'utf8'});
  assert.ifError(result.error);
  return result;
}

test('release gate accepts original three chapters',async t=>{
  assert.equal((await fixture(t)).status,0);
});
test('release gate accepts future fourth and subsequent chapters',async t=>{
  for(const count of [4,10]) assert.equal((await fixture(t,{count})).status,0);
});
test('release gate accepts completed works',async t=>{
  assert.equal((await fixture(t,{count:4,status:'complete'})).status,0);
});
test('release gate still rejects incomplete launch baseline',async t=>{
  const result=await fixture(t,{count:2});
  assert.notEqual(result.status,0);assert.match(result.stderr,/正式發布需要封面及前三章/);
});
test('release gate still rejects unpublished original chapter',async t=>{
  const result=await fixture(t,{unpublished:true});
  assert.notEqual(result.status,0);assert.match(result.stderr,/尚未標記發布/);
});
test('release gate still rejects changed original opening',async t=>{
  const result=await fixture(t,{badOpening:true});
  assert.notEqual(result.status,0);assert.match(result.stderr,/全文或開頭未通過發布檢查/);
});
test('release gate still rejects missing deployed cover',async t=>{
  const result=await fixture(t,{missingCover:true});
  assert.notEqual(result.status,0);assert.match(result.stderr,/ENOENT/);
});
