const test=require('node:test'),assert=require('node:assert/strict');
const {timeline,load,readingFrames}=require('./timing.cjs');
const path=require('node:path'),{execFileSync}=require('node:child_process');
const project=path.join(__dirname,'../assets/sumatra');
test('short shots extend and later starts shift without shortening long holds',()=>{
 const raw=[{a:0,b:6,title:'Air'},{a:6,b:76,title:'Bali'}];
 const result=timeline(raw);
 assert.deepEqual(result.map(x=>[x.a,x.b]),[[0,33],[33,103]]);
 assert.equal(raw[0].b,6);
 assert.equal(timeline(result).at(-1).b,103);
 assert.equal(timeline(raw,{fixed:true}).at(-1).b,76);
});
test('both lines, custom minimum and Unicode count',()=>{
 const line='A long regional name with many words';
 assert.ok(readingFrames({title:line,sub:line})>readingFrames({title:line}));
 assert.equal(readingFrames({sub:line}),readingFrames({title:line}));
 assert.equal(readingFrames({title:'a\u0301'.repeat(30)}),readingFrames({title:'á'.repeat(30)}));
 assert.equal(readingFrames({minFrames:78}),78);
 assert.throws(()=>timeline([{a:1,b:3}]));
});
test('shot ranges and ElevenLabs cue timing use the same edit',()=>{
 for(const fixed of [false,true]){
  const shots=load(project,{fixed});
  assert.equal(shots.length,43);
  assert.equal(shots.at(-1).b,fixed?900:1800);
  for(const [i,s] of shots.entries()){
   assert.equal(s.a,shots[i-1]?.b??0);
   if(!fixed)assert.ok(s.b-s.a>=s.readingFrames);
  }
  const cue=JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'elevenlabs.cjs'),'plan',project,'38',...(fixed?['--fixed']:[])]));
  assert.equal(cue.start,fixed?23.2:53.2);
  assert.equal(cue.start,shots.find(s=>s.n===38).a/30);
 }
});
