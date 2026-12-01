import {VR6 as D} from './kabuto-realism-data.js';
export async function attachIllustratedTank({THREE:T,arena}){
 const detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art'),model=detail?.children.find(n=>n.name==='vr7-tank');
 if(!model)return {failures:['tank model unavailable'],setIllustrated(){return false;}};
 try {
 const img=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr6/'+D.atlas,import.meta.url).href);
 const [x,y,w,h]=D.regions.tank,c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');if(!ctx)throw Error('canvas unavailable');ctx.imageSmoothingEnabled=false;ctx.drawImage(img,x,y,w,h,0,0,w,h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;
 const height=5.1,pitch=-Math.atan2(100,120),mesh=new T.Mesh(new T.PlaneGeometry(height*w/h,height),new T.MeshBasicMaterial({map:t,alphaTest:.5,side:T.DoubleSide,depthWrite:true}));mesh.name='vr8-restored-illustrated-tank';mesh.rotation.x=pitch;mesh.position.set(model.position.x,model.position.y+Math.cos(pitch)*height/2,model.position.z+Math.sin(pitch)*height/2);mesh.visible=false;detail.add(mesh);
 return {failures:[],setIllustrated(on){mesh.visible=!!on;model.visible=!on;return !!on;}};
 }catch(e){return {failures:['tank image: '+e.message],setIllustrated(){model.visible=true;return false;}};}
}
