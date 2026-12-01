// Shared formation in screen-horizontal world X, independent of the aiming direction.
// The approved charge artwork faces right and the assistant faces left; mirror both as a pair.
export const RAS_FORM=Object.freeze({separation:2.05,handHeight:1.22,spawnAge:.18,minHold:.68,sealAge:.18});
export function assistantPosition(p,v,allowed){const side=v.x<-.2?-1:1;return [side,-side].map(side=>({x:p.x+side*RAS_FORM.separation,z:p.z,side})).find(allowed);}
export function makeRasAssistant(at,v){const side=at.side||1;return {...at,id:'ras-assistant',rasAssistant:true,rasSide:side,character:'naruto',hp:1,maxHP:1,dirX:-side,dirZ:0,motion:false,anim:{k:' ',left:1,total:1,rasPose:1,rasAge:0,rasSide:side}};}
export function updateRasAssistant(a,p,v,age){a.dirX=-a.rasSide;a.dirZ=0;a.anim.rasAge=age;a.anim.rasPose=2;}
export function rasChargeSide(v){return v.x<-.2?-1:1;}
export function rasVisualAge(age){return age<RAS_FORM.sealAge?0:age<RAS_FORM.minHold?1:2;}
export function rasOrb(p,v,side,carrying){return carrying?{x:p.x+v.x*.85,y:RAS_FORM.handHeight,z:p.z+v.z*.85}:{x:p.x+(side||rasChargeSide(v))*RAS_FORM.separation*.5,y:RAS_FORM.handHeight,z:p.z};}
export function rasOrbSize(spec,q,age,carrying){return (1.08+.55*Math.max(0,Math.min(1,q)))*(carrying?1:Math.min(1,.50+.50*Math.max(0,age-RAS_FORM.sealAge)/.5));}

export function orbFrame(clock){return ((Math.floor(clock*24)%16)+16)%16;}
export function windFrame(progress){return Math.floor(Math.max(0,Math.min(.999,progress))*16);}
export function windSize(scale,progress){return (3.2+1.6*Math.max(0,Math.min(1,progress)))*Math.max(1,Math.min(1.75,scale||1));}
