import {prepareAlignedArt,REAR_FACE} from './kabuto-aligned-art.js';
import {VR6 as D} from './kabuto-realism-data.js';
import {REAR_PROPS} from './kabuto-rear-polish-data.js';
export function rearPlacement(p,pitch=-Math.PI/6){
 const baseZ=Math.max(p.z,REAR_FACE+.32-Math.sin(pitch)*p.h);
 return {x:p.x,y:.09+Math.cos(pitch)*p.h/2,z:baseZ+Math.sin(pitch)*p.h/2,baseZ,minZ:baseZ+Math.sin(pitch)*p.h,pitch};
}
export async function prepareRearPolish({THREE:T,arena}){
 const previous=await prepareAlignedArt({THREE:T,arena}),detail=arena.group.children.find(n=>n.name==='vr7-fixed-world-art'),old=detail?.children.find(n=>n.name==='vr85-aligned-art');
 if(!old)return {...previous,setMode(isNew,key){return previous.setMode(isNew,key);}};
 const failures=[...previous.failures],group=new T.Group(),replacements=[];group.name='vr86-rear-polish';group.visible=false;
 const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 function texture(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t;}
 try{
 const img=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr6/'+D.atlas,import.meta.url).href);
 if(img.width!==D.size[0]||img.height!==D.size[1])throw Error('source dimensions');
 const sc=canvas(96,96),sg=sc.getContext('2d'),grad=sg.createRadialGradient(48,48,3,48,48,48);grad.addColorStop(0,'rgba(9,24,19,.76)');grad.addColorStop(.45,'rgba(9,24,19,.47)');grad.addColorStop(1,'rgba(9,24,19,0)');sg.fillStyle=grad;sg.fillRect(0,0,96,96);
 const sm=new T.MeshBasicMaterial({map:texture(sc),transparent:true,depthWrite:false});
 for(const p of REAR_PROPS){
 const [x,y,w,h]=D.regions[p.key],c=canvas(w,h),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,x,y,w,h,0,0,w,h);
 // Find the exact visible bounds to avoid transparent padding shifting the contact point.
 const rgba=g.getImageData(0,0,w,h).data;let l=w,r=-1,t=h,b=-1;
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(rgba[(yy*w+xx)*4+3]>=128){l=Math.min(l,xx);r=Math.max(r,xx);t=Math.min(t,yy);b=Math.max(b,yy);}
 if(r<l||b<t)throw Error('empty '+p.key);
 const cw=r-l+1,ch=b-t+1,trim=canvas(cw,ch),tg=trim.getContext('2d');tg.imageSmoothingEnabled=false;tg.drawImage(c,l,t,cw,ch,0,0,cw,ch);
 const pos=rearPlacement(p),width=p.h*cw/ch,mat=new T.MeshBasicMaterial({map:texture(trim),alphaTest:.5,side:T.DoubleSide,depthWrite:true});
 const m=new T.Mesh(new T.PlaneGeometry(width,p.h),mat);m.name='vr86-'+p.key;m.position.set(pos.x,pos.y,pos.z);m.rotation.x=pos.pitch;group.add(m);
 const shadow=new T.Mesh(new T.PlaneGeometry(width*1.24,p.depth*1.85),sm);shadow.rotation.x=-Math.PI/2;shadow.position.set(p.x,.105,pos.baseZ-.18);shadow.renderOrder=2;group.add(shadow);
 const former=old.children.find(n=>n.name==='vr85-'+p.old);if(!former)throw Error('missing '+p.old);
 replacements.push({key:p.key,former,m,shadow});
 }
 detail.add(group);
 return {failures,beds:previous.beds,assets:(previous.assets||0)+3,setMode(isNew,key,polished=true){
 const chosen=previous.setMode(isNew,key);
 const on=isNew&&polished;group.visible=on;
 for(const q of replacements){const swap=on&&(q.key!=='tank'||chosen==='approved');q.m.visible=q.shadow.visible=swap;if(swap)q.former.visible=false;else if(q.key!=='tank')q.former.visible=true;}
 return on&&chosen==='approved'?'approved+detalle':chosen;
 }};
 }catch(e){return {...previous,failures:[...failures,'rear polish: '+e.message]};}
}
