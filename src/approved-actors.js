// VR12 model-only preview. One authentic cropped model pose per direction.
export const MASTER_SPEC=Object.freeze({w:128,h:128,worldW:128*2.4/76,worldH:128*2.4/76,baseY:-16*2.4/76});
function placeholder(w,h,key){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(key==='naruto'){for(let i=0;i<4;i++){x.fillStyle='#e99235';x.fillRect(49,i*128+60,30,52);x.fillStyle='#294d84';x.fillRect(49,i*128+60,30,17);x.fillStyle='#f4cb50';x.fillRect(53,i*128+35,22,25);}}else if(key==='kabuto'){x.fillStyle='#807d9d';for(let i=0;i<4;i++)for(let j=0;j<7;j++)x.fillRect(j*32+9,i*48+9,14,36);}return c;}
export function loadApprovedActors(onReady=()=>{}){
 const result={naruto:null,kabuto:null,special:null,rasVfx:null};const tasks=[];
 for(const [key,file,w,h] of [['naruto','naruto-vr120-master.png',128,512],['kabuto','characters/kabuto-b-vr88.png',224,192],['special','naruto-vr112-special.png',1024,640],['rasVfx','rasengan-vr112-vfx.png',2048,256]]){
 tasks.push(new Promise(resolve=>{const img=new Image();const done=(canvas)=>{result[key]=canvas;try{onReady(key,canvas);}finally{resolve();}};const fail=()=>{console.warn('VR12 asset fallback',file);done(placeholder(w,h,key));};img.onload=()=>{if(img.width!==w||img.height!==h){fail();return;}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0);done(c);};img.onerror=fail;img.src=new URL('../assets/'+file+'?v=vr120master',import.meta.url).href;}));}
 result.ready=Promise.all(tasks);return result;
}
export function approvedFrame(a,clock,kabuto=false){if(kabuto)return {source:'kabuto',col:a.motion?1+Math.floor(clock*9)%6:0};return {source:'naruto',col:0};}
export function approvedDimensions(source){return source==='naruto'?MASTER_SPEC:{w:32,h:48,worldW:1.6,worldH:2.4,baseY:0};}
export function paintApprovedCell(ctx,atlas,choice,dir){const d=approvedDimensions(choice.source);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,d.w,d.h);ctx.drawImage(atlas,choice.col*d.w,dir*d.h,d.w,d.h,0,0,d.w,d.h);return d;}
