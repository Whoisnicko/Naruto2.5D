// VR13.5A — Shikamaru Nara, early Part I genin model.
// Original pixel adaptation of the front/profile/back turnaround:
// https://characterdesignreferences.com/art-of-animation-10/art-of-naruto
// 64x96 cells, four static views; left arm protector is asymmetric.
export const SHIKAMARU_MASTER=Object.freeze({id:'shikamaru',width:64,height:96,columns:1,rows:4,feetY:92,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const P={ink:'#29272e',hair:'#25262a',hairL:'#3d4044',hairD:'#1a1b20',skin:'#e8bea0',skinL:'#f5d4b5',skinD:'#b98672',face:'#95695d',eye:'#302b2b',white:'#e8e4df',gray:'#adb0ae',grayL:'#c9ccc8',grayD:'#7b8180',green:'#7b8b6f',greenD:'#52634d',mesh:'#817b70',meshD:'#514d48',pants:'#514846',pantsL:'#665a55',pantsD:'#383338',blue:'#354764',blueL:'#536b89',blueD:'#242e43',metal:'#b4c0c8',metalD:'#667684',wrap:'#e2ded5',wrapD:'#a6a9a8',pouch:'#504c47'};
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




function emblem(a,x,y,rx,ry){const {s,l}=a;const ring=(u,v)=>Array.from({length:24},(_,i)=>[x+u*Math.cos(i*Math.PI/12),y+v*Math.sin(i*Math.PI/12)]);s(ring(rx,ry),'greenD');s(ring(rx-.7,ry-.7),'gray');l(x,y-ry+.5,x,y+ry-.5,'greenD')}
function frontBody(a,back){const {s,l,r}=a;
 // Cropped trousers, visible calves, blue open-toed sandals.
 for(const [x,shade] of [[17,false],[26,true]]){
 const orient=pts=>pts.map(([u,v])=>[shade?2*x+5-u:u,v]);
 s(orient([[x,52],[x+5.5,52],[x+5,63],[x+6,66],[x+5,69.5],[x-4,69.5],[x-4,67.4],[x,63]]),shade?'skinD':'skin','ink');
 s([[x,62],[x+5.4,62],[x+5.6,64.7],[x,64.7]],'wrap','ink');l(x+.4,63.4,x+5,63.4,'wrapD');
 s(orient([[x,64],[x+5,64],[x+6,66],[x+5,69.5],[x-4,69.5],[x-4,67.4]]),'blue','ink');l(x+.4,65.2,x+4.8,65.2,'blueL');if(!back)r(shade?x+4.4:x-3,68,3.6,.9,'skinL');
 }
 s([[15.5,40],[32.5,40],[33.5,49],[32.5,58],[25.5,58.5],[24,50],[22.5,58.5],[15.5,58],[14.5,49]],'pants','ink');
 s([[16,42],[22,42],[22.6,49],[20.6,56.7],[16.2,57]],'pantsL');s([[29,42],[32,42],[32.7,49],[31.7,57],[27.5,57],[26,50]],'pantsD');
 l(24,43,24,49,'pantsD');l(18,43,21,44,'pantsD');l(27,44,30,43,'pantsD');
 const bx=back?26:15.5;for(const y of [48,50.3]){r(bx,y,6.8,1.6,'wrap');l(bx,y+1.4,bx+6.6,y+1.4,'wrapD')}
 const px=back?31.5:13.2;s([[px,47],[px+2.6,47],[px+2.6,54],[px,54]],'blueD','ink');
 // Relaxed arms; shoulders and wrists drawn with natural bends.
 s([[15.5,24],[19,26],[16,32],[14.4,38],[14.7,44.7],['Q',13,47,11.1,45.3],[10.6,39],[11.5,32],[11.9,27]],'skin','ink');
 s([[32.5,24],[29,26],[32,32],[33.6,38],[33.3,44.7],['Q',35,47,36.9,45.3],[37.4,39],[36.5,32],[36.1,27]],'skinD','ink');
 s([[12.2,32],[14.7,32],[13.4,38],[13.7,44],[12,44]],'skinL');l(12.5,44,12.5,45.2,'face');l(35,44,35,45.2,'face');
 s([[20.5,18.5],[27.5,18.5],[28,25],[20,25]],'skin','ink');
 // Mesh shirt under cropped gray jacket. Restrict net pattern to center panel.
 s([[19,23],[29,23],[31.5,40.5],[16.5,40.5]],'mesh','ink');
 if(!back){for(let y=25;y<=39;y+=3){for(let x=20;x<=28;x+=3){if((x+y)%2===0)l(x,y,x+1,y+1,'meshD');else l(x,y,x-1,y+1,'meshD')}}}
 s([[19,21],[21,23],[20,28],[20.6,33],[18,37],[16.5,39],[13.5,35],[14.4,32],[11.2,30],[12.5,25],['Q',15,22,19,21]],'gray','ink');
 s([[29,21],[27,23],[28,28],[27.4,33],[30,37],[31.5,39],[34.5,35],[33.6,32],[36.8,30],[35.5,25],['Q',33,22,29,21]],'gray','ink');
 s([[15,24],[18.7,22.5],[19.4,26],[18,31],[17.4,33],[14.2,31],[12.6,29]],'grayL');s([[31,24],[34,25],[35.6,29],[33.2,31],[31.5,34],[29.5,32]],'grayD');
 l(19,22,20.5,25,'green');l(20.5,25,20,32,'greenD');l(20,32,16.8,38,'green');l(29,22,27.5,25,'green');l(27.5,25,28,32,'greenD');l(28,32,31.2,38,'green');
 l(11.7,30,14.9,31.5,'greenD');l(33.1,31.5,36.3,30,'greenD');
 if(back){
 s([[19,21],[29,21],[32.5,25],[32,34],[31,39],[17,39],[16,34],[15.5,25]],'gray','ink');
 s([[17.5,24],[22,23],[22,37],[18,37]],'grayL');s([[29,24],[31,25],[30.5,37],[27,38]],'grayD');l(17,38,31,38,'green');emblem(a,24,29.8,4.4,4.7);
 s([[26.2,39],[30.8,39],[31.4,43],[28.5,44.4],[25.7,42]],'pouch','ink');l(26.4,40,30.2,40,'grayD');
 }else{l(20.5,23.4,27.5,23.4,'greenD');}
 const arm=back?12.4:33.2;s([[arm,27],[arm+3.6,26.6],[arm+4,30.2],[arm,31]],'blue','ink');r(arm+.5,27.6,2.6,1.6,'metal');l(arm+1,28,arm+2.4,28,'metalD');
 s([[17,40],[31,40],[31.5,42],[16.5,42]],'pantsD','ink');r(23,40.3,2,1.2,'metalD');
}
function frontHead(a,back){const {s,l,r}=a;
 // Pineapple-shaped high ponytail and receding zig-zag hairline.
 s([[21,9],[20,5],[17,3.5],[22,4.4],[22,1.5],[25,4],[27,.9],[28,4.3],[32,2.3],[30,6],[33,5.6],[30,9],[26,11]],'hair','ink');s([[23,5],[25,4.8],[27,3.8],[27,6.2],[29,5.6],[26,9]],'hairL');
 s([[17,13],['Q',17,7,24,7],['Q',31,7,31,13],[30.5,17],[27.5,20],[20.5,20],[17.5,17]],'hair','ink');s([[18.5,12],['Q',20,8,24,8.2],[26,9],[22,11],[19,13]],'hairL');
 if(back){s([[18,13],[22,10],[27,10],[30,13],[29,17],[26,20],[22,20],[19,17]],'hair','ink');s([[19,12],[22,10.8],[24,11.2],[22,16],[20,17]],'hairL');s([[27,11],[29,13],[28,18],[25,20]],'hairD');r(21,19.2,6,1.5,'skinD');return}
 s([[17.7,13.5],[16.5,14.5],[17.2,17.1],[19,17.5],[19.2,14.2]],'skinD','ink');s([[30.3,13.5],[31.5,14.5],[30.8,17.1],[29,17.5],[28.8,14.2]],'skinD','ink');
 s([[18.3,11.5],[20,12.3],[21,11.6],[22.5,12.5],[24,11.7],[25.5,12.5],[27,11.6],[28.5,12.2],[29.7,11.5],[30,15.5],['Q',29.1,19.3,25.5,21.5],[22.5,21.5],['Q',18.6,19.2,18,15.5]],'skin','ink');
 s([[19,13],[22,13],[24,13.2],[28,12.9],[28.8,15.5],[26.5,19],[24,20.7],[21,19.1],[19,16]],'skinL');
 s([[29,13.5],[29.5,16],[27.5,19.5],[25,21],[24,20.4],[26,18.8],[28,16]],'skinD');
 l(19,14.1,22.7,14.8,'hair');l(25.3,14.8,29,14.1,'hair');r(19.7,15.1,2.7,.85,'white');r(25.6,15.1,2.7,.85,'white');r(21.1,15.1,.9,1,'eye');r(26.1,15.1,.9,1,'eye');r(23.7,17,.7,.8,'face');l(22.5,19,25.4,19.2,'face');r(17.2,17.1,.9,1.2,'metal');r(30,17.1,.9,1.2,'metal');
}
function side(a,leftArm){const {s,l,r}=a;
 // Side pose: distinct near/far legs and shorter trousers.
 s([[24,51],[29.5,51],[29,62],[30,65],[33,67.5],[32.6,69.5],[24,69.5],[23,67],[24.5,62]],'skinD','ink');s([[24,62],[29.5,62],[30,65],[33,67.5],[32.6,69.5],[24,69.5],[23,67]],'blueD','ink');
 s([[17,51],[23,51],[22,62],[21.5,65],[22,67],[20,69.5],[11,69.5],[11,67.5],[16,64]],'skin','ink');s([[16,62],[22,62],[21.5,65],[22,67],[20,69.5],[11,69.5],[11,67.5]],'blue','ink');l(17,64,21,64,'blueL');r(12,68,3,.9,'skinL');
 s([[16,40],[29,40],[31,49],[29.5,58],[24,58],[22.7,52],[21.8,58],[15.5,58],[14.5,49]],'pants','ink');s([[16,43],[21.5,43],[22,49],[20,57],[16,57]],'pantsL');s([[27,43],[29,43],[30,49],[28.5,57],[25,57]],'pantsD');
 if(!leftArm){for(let y of [48,50.3])r(15.3,y,6.5,1.6,'wrap');s([[14.3,47],[16.5,47],[16.5,54],[14.3,54]],'blueD','ink')}
 s([[19,18.5],[26,18.5],[27,25],[19,25]],'skinD','ink');
 s([[18,22],[26,21],[29,25],[30,33],[30,39],[16,41],[14,37],[15,28]],'gray','ink');
 s([[16.2,26],[19,24],[20,30],[18,36],[16,39],[15.3,36]],'mesh','ink');for(let y=27;y<=35;y+=3)l(17,y,18,y+1,'meshD');
 s([[20,23],[24,23],[25,28],[24,34],[21,38],[18,39],[20,34]],'grayL');s([[27,24],[29,26],[29,34],[29.5,38],[25,39]],'grayD');l(18,23,19.4,27,'green');l(19.4,27,18.4,34,'green');l(18.4,34,16.5,39,'greenD');l(18,39,29,39,'greenD');
 s([[24,24],[28,25],[30,29],[29,33],[28,39],[28,44.7],['Q',26.5,47,24.6,45.4],[24,39],[24,33],[22.5,29]],'skin','ink');s([[24,24],[28,25],[30,29],[28.5,32],[24,31],[22.5,29]],'gray','ink');s([[24,25],[27,25.5],[28,28],[26.5,30.4],[24,30]],'grayL');l(24,31,28.5,32,'greenD');
 if(leftArm){s([[24,28],[28.5,28],[29,31],[24,31]],'blue','ink');r(25,28.7,2.7,1.6,'metal');l(25.5,29,27,29,'metalD')}else emblem(a,26,27.5,1.8,2);
 s([[28.5,39],[31,39],[32,42],[30,44],[28,42]],'pouch','ink');l(29,40,31,40,'grayD');
 s([[25,9],[26,5],[24,2],[29,4],[31,1],[31.5,4],[36,2],[34,5],[38,4.8],[35,7],[33,10],[29,11]],'hair','ink');s([[28,5],[31,4],[32,6],[35,6],[31,9]],'hairL');
 s([[15,13],['Q',15,7,23,7],['Q',30,7,31,12],[29,17],[26,20],[18,19],[14,16]],'hair','ink');s([[16,12],['Q',18,8,23,8],[25,9],[21,11],[17,14]],'hairL');
 s([[16,11.5],[18,12.4],[19.5,11.5],[21,12.7],[23,11.7],[24,13.5],[24,16.5],[22.5,19],[19,21.5],[16.5,19],[15.2,17.5],[13.5,16.3],[15,15]],'skin','ink');s([[16.8,13],[21.8,13],[22.6,15.5],[21,18.5],[19,20.2],[16.7,18],[14.5,16.3],[16,15]],'skinL');s([[24,13],[26,13],[26,16.5],[24,18],[22.7,16]],'skinD','ink');r(24,14.1,1,1.5,'skinL');r(24,17.4,.9,1.3,'metal');l(15.6,14,19,14.6,'hair');r(16.4,15,2.5,.8,'white');r(17.3,15,.9,1,'eye');l(15.7,18.5,17.7,18.5,'face');
}
export function makeShikamaruMaster(){const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*96);const a=artist(g,d===2);if(d===1||d===2)side(a,d===1);else{frontBody(a,d===3);frontHead(a,d===3)}g.restore()}return c}
