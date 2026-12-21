// Generate a temporary soundtrack without altering the project.
const fs=require('node:fs'), path=require('node:path'),os=require('node:os');
const {execFileSync:exec}=require('node:child_process');
const samples=1600; // stereo sample pairs per frame at 48 kHz, 30 fps
const seconds=filename=>Number(exec('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',filename]));
function prepare(root,shots){
  const file=name=>path.join(root,name);
  const mix=file('mix30.wav'),score=file('score30.wav'),effects=file('effects30.wav');
  const end=shots.at(-1).b,src=shots.at(-1).sourceB;
  const fits=(p,n)=>fs.existsSync(p)&&Math.abs(seconds(p)-n/30)<.01;
  if(fits(mix,end))return {file:mix};
  const stems=fits(score,src)&&fits(effects,src);
  if(!stems&&!fs.existsSync(mix))return {};
  if(!stems&&!fits(mix,src))throw Error('Audio must match the source edit or the extended timeline.');
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tourism-audio-'));
  const output=path.join(temp,'mix.wav');
  const cleanup=()=>{fs.rmSync(output,{force:true});fs.rmdirSync(temp)};
  const decode=(p)=>exec('ffmpeg',['-v','error','-i',p,'-ac','2','-ar','48000','-f','f32le','pipe:1'],{maxBuffer:src*samples*8+1048576});
  try{
    const input=decode(stems?effects:mix);
    const pcm=Buffer.alloc(end*samples*8);
    for(const s of shots){
      const start=s.sourceA*samples*8, len=(s.sourceB-s.sourceA)*samples;
      const want=(s.b-s.a)*samples;
      let clip=input.subarray(start,start+len*8);
      // With only a flattened mix, preserve pitch while fitting each shot.
      if(!stems&&want>len){
        let ratio=len/want;const filters=[];
        while(ratio<.5){filters.push('atempo=0.5');ratio*=2}
        filters.push('atempo='+ratio);
        clip=exec('ffmpeg',['-v','error','-f','f32le','-ar','48000','-ac','2','-i','pipe:0','-af',filters.join(','),'-f','f32le','pipe:1'],{input:clip,maxBuffer:want*8+1048576});
      }
      // Fade only where a cut would otherwise introduce a discontinuity.
      const n=Math.min(want,clip.length/8),dst=s.a*samples*8;
      const prev=shots[shots.indexOf(s)-1];
      for(let j=0;j<n;j++){
        const fade=Math.min(1,prev&&prev.b-prev.a>prev.sourceB-prev.sourceA?j/144:1,want>len?(n-1-j)/480:1);
        for(const side of [0,4])pcm.writeFloatLE(clip.readFloatLE(j*8+side)*fade,dst+j*8+side)
      }
    }
    let args=['-v','error','-f','f32le','-ar','48000','-ac','2','-i','pipe:0'];
    if(stems){
      const fade=Math.max(0,end/30-.22);
      args.push('-stream_loop','-1','-i',score,'-filter_complex',
        '[1:a]afade=t=out:st='+fade+':d=0.22[m];[0:a][m]amix=duration=first:normalize=0,alimiter=limit=0.86:level=0:latency=1');
    }else console.warn('Mix only: local tempo adjusted. Supply separate stems for native-speed music.');
    exec('ffmpeg',[...args,'-c:a','pcm_s24le',output],{input:pcm});
    if(!fits(output,end))throw Error('Retimed audio length mismatch');
    return {file:output,cleanup};
  }catch(error){cleanup();throw error}
}
module.exports={prepare};
