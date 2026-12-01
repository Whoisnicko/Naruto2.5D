import {VR8_FLOORS as D} from './kabuto-stone-floor-data.js';
// Attach a real horizontal 3D surface; never stretch a tiny stone crop across a generated slab.
export async function attachApprovedStoneFloor({THREE:T,arena}){
 const failures=[],maps={};const detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art');
 const previous=detail?.children.filter(n=>['vr7-floor-slab-tops','vr7-floor-bevels'].includes(n.name))||[];
 if(!detail||previous.length!==2)return {failures:['VR.7 floor unavailable'],setVariant(){return 'legacy';}};
 await Promise.all(Object.entries(D.variants).map(async ([key,file])=>{try{const map=await new T.TextureLoader().loadAsync(new URL('../../assets/kabuto-vr8/'+file,import.meta.url).href);if(map.image.width!==D.size||map.image.height!==D.size){map.dispose();throw Error('dimensions');}map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.magFilter=T.NearestFilter;map.minFilter=T.NearestMipmapLinearFilter;map.anisotropy=8;map.generateMipmaps=true;maps[key]=map;}catch(e){failures.push(file+': '+e.message);}}));
 const material=new T.MeshBasicMaterial({map:maps[D.default]||maps.b||null,color:'#ffffff'}),mesh=new T.Mesh(new T.PlaneGeometry(D.worldSize,D.worldSize),material);mesh.name='vr8-approved-stone-surface';mesh.rotation.x=-Math.PI/2;mesh.position.y=D.worldY;mesh.visible=false;detail.add(mesh);
 let current=null;function setVariant(key){const next=maps[key]?key:'legacy';if(next===current)return current;current=next;mesh.visible=next!=='legacy';for(const p of previous)p.visible=next==='legacy';if(mesh.visible){material.map=maps[next];material.needsUpdate=true;}return current;}
 return {failures,maps,mesh,setVariant};
}
