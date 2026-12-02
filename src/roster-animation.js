import {ROSTER,CLIPS,COLS,cellFor,frameFor} from './roster-animation-data.js';
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
export function fallbackMaster(spec){
 const c=canvas(spec.w,spec.h*4),g=c.getContext('2d');
 for(let d=0;d<4;d++){const y=d*spec.h;g.fillStyle='#c9a48a';g.fillRect(Math.round(spec.w*.35),y+Math.round(spec.h*.12),Math.round(spec.w*.3),Math.round(spec.h*.24));g.fillStyle='#667c82';g.fillRect(Math.round(spec.w*.27),y+Math.round(spec.h*.36),Math.round(spec.w*.46),Math.round(spec.h*.32));g.fillStyle='#303d51';for(const x of [.30,.54])g.fillRect(Math.round(spec.w*x),y+Math.round(spec.h*.68),Math.round(spec.w*.16),spec.feetY+1-Math.round(spec.h*.68))}
 return c;
}
export function createAtlas(spec,master,{walk=null,run=null,fallback=false}={}){
 if(master.width!==spec.w||master.height!==spec.h*4)throw Error('Invalid master dimensions: '+spec.id);
 const sheet=canvas(spec.w*COLS,spec.h*4),g=sheet.getContext('2d');g.imageSmoothingEnabled=false;
 const supported=new Set(['idle']);
 for(let dir=0;dir<4;dir++)g.drawImage(master,0,dir*spec.h,spec.w,spec.h,0,dir*spec.h,spec.w,spec.h);
 for(const [state,frames] of [['walk',walk],['run',run]]){
  if(!frames||fallback||state==='run'&&!spec.canRun)continue;
  const clip=CLIPS[state];
  if(frames.width!==spec.w*clip.count||frames.height!==spec.h*4)throw Error('Invalid '+state+' atlas');
  g.drawImage(frames,clip.start*spec.w,0);supported.add(state);
 }
 // Empty atlas cells are deliberately not exposed as animation frames.
 return {spec,sheet,supported,fallback};
}
export function resolveState(atlas,state){if(atlas.supported.has(state))return state;if(state==='run'&&atlas.supported.has('walk'))return 'walk';return 'idle'}
export function sampleAtlas(atlas,state,dir,seconds){
 const selected=resolveState(atlas,state),col=frameFor(atlas.spec,selected,seconds);
 return {...cellFor(atlas.spec,col,dir),col,dir,state:selected};
}
export function paintRoster(ctx,atlas,state,dir,seconds){
 const c=sampleAtlas(atlas,state,dir,seconds);ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,atlas.spec.w,atlas.spec.h);ctx.drawImage(atlas.sheet,c.x,c.y,c.w,c.h,0,0,c.w,c.h);return c;
}
export async function loadRoster({onProgress=()=>{},walkFactory=null}={}){
 const results=new Map();let done=0;
 await Promise.all(ROSTER.map(async spec=>{
  let master,failed=false,error=null,walk=null;
  try{const m=await import('./art-review/'+spec.module+'.js');master=m[spec.factory]();if(master.width!==spec.w||master.height!==spec.h*4)throw Error('Invalid dimensions')}
  catch(e){master=fallbackMaster(spec);failed=true;error=String(e)}
  if(!failed&&walkFactory&&spec.id==='kakashi'){try{walk=walkFactory(master,spec)}catch(e){error=String(e)}}
  const atlas=createAtlas(spec,master,{walk,fallback:failed});results.set(spec.id,{...atlas,error});onProgress(++done,ROSTER.length,spec.id);
 }));return results;
}
