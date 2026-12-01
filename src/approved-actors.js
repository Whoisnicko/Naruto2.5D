// VR12.1 locomotion pilot. Original master in column 0, seven walk and seven run frames.
export const MASTER_SPEC=Object.freeze({w:128,h:128,worldW:128*2.2/76,worldH:128*2.2/76,baseY:0});
function placeholder(w,h,key){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(key==='naruto'){for(let i=0;i<4;i++)for(let j=0;j<15;j++){const bx=j*128;x.fillStyle='#e99235';x.fillRect(bx+49,i*128+75,30,52);x.fillStyle='#294d84';x.fillRect(bx+49,i*128+75,30,17);x.fillStyle='#f4cb50';x.fillRect(bx+53,i*128+50,22,25);}}else if(key==='kabuto'){x.fillStyle='#807d9d';for(let i=0;i<4;i++)for(let j=0;j<7;j++)x.fillRect(j*32+9,i*48+9,14,36);}return c;}
// Assemble both approved PNGs without resampling; a single actor texture in both renderers.
export const NARUTO_COLS=21;
function readActorImage(file,w,h){return new Promise(resolve=>{const img=new Image();img.onload=()=>{if(img.width!==w||img.height!==h){console.warn('VR12 asset dimensions',file);resolve(null);}else resolve(img);};img.onerror=()=>{console.warn('VR12 asset fallback',file);resolve(null);};img.src=new URL('../assets/'+file+'?v=vr1222',import.meta.url).href;});}
export function loadApprovedActors(onReady=()=>{}){
 const result={naruto:null,kabuto:null,special:null,rasVfx:null};const tasks=[];
 const publish=(key,c)=>{result[key]=c;onReady(key,c);};
 tasks.push(Promise.all([readActorImage('naruto-vr1213-locomotion.png',1920,512),readActorImage('art-review/naruto-vr122-combat-candidate.png',768,512)]).then(([loc,combat])=>{const c=document.createElement('canvas');c.width=NARUTO_COLS*128;c.height=512;const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(loc||placeholder(1920,512,'naruto'),0,0);if(combat&&loc)ctx.drawImage(combat,1920,0);else for(let row=0;row<4;row++)for(let col=15;col<NARUTO_COLS;col++)ctx.drawImage(c,0,row*128,128,128,col*128,row*128,128,128);publish('naruto',c);}));
 for(const [key,file,w,h] of [['kabuto','characters/kabuto-b-vr88.png',224,192],['special','naruto-vr112-special.png',1024,640],['rasVfx','rasengan-vr112-vfx.png',2048,256]])tasks.push(readActorImage(file,w,h).then(img=>{const c=placeholder(w,h,key);if(img){const ctx=c.getContext('2d');ctx.clearRect(0,0,w,h);ctx.drawImage(img,0,0);}publish(key,c);}));
 result.ready=Promise.all(tasks);return result;
}
export const LOCOMOTION=Object.freeze({idle:{start:0,count:1,fps:1},walk:{start:1,count:7,fps:9},run:{start:8,count:7,fps:14}});
// Columns 15–20 correspond to guard, anticipation, punch, return, kick, recovery.
export const MELEE_ART=Object.freeze({guard:15,windup:16,punch:17,return:18,kick:19,recover:20});
export function meleeArtFrame(m){const total=Math.max(.001,Number(m.total)||.30),age=Math.max(0,Math.min(total,total-(Number.isFinite(m.left)?m.left:total))),windup=Math.max(.001,Math.min(total,Number(m.windup)||total*.32)),recovery=Math.max(.001,total-windup),kick=m.combo===2&&!m.dashStrike;if(age<windup)return age<windup*.28?MELEE_ART.guard:kick?MELEE_ART.recover:MELEE_ART.windup;const q=(age-windup)/recovery;if(q<(m.combo===3?.58:.44))return kick?MELEE_ART.kick:MELEE_ART.punch;if(q<.78)return kick?MELEE_ART.recover:MELEE_ART.return;return MELEE_ART.guard;}
export function approvedFrame(a,clock,kabuto=false){if(kabuto)return {source:'kabuto',col:a.motion?1+Math.floor(clock*9)%6:0};const m=a.anim;if(a.fallen||a.rasAssistant)return {source:'naruto',col:0};if(m?.k==='j'&&!m.kyubi)return {source:'naruto',col:meleeArtFrame(m)};if(!m&&(a.guarding||a.guard))return {source:'naruto',col:MELEE_ART.guard};const state=m||a.hit>0?'idle':a.motion?(a.sprinting?'run':'walk'):'idle';const seq=LOCOMOTION[state],t=Math.max(0,Number(clock)||0);return {source:'naruto',col:seq.start+Math.floor(t*seq.fps)%seq.count};}
export const MELEE_SCALE=.95;
const MELEE_SPEC=Object.freeze({...MASTER_SPEC,worldW:MASTER_SPEC.worldW*MELEE_SCALE,worldH:MASTER_SPEC.worldH*MELEE_SCALE});
export function approvedDimensions(source,col=0){return source==='naruto'?(col>=15&&col<NARUTO_COLS?MELEE_SPEC:MASTER_SPEC):{w:32,h:48,worldW:1.6,worldH:2.4,baseY:0};}
export function paintApprovedCell(ctx,atlas,choice,dir){const d=approvedDimensions(choice.source);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,d.w,d.h);ctx.drawImage(atlas,choice.col*d.w,dir*d.h,d.w,d.h,0,0,d.w,d.h);return d;}
