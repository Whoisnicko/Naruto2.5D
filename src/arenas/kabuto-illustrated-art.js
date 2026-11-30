import {createKabutoRenewal} from './kabuto-renewal-art.js';
const ASSETS=Object.freeze({floor:'floor.svg',stone:'stone.svg',wood:'wood.svg',tank:'tank.svg',cabinet:'cabinet.svg',chart:'chart.svg'});
const assetRoot=new URL('../../assets/kabuto-vr2/',import.meta.url);
export async function createKabutoIllustrated({THREE,scene}){
 const base=await createKabutoRenewal({THREE,scene}),group=base.group,failures=[...base.failures],textures={};
 const loader=new THREE.TextureLoader();
 await Promise.all(Object.entries(ASSETS).map(async([key,file])=>{try{const tex=await loader.loadAsync(new URL(file,assetRoot).href);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.NearestMipmapLinearFilter;tex.anisotropy=4;textures[key]=tex;}catch{failures.push(file);}}));
 for(const mesh of group.children){if(!mesh.isMesh||!mesh.material||mesh.material.transparent)continue;const m=mesh.material;
  if(mesh.geometry.type==='PlaneGeometry'&&m.map&&textures.floor){m.map=textures.floor;m.color.set('#e4e6d7');m.needsUpdate=true;}
  else if(mesh.isInstancedMesh&&mesh.name==='architecture'&&textures.stone){m.map=textures.stone;m.color.set('#a6b5a7');m.needsUpdate=true;}
  else if(mesh.isInstancedMesh&&mesh.name==='prop'&&m.map&&textures.wood){m.map=textures.wood;m.color.set('#c7b99c');m.needsUpdate=true;}}
 // Illustrated decor stays behind the walkable disk; use fixed camera-matching orientation.
 const props=[{key:'tank',x:-11.9,z:-14.1,w:2.2,h:3.3},{key:'tank',x:11.9,z:-14.1,w:2.2,h:3.3},{key:'cabinet',x:-14.2,z:-10,w:2.7,h:2.4},{key:'cabinet',x:14.2,z:-10,w:2.7,h:2.4},{key:'chart',x:-6.5,z:-15.1,w:2.5,h:2},{key:'chart',x:6.5,z:-15.1,w:2.5,h:2}];
 let added=0;const angle=Math.atan2(120,100),rotation=-Math.atan2(100,120); // plane front toward elevated camera, same pitch as sprite
 for(const p of props){if(!textures[p.key])continue;const mat=new THREE.MeshBasicMaterial({map:textures[p.key],transparent:true,alphaTest:.5,depthWrite:true,side:THREE.DoubleSide});const mesh=new THREE.Mesh(new THREE.PlaneGeometry(p.w,p.h),mat);mesh.rotation.x=rotation;mesh.position.set(p.x,.035+Math.cos(rotation)*p.h/2,p.z+Math.sin(rotation)*p.h/2);mesh.name='vr2-'+p.key;group.add(mesh);added++;}
 return {...base,failures,added:base.added+added,illustrated:added};
}
