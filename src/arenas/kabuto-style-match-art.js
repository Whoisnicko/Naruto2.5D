import {createKabutoOutpost} from './kabuto-outpost-scene.js';
import {STYLE_MATCH as S} from './kabuto-style-match-data.js';
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(!g)throw Error('Canvas unavailable');g.imageSmoothingEnabled=false;return [c,g];}
function crop(img,[x,y,w,h]){const [c,g]=canvas(w,h);g.drawImage(img,x,y,w,h,0,0,w,h);return c;}
function tex(T,c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t;}
export function safePlacement(p,r=12){return Math.hypot(p.x,p.z)-Math.max(p.w/2,p.mode==='ground'?p.h/2:0)>=r;}
export async function createKabutoStyleMatch({THREE:T,scene}){
 const base=await createKabutoOutpost({THREE:T,scene}),group=base.group,failures=[...base.failures],crops={},maps={};let floor,wall;
 try{
 const img=await new T.ImageLoader().loadAsync(new URL('../../assets/kabuto-vr5/'+S.atlas,import.meta.url).href);if(img.width!==S.size[0]||img.height!==S.size[1])throw Error('Atlas dimensions');
 for(const [key,b] of Object.entries(S.regions)){crops[key]=crop(img,b);maps[key]=tex(T,crops[key]);}
 const [fc,fg]=canvas(768,768);fg.fillStyle='#53685c';fg.fillRect(0,0,768,768);
 for(let row=0;row<16;row++)for(let col=-1;col<8;col++){const x=col*96+(row%2)*48,y=row*48;fg.save();fg.translate(x+(col%2===0?96:0),y);if(col%2===0)fg.scale(-1,1);fg.drawImage(crops.floor,0,0,96,48);fg.restore();fg.fillStyle='#354c43';fg.fillRect(x,y,96,2);fg.fillRect(x,y,2,48);}floor=tex(T,fc);
 const [wc,wg]=canvas(512,128);for(let i=0;i<8;i++){wg.save();wg.translate(i*64+(i%2?64:0),0);if(i%2)wg.scale(-1,1);wg.drawImage(i%3===1?crops.wall2:crops.wall,0,0,64,128);wg.restore();wg.fillStyle='#283f38';wg.fillRect(i*64,0,2,128);}wall=tex(T,wc);
 }catch(e){return {...base,failures:[...failures,'VR.5 atlas: '+e.message],illustrated:0,sourceReady:false};}
 for(const m of group.children){if(!m.isMesh||!m.material||m.material.transparent)continue;if(m.geometry.type==='PlaneGeometry'&&m.material.map)m.material=new T.MeshBasicMaterial({map:floor});else if(m.isInstancedMesh&&(m.name==='architecture'||m.name==='prop'))m.visible=false;}
 const wm=new T.MeshBasicMaterial({map:wall}),sm=new T.MeshBasicMaterial({map:maps.wall}),em=new T.MeshBasicMaterial({color:'#75887b'}),dm=new T.MeshBasicMaterial({color:'#344a42'});
 function box(x,y,z,w,h,d,material){const m=new T.Mesh(new T.BoxGeometry(w,h,d),material);m.position.set(x,y,z);group.add(m);}
 box(0,2.6,-16.7,34,5.2,.6,[sm,sm,em,dm,wm,wm]);box(0,5.25,-16.7,34,.14,.8,em);
 for(const x of [-16.7,16.7]){box(x,.68,0,.64,1.36,34,sm);box(x,1.42,0,.8,.14,34,em);}
 for(const x of [-14,-10,-6,6,10,14]){box(x,.44,16.7,3.7,.88,.66,sm);box(x,.94,16.7,3.8,.12,.83,em);}
 let added=0;const mats={},tilt=-Math.atan2(100,120);
 for(const p of S.props){if(!safePlacement(p)){failures.push('placement '+p.key);continue;}const ground=p.mode==='ground',rotation=ground?-Math.PI/2:p.mode==='vertical'?0:tilt;if(!mats[p.key])mats[p.key]=new T.MeshBasicMaterial({map:maps[p.key],transparent:true,alphaTest:.5,depthWrite:true,side:T.DoubleSide});const m=new T.Mesh(new T.PlaneGeometry(p.w,p.h),mats[p.key]);m.rotation.x=rotation;m.position.set(p.x,ground?.034:(p.y||.035)+Math.cos(rotation)*p.h/2,ground?p.z:p.z+Math.sin(rotation)*p.h/2);m.name='reference-'+p.key;group.add(m);added++;}
 return {...base,failures,illustrated:added,sourceReady:true};
}
