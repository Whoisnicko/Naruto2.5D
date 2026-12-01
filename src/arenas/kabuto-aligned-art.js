import {APPROVED as D} from './kabuto-aligned-data.js';
import {VR7} from './kabuto-perspective-data.js';
import {prepareFinalComposition} from './kabuto-final-composition.js';
export const REAR_FACE=-16.38, CLEARANCE=.22, OBJECT_PITCH=-Math.PI/9;
export function alignedPose(x,z,h,y=.078,pitch=OBJECT_PITCH){
 const dz=Math.sin(pitch)*h,front=Math.max(z,REAR_FACE+CLEARANCE-Math.min(0,dz));
 return {x,y:y+Math.cos(pitch)*h/2,z:front+dz/2,pitch,baseZ:front,minZ:front+Math.min(0,dz)};
}
export async function prepareAlignedArt({THREE:T,arena}){
 const previous=await prepareFinalComposition({THREE:T,arena}),detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art');
 if(!detail)return previous;
 const added=new T.Group();added.name='vr85-aligned-art';added.visible=false;
 const failures=[...previous.failures],maps={},hidden=new Set(),oldChildren=[...detail.children];let tank=null;
 const near=(n,x,z,tol=.07)=>Math.abs(n.position.x-x)<tol&&Math.abs(n.position.z-z)<tol;
 function apply(m,p){m.rotation.x=p.pitch;m.position.set(p.x,p.y,p.z);}
 try{
 const image=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr84/approved-atlas.png',import.meta.url).href);
 if(image.width!==512||image.height!==512)throw Error('atlas dimensions');
 for(const [key,[x,y,w,h]] of Object.entries(D.regions)){
 if(x+w>image.width||y+h>image.height)throw Error('crop '+key);
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('canvas unavailable');g.imageSmoothingEnabled=false;g.drawImage(image,x,y,w,h,0,0,w,h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;
 maps[key]=new T.MeshBasicMaterial({map:t,alphaTest:.5,depthWrite:true,side:T.DoubleSide});
 }
 function plane(key,x,y,z,w,h,rx=0,rz=0){const m=new T.Mesh(new T.PlaneGeometry(w,h),maps[key]);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.name='vr85-'+key;added.add(m);return m;}
 // The painted art contains its own perspective. Tilt only 20 degrees, then enforce rear-wall clearance.
 const previousTank=oldChildren.find(n=>n.name==='vr7-tank');
 const restore=[];
 for(const m of oldChildren.filter(n=>n.name?.startsWith('vr82-tank-'))){
 const h=m.geometry.parameters.height;restore.push([m,m.position.x,m.position.y,m.position.z,m.rotation.x]);apply(m,alignedPose(previousTank.position.x,previousTank.position.z,h,previousTank.position.y));}
 const wallKeys={bandera_referencia:'banner',tuberia_completa:'pipe',entrada_referencia:'portal'};
 for(const p of D.props){
 const b=D.regions[p.key],w=p.h*b[2]/b[3],obj=p.mode==='object';
 const pos=obj?alignedPose(p.x,p.z,p.h,p.y??.078):{x:p.x,y:(p.y??.078)+p.h/2,z:p.z,pitch:0};
 const m=plane(p.key,pos.x,pos.y,pos.z,w,p.h,pos.pitch);
 if(p.key==='capsula_completa'){tank=m;continue;}
 if(p.replace){for(const n of oldChildren)if(n.name===p.replace&&near(n,p.x,p.z))hidden.add(n);}
 else if(wallKeys[p.key]){
 const original=VR7.wallDecor.filter(q=>q.key===wallKeys[p.key]&&Math.abs(q.x-p.x)<.08&&Math.abs(q.z-p.z)<.09);
 for(const q of original)for(const n of oldChildren)if(n.geometry?.type==='PlaneGeometry'&&near(n,q.x,q.z,.012)&&Math.abs(n.position.y-(q.y+q.h/2))<.02)hidden.add(n);
 }
 }
 for(const [x,z,w,d,yaw] of D.drains){plane('rejilla_completa',x,.094,z,w,d,-Math.PI/2,yaw*Math.PI/180);for(const n of oldChildren)if(n.renderOrder===1&&near(n,x,z,.012)&&n.geometry?.type==='PlaneGeometry'&&Math.abs(n.position.y-.084)<.003)hidden.add(n);}
 for(const [key,x] of [['muro_modular_02',-14.3],['muro_modular_01',9.7]])plane(key,x,1.05,-16.31,1.45,1.54,0);
 detail.add(added);
 return {failures,beds:previous.beds,assets:added.children.length,setMode(isNew,key){
 const chosen=previous.setMode(isNew,key==='approved'?'model':key);
 added.visible=isNew;for(const n of hidden)n.visible=!isNew;
 // Keep historical capsule alternatives but use the corrected world-space anchors in the new scene.
 for(const [m,x,y,z,rot] of restore){if(isNew)apply(m,alignedPose(previousTank.position.x,previousTank.position.z,m.geometry.parameters.height,previousTank.position.y));else{m.position.set(x,y,z);m.rotation.x=rot;}}
 tank.visible=isNew&&key==='approved';if(tank.visible&&previousTank)previousTank.visible=false;
 return tank.visible?'approved':chosen;
 }};
 }catch(e){return {...previous,failures:[...failures,'aligned art: '+e.message],setMode(isNew,key){return previous.setMode(isNew,key==='approved'?'vr6':key);}};}
}
