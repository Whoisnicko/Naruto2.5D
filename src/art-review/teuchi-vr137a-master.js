// VR13.7A — Teuchi, neutral adult civilian pose, native 64x96.
// Front costume informed by anime visual reference; other views reconstructed.
export const TEUCHI_MASTER=Object.freeze({id:'teuchi',width:64,height:96,columns:1,rows:4,feetY:92,worldW:1.65,worldH:2.4,directions:['down','left','right','up']});
const P={ink:'#393137',skin:'#c89476',skinLight:'#e0b097',skinShade:'#a87864',skinDeep:'#815a50',white:'#e9e7dc',whiteLight:'#faf7ee',whiteShade:'#c4c4b8',whiteDeep:'#989b92',hair:'#57514e',hairLight:'#817973',hairDark:'#393536',apron:'#535b75',apronLight:'#69758d',apronDark:'#373e55',pants:'#4b4c50',pantsLight:'#65666a',pantsDark:'#33353c',red:'#a7474b',redLight:'#ca6461',wood:'#9d7959',woodLight:'#c2a181',woodDark:'#624e43',eye:'#4c3836'};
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
function shoes(a,side,back){const {s,l,r}=a;
 if(!side){
 s([[15,43],[33,43],[34,54],[32,64],[32,66],[35,67],[35,69.5],[26,69.5],[24.5,67],[25,63],[24,53],[22.5,63],[22,66],[21,69.5],[12,69.5],[12,67],[16,64],[15,54]],'pants','ink');
 s([[16,48],[21,48],[22,54],[20.3,63],[17,63],[16.3,54]],'pantsLight');s([[29,48],[32,48],[32.5,55],[30.6,64],[27,64]],'pantsDark');
 for(const x of [16,26]){s([[x,64],[x+5.3,64],[x+5.3,67.8],[x,67.8]],'skin','ink')}
 s([[16,66],[21.5,66],[22,68],[21,69.5],[12,69.5],[12,67.5]],'wood','ink');
 s([[26,66],[31.5,66],[35,67.5],[35,69.5],[26,69.5],[25,68]],'wood','ink');
 l(13,68.7,20.5,68.7,'woodLight');l(26.7,68.7,34,68.7,'woodLight');
 if(!back){r(13.3,67,3.7,1,'skinLight');r(30.5,67,3.2,1,'skinLight');l(16,66.5,19.8,68,'apronDark');l(31.5,66.5,28.5,68,'apronDark')}
 }else{
 s([[16,43],[31,43],[32,54],[30,64],[31,66],[34,68],[33.5,69.5],[24.5,69.5],[23.5,67],[25,63],[23,53],[21,63],[21,66],[20,69.5],[10,69.5],[10,67.5],[16,64],[15,54]],'pants','ink');
 s([[16.5,48],[22.5,48],[22,55],[19.8,63],[17,63],[16,54]],'pantsLight');
 s([[25,48],[30,48],[31,54],[28.5,63],[25,63]],'pantsDark');
 for(const x of [16,25])s([[x,64],[x+5,64],[x+5,67.8],[x,67.8]],'skin','ink');
 s([[16,66],[21.5,66],[21,68.5],[20,69.5],[10,69.5],[10,67.5]],'wood','ink');s([[25,66],[30.5,66],[34,68],[33.5,69.5],[24.5,69.5],[23.5,68]],'woodDark','ink');
 l(11,68.5,20,68.5,'woodLight');r(11.7,67,3.6,1,'skinLight');l(15.5,66.4,19.8,68,'apronDark');
 }
}
function front(a,back){const {s,l,r}=a;
 // Broad but relaxed shoulders, sleeves rolled back to show forearms.
 s([[20,17],[28,17],[28.5,23],[19.5,23]],'skinShade','ink');
 s([[17,20],[12,23],['Q',8.6,27,8.5,34],[9.4,42],[11,47],[14.3,47],[16,43],[15.7,36],[19,32],[29,32],[32.3,36],[32,43],[33.7,47],[37,47],[38.6,42],[39.5,34],['Q',39.4,27,36,23],[31,20]],'white','ink');
 s([[12,25],[15,24],[16,28],[12.8,34],[13.5,40],[10,41],[9.8,34]],'whiteLight');s([[34,25],[37,28],[38.3,34],[37.5,41],[34,40],[34.7,35]],'whiteShade');
 s([[9.8,40],[15.2,40],[15.5,44],[14.3,47],[11,47],[10.3,44]],'skin','ink');s([[32.8,40],[38.2,40],[37.7,44],[37,47],[33.7,47],[32.5,44]],'skinShade','ink');
 l(11,42,14,42,'skinLight');l(12,45,12,46,'skinDeep');l(35,44,35,46,'skinDeep');
 s([[9.5,38.5],[15.5,38.5],[15.6,41],[9.8,41]],'whiteShade','ink');s([[32.4,38.5],[38.5,38.5],[38.2,41],[32.4,41]],'whiteShade','ink');
 s([[18,19],[21,19],[24,23],[27,19],[30,19],['Q',34,22,34,27],[32,35],[33,42],[31,44],[17,44],[15,42],[16,35],[14,27],['Q',14,23,18,19]],'white','ink');
 s([[17,23],[20,22],[24,28],[20.5,34],[18,40],[16.5,39],[17,34],[15.6,28]],'whiteLight');
 s([[30,22],[33,26],[31,34],[32,41],[27,42],[28,35],[27,30]],'whiteShade');
 if(!back){
 // Overlapping kimono lapels, not a ninja vest.
 s([[18.5,19],[21,18.5],[25.8,26],[29,19],[31,20],[28.6,28],[21.3,39],[18.6,38],[24,28]],'whiteLight','whiteDeep');
 l(30,20,25.5,29,'whiteDeep');l(25.5,29,19.4,38,'whiteDeep');
 }else{l(20,20,24,24,'whiteDeep');l(24,24,28,20,'whiteDeep');l(24,25,24,35,'whiteShade')}
 // Long blue-grey apron tied at the waist.
 s([[16,39],[32,39],[33,49],[34.2,62],[31,64],[17,64],[13.8,62],[15,49]],'apron','ink');
 s([[17,42],[22,43],[22.3,53],[20.8,61],[15.4,61.8],[16.5,52]],'apronLight');
 s([[29.5,42],[32,44],[33,61.7],[27.6,62.8],[28.5,53]],'apronDark');
 s([[16,38.5],[32,38.5],[32.7,42],[15.3,42]],'apronDark','ink');l(16.6,39.7,31.3,39.7,'apronLight');
 s([[23,39.2],[25,39.2],[26,41],[24,42.4],[22,41]],'apronLight','ink');s([[23,41],[19,43.5],[22,44],[24,42]],'apronDark','ink');s([[25,41],[29,43.5],[26,44],[24,42]],'apronDark','ink');
 if(!back){ // Compact pixel interpretation of the vertical Ichiraku mark 一楽.
 l(20.5,49,27.5,49,'redLight',2);
 l(24,52,24,59,'red',2);l(20.5,55,27.5,55,'red',2);l(21.5,52.7,26.5,52.7,'red');l(21.2,57.4,18.8,59.5,'red');l(26.8,57.4,29.2,59.5,'red');l(21.3,53,21.3,55,'red');l(26.7,53,26.7,55,'red');
 }
 // Mature face and characteristic tall white cook's cap.
 s([[16,9],[32,9],[33,14],[31,19],[27,22],[21,22],[17,19],[15,14]],'hair','ink');
 if(back){s([[17,12],[31,12],[31,17],[27,20],[21,20],[17,17]],'hair','ink');s([[18,13],[21,13],[21,18],[18,17]],'hairLight');s([[27,13],[31,13],[30,18],[27,20]],'hairDark')}
 else{
 s([[17,10],[31,10],[32,14],[30,18],[27,21.5],[24,22],[21,21.5],[18,18],[16,14]],'skin','ink');
 s([[18.2,12],[28.5,12],[29,15],[26.5,19.5],[23,20.5],[20,18.4]],'skinLight');
 s([[30,12],[31.2,14],[29.4,18],[27,21],[24,21],[27.6,18]],'skinShade');
 s([[16.2,12.7],[18,13.2],[18,16],[16.5,16.6],[15.4,14.5]],'skinShade','ink');s([[30,13.2],[31.8,12.7],[32.6,14.5],[31.5,16.6],[30,16]],'skinShade','ink');
 l(18.8,13.7,20.5,13.3,'eye');l(20.5,13.3,22.1,13.7,'eye');l(25.9,13.7,27.5,13.3,'eye');l(27.5,13.3,29.2,13.7,'eye');
 l(19,15.3,22,15,'skinDeep');l(26,15,29,15.3,'skinDeep');l(23.6,15,23,17,'skinShade');l(23,17,25,17.3,'skinDeep');
 l(20.5,17.8,19.8,19.1,'skinShade');l(27.5,17.8,28.2,19.1,'skinShade');l(21.3,18.6,23,19.4,'eye');l(23,19.4,25,19.4,'eye');l(25,19.4,26.7,18.6,'eye');
 }
 s([[15.7,10.9],[15.4,4.3],['Q',24,-.1,32.6,4.3],[32.3,10.9],['Q',24,9.3,15.7,10.9]],'white','ink');
 s([[16.8,4.7],['Q',21.2,2.5,24,2.6],[24,9.3],[16.8,9.8]],'whiteLight');s([[30,4.3],[31.6,5],[31.5,9.8],[27.5,9.3],[28.3,4]],'whiteShade');l(24,3,24,9.3,'whiteDeep');
 if(!back){l(18,7.9,20,7.6,'red');l(21.3,6.5,21.3,8.9,'red');l(20.4,7.6,22.5,7.6,'red');l(20.6,8.3,22.1,6.8,'red');l(20.5,6.7,22.3,8.7,'red')}
}
function side(a){const {s,l,r}=a;
 s([[19,17],[26,17],[27,23],[18.5,23]],'skinShade','ink');
 s([[18,20],[26,19],['Q',32,22,33,29],[32,37],[33,42],[29,44],[16,44],[14,40],[15,31],[14.4,26]],'white','ink');
 s([[17,23],[21,22],[23,28],[20,35],[17,39],[15.6,38],[16.5,31]],'whiteLight');s([[28,22],[31.8,28],[30.9,35],[31.8,41],[26,42],[27.3,34]],'whiteShade');
 s([[18,19],[20.5,18.5],[25,24],[22,31],[16,39],[15.6,36],[20,29],[22,24]],'whiteLight','whiteDeep');
 s([[16,39],[31,39],[32,48],[33.4,62],[30.4,64],[15,64],[13.5,62],[15,50]],'apron','ink');
 s([[16.5,43],[20.5,43],[22,50],[19.6,62],[15,62]],'apronLight');s([[28,43],[31,44],[32.4,61],[27,63],[27.6,53]],'apronDark');
 s([[15.7,38.5],[31.4,38.5],[32,42],[15.2,42]],'apronDark','ink');l(16,39.6,31,39.6,'apronLight');
 s([[24,22],[28,23],['Q',31,25,31,30],[29.3,35],[29.5,40],[28.5,47],[25.5,48],[23.3,45],[24,38],[23.2,32],[22.8,27]],'white','ink');
 s([[24.7,24],[27.2,24],[29,28],[27.8,34],[24.5,34],[24,28]],'whiteLight');
 s([[24,38],[29.6,38],[29,43],[28.5,47],[25.5,48],[23.6,45]],'skin','ink');l(25.4,40,25.4,45,'skinLight');l(27,45,27,47,'skinShade');
 s([[23.6,36.5],[29.6,36.5],[29.6,39.4],[23.6,39.4]],'whiteShade','ink');
 s([[15,9],[30,9],[31.5,14],[29,19],[24,22],[18,20],[14.5,15]],'hair','ink');
 s([[15,10],[24,10],[27,13],[26,17],[23,20],[20,22],[17.6,20],[15.8,18],[13.8,16],[14.9,14]],'skin','ink');
 s([[16,12],[22.5,12],[24,15],[21.6,18.8],[19.7,20.7],[16.5,17.5],[14.8,16]],'skinLight');
 s([[25,12],[28,12],[28.5,15],[26,17],[24,15]],'skinShade','ink');r(25.5,13.5,1.2,1.5,'skinLight');l(15.5,14.5,17.5,14.1,'eye');l(17.5,14.1,19.4,14.5,'eye');l(15.4,15.8,18.6,15.6,'skinDeep');l(16.3,18.1,18.4,18.8,'eye');l(19.5,17.7,20.4,19.1,'skinShade');
 s([[14.8,10.8],[14.5,4.5],['Q',22,0,31.6,4.3],[31.5,10.7],['Q',23,9.6,14.8,10.8]],'white','ink');
 s([[15.8,4.8],[21.7,2.8],[22,9.4],[15.8,9.8]],'whiteLight');s([[29,4.4],[30.6,5],[30.5,9.6],[26.7,9.5],[27.8,4.3]],'whiteShade');l(22,3,22,9.4,'whiteDeep');l(16,7.7,18.4,7.4,'red');
}
export function makeTeuchiMaster(){const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*96);const a=artist(g,d===2),sideView=d===1||d===2;shoes(a,sideView,d===3);if(sideView)side(a);else front(a,d===3);g.restore()}return c}
