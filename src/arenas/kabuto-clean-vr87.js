import {prepareRearPolish} from './kabuto-rear-polish.js';
import {VR7} from './kabuto-perspective-data.js';
export function sideFurnitureNodes(detail){
 const positions=VR7.furniture.filter(p=>Math.abs(p.yaw)===90&&['cabinet','monitor'].includes(p.kind));
 const near=(n,p)=>Math.abs(n.position.x-p.x)<.012&&Math.abs(n.position.z-p.z)<.012;
 return detail.children.filter(n=>positions.some(p=>near(n,p)&&(n.name==='vr7-'+p.kind||n.isMesh&&n.renderOrder===1&&Math.abs(n.position.y-.082)<.003)));
}
export async function prepareCleanScene(args){
 const previous=await prepareRearPolish(args),detail=args.arena.group.children.find(n=>n.name==='vr7-fixed-world-art');
 const side=detail?sideFurnitureNodes(detail):[];
 return {...previous,removed:side.length,setMode(isNew,key,polished=true){const chosen=previous.setMode(isNew,key,polished);for(const n of side)n.visible=!isNew;return chosen;}};
}
