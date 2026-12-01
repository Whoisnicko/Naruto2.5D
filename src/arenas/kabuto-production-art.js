import {createKabutoOutpost} from './kabuto-outpost-scene.js';
import {KIT} from './kabuto-kit-vr4.js';
const root=new URL('../../assets/kabuto-vr4/',import.meta.url);
export function outsideCombat(p,r=12){return Math.hypot(p.x,p.z)-Math.max(p.w,p.h)/2>=r;}
export async function createKabutoProductionArt({THREE,scene}){
 const base=await createKabutoOutpost({THREE,scene}),group=base.group,failures=[...base.failures],textures={},loader=new THREE.TextureLoader();
 await Promise.all(Object.entries(KIT.assets).map(async([key,s])=>{try{const t=await loader.loadAsync(new URL(s.file,root).href);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;textures[key]=t;}catch{failures.push(s.file);}}));
 const completeProps=KIT.layout.filter(p=>KIT.assets[p.key].kind==='prop').every(p=>textures[p.key]);
 // Keep foundation, walls, fixtures and gameplay dimensions. Hide old furniture only if replacements loaded.
 for(const mesh of group.children){if(!mesh.isMesh||!mesh.material||mesh.material.transparent)continue;
 const m=mesh.material;if(mesh.geometry.type==='PlaneGeometry'&&m.map&&textures.floor){m.map=textures.floor;m.color.set('#e0e0d2');m.needsUpdate=true;}
 else if(mesh.isInstancedMesh&&mesh.name==='architecture'&&textures.wall){m.map=textures.wall;m.color.set('#b0baab');m.needsUpdate=true;}
 else if(mesh.isInstancedMesh&&mesh.name==='prop'&&completeProps)mesh.visible=false;
 }
 let added=0;const tilt=-Math.atan2(100,120),upY=Math.cos(tilt),upZ=Math.sin(tilt);
 const mats=new Map();
 for(const p of KIT.layout){if(!outsideCombat(p)||!textures[p.key])continue;const ground=KIT.assets[p.key].kind==='decal';if(!ground&&!completeProps)continue;
 if(!mats.has(p.key))mats.set(p.key,new THREE.MeshBasicMaterial({map:textures[p.key],transparent:true,alphaTest:.5,depthWrite:true,side:THREE.DoubleSide}));
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(p.w,p.h),mats.get(p.key));mesh.name='vr4-'+p.key;
 mesh.rotation.x=ground?-Math.PI/2:tilt;mesh.position.set(p.x,ground?.026:.05+upY*p.h/2,ground?p.z:p.z+upZ*p.h/2);group.add(mesh);added++;
 }
 return {...base,failures,illustrated:added,completeProps};
}
