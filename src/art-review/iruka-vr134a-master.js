// VR13.4A — Iruka Umino, Part I, reference-based neutral pose.
// Source: Naruto-Expo Iruka settei (front/profile), anime palette.
// Four static native 64x96 cells; side silhouette mirrored.
export const IRUKA_MASTER=Object.freeze({id:'iruka',width:64,height:96,columns:1,rows:4,feetY:92,worldW:1.6,worldH:2.4,directions:['down','left','right','up']});
const P={ink:'#292a32',hair:'#45332e',hairLight:'#685046',hairDark:'#302522',skin:'#c9946c',skinLight:'#e1b58b',skinShadow:'#a56c4d',scar:'#925b46',eye:'#29282a',white:'#e9ded0',navy:'#303e50',navyLight:'#44576a',navyDark:'#212b3a',vest:'#82916c',vestLight:'#a3ad87',vestShade:'#687957',vestDark:'#4e6047',metal:'#a6b0b8',metalLight:'#d1d8da',metalDark:'#65727b',wrap:'#c3c5b8',wrapShade:'#8b9691',red:'#a85a54',redDark:'#754442',pouch:'#655b52'};
function artist(g,mirror=false){
 const pixel=(x,y,c)=>{if(x<0||x>=64||y<0||y>=96)return;g.fillStyle=P[c];g.fillRect(mirror?63-x:x,y,1,1)};
 function points(path){let out=[],x=0,y=0;for(const v of path){if(v[0]==='C'){const [_,a,b,c,d,e,f]=v;for(let i=1;i<=12;i++){const t=i/12,u=1-t;out.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*e,u*u*u*y+3*u*u*t*b+3*u*t*t*d+t*t*t*f])}x=e;y=f}else if(v[0]==='Q'){const [_,a,b,c,d]=v;for(let i=1;i<=10;i++){const t=i/10,u=1-t;out.push([u*u*x+2*u*t*a+t*t*c,u*u*y+2*u*t*b+t*t*d])}x=c;y=d}else{[x,y]=v;out.push(v)}}return out}
 function shape(path,c,outline=null){const pts=points(path).map(([x,y])=>[x*4/3,y*4/3]);const xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1]),x0=Math.max(0,Math.floor(Math.min(...xs))),x1=Math.min(63,Math.ceil(Math.max(...xs))),y0=Math.max(0,Math.floor(Math.min(...ys))),y1=Math.min(95,Math.ceil(Math.max(...ys)));const mask=new Uint8Array(64*96);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[d,e]=pts[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside}if(inside)mask[y*64+x]=1}
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!mask[y*64+x])continue;const edge=outline&&(!mask[y*64+x-1]||!mask[y*64+x+1]||!mask[(y-1)*64+x]||!mask[(y+1)*64+x]);pixel(x,y,edge?outline:c)}}
 function line(x,y,x2,y2,c,width=1){let a=Math.round((x)*4/3),b=Math.round((y)*4/3),d=Math.round((x2)*4/3),e=Math.round((y2)*4/3),dx=Math.abs(d-a),sx=a<d?1:-1,dy=-Math.abs(e-b),sy=b<e?1:-1,err=dx+dy;while(true){pixel(a,b,c);if(width>1)pixel(a,b+1,c);if(a===d&&b===e)break;const z=2*err;if(z>=dy){err+=dy;a+=sx}if(z<=dx){err+=dx;b+=sy}}}
 const rect=(x,y,w,h,c)=>{for(let yy=Math.round((y)*4/3);yy<Math.round(((y+h))*4/3);yy++)for(let xx=Math.round((x)*4/3);xx<Math.round(((x+w))*4/3);xx++)pixel(xx,yy,c)};
 return {s:shape,l:line,r:rect};
}



function front(a,back){
 const {s,l,r}=a;
 // Loose trousers and wrapped ankles, neutral stance.
 s([[15,41],[33,41],[34,52],[32,62],[31,64],[34,67],[35,69.5],[26,69.5],[24.8,67],[25,62],[24,51],[23,62],[22.2,66],[21,69.5],[12,69.5],[12,67],[16,64],[15,61],[14,52]],'navy','ink');
 s([[16,44],[22,44],[22,51],[20,58],[20.5,62],[16.5,61],[15.5,52]],'navyLight');
 s([[29,44],[32,44],[33,52],[30.5,62],[27,62],[27.5,54]],'navyDark');
 for(const x of [16,26]){s([[x,61],[x+5.5,61],[x+5,66],[x,66]],'wrap','ink');for(const y of [62.5,64])l(x+.5,y,x+4.8,y,'wrapShade');}
 s([[16,65],[21.5,65],[22,67],[20.5,69.5],[12,69.5],[12.5,67]],'navy','ink');
 s([[26,65],[31.5,65],[34.5,67],[35,69.5],[26,69.5],[25,67]],'navy','ink');
 if(!back){r(13,68,4,1,'skinLight');r(30,68,4,1,'skinLight')}
 const tx=back?28:16;for(let i=0;i<3;i++)r(tx,48+i*1.6,5.5,1,'wrap');
 // Rolled sleeves and relaxed hands.
 s([[16,23],[11,25],[8,31],[8.5,39],[9.5,45],[12,47],[15,45],[15,38],[17,32],[31,32],[33,38],[33,45],[36,47],[38.5,45],[39.5,39],[40,31],[37,25],[32,23]],'navy','ink');
 s([[11,27],[14,25],[15,28],[12,34],[12,38],[10,39],[9.5,32]],'navyLight');
 s([[35,27],[37,27],[38.8,33],[37,39],[35,37]],'navyDark');
 s([[9,39],[14.6,39],[14.8,45],[12.2,46.5],[10,45.2]],'skin','ink');
 s([[33.5,39],[39,39],[38,45.2],[35.8,46.5],[33.4,45]],'skinShadow','ink');
 r(9,37.5,6,2,'navyLight');r(33,37.5,6,2,'navyLight');l(11,43,11.5,45,'skinShadow');l(36,43,36.5,45,'scar');
 // High-collared protective vest with rounded shoulder flaps and pockets.
 s([[18,20],[21,19],[27,19],[30,20],[35,25],[33,31],[32.5,41],[31,44],[17,44],[15.5,41],[15,31],[13,25]],'vest','ink');
 s([[17,24],[22,23],[23,26],[22.5,39],[17,40],[16.5,31]],'vestLight');
 s([[29,23],[33,25],[31.5,31],[31.5,40],[26,41],[27,30]],'vestShade');
 s([[17,40],[31.5,40],[32,43],[17,43]],'vestShade','ink');
 if(!back){
 l(24,25,24,42,'vestDark');
 for(const x of [17.5,26]){s([[x,28],[x+5.6,28],[x+5.6,37],[x,37]],'vestShade','vestDark');for(let j=0;j<3;j++){r(x+.45+j*1.7,28.5,1.15,7.7,'vestLight');r(x+.45+j*1.7,32,1.15,1,'vestDark')}}
 }else{
 s([[20,29],[24,27.5],[28,29],[29,33],[26,37],[22,37],[19,33]],'red','vestDark');
 s([[22,30],[26,30],[27,32],[25,34],[23,33],[24,32]],'vestShade');l(24,32,26,34,'redDark');
 }
 s([[17,20],[20,19],[22,23],[21,27],[16,27],[14,25]],'vestLight','vestDark');
 s([[28,19],[31,20],[34,25],[32,27],[27,27],[26,23]],'vest','vestDark');
 r(17,24,1.3,1.3,'metal');r(30,24,1.3,1.3,'metal');
 s([[20,18],[28,18],[29,22],[27,25],[21,25],[19,22]],'navyDark','ink');
 s([[19,19],[21,18],[22,23],[21,25],[18,23]],'vestLight','vestDark');s([[27,18],[29,19],[30,23],[27,25],[26,23]],'vest','vestDark');
 // Neck and brown tied hair, ponytail projecting above crown.
 s([[21,15],[27,15],[27,21],[21,21]],'skinShadow','ink');
 s([[22,6],[23,3],[21,1],[26,2],[28,0.8],[28,3],[32,1.5],[31,4],[34,4],[31,7],[28,9]],'hair','ink');
 s([[25,3],[28,2],[28,4],[31,3],[29,6]],'hairLight');
 s([[16,9],['Q',17,5,24,5],['Q',31,5,32,10],[32,15],[29,19],[20,19],[16,15]],'hair','ink');
 if(back){s([[17,10],[22,7],[28,7],[31,10],[30,15],[27,19],[21,19],[18,15]],'hair','ink');s([[19,9],[24,7],[26,8],[23,13],[20,15]],'hairLight');s([[27,9],[30,11],[29,16],[26,19]],'hairDark');r(20,16,8,2,'navyDark');return}
 s([[17,10],[31,10],[31.5,14],[29.5,18],[26,21],[22,21],[18.5,18],[16.5,14]],'skin','ink');
 s([[18.4,12],[28,12],[29,15],[26,19],[23,20],[20,18]],'skinLight');
 s([[29.5,12],[31,14],[29,18],[26,20],[25,19]],'skinShadow');
 s([[16,8.8],[32,8.8],[32,12.6],[16,12.6]],'navyDark','ink');
 s([[19,9.3],[29,9.3],[29.4,12],[18.6,12]],'metal','metalDark');l(19.5,9.7,28.5,9.7,'metalLight');
 l(23,10.4,25.3,10.4,'metalDark');l(25.3,10.4,25,11.5,'metalDark');l(25,11.5,23.8,11,'metalDark');
 l(18.6,13.5,22.4,13.8,'hairDark');l(25.6,13.8,29.4,13.5,'hairDark');r(19.3,14.3,3,1,'white');r(25.7,14.3,3,1,'white');r(20.5,14.2,1,1.2,'eye');r(26.6,14.2,1,1.2,'eye');
 // The signature horizontal nose scar, intentionally legible at native scale.
 l(18.3,16.1,23,15.8,'scar');l(23,15.8,25,16.2,'scar');l(25,16.2,29.7,16.1,'scar');r(23.7,17.2,.8,.8,'skinShadow');l(22.3,18.7,26,18.7,'scar');
}
function side(a){
 const {s,l,r}=a;
 s([[17,42],[30,42],[31,51],[29,62],[30,65],[33,68],[32,69.5],[24,69.5],[23,66],[24,60],[22,53],[21,61],[21,66],[19,69.5],[10,69.5],[11,67],[16,64],[15,53]],'navy','ink');
 s([[17,44],[22,44],[23,51],[20,59],[17,62],[16,53]],'navyLight');s([[26,44],[29,44],[30,51],[28,61],[25,61]],'navyDark');
 for(const x of [16,24]){s([[x,61],[x+5,61],[x+5,66],[x,66]],'wrap','ink');l(x+.5,63,x+4.5,63,'wrapShade')}
 s([[16,65],[21,65],[21,67],[19,69.5],[10,69.5],[11,67]],'navy','ink');s([[24,65],[29,65],[33,68],[32,69.5],[24,69.5]],'navyDark','ink');r(11.5,68,4,1,'skinLight');
 for(let i=0;i<3;i++)r(16,48+i*1.6,5,1,'wrap');
 s([[18,20],[27,20],[31,24],[33,31],[31,42],[29,44],[16,44],[14,41],[15,29]],'vest','ink');
 s([[17,25],[21,23],[22,30],[19,39],[16,40],[16,30]],'vestLight');s([[28,25],[31,28],[30,41],[26,42]],'vestShade');
 s([[16,29],[20,28],[20,36],[16,36]],'vestShade','vestDark');for(let j=0;j<2;j++)r(16.5+j*1.5,29,1,6,'vestLight');
 s([[17,40],[30,40],[30,43],[16,43]],'vestShade','vestDark');
 s([[25,24],[29,25],[32,31],[30,36],[29,40],[28,46],[25,47],[23,45],[24,39],[23,34],[23,28]],'navy','ink');
 s([[25,27],[28,26],[30,31],[28,34],[25,34]],'navyLight');
 s([[24,40],[29,40],[28,46],[25,47],[23.8,45]],'skin','ink');r(24,38,5,2,'navyLight');l(26,44,26,46,'skinShadow');
 s([[23.5,26],[27.5,25],[30,28],[28,31],[24,30]],'red','navyDark');s([[25,27],[27.5,26.5],[28,28.5],[26,29]],'navyLight');
 s([[18,18],[26,18],[29,21],[29,24],[24,26],[17,24],[16,21]],'vestLight','vestDark');s([[20,18],[26,18],[26,22],[21,23]],'navyDark');
 s([[20,15],[26,15],[26,20],[20,20]],'skinShadow','ink');
 // Rear ponytail and tied crown follow the side model sheet.
 s([[26,6],[28,3],[27,1],[31,3],[34,1.5],[33,4],[37,3],[35,6],[37,7],[33,9],[31,12],[28,10]],'hair','ink');
 s([[30,4],[34,3.5],[32,6],[34,6],[31,8]],'hairLight');
 s([[15,10],['Q',16,5,23,5],['Q',30,5,31,10],[30,15],[26,19],[18,18],[14,14]],'hair','ink');
 s([[15,10],[24,10],[27,13],[25,17],[22,20],[18,20],[15,17],[13,16],[14,14]],'skin','ink');
 s([[16,12],[22,12],[23,15],[21,18],[18,19],[15,16],[14.5,15]],'skinLight');
 s([[25,12],[28,12],[28,15],[25,17],[23,15]],'skinShadow','ink');r(25,13.2,1,1.5,'skinLight');
 s([[14,9],[29,8.5],[30,12],[14,12.5]],'navyDark','ink');s([[15,9.5],[21,9],[22,11.5],[15,12]],'metal','metalDark');l(16,9.8,20.5,9.5,'metalLight');
 l(15,13.5,19.5,13.7,'hairDark');r(16,14.2,2.8,1,'white');r(16.8,14.1,1,1.2,'eye');l(14.5,16,19.5,15.8,'scar');l(16,18.1,18.5,18.1,'scar');
}
export function makeIrukaMaster(){const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*96);const a=artist(g,d===2);if(d===1||d===2)side(a);else front(a,d===3);g.restore()}return c}
