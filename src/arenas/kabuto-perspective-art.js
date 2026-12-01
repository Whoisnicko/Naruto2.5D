import {createKabutoOutpost} from './kabuto-outpost-scene.js';
import {VR6 as OLD} from './kabuto-realism-data.js';
import {VR7 as D} from './kabuto-perspective-data.js';
import {makeFloor,FLOOR_TOP} from './kabuto-perspective-floor.js';
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('Canvas unavailable');g.imageSmoothingEnabled=false;return [c,g];}
function cut(img,[x,y,w,h]){const [c,g]=canvas(w,h);g.drawImage(img,x,y,w,h,0,0,w,h);return c;}
export function footprintSafe(p,r=12){return Math.hypot(p.x,p.z)-Math.hypot(p.w/2,p.d/2)>=r;}
const rad=d=>d*Math.PI/180;
export async function createKabutoPerspective({THREE:T,scene}){
 const base=await createKabutoOutpost({THREE:T,scene}),group=base.group,failures=[...base.failures],detail=new T.Group();detail.name='vr7-fixed-world-art';const oldChildren=[...group.children];let illustrated=0,slabs=0;const ambient=[];
 const fallback=e=>({...base,failures:[...failures,'VR.7 '+e.message],illustrated:0,slabs:0,groundY:.035,setAtmosphere(){}});
 try{
 const atlas=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr6/'+OLD.atlas,import.meta.url).href);if(atlas.width!==OLD.size[0]||atlas.height!==OLD.size[1])throw Error('Atlas dimensions');
 function texture(c,mip=false){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=mip?T.LinearMipmapLinearFilter:T.NearestFilter;t.generateMipmaps=mip;return t;}
 const maps={};for(const [k,b] of Object.entries(OLD.regions))if(k!=='floor')maps[k]=texture(cut(atlas,b));
 function sample(k,x,y,w,h){const [a,b]=OLD.regions[k];return texture(cut(atlas,[a+x,b+y,w,h]));}
 const basic=(color,map=null)=>new T.MeshBasicMaterial({color,map});const illustratedMat=k=>new T.MeshBasicMaterial({map:maps[k],alphaTest:.45,side:T.DoubleSide,depthWrite:true});
 // Reuse original painted texels as the actual surface textures for three-dimensional objects.
 const sideTex=sample('cabinet',10,79,24,24),cabFront=sample('cabinet',4,16,72,96),screen=sample('monitor',17,17,51,34),keys=sample('monitor',19,53,59,12),monitorFront=sample('monitor',22,68,53,34),clothTop=sample('bed',61,23,38,13),clothFall=sample('bed',63,44,25,24),tankGlass=sample('tank',25,43,59,69),tankBase=sample('tank',38,119,30,22);
 const metal=basic('#a7b2aa',sideTex),metalDark=basic('#697b73',sideTex),metalTop=basic('#d2d6c5',sideTex),black=basic('#263b36'),cloth=basic('#f1ecdc',clothTop),clothSide=basic('#cdc9b8',clothFall),rubber=basic('#2f403a'),bedRail=basic('#869b92',sideTex);
 const wallMat=illustratedMat('wall'),stone=basic('#6c7e70',sideTex),stoneTop=basic('#8f9c86',sideTex),dark=basic('#34483e'),portalMat=illustratedMat('portal');
 function box(root,x,y,z,w,h,d,m){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);root.add(mesh);return mesh;}
 function plane(root,x,y,z,w,h,m,rx=0,ry=0){const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);mesh.rotation.x=rx;mesh.rotation.y=ry;mesh.position.set(x,y,z);root.add(mesh);return mesh;}
 function cyl(root,x,y,z,r1,r2,h,m,segments=12){const mesh=new T.Mesh(new T.CylinderGeometry(r1,r2,h,segments),m);mesh.position.set(x,y,z);root.add(mesh);return mesh;}
 function radial(color,alpha){const [c,g]=canvas(96,96),gr=g.createRadialGradient(48,48,1,48,48,48);gr.addColorStop(0,color+alpha);gr.addColorStop(.45,color+'55');gr.addColorStop(1,color+'00');g.fillStyle=gr;g.fillRect(0,0,96,96);return texture(c);}
 const shadowMat=new T.MeshBasicMaterial({map:radial('#16271f','ba'),transparent:true,depthWrite:false,opacity:.85});
 const glowMat=new T.MeshBasicMaterial({map:radial('#42c598','76'),transparent:true,depthWrite:false,opacity:.46,blending:T.AdditiveBlending});
 function decal(x,z,w,d,mat,y=.086,yaw=0){const m=plane(detail,x,y,z,w,d,mat);m.rotation.set(-Math.PI/2,0,rad(yaw));m.renderOrder=1;return m;}
 function shadow(p){decal(p.x,p.z,p.w*1.32,p.d*1.32,shadowMat,.082,p.yaw);}
 function model(p){const q=new T.Group();q.name='vr7-'+p.kind;q.position.set(p.x,FLOOR_TOP,p.z);q.rotation.y=rad(p.yaw);detail.add(q);return q;}
 // Chamfered padded surfaces have actual top faces and bevels, independent of camera orientation.
 function cushion(root,w,d,h,x,y,z,top,side){const c=.12;const shape=[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]],P=[],U=[],Q=[],V=[];
 const v=(a,b,yy)=>{P.push(a,yy,b);U.push(a/w+.5,.5-b/d);};
 for(let i=1;i<shape.length-1;i++)for(const [a,b] of [shape[0],shape[i+1],shape[i]])v(a,b,h/2);
 for(let i=0;i<shape.length;i++){const [a,b]=shape[i],[aa,bb]=shape[(i+1)%shape.length];const vv=(xx,zz,yy,u,v)=>{Q.push(xx,yy,zz);V.push(u,v);};vv(a,b,-h/2,0,0);vv(aa,bb,-h/2,1,0);vv(aa,bb,h/2,1,1);vv(a,b,-h/2,0,0);vv(aa,bb,h/2,1,1);vv(a,b,h/2,0,1);}
 for(const [positions,uv,mat] of [[P,U,top],[Q,V,side]]){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));const m=new T.Mesh(g,mat);m.material.side=T.DoubleSide;m.position.set(x,y,z);root.add(m);}}
 function bed(p,q){const w=p.w,d=p.d;
 box(q,0,.43,0,w*.91,.12,d*.90,metalDark);for(const x of [-w*.39,w*.39])for(const z of [-d*.39,d*.39]){cyl(q,x,.34,z,.065,.075,.60,bedRail,8);const wheel=cyl(q,x,.115,z,.115,.115,.08,rubber,10);wheel.rotation.z=Math.PI/2;}
 for(const x of [-w*.44,w*.44])box(q,x,.65,0,.10,.10,d*.94,bedRail);
 for(const z of [-d*.43,d*.43]){box(q,0,.88,z,w*.94,.08,.07,bedRail);for(const x of [-w*.44,w*.44])cyl(q,x,.69,z,.04,.04,.46,bedRail,8);}
 cushion(q,w*.96,d*.94,.24,0,.86,0,cloth,clothSide);
 cushion(q,w*.73,d*.26,.16,0,1.065,-d*.32,cloth,clothSide);
 // Cloth hangs over both long sides, with a torn irregular hem, not a frontal sprite.
 const length=d*.60,zz=d*.08;
 const topMesh=plane(q,0,.991,zz,w*.98,length,cloth,-Math.PI/2);topMesh.name='bed-sheet-top';
 for(const sign of [-1,1]){const P=[],U=[],n=16;for(let i=0;i<n;i++){const z0=zz-length/2+i*length/n,z1=zz-length/2+(i+1)*length/n,h0=.30+.13*Math.sin(i*2.4)+.07*Math.cos(i*5.1),h1=.30+.13*Math.sin((i+1)*2.4)+.07*Math.cos((i+1)*5.1);const x0=sign*w*.493,x1=sign*(w*.51+.025*Math.sin(i*2)),v=(x,y,z,u,v)=>{P.push(x,y,z);U.push(u,v);};v(x0,.99,z0,i/n,1);v(x0,.99,z1,(i+1)/n,1);v(x1,.99-h1,z1,(i+1)/n,0);v(x0,.99,z0,i/n,1);v(x1,.99-h1,z1,(i+1)/n,0);v(x1,.99-h0,z0,i/n,0);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));const m=new T.Mesh(g,clothSide);m.material.side=T.DoubleSide;q.add(m);}
 }
 function cabinet(p,q){const w=p.w,d=p.d,h=p.h;box(q,0,h/2,0,w,h,d,[metalDark,metalDark,metalTop,black,basic('#ffffff',cabFront),metalDark]);box(q,0,h+.035,0,w*1.04,.07,d*1.05,metalTop);for(const x of [-w*.42,w*.42])for(const z of [-d*.35,d*.35])box(q,x,.055,z,.13,.11,.13,black);}
 function monitor(p,q){const w=p.w,d=p.d,h=p.h;box(q,0,h*.25,0,w,h*.50,d,[metalDark,metalDark,metalTop,black,basic('#ffffff',monitorFront),metalDark]);box(q,0,h*.54,-d*.12,w*.98,h*.10,d*.8,metalTop);const panel=plane(q,0,h*.595,d*.17,w*.87,d*.47,basic('#ffffff',keys),-Math.PI/2+.26);panel.material.side=T.DoubleSide;
 box(q,0,h*.78,-d*.23,w*.91,h*.43,d*.52,[metalDark,metalDark,metalTop,black,basic('#ffffff',screen),metalDark]);for(const x of [-w*.42,w*.42])box(q,x,.06,d*.25,.13,.12,.13,black);}
 function tank(p,q){const r=p.w*.43,h=p.h;const baseMat=basic('#ffffff',tankBase),glassMat=basic('#ffffff',tankGlass);
 cyl(q,0,h*.10,0,r*1.17,r*1.22,h*.20,baseMat,12);cyl(q,0,h*.22,0,r*1.07,r*1.15,h*.055,metalTop,16);cyl(q,0,h*.84,0,r*1.16,r*1.06,h*.18,baseMat,12);cyl(q,0,h*.94,0,r*.79,r*.97,h*.055,metalTop,12);cyl(q,0,h*.99,0,r*.38,r*.50,h*.065,metal,10);
 // Front half-cylinder UV maps the illustrated silhouette and glass; dark painted rear is real geometry.
 const front=new T.Mesh(new T.CylinderGeometry(r,r,h*.56,20,1,true,-Math.PI/2,Math.PI),glassMat);front.position.y=h*.515;q.add(front);
 const back=new T.Mesh(new T.CylinderGeometry(r,r,h*.56,16,1,true,Math.PI/2,Math.PI),basic('#315f51'));back.position.y=h*.515;q.add(back);
 for(const x of [-r*.95,r*.95])cyl(q,x,h*.51,0,.08,.08,h*.56,metalDark,8);
 }
 const f=makeFloor({THREE:T,atlas,detail,canvas,texture});slabs=f.slabs;
 // Rear panels have real depth and side walls use the same physical orientation.
 const wallH=4.75,unit=wallH*159/138;
 for(let left=-17;left<11.30-.001;){const w=Math.min(unit,11.30-left),x=left+w/2;box(detail,x,wallH/2,-16.72,w-.025,wallH,.60,dark);plane(detail,x,wallH/2,-16.38,w,wallH,wallMat);left+=w;}
 box(detail,16.67,wallH/2,-16.7,.66,wallH,.6,dark);
 for(const x of [-16.7,16.7])for(let z=-15;z<=15;z+=3){const h=[1.28,1.41,1.18,1.46,1.25][Math.abs(Math.round(z/3))%5];box(detail,x,h/2,z,.65,h,2.93,[stone,stone,stoneTop,dark,stone,stone]);plane(detail,x+(x<0?.34:-.34),h/2,z,2.93,h,wallMat,0,x<0?Math.PI/2:-Math.PI/2);}
 for(const x of [-14,-10,-6,6,10,14]){const h=Math.abs(x)===6?.79:1.04;box(detail,x,h/2,16.7,3.7,h,.66,[stone,stone,stoneTop,dark,stone,stone]);}
 for(const p of D.furniture){if(!footprintSafe(p))throw Error('footprint '+p.kind);const q=model(p);({bed,cabinet,monitor,tank}[p.kind])(p,q);shadow(p);illustrated++;}
 for(const p of D.wallDecor){const b=OLD.regions[p.key],w=p.h*b[2]/b[3];plane(detail,p.x,p.y+p.h/2,p.z,w,p.h,illustratedMat(p.key),0,rad(p.yaw));illustrated++;}
 // Rubble remains an illustrated fixed vertical cluster; floor drains are true horizontal inserts.
 for(const [x,z,h] of D.debris){const w=h*109/74;const m=plane(detail,x,FLOOR_TOP+h/2,z,w,h,illustratedMat('rubble'));m.rotation.y=x>0?-.18:.18;decal(x,z,w*1.2,1,shadowMat,.082);illustrated++;}
 for(const [x,z,w,d,yaw] of D.drains){decal(x,z,w,d,illustratedMat('drain'),.084,yaw);illustrated++;}
 for(const [x,z,w,d] of [[0,-13.8,6.5,5.4],[-5.3,-14.3,3.6,2.3],[-12,-14.3,3,2.4]])ambient.push(decal(x,z,w,d,glowMat,.088));
 // Only swap the original art after the new floor and all models were successfully constructed.
 for(const m of oldChildren){if(!m.isMesh||!m.material)continue;if(m.geometry.type==='PlaneGeometry'&&Math.abs(m.position.y-.006)<.01||m.isInstancedMesh&&['architecture','prop','fixture'].includes(m.name)||m.material.transparent)m.visible=false;}
 group.add(detail);return {...base,failures,illustrated,slabs,groundY:FLOOR_TOP+.018,sourceReady:true,updateAtmosphere(){},setAtmosphere(on){ambient.forEach(m=>m.visible=on);}};
 }catch(e){return fallback(e);}
}
