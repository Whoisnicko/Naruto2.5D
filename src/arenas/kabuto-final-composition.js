import {VR7 as D} from './kabuto-perspective-data.js';
import {VR6} from './kabuto-realism-data.js';
import {STYLE_MATCH as VR5} from './kabuto-style-match-data.js';
export async function prepareFinalComposition({THREE:T,arena}){
 const detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art'),model=detail?.children.find(n=>n.name==='vr7-tank');
 if(!detail||!model)return {failures:['composition unavailable'],setMode(){return 'model';}};
 const positions=D.furniture.filter(p=>p.kind==='bed');
 const beds=detail.children.filter(n=>n.name==='vr7-bed'||n.isMesh&&n.renderOrder===1&&positions.some(p=>Math.abs(n.position.x-p.x)<.001&&Math.abs(n.position.z-p.z)<.001));
 const failures=[],variants={};
 const defs=[{key:'vr2',url:'../../assets/kabuto-vr2/tank.svg',h:4.8},{key:'vr5',url:'../../assets/kabuto-vr5/'+VR5.atlas,box:VR5.regions.tank,h:4.5},{key:'vr6',url:'../../assets/kabuto-vr6/'+VR6.atlas,box:VR6.regions.tank,h:5.1}];
 await Promise.all(defs.map(async p=>{try{
 const img=await new T.ImageLoader().loadAsync(new URL(p.url,import.meta.url).href),[x,y,w,h]=p.box||[0,0,img.width,img.height],c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('canvas');g.imageSmoothingEnabled=false;g.drawImage(img,x,y,w,h,0,0,w,h);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;
 const pitch=-Math.atan2(100,120),m=new T.Mesh(new T.PlaneGeometry(p.h*w/h,p.h),new T.MeshBasicMaterial({map:tex,alphaTest:.5,side:T.DoubleSide,depthWrite:true}));m.name='vr82-tank-'+p.key;m.rotation.x=pitch;m.position.set(model.position.x,model.position.y+Math.cos(pitch)*p.h/2,model.position.z+Math.sin(pitch)*p.h/2);m.visible=false;detail.add(m);variants[p.key]=m;
 }catch(e){failures.push(p.key+': '+e.message);}}));
 return {failures,beds:positions.length,setMode(isNew,key){const active=isNew&&variants[key]?key:'model';for(const n of beds)n.visible=!isNew;for(const [k,n] of Object.entries(variants))n.visible=active===k;model.visible=active==='model';return active;}};
}
