// VR12.1 locomotion pilot. Original master in column 0, seven walk and seven run frames.
export const MASTER_SPEC=Object.freeze({w:128,h:128,worldW:128*2.2/76,worldH:128*2.2/76,baseY:0});
function placeholder(w,h,key){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(key==='naruto'){for(let i=0;i<4;i++)for(let j=0;j<15;j++){const bx=j*128;x.fillStyle='#e99235';x.fillRect(bx+49,i*128+75,30,52);x.fillStyle='#294d84';x.fillRect(bx+49,i*128+75,30,17);x.fillStyle='#f4cb50';x.fillRect(bx+53,i*128+50,22,25);}}else if(key==='kabuto'){x.fillStyle='#807d9d';for(let i=0;i<4;i++)for(let j=0;j<7;j++)x.fillRect(j*32+9,i*48+9,14,36);}return c;}
// Assemble both approved PNGs without resampling; a single actor texture in both renderers.
export const NARUTO_COLS=32;
function readActorImage(file,w,h){return new Promise(resolve=>{const img=new Image();img.onload=()=>{if(img.width!==w||img.height!==h){console.warn('VR12 asset dimensions',file);resolve(null);}else resolve(img);};img.onerror=()=>{console.warn('VR12 asset fallback',file);resolve(null);};img.src=new URL('../assets/'+file+'?v=vr12310',import.meta.url).href;});}

// VR12.3.10 — Minimal neck bridge. Original head position is restored.
// Data: [direction row, frame column, head top, jaw x, [dy,dx,palette][]].
// Left-facing coordinates are mirrored for right-facing frames.
// Frame [1,12] already has a continuous neck edge and is left untouched.
// Only the explicitly measured transparent pixels can be changed.
export const SPRINT_NECK_BRIDGES=Object.freeze([
 [1,8,60,50,[[26,3,0],[26,4,1],[27,4,0]]],
 [1,9,61,50,[[26,2,2],[27,2,0]]],
 [1,10,67,48,[[26,2,0],[26,3,1],[27,3,2]]],
 [1,11,62,46,[[26,6,0],[26,7,1],[26,8,2],[27,8,0]]],
 [1,13,64,50,[[26,2,0],[26,3,1],[27,3,2]]],
 [1,14,63,51,[[26,3,0],[26,4,1],[27,4,0]]],
 [2,8,61,47,[[26,4,0],[26,5,1],[26,6,2],[27,6,0]]],
 [2,9,62,50,[[26,3,0],[26,4,1],[27,4,2]]],
 [2,10,67,48,[[26,3,2],[27,3,0]]],
 [2,11,63,48,[[26,4,0],[26,5,1],[26,6,2],[27,6,0]]],
 [2,12,62,50,[[26,3,0],[26,4,1],[27,4,2]]],
 [2,13,63,50,[[26,3,2],[27,3,0]]],
 [2,14,68,50,[[26,5,0],[26,6,1],[26,7,2],[27,7,0]]]
].map(([row,col,top,jaw,points])=>Object.freeze([row,col,top,jaw,Object.freeze(points.map(Object.freeze))])));
export function repairSprintNeck(ctx){
 const image=ctx.getImageData(0,0,1920,512),d=image.data,w=image.width;
 let changed=0;
 for(const [row,col,top,jaw,points] of SPRINT_NECK_BRIDGES){
  const at=(x,y)=>((row*128+top+y)*w+col*128+(row===2?127-jaw-x:jaw+x))*4;
  const face=at(3,25),edge=at(0,25);
  if(d[face+3]!==255||d[edge+3]!==255||d[face]<200||d[edge]>90)continue;
  const skin=Array.from(d.subarray(face,face+4)),outline=Array.from(d.subarray(edge,edge+4));
  const shade=[Math.round(skin[0]*.74),Math.round(skin[1]*.66),Math.round(skin[2]*.62),255];
  const palette=[outline,skin,shade];
  for(const [dy,dx,color] of points){
   const i=at(dx,dy);
   if(d[i+3]!==0)continue;
   d.set(palette[color],i);changed++;
  }
 }
 if(changed)ctx.putImageData(image,0,0);
 return changed;
}

export function loadApprovedActors(onReady=()=>{}){
 const result={naruto:null,throw:null,weapons:null,kabuto:null,special:null,rasVfx:null};const tasks=[];
 const publish=(key,c)=>{result[key]=c;onReady(key,c);};
 tasks.push(Promise.all([readActorImage('naruto-vr1213-locomotion.png',1920,512),readActorImage('art-review/naruto-vr122-combat-candidate.png',768,512),readActorImage('art-review/naruto-vr1223-reactions-candidate.png',640,512),readActorImage('art-review/naruto-vr1232-jutsu-candidate.png',768,512),readActorImage('art-review/naruto-vr1235-throws.png',512,512)]).then(([loc,combat,reactions,jutsu,throws])=>{const c=document.createElement('canvas');c.width=NARUTO_COLS*128;c.height=512;const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(loc||placeholder(1920,512,'naruto'),0,0);if(loc)repairSprintNeck(ctx);if(combat&&loc)ctx.drawImage(combat,1920,0);else for(let row=0;row<4;row++)for(let col=15;col<21;col++)ctx.drawImage(c,0,row*128,128,128,col*128,row*128,128,128);if(reactions&&loc)ctx.drawImage(reactions,2688,0);else for(let row=0;row<4;row++)for(let col=21;col<26;col++)ctx.drawImage(c,(col<23?17:0)*128,row*128,128,128,col*128,row*128,128,128);if(jutsu&&loc)ctx.drawImage(jutsu,3328,0);else for(let row=0;row<4;row++)for(let col=26;col<NARUTO_COLS;col++)ctx.drawImage(c,0,row*128,128,128,col*128,row*128,128,128);publish('naruto',c);const tc=document.createElement('canvas');tc.width=512;tc.height=512;const tx=tc.getContext('2d');tx.imageSmoothingEnabled=false;if(throws&&loc)tx.drawImage(throws,0,0);else for(let row=0;row<4;row++)for(let col=0;col<4;col++)tx.drawImage(c,(col%2?30:16)*128,row*128,128,128,col*128,row*128,128,128);publish('throw',tc);}));
 tasks.push(readActorImage('art-review/naruto-vr1235-weapons.png',864,48).then(img=>{if(img){const c=document.createElement('canvas');c.width=864;c.height=48;c.getContext('2d').drawImage(img,0,0);publish('weapons',c);}}));
 for(const [key,file,w,h] of [['kabuto','characters/kabuto-b-vr88.png',224,192],['special','naruto-vr112-special.png',1024,640],['rasVfx','rasengan-vr112-vfx.png',2048,256]])tasks.push(readActorImage(file,w,h).then(img=>{const c=placeholder(w,h,key);if(img){const ctx=c.getContext('2d');ctx.clearRect(0,0,w,h);ctx.drawImage(img,0,0);}publish(key,c);}));
 result.ready=Promise.all(tasks);return result;
}
export const LOCOMOTION=Object.freeze({idle:{start:0,count:1,fps:1},walk:{start:1,count:7,fps:9},run:{start:8,count:7,fps:14}});
// Columns 15–20 correspond to guard, anticipation, punch, return, kick, recovery.
export const MELEE_ART=Object.freeze({guard:15,windup:16,punch:17,return:18,kick:19,recover:20});
export const REACTION_ART=Object.freeze({finisherReady:21,finisherStrike:22,hurt:23,fallen:24,recover:25});
export function meleeArtFrame(m){const total=Math.max(.001,Number(m.total)||.30),age=Math.max(0,Math.min(total,total-(Number.isFinite(m.left)?m.left:total))),windup=Math.max(.001,Math.min(total,Number(m.windup)||total*.32)),recovery=Math.max(.001,total-windup),kick=m.combo===2&&!m.dashStrike,finish=m.combo===3&&!m.dashStrike;if(age<windup)return age<windup*.28?MELEE_ART.guard:finish?REACTION_ART.finisherReady:kick?MELEE_ART.recover:MELEE_ART.windup;const q=(age-windup)/recovery;if(q<(m.combo===3?.58:.44))return finish?REACTION_ART.finisherStrike:kick?MELEE_ART.kick:MELEE_ART.punch;if(q<.78)return kick?MELEE_ART.recover:MELEE_ART.return;return MELEE_ART.guard;}
export const JUTSU_ART=Object.freeze({sealPrepare:26,sealHold:27,palmUp:28,assistant:29,thrust:30,recover:31});
export function jutsuArtFrame(m){if(!m||m.kyubi)return null;if(m.k==='l'){const total=Math.max(.001,Number(m.total)||.55),age=Math.max(0,total-(Number.isFinite(m.left)?m.left:total)),windup=Math.max(.001,Number(m.windup)||.23);return age<windup*.45?JUTSU_ART.sealPrepare:age<total*.80?JUTSU_ART.sealHold:JUTSU_ART.recover;}if(m.k!==' ')return null;switch(m.rasPose){case 0:return (m.rasAge||0)<.08?JUTSU_ART.sealPrepare:JUTSU_ART.sealHold;case 1:case 2:return JUTSU_ART.palmUp;case 3:return JUTSU_ART.thrust;case 4:case 5:return JUTSU_ART.recover;default:return null;}}
// A paired charge faces horizontally; actual movement/aim remains in the simulation.
export function approvedDirection(a,row,choice){const m=a.anim;return choice?.source==='naruto'&&choice.col===JUTSU_ART.palmUp&&m?.k===' '&&Math.abs(m.rasSide)===1?(m.rasSide<0?1:2):row;}
export const THROW_COLS=4;
export const WEAPON_ART=Object.freeze({kunai:Object.freeze({col:0,size:.92,spin:0}),shuriken:Object.freeze({col:1,size:1.0,spin:24}),fuma:Object.freeze({col:2,size:2.0,spin:5.8,frames:16})});
export const WEAPON_COLS=18;
// Fuma has 16 rasterized phases per quarter turn; its silhouette has fourfold rotational symmetry.
export function weaponArtFrame(spec,time){if(!spec.frames)return spec.col;const phase=Math.floor((Number.isFinite(time)?Math.max(0,time):0)*spec.spin*spec.frames/(Math.PI/2));return spec.col+phase%spec.frames;}
export function throwArtFrame(m){if(!m||m.kyubi||!['k','f'].includes(m.k))return null;const total=Math.max(.001,Number(m.total)||(m.k==='f'?.55:.32)),age=Math.max(0,total-(Number.isFinite(m.left)?m.left:total)),windup=Math.max(.001,Math.min(total,Number(m.windup)||(m.k==='f'?.25:.11))),base=m.k==='f'?2:0;if(age+1e-6<windup)return {source:'throw',col:base};if(age<windup+(total-windup)*.62)return {source:'throw',col:base+1};return {source:'naruto',col:MELEE_ART.return};}
export function approvedFrame(a,clock,kabuto=false){if(kabuto)return {source:'kabuto',col:a.motion?1+Math.floor(clock*9)%6:0};const m=a.anim;if(a.fallen)return {source:'naruto',col:Number.isFinite(a.deathFall)&&a.deathFall<.55?REACTION_ART.hurt:REACTION_ART.fallen};if(a.rasAssistant)return {source:'naruto',col:JUTSU_ART.assistant};const jutsu=jutsuArtFrame(m);if(jutsu!==null)return {source:'naruto',col:jutsu};const thrown=throwArtFrame(m);if(thrown)return thrown;if(m?.k==='j'&&!m.kyubi)return {source:'naruto',col:meleeArtFrame(m)};if(!m&&(a.hit>0||a.flash>0))return {source:'naruto',col:REACTION_ART.hurt};if(!m&&a.visualRecover>0&&!a.motion&&!a.guarding&&!a.guard&&!a.charging)return {source:'naruto',col:REACTION_ART.recover};if(!m&&(a.guarding||a.guard))return {source:'naruto',col:MELEE_ART.guard};const state=m||a.hit>0?'idle':a.motion?(a.sprinting?'run':'walk'):'idle';const seq=LOCOMOTION[state],t=Math.max(0,Number(clock)||0);return {source:'naruto',col:seq.start+Math.floor(t*seq.fps)%seq.count};}
export const MELEE_SCALE=.95;
const MELEE_SPEC=Object.freeze({...MASTER_SPEC,worldW:MASTER_SPEC.worldW*MELEE_SCALE,worldH:MASTER_SPEC.worldH*MELEE_SCALE});
export function approvedDimensions(source,col=0){return source==='throw'?MELEE_SPEC:source==='naruto'?(col>=15&&col<NARUTO_COLS?MELEE_SPEC:MASTER_SPEC):{w:32,h:48,worldW:1.6,worldH:2.4,baseY:0};}
export function paintApprovedCell(ctx,atlas,choice,dir){const d=approvedDimensions(choice.source);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,d.w,d.h);ctx.drawImage(atlas,choice.col*d.w,dir*d.h,d.w,d.h,0,0,d.w,d.h);return d;}
