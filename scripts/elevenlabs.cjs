#!/usr/bin/env node
// Local by default. Only the explicit generate command makes a network request.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const [mode, project, id, ...args] = process.argv.slice(2).filter(a=>a!=='--fixed');
const prompts = {
  coffeePour: 'Hot coffee streaming into a glass, bubbly close pour, delicate clink.',
  curryPour: 'Thick broth sloshes from a metal ladle into a ceramic bowl.',
  waterfall: 'Powerful waterfall plunging into a rocky pool, steady roar and fine spray.',
  wave: 'A breaking ocean wave, sudden impact followed by hissing foam.',
  sunset: 'Gentle coastal surf slowly receding on sand at dusk.',
  moonrise: 'Quiet lakeside ripples with soft distant crickets at night.'
};
function check(ok, msg) { if (!ok) throw Error(msg); }
function fresh(file) {
  check(file && !fs.existsSync(file), 'Choose a new output path.');
  fs.mkdirSync(path.dirname(path.resolve(file)), {recursive:true});
}
function duration(file) {
  return Number(execFileSync('ffprobe', ['-v','error','-show_entries','format=duration','-of','csv=p=0',file]));
}
async function main() {
  check(project && id, 'Use plan PROJECT SHOT, generate PROJECT SHOT NEW.mp3 --spend-credits, or mix PROJECT SHOT CUE VIDEO NEW.mp4');
  const shots=require('./timing.cjs').load(project,{fixed:process.argv.includes('--fixed')});
  const shot = shots.find(s=>s.n===Number(id));
  check(shot && Number.isInteger(shot.a) && shot.b>shot.a,'Invalid shot ID or timing.');
  const start=shot.a/30, length=(shot.b-shot.a)/30;
  const seconds=Math.min(30,Math.max(.5,Math.ceil(length*100)/100));
  const text=process.env.SFX_PROMPT || prompts[shot.motion];
  console.log(JSON.stringify({shot:shot.title, start, length, seconds, prompt:text || 'Set SFX_PROMPT for this shot.'},null,2));
  if(mode==='plan')return;
  if(mode==='generate'){
    const [out,flag]=args;
    check(flag==='--spend-credits' && text && process.env.ELEVENLABS_API_KEY,'Need a prompt, ELEVENLABS_API_KEY and --spend-credits.');
    check(out?.endsWith('.mp3'),'Choose a new .mp3 filename.');
    fresh(out);
    const response=await fetch('https://api.elevenlabs.io/v1/sound-generation',{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(90000),
      headers:{'Content-Type':'application/json','xi-api-key':process.env.ELEVENLABS_API_KEY},
      body:JSON.stringify({text:text+' Isolated sound effect, no music or narration.',duration_seconds:seconds,model_id:'eleven_text_to_sound_v2'})
    });
    check(response.ok && response.headers.get('content-type')?.startsWith('audio/'),'Generation failed. HTTP '+response.status+'. Check account usage before retrying.');
    fs.writeFileSync(out,Buffer.from(await response.arrayBuffer()),{flag:'wx'});
    return;
  }
  check(mode==='mix' && args.length===3,'Expected mix PROJECT SHOT CUE VIDEO NEW.mp4');
  const [cue,film,out]=args;
  check(out.endsWith('.mp4'),'Choose a new .mp4 filename.');
  check(Math.abs(duration(film)-shots.at(-1).b/30)<.05,'Use the full film matching this timeline.');
  const d=Math.min(length,duration(cue)),fade=Math.min(.12,d/3);
  check(d>0,'Empty cue.');
  fresh(out);
  const filter='[1:a:0]aresample=48000,atrim=duration='+d+',asetpts=PTS-STARTPTS,volume=-9dB,afade=t=in:d=0.008,afade=t=out:st='+(d-fade)+':d='+fade+',adelay='+shot.a*1600+'S:all=1[cue];'+
    '[0:a:0][cue]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.88:level=0:latency=1[mix]';
  execFileSync('ffmpeg',['-n','-v','error','-i',film,'-i',cue,'-filter_complex',filter,'-map','0:v:0','-map','[mix]','-c:v','copy','-c:a','aac','-b:a','320k','-movflags','+faststart',out],{stdio:'inherit'});
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
