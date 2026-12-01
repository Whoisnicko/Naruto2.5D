// Original approved VR10 locomotion and combat; separate special atlas remains unchanged.
export function loadApprovedActors(onReady=()=>{}){
 const result={naruto:null,kabuto:null,special:null};const pending=[];
 for(const [key,file,w,h] of [['naruto','characters/naruto-b-combat-vr10.png',1056,192],['kabuto','characters/kabuto-b-vr88.png',224,192],['special','naruto-vr102-atlas.png',1024,640]]){
 const img=new Image();let settle;pending.push(new Promise(resolve=>{settle=resolve;}));img.onload=()=>{try{if(img.width!==w||img.height!==h)throw Error('Invalid atlas dimensions: '+file);const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
 if(key==='naruto'){for(let row=0;row<4;row++)for(let col=7;col<15;col++){const p=ctx.getImageData(col*32,row*48,32,48),d=p.data,seen=new Uint8Array(1536),groups=[];for(let i=0;i<1536;i++){if(seen[i]||d[i*4+3]<24)continue;const q=[i];seen[i]=1;for(let j=0;j<q.length;j++){const k=q[j],x=k%32,y=k/32|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy,n=yy*32+xx;if(xx<0||xx>=32||yy<0||yy>=48||seen[n]||d[n*4+3]<24)continue;seen[n]=1;q.push(n);}}groups.push(q);}groups.sort((a,b)=>b.length-a.length);for(const group of groups.slice(1))if(group.length<=12||group.every(i=>i%32<2||i%32>29))for(const i of group)d[i*4+3]=0;ctx.putImageData(p,col*32,row*48);}}
 if(key==='special'){for(let n=132;n<142;n++){const x=(n%16)*64,y=Math.floor(n/16)*64,p=ctx.getImageData(x,y,64,64),d=p.data,seen=new Uint8Array(4096),groups=[];for(let i=0;i<4096;i++){if(seen[i]||d[i*4+3]<24)continue;const q=[i];seen[i]=1;for(let j=0;j<q.length;j++){const k=q[j],xx=k%64,yy=k>>6;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=xx+dx,ny=yy+dy,v=ny*64+nx;if(nx<0||nx>=64||ny<0||ny>=64||seen[v]||d[v*4+3]<24)continue;seen[v]=1;q.push(v);}}groups.push(q);}groups.sort((a,b)=>b.length-a.length);for(const q of groups.slice(1))if(q.length<=20||q.every(i=>i%64<3||i%64>60))for(const i of q)d[i*4+3]=0;ctx.putImageData(p,x,y);}}
 result[key]=c;onReady(key,c);}catch(e){console.warn(e);}finally{settle();}};img.onerror=()=>{console.warn('VR108 missing '+file);settle();};img.src=new URL('../assets/'+file+'?v=vr109',import.meta.url).href;}result.ready=Promise.all(pending);return result;
}
export function approvedFrame(a,clock,kabuto=false){
 const m=a.anim,q=m?Math.max(0,Math.min(.999,1-m.left/Math.max(.001,m.total))):0;
 if(kabuto)return {source:'kabuto',col:a.motion?1+Math.floor(clock*9)%6:0};
 if(a.rasAssistant)return {source:'special',col:139+Math.floor(clock*9)%3};
 if(m?.k==='l')return {source:'special',col:132+Math.floor(q*4)};
 if(Number.isInteger(m?.rasPose)){if(m.rasPose<=2)return {source:'special',col:m.rasPose===0?133:136+Math.floor(clock*9)%3};if(m.rasPose===3)return {source:'naruto',col:7+Math.floor(clock*14)%8};return {source:'naruto',col:27+Math.floor(q*6)};}
 if(m?.k==='j'){const i=Math.max(0,Math.min(2,(m.combo||1)-1)),age=Math.max(0,m.total-m.left),windup=m.windup||[.095,.10,.14][i],u=Math.max(0,Math.min(.999,(age-windup)/Math.max(.001,m.total-windup))),hold=[.29,.27,.33][i],follow=[.60,.62,.68][i],f=age<windup?(age/windup<.23?0:1):u<hold?2:u<follow?3:u<.88?4:5;return {source:'naruto',col:15+i*6+f};}
 if(m)return {source:'naruto',col:m.k==='k'?15+Math.floor(q*6):0};
 return {source:'naruto',col:a.motion?(a.sprinting?7+Math.floor(clock*14)%8:1+Math.floor(clock*12)%6):0};
}

export function approvedDimensions(source){return source==='special'?{w:64,h:64,worldW:2.74,worldH:2.74,baseY:-.3425}:{w:32,h:48,worldW:1.6,worldH:2.4,baseY:0};}

export function paintApprovedCell(ctx,atlas,choice,dir){const d=approvedDimensions(choice.source),special=choice.source==='special';ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,d.w,d.h);ctx.drawImage(atlas,(special?choice.col%16:choice.col)*d.w,(special?Math.floor(choice.col/16):dir)*d.h,d.w,d.h,0,0,d.w,d.h);return d;}
