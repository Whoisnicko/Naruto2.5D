// Shared visual-only Rasengan assistant; never enters the enemy target list.
export function assistantPosition(p,v,allowed){return [{x:p.x+v.x*.65-v.z*.8,z:p.z+v.z*.65+v.x*.8},{x:p.x+v.x*.65+v.z*.8,z:p.z+v.z*.65-v.x*.8}].find(allowed);}
export function makeRasAssistant(at,v){return {...at,id:'ras-assistant',rasAssistant:true,character:'naruto',hp:1,maxHP:1,dirX:-v.x,dirZ:-v.z,motion:false,anim:{k:' ',left:1,total:1,rasPose:1}};}
export function updateRasAssistant(a,p,v,age){const dx=p.x+v.x*.3-a.x,dz=p.z+v.z*.3-a.z,n=Math.hypot(dx,dz)||1;a.dirX=dx/n;a.dirZ=dz/n;a.anim.rasPose=1+Math.floor(age*8)%2;}
