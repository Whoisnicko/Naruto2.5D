import {POLISH,DIR} from './naruto-polish-vr101-data.js';
import {visualPoint} from './naruto-polish-vr101.js';
// Two reusable low-resolution canvases: no per-swing geometry, texture, or material allocations.
export function createCombatFX(T,scene){
 const make=()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');if(!g)throw Error('FX canvas unavailable');g.imageSmoothingEnabled=false;const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=tex.minFilter=T.NearestFilter;tex.generateMipmaps=false;const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,alphaTest:.03,fog:false});const mesh=new T.Mesh(new T.PlaneGeometry(1,1),mat);mesh.visible=false;mesh.renderOrder=8;scene.add(mesh);return {c,g,tex,mesh,mat,key:''};};
 const trail=make(),spark=make(),v=new T.Vector3(),w=new T.Vector3();
 const clamp=n=>Math.max(0,Math.min(1,n));
 const poly=(g,points,color)=>{g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(Math.round(x),Math.round(y)):g.moveTo(Math.round(x),Math.round(y)));g.closePath();g.fill();};
 function line(g,x,y,xx,yy,color,width=1){const dx=Math.abs(xx-x),dy=-Math.abs(yy-y),sx=x<xx?1:-1,sy=y<yy?1:-1;let err=dx+dy;g.fillStyle=color;for(let i=0;i<128;i++){g.fillRect(x,y,width,width);if(x===xx&&y===yy)break;const e=2*err;if(e>=dy){err+=dy;x+=sx;}if(e<=dx){err+=dx;y+=sy;}}}
 function arc(g,begin,end,r0,r1,color){const pts=[];for(let i=0;i<=12;i++){const a=begin+(end-begin)*i/12;pts.push([32+Math.cos(a)*r1,32+Math.sin(a)*r1]);}for(let i=12;i>=0;i--){const a=begin+(end-begin)*i/12;pts.push([32+Math.cos(a)*r0,32+Math.sin(a)*r0]);}poly(g,pts,color);}
 function drawTrail(index,phase){const g=trail.g;g.clearRect(0,0,64,64);if(index===0){poly(g,[[7,30],[26,26],[50,27],[59,31],[43,36],[23,35]],'#7e9eae');poly(g,[[16,31],[39,29],[56,31],[40,33]],'#e9f5ef');line(g,4,23,29,24,'#b8d4d8',1);line(g,12,42,34,39,'#9ab4bd',1);}else{const shift=(phase-0.5)*.38;arc(g,-1.02+shift,1.05+shift,index===1?23:18,30,'#779faf');arc(g,-.86+shift,.86+shift,index===1?26:23,30,'#d3e9e8');arc(g,-.62+shift,.55+shift,28,31,'#f2f7e8');if(index===2){arc(g,-.96+shift,.96+shift,15,17,'#e6b56b');line(g,13,20,28,16,'#d7ebe1',1);}}trail.tex.needsUpdate=true;}
 function drawHit(index,phase){const g=spark.g;g.clearRect(0,0,64,64);const count=[6,8,10][index],r=Math.round(8+phase*18),inner=Math.round(3+phase*6);
 for(let i=0;i<count;i++){const a=i*Math.PI*2/count+.17;const x=Math.round(32+Math.cos(a)*inner),y=Math.round(32+Math.sin(a)*inner),xx=Math.round(32+Math.cos(a)*r),yy=Math.round(32+Math.sin(a)*r);line(g,x,y,xx,yy,i%2?'#fbe2a1':'#f3f5dc',i%3===0?2:1);g.fillStyle='#e7a75d';g.fillRect(xx,yy,2,2);}
 if(phase<.30){poly(g,[[32,19],[36,28],[44,32],[36,36],[32,45],[28,36],[20,32],[28,28]],'#f5d58a');g.fillStyle='#fff9df';g.fillRect(29,29,6,6);}
 if(index===2&&phase>.15){arc(g,0,Math.PI*2,r-2,r,'#e7d7ad');}spark.tex.needsUpdate=true;}
 function place(obj,x,y,z,size,opacity,camera,angle=0){obj.mesh.visible=opacity>.01;obj.mesh.position.set(x,y,z);obj.mesh.quaternion.copy(camera.quaternion);obj.mesh.rotateZ(angle);obj.mesh.scale.set(size,size,1);obj.mat.opacity=opacity;}
 function hide(){trail.mesh.visible=spark.mesh.visible=false;}
 function render(event,camera,ground,enabled){
 if(!enabled||!event){hide();return;}
 const p=POLISH[event.index],a=event.age,q=clamp(a/p.trail),hitQ=clamp(a/p.hitLife),pos=visualPoint(event),[dx,dz]=DIR[event.dir];
 v.set(pos.x,ground+pos.y,pos.z).project(camera);w.set(pos.x+dx,ground+pos.y,pos.z+dz).project(camera);
 // Convert projected world direction to a billboard-plane angle (camera has fixed orthographic orientation).
 const angle=Math.atan2((w.y-v.y)*(camera.top-camera.bottom),(w.x-v.x)*(camera.right-camera.left));
 if(q<1){const key=event.index+':'+Math.floor(q*8);if(trail.key!==key){trail.key=key;drawTrail(event.index,Math.floor(q*8)/8);}place(trail,pos.x,ground+pos.y,pos.z,p.size*(.82+q*.24),(1-q)*.85,camera,angle);}else trail.mesh.visible=false;
 if(event.hit&&hitQ<1){const key=event.index+':'+Math.floor(hitQ*8);if(spark.key!==key){spark.key=key;drawHit(event.index,Math.floor(hitQ*8)/8);}const x=event.targetX-dx*.30,z=event.targetZ-dz*.30;place(spark,x,ground+p.height,z,p.size*(.65+hitQ*.40),(1-hitQ),camera);}else spark.mesh.visible=false;
 }
 return {render,hide};
}
