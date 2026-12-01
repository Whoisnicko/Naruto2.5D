import {createKabutoOutpost} from './kabuto-outpost-scene.js';
import {VR6 as D} from './kabuto-realism-data.js';
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('Canvas unavailable');g.imageSmoothingEnabled=false;return [c,g];}
function crop(img,[x,y,w,h]){const [c,g]=canvas(w,h);g.drawImage(img,x,y,w,h,0,0,w,h);return c;}
function tex(T,c,filter=false){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=filter?T.LinearMipmapLinearFilter:T.NearestFilter;t.generateMipmaps=filter;return t;}
export function safePlacement(p,r=12){const footprint=Math.hypot(p.w*.5,(p.mode==='ground'?p.h:(p.depth||.3))*.5);return Math.hypot(p.x,p.z)-footprint>=r;}
function radial(T,color,alpha){const [c,g]=canvas(96,96),grad=g.createRadialGradient(48,48,1,48,48,48);grad.addColorStop(0,color+alpha);grad.addColorStop(.45,color+'44');grad.addColorStop(1,color+'00');g.fillStyle=grad;g.fillRect(0,0,96,96);return tex(T,c);}
export async function createKabutoRealism({THREE:T,scene}){
 const base=await createKabutoOutpost({THREE:T,scene}),group=base.group,failures=[...base.failures],maps={};let atlas;
 try{atlas=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr6/'+D.atlas,import.meta.url).href);if(atlas.width!==D.size[0]||atlas.height!==D.size[1])throw Error('Atlas dimensions');for(const [key,box] of Object.entries(D.regions))maps[key]=tex(T,crop(atlas,box),key==='floor');}
 catch(e){return {...base,failures:[...failures,'VR.6 atlas: '+e.message],illustrated:0,sourceReady:false,setAtmosphere(){}};}
 // Prepare all replacements in a separate group so the original remains the fallback.
 const detail=new T.Group();detail.name='vr6-art';const oldChildren=[...group.children];let illustrated=0;const ambient=[];
 try{
 const dark=new T.MeshBasicMaterial({color:'#35473f'}),cap=new T.MeshBasicMaterial({color:'#748478',map:maps.floorpatch}),side=new T.MeshBasicMaterial({color:'#708077',map:maps.wall});
 const opaqueMap=(key)=>new T.MeshBasicMaterial({map:maps[key],alphaTest:.5,side:T.DoubleSide,depthWrite:true});
 const mats={};for(const key of Object.keys(maps))mats[key]=opaqueMap(key);
 const shadowMat=new T.MeshBasicMaterial({map:radial(T,'#15261f','b8'),transparent:true,depthWrite:false,opacity:.82});
 const glowMat=new T.MeshBasicMaterial({map:radial(T,'#42c598','76'),transparent:true,depthWrite:false,opacity:.55,blending:T.AdditiveBlending});
 function block(x,y,z,w,h,d,m){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);detail.add(mesh);return mesh;}
 function plane(x,y,z,w,h,m,rx=0){const mesh=new T.Mesh(new T.PlaneGeometry(w,h),m);mesh.rotation.x=rx;mesh.position.set(x,y,z);detail.add(mesh);return mesh;}
 function ground(x,z,w,h,m,y=.024){const mesh=plane(x,y,z,w,h,m,-Math.PI/2);mesh.renderOrder=1;return mesh;}
 function light(x,z,w,h){const mesh=ground(x,z,w,h,glowMat,.029);ambient.push(mesh);}
 // Actual rear wall segments with the painted faces at their original aspect ratio.
 // The portal interrupts the wall instead of being painted over a continuous face.
 const wallH=4.8,wallW=wallH*159/138;let left=-17;
 while(left<11.35-.001){const w=Math.min(wallW,11.35-left),x=left+w/2;block(x,wallH/2,-16.7,w-.04,wallH-.08,.56,dark);plane(x,wallH/2,-16.38,w,wallH,mats.wall);left+=w;}
 block(16.65,wallH/2,-16.7,.70,wallH,.6,dark);
 // Low side parapets preserve visibility, irregular heights instead of one long box.
 for(const x of [-16.7,16.7])for(let z=-15;z<=15;z+=3){const h=[1.15,1.36,1.22,1.52,1.32][Math.abs(Math.round(z/3))%5];block(x,h/2,z,.65,h,2.95,[side,side,cap,dark,side,side]);}
 for(const x of [-14,-10,-6,6,10,14]){const h=Math.abs(x)===6?.76:1.03;block(x,h/2,16.7,3.7,h,.66,[side,side,cap,dark,side,side]);}
 // Contact shadows anchor the individual illustrated objects to the world.
 const pitch=-Math.atan2(100,120);
 for(const p of D.props){if(!safePlacement(p)){failures.push('placement '+p.key);continue;}
 const isGround=p.mode==='ground',rot=isGround?-Math.PI/2:p.mode==='vertical'?0:pitch;
 const m=plane(p.x,isGround?.043:(p.y||.035)+Math.cos(rot)*p.h/2,isGround?p.z:p.z+Math.sin(rot)*p.h/2,p.w,p.h,mats[p.key],rot);
 if(p.flip)m.scale.x=-1;m.name='vr6-'+p.key;illustrated++;
 if(!isGround&&!p.y&&p.mode!=='vertical')ground(p.x,p.z-.14,p.w*1.14,(p.depth||1.1)*1.55,shadowMat);
 }
 // Soft localized light pools are baked-style overlays, not expensive real-time lights.
 light(0,-13.5,7.0,5.2);light(-5.4,-13.7,3.7,2.4);light(-12,-14.2,3.4,2.5);
 // Low dark strips create wall-floor contact rather than floating background edges.
 ground(0,-15.72,33,1.8,shadowMat,.020);ground(-15.8,0,2.1,32,shadowMat,.020);ground(15.8,0,2.1,32,shadowMat,.020);
 // Commit replacements only after successful setup; retain original foundation and outer ground.
 let foundFloor=false;
 for(const m of oldChildren){if(!m.isMesh||!m.material)continue;if(m.geometry.type==='PlaneGeometry'&&m.material.map&&!m.material.transparent&&Math.abs(m.position.y-.006)<.01){m.material=new T.MeshBasicMaterial({map:maps.floor});foundFloor=true;}else if(m.isInstancedMesh&&['architecture','prop','fixture'].includes(m.name)||m.material.transparent)m.visible=false;}
 if(!foundFloor){const floor=ground(0,0,34,34,new T.MeshBasicMaterial({map:maps.floor}),.012);floor.renderOrder=0;}
 group.add(detail);
 return {...base,failures,illustrated,sourceReady:true,updateAtmosphere(){},setAtmosphere(on){ambient.forEach(m=>m.visible=on);}};
 }catch(e){return {...base,failures:[...failures,'VR.6 setup: '+e.message],illustrated:0,sourceReady:false,setAtmosphere(){}};}
}
