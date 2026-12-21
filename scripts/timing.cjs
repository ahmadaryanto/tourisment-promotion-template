// Source a/b stay intact so the original audio and edit remain recoverable.
const fs = require('node:fs');
const path = require('node:path');
const fps = 30;
const splitter = new Intl.Segmenter(undefined, {granularity:'grapheme'});
function lengthOf(value) {
  return Array.from(splitter.segment(String(value ?? '').trim().replace(/\s+/gu,' '))).length;
}
function readingFrames(s) {
  const a=lengthOf(s.title), b=lengthOf(s.sub);
  if (s.minFrames !== undefined && (!Number.isSafeInteger(s.minFrames)||s.minFrames<0))
    throw Error('Invalid minFrames for shot '+s.n);
  // Editorial defaults for short bilingual labels, including a recognition pause.
  const text = Math.ceil(fps*(.18+Math.max(a/19,b/19,(a+b)/30)));
  return Math.max(33, text, s.minFrames??0);
}
function timeline(source,{fixed=false}={}) {
  let cursor=0, original=0;
  if(!Array.isArray(source)||!source.length) throw Error('Expected a nonempty shot list');
  return source.map(s=>{
    if(s.a!==original||!Number.isSafeInteger(s.b)||s.b<=s.a)
      throw Error('Invalid source timeline at shot '+s.n+' (expected start '+original+')');
    const hold=readingFrames(s), frames=s.b-s.a;
    original=s.b;
    const a=cursor;
    cursor+=fixed?frames:Math.max(hold,frames);
    return {...s,a,b:cursor,sourceA:s.a,sourceB:s.b,readingFrames:hold};
  });
}
function load(folder,options) {
  return timeline(JSON.parse(fs.readFileSync(path.join(folder,'shots.json'),'utf8').replace(/^\uFEFF/,'')),options);
}
module.exports={timeline,load,readingFrames,fps};
