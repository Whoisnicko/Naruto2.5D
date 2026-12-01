import {VR7 as D} from './kabuto-perspective-data.js';
export const FLOOR_SIZE=34,FLOOR_TOP=.078;
function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function slabLayout(seed=D.floorSeed){const R=rng(seed),slabs=[];let z=-17;
 while(z<17-1e-6){let depth=Math.min(17-z,2.0+R()*1.7);if(17-z-depth<1.05)depth=17-z;let x=-17;while(x<17-1e-6){let w=Math.min(17-x,1.9+R()*2.75);if(17-x-w<.85)w=17-x;const gap=.038+R()*.028,xx=x+gap,zz=z+gap,ww=w-2*gap,dd=depth-2*gap;const c=()=>Math.min(ww,dd)*(.025+R()*.055);const a=c(),b=c(),e=c(),f=c(),t=.038+R()*.037;const poly=[[xx+a,zz],[xx+ww-b,zz],[xx+ww,zz+b],[xx+ww,zz+dd-e],[xx+ww-e,zz+dd],[xx+f,zz+dd],[xx,zz+dd-f],[xx,zz+a]];slabs.push({x:xx,z:zz,w:ww,d:dd,poly,top:t,variant:Math.floor(R()*D.stoneSamples.length),flip:R()<.5,tint:R(),crack:R()<.29,moss:R()<.15,noise:Math.floor(R()*1e9)});x+=w;}z+=depth;}
 return slabs;}
export function makeFloor({THREE:T,atlas,detail,canvas,texture,seed=D.floorSeed}){
 const slabs=slabLayout(seed),N=1536,S=N/34,[c,g]=canvas(N,N),R=rng(seed+341);g.fillStyle='#364840';g.fillRect(0,0,N,N);const px=x=>(x+17)*S,pz=z=>(z+17)*S;
 function trace(poly){g.beginPath();poly.forEach(([x,z],i)=>i?g.lineTo(px(x),pz(z)):g.moveTo(px(x),pz(z)));g.closePath();}
 // Real irregular slabs: distinct surface samples, chipped corners, nonuniform sizes, tiny height variation.
 for(const s of slabs){const x=px(s.x),y=pz(s.z),w=s.w*S,h=s.d*S,[sx,sy,sw,sh]=D.stoneSamples[s.variant],r=rng(s.noise);
 g.save();trace(s.poly);g.clip();g.fillStyle='#617267';g.fillRect(x,y,w,h);
 g.save();if(s.flip){g.translate(x+w,y);g.scale(-1,1);g.drawImage(atlas,sx,sy,sw,sh,0,0,w,h);}else g.drawImage(atlas,sx,sy,sw,sh,x,y,w,h);g.restore();
 g.fillStyle=s.tint>.55?'rgba(185,187,159,.10)':'rgba(25,49,45,.10)';g.fillRect(x,y,w,h);
 // Small stepped mineral marks, surface chips and shallow fissures, not a repeated stamped grid.
 for(let k=0;k<24;k++){g.fillStyle=k%3?'rgba(40,59,50,.13)':'rgba(170,182,160,.15)';g.fillRect(Math.floor(x+r()*w),Math.floor(y+r()*h),2+Math.floor(r()*6),1+Math.floor(r()*3));}
 if(s.crack){let xx=x+w*(.22+r()*.6),yy=y+2;g.beginPath();g.moveTo(xx,yy);for(let i=0;i<6;i++){xx+=Math.round((r()-.5)*w*.16);yy+=h*(.06+r()*.08);g.lineTo(xx,yy);}g.strokeStyle='#40524a';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+w*.12,yy-h*.10);g.lineTo(xx+w*.22,yy-h*.08);g.lineWidth=1;g.stroke();}
 if(s.moss||Math.abs(s.x)>13||Math.abs(s.z)>13){for(let k=0;k<8;k++){const xx=x+r()*w,yy=y+h-2-r()*Math.min(17,h*.16);g.fillStyle=['#485f40','#607747','#728856','#3e523b'][k%4];g.fillRect(Math.floor(xx),Math.floor(yy),2+Math.floor(r()*7),2+Math.floor(r()*4));}}
 g.restore();trace(s.poly);g.strokeStyle='#35473e';g.lineWidth=2.4;g.stroke();
 // Directional bevel lighting follows the actual polygon perimeter.
 const p=s.poly.map(([a,b])=>[px(a),pz(b)]);for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],light=(b[0]-a[0])-(b[1]-a[1])>0;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.strokeStyle=light?'rgba(179,190,169,.62)':'rgba(38,53,46,.78)';g.lineWidth=light?2:3;g.stroke();}}
 // Perimeter grime and low frequency wear. The center remains readable for fighting.
 const vignette=g.createRadialGradient(N*.49,N*.46,N*.26,N*.5,N*.5,N*.72);vignette.addColorStop(0,'#1a302a00');vignette.addColorStop(1,'#1a302a55');g.fillStyle=vignette;g.fillRect(0,0,N,N);
 const map=texture(c,true),p=[],uv=[],colors=[],sides=[],sideColors=[];
 const vert=(x,y,z)=>{p.push(x,y,z);uv.push((x+17)/34,1-(z+17)/34);colors.push(1,1,1);};
 const sv=(x,y,z,v)=>{sides.push(x,y,z);sideColors.push(v*.64,v*.77,v*.69);};
 for(const s of slabs){const P=s.poly,cy=s.top;for(let i=1;i<P.length-1;i++){for(const [x,z] of [P[0],P[i+1],P[i]])vert(x,cy,z);}
 for(let i=0;i<P.length;i++){const [x,z]=P[i],[a,b]=P[(i+1)%P.length],light=(a-x)-(b-z)>0,v=light?.64:.38;sv(x,.006,z,v);sv(a,.006,b,v);sv(a,cy,b,v);sv(x,.006,z,v);sv(a,cy,b,v);sv(x,cy,z,v);}}
 function mesh(pos,uvs,col,mat,name){const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(uvs)geom.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));if(col)geom.setAttribute('color',new T.Float32BufferAttribute(col,3));geom.computeBoundingSphere();const m=new T.Mesh(geom,mat);m.name=name;detail.add(m);return m;}
 const base=new T.Mesh(new T.PlaneGeometry(34,34),new T.MeshBasicMaterial({color:'#394b42'}));base.rotation.x=-Math.PI/2;base.position.y=.005;detail.add(base);
 mesh(p,uv,colors,new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide}),'vr7-floor-slab-tops');
 mesh(sides,null,sideColors,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),'vr7-floor-bevels');
 return {slabs:slabs.length,top:FLOOR_TOP};
}
