import {APPROVED as D} from './kabuto-approved-data.js';
import {prepareFinalComposition} from './kabuto-final-composition.js';
export async function prepareApprovedArt({THREE:T,arena}){
 const previous=await prepareFinalComposition({THREE:T,arena}),detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art');
 if(!detail)return previous;
 const added=new T.Group();added.name='vr84-approved-art';added.visible=false;
 const hidden=new Set(),maps={},failures=[...previous.failures];let tank=null;
 const pitch=-Math.atan2(100,120),near=(n,x,z)=>Math.abs(n.position.x-x)<.04&&Math.abs(n.position.z-z)<.04;
 try{
 const image=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr84/approved-atlas.png',import.meta.url).href);
 if(image.width!==512||image.height!==512)throw Error('atlas dimensions');
 for(const [key,[x,y,w,h]] of Object.entries(D.regions)){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('canvas unavailable');g.imageSmoothingEnabled=false;g.drawImage(image,x,y,w,h,0,0,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;maps[key]=new T.MeshBasicMaterial({map:t,alphaTest:.5,depthWrite:true,side:T.DoubleSide});}
 function plane(key,x,y,z,w,h,rx=0,rz=0){const m=new T.Mesh(new T.PlaneGeometry(w,h),maps[key]);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.name='vr84-'+key;added.add(m);return m;}
 for(const p of D.props){const b=D.regions[p.key],w=p.h*b[2]/b[3],r=p.mode==='object'?pitch:0;const m=plane(p.key,p.x,(p.y??.078)+Math.cos(r)*p.h/2,p.z+Math.sin(r)*p.h/2,w,p.h,r);if(p.key==='capsula_completa'){tank=m;continue;}
 if(p.replace){for(const n of detail.children)if(n.name===p.replace&&near(n,p.x,p.z))hidden.add(n);}
 else if(p.key!=='luminaria_referencia'){for(const n of detail.children)if(['bandera_referencia','tuberia_completa','entrada_referencia'].includes(p.key)&&['vr7-banner','vr7-pipe','vr7-portal',''].includes(n.name)&&near(n,p.x,p.z)&&n.geometry?.type==='PlaneGeometry')hidden.add(n);}
 }
 // Keep side-facing 3D furniture intact. Replace only rear facing props and wall art.
 // New grates sit horizontally, at exactly the previous positions.
 for(const [x,z,w,d,yaw] of D.drains){plane('rejilla_completa',x,.086,z,w,d,-Math.PI/2,yaw*Math.PI/180);for(const n of detail.children)if(n.renderOrder===1&&near(n,x,z)&&n.geometry?.type==='PlaneGeometry')hidden.add(n);}
 // Texture original rear wall panels with approved wall patch, preserving original geometry and dimensions.
 const panelMats=[];for(const n of detail.children){if(n.geometry?.type==='PlaneGeometry'&&Math.abs(n.position.z+16.38)<.025&&n.position.y>2){panelMats.push([n,n.material]);}}
 // Use complete modules as restrained wall inserts, not stretch over all architecture.
 for(const [key,x] of [['muro_modular_02',-14.3],['muro_modular_01',9.7]])plane(key,x,1.05,-16.34,1.45,1.54,0);
 detail.add(added);
 const model=detail.children.find(n=>n.name==='vr7-tank');
 return {failures,beds:previous.beds,assets:added.children.length,setMode(isNew,key){
 const chosen=previous.setMode(isNew,key==='approved'?'model':key);
 added.visible=isNew;for(const n of hidden)n.visible=!isNew;
 tank.visible=isNew&&key==='approved';if(tank.visible&&model)model.visible=false;
 return tank.visible?'approved':chosen;
 }};
 }catch(e){return {...previous,failures:[...failures,'approved art: '+e.message],setMode(isNew,key){return previous.setMode(isNew,key==='approved'?'vr6':key);}};}
}
