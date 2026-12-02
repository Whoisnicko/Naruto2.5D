// VR14.1: data-driven atlas contracts. All source masters are immutable.
export const DIRECTIONS=Object.freeze(['down','left','right','up']);
export const ROSTER=Object.freeze([
 ['kakashi','Kakashi',32,48,46,2.4,'kakashi-vr131d-master','makeKakashiMasterD',true],
 ['sasuke','Sasuke',48,72,69,2.2,'sasuke-vr132e-master','makeSasukeMasterE',true],
 ['sakura','Sakura',64,96,92,2.2,'sakura-vr133b-master','makeSakuraMasterB',true],
 ['iruka','Iruka',64,96,92,2.4,'iruka-vr134a-master','makeIrukaMaster',true],
 ['shikamaru','Shikamaru',64,96,92,2.2,'shikamaru-vr135a-master','makeShikamaruMaster',true],
 ['tenten','Tenten',64,96,92,2.2,'tenten-vr136a-master','makeTentenMaster',true],
 ['teuchi','Teuchi',64,96,92,2.4,'teuchi-vr137a-master','makeTeuchiMaster',false]
].map(([id,name,w,h,feetY,worldH,module,factory,canRun])=>Object.freeze({id,name,w,h,feetY,worldH,worldW:worldH*w/h,module,factory,canRun})));
export const CLIPS=Object.freeze({
 idle:Object.freeze({start:0,count:1,fps:1}),
 walk:Object.freeze({start:1,count:6,fps:8}),
 run:Object.freeze({start:7,count:6,fps:12})
});
export const COLS=13;
export function frameFor(spec,state,seconds){
 const clip=CLIPS[state==='run'&&!spec.canRun?'walk':state]||CLIPS.idle;
 const t=Number.isFinite(seconds)?Math.max(0,seconds):0;
 return clip.start+Math.floor(t*clip.fps)%clip.count;
}
export function cellFor(spec,col,dir){
 if(!Number.isInteger(col)||col<0||col>=COLS||!Number.isInteger(dir)||dir<0||dir>=4)throw RangeError('Invalid atlas cell');
 return {x:col*spec.w,y:dir*spec.h,w:spec.w,h:spec.h};
}
// Render metadata: independent pixel density and ground anchor.
export function worldBounds(spec){
 const height=spec.worldH*spec.h/(spec.feetY+1);
 return {width:height*spec.w/spec.h,height,footOffset:height*(spec.h-spec.feetY-1)/spec.h};
}
