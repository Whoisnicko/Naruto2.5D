// VR12.1 locomotion pilot. Original master in column 0, seven walk and seven run frames.
export const MASTER_SPEC=Object.freeze({w:128,h:128,worldW:128*2.2/76,worldH:128*2.2/76,baseY:0});
function placeholder(w,h,key){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(key==='naruto'){for(let i=0;i<4;i++)for(let j=0;j<15;j++){const bx=j*128;x.fillStyle='#e99235';x.fillRect(bx+49,i*128+75,30,52);x.fillStyle='#294d84';x.fillRect(bx+49,i*128+75,30,17);x.fillStyle='#f4cb50';x.fillRect(bx+53,i*128+50,22,25);}}else if(key==='kabuto'){x.fillStyle='#807d9d';for(let i=0;i<4;i++)for(let j=0;j<7;j++)x.fillRect(j*32+9,i*48+9,14,36);}return c;}
export function loadApprovedActors(onReady=()=>{}){
 const result={naruto:null,kabuto:null,special:null,rasVfx:null};const tasks=[];
 for(const [key,file,w,h] of [['naruto','naruto-vr1213-locomotion.png',1920,512],['kabuto','characters/kabuto-b-vr88.png',224,192],['special','naruto-vr112-special.png',1024,640],['rasVfx','rasengan-vr112-vfx.png',2048,256]]){
 tasks.push(new Promise(resolve=>{const img=new Image();const done=(canvas)=>{result[key]=canvas;try{onReady(key,canvas);}finally{resolve();}};const fail=()=>{console.warn('VR12 asset fallback',file);done(placeholder(w,h,key));};img.onload=()=>{if(img.width!==w||img.height!==h){fail();return;}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0);done(c);};img.onerror=fail;img.src=new URL('../assets/'+file+'?v=vr1213',import.meta.url).href;}));}
 result.ready=Promise.all(tasks);return result;
}
export const LOCOMOTION=Object.freeze({idle:{start:0,count:1,fps:1},walk:{start:1,count:7,fps:9},run:{start:8,count:7,fps:14}});
export function approvedFrame(a,clock,kabuto=false){if(kabuto)return {source:'kabuto',col:a.motion?1+Math.floor(clock*9)%6:0};const state=a.anim||a.fallen||a.hit>0||a.guard||a.rasAssistant?'idle':a.motion?(a.sprinting?'run':'walk'):'idle';const seq=LOCOMOTION[state],t=Math.max(0,Number(clock)||0);return {source:'naruto',col:seq.start+Math.floor(t*seq.fps)%seq.count};}
export function approvedDimensions(source){return source==='naruto'?MASTER_SPEC:{w:32,h:48,worldW:1.6,worldH:2.4,baseY:0};}
export function paintApprovedCell(ctx,atlas,choice,dir){const d=approvedDimensions(choice.source);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,d.w,d.h);ctx.drawImage(atlas,choice.col*d.w,dir*d.h,d.w,d.h,0,0,d.w,d.h);return d;}
