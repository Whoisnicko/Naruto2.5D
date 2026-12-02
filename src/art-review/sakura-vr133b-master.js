// VR13.3B: redraw from the long-haired Part I Sakura color model sheet
// attributed to Studio Pierrot (Zerochan 3357532). Original raster adaptation.
// Neutral standing pose; profile reconstructed from the design, not traced.
// 64x96 native pixels, static views, no game integration.
export const SAKURA_MASTER_B=Object.freeze({id:'sakura',width:64,height:96,columns:1,rows:4,feetY:92,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const P={ink:'#392d39',hair:'#e8a0a5',hairLight:'#f6bfc0',hairDark:'#bc7185',skin:'#f2d3bc',skinLight:'#f8e0cc',skinShadow:'#d4aa99',skinDeep:'#ac8076',red:'#92233c',redLight:'#a83750',redDark:'#65172b',redMid:'#812039',white:'#eae8e5',whiteShade:'#bcb9bf',blue:'#203b66',blueDark:'#162840',blueLight:'#355780',metal:'#b9c4cf',metalDark:'#687889',metalLight:'#e8ebec',eye:'#34463f',iris:'#75a48b',shorts:'#344649',pouch:'#82797c',pouchLight:'#a39798'};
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


function ring(a,x,y,rx,ry,color,inside){const {s}=a;function ellipse(rx,ry){return Array.from({length:28},(_,i)=>[x+rx*Math.cos(i*Math.PI/14),y+ry*Math.sin(i*Math.PI/14)])}s(ellipse(rx,ry),color);s(ellipse(rx-1.1,ry-1.1),inside)}
function feet(a,side,back){const {s,l,r}=a;
 if(!side){
 s([[16.6,47],[23.5,47],[22.5,56],[21.5,63.5],[22.2,66.5],[20.7,69.5],[13,69.5],[12.5,67.5],[16.2,64],[16.8,57]],'skin','ink');
 s([[24.5,47],[31.5,47],[30.4,56],[31.2,64],[34.8,67.4],[34.4,69.5],[26,69.5],[24.5,67],[25.3,62],[24.8,56]],'skin','ink');
 s([[17.2,49],[20.5,49],[20.3,56],[19.2,63.3],[16.9,63.3]],'skinLight');s([[28.5,49],[30.5,49],[29.9,56],[30.6,64],[28.4,63.4],[27.8,56]],'skinShadow');
 s([[16,62.7],[21.7,62.7],[22.1,66.5],[20.7,69.5],[13,69.5],[12.5,67.5],[16.2,64]],'blue','ink');s([[25,62.7],[31.3,62.7],[31.4,64.7],[34.8,67.4],[34.4,69.5],[26,69.5],[24.5,67]],'blue','ink');
 l(16.3,64.3,21.5,64.3,'blueLight');l(25.4,64.3,30.8,64.3,'blueLight');l(16,66,21,66,'blueDark');l(26,66,31,66,'blueDark');
 if(!back){r(13.6,67.9,3.6,0.9,'skinLight');r(30.1,67.9,3.6,0.9,'skinLight')}
 }else{
 s([[24,48],[30,48],[29.5,57],[30.1,64],[33,67],[32.6,69.5],[24,69.5],[23.2,67],[24.8,63]],'skinShadow','ink');
 s([[24.8,62.7],[30,62.7],[30.1,64.9],[33,67],[32.6,69.5],[24,69.5],[23.2,67]],'blueDark','ink');
 s([[17,48],[23.2,48],[22.6,57],[21.1,63.5],[21.6,66.6],[19.9,69.5],[11.4,69.5],[11,67.7],[16,64],[17.3,56]],'skin','ink');
 s([[17.9,50],[21.3,50],[20.7,57],[19.6,63],[17,63]],'skinLight');
 s([[16,62.7],[21.3,62.7],[21.6,66.6],[19.9,69.5],[11.4,69.5],[11,67.7],[16,64]],'blue','ink');l(16.3,64.3,21,64.3,'blueLight');l(15.8,66,20.7,66,'blueDark');r(12,67.9,3.5,.9,'skinLight');
 }
}
function hairBack(a,side){const {s}=a;
 if(side){s([[15,12],[30,7],['Q',35,9,34.5,17],[34,24],['Q',33,30,35,33],[31,31],[29,35],[27,31],[24,33],[21,24],[15,23]],'hair','ink');s([[29,13],[33,14],[32.3,23],[33,30],[30,29],[28,32],[27,23]],'hairDark')}
 else{s([[14,12],[34,12],['Q',35,21,33.5,26],[35,33],[31,31],[29,34],[26,31],[24,34],[21,31],[18,34],[16,31],[13,33],[14.4,25]],'hair','ink');s([[14.8,18],[18,16],[18,27],[15,31]],'hairDark');s([[30,16],[33.5,17],[32.6,27],[33.6,31],[30,29]],'hairDark')}
}
function body(a,side,back){const {s,l,r}=a;
 if(!side){
 s([[20.8,15.5],[27.2,15.5],[27.5,23],[20.5,23]],'skin','ink');
 s([[15.1,22],[19,24],[16.8,30],[15.3,37],[15.2,43.4],['Q',13.3,45,11.8,43.6],[11.7,38],[12.2,30],[13,25]],'skin','ink');
 s([[32.8,22],[29,24],[31.2,30],[32.7,37],[32.8,43.4],['Q',34.7,45,36.2,43.6],[36.3,38],[35.8,30],[35,25]],'skin','ink');
 s([[12.8,30],[14.5,30],[14.5,37],[13.6,42.5],[12.6,42]],'skinLight');s([[34,30],[35.2,30],[35.5,39],[35,43],[33.8,42]],'skinShadow');
 s([[16,34],[32,34],[32,49],[24,50],[16,49]],'shorts','ink');
 // Dress falls to the knees with short sleeves and white edging.
 s([[19,19],[21.1,18],[24,21],[27,18],[29,19],['Q',33,19.6,35,24],[36,27],[32.2,30],[30.3,28],[29.5,32],[30.7,39],[31.6,48.9],['Q',24,51,16.4,48.9],[17.3,39],[18.5,32],[17.7,28],[15.8,30],[12,27],[13,24],['Q',15,19.6,19,19]],'red','ink');
 s([[17,21],[20,20],[23,23],[22.4,28],[20.2,31],[19,38],[18,46.5],[17.5,48],[16.9,47],[18.4,38],[19,31],[17.6,26],[15.4,28],[13.4,27]],'redLight');
 s([[30,21],[33,23],[34.8,27],[32.4,28.6],[29.9,26],[29,32],[30.1,40],[30.7,48],[27,49],[26,39],[27.3,33],[26,29]],'redDark');
 s([[18.3,28.6],[22.2,30],[26.5,29.8],[29,28.5],[28.9,31.2],[24.8,33],[20,32.4]],'redDark');
 l(13,27,15.9,29,'white');l(32.1,29,35,27,'white');l(17,48.5,23.8,49.7,'white');l(23.8,49.7,31,48.5,'white');
 if(!back){l(24,21.7,24,31,'metalDark');l(24,31,28,34,'metalDark');r(23.5,23,1,1.5,'metal');ring(a,24,43,3.7,4.2,'white','red')}
 else{ring(a,24,27,3,3.2,'white','red');s([[26.5,32],[31,32],['Q',33,35,30.5,37],[27,37],[25.5,35]],'pouch','ink');l(27,33,30.5,33,'pouchLight')}
 }else{
 s([[19.6,15.5],[26,15.5],[26.8,23],[19,23]],'skinShadow','ink');
 s([[16,34],[30,34],[30,49],[16,49]],'shorts','ink');
 s([[19,19],[22,18],[27,19],['Q',31,21,31.5,26],[29.4,31],[28.8,34],[30,42],[30.4,49],[25,50],[23,38],[19.5,49],[15,49],[16.2,39],[17.8,32],[16,27],[16.8,22]],'red','ink');
 s([[19.2,21],[22,21],[23,26],[20,32],[18.8,41],[17,48],[16,48],[17,39],[18.4,31],[17,26]],'redLight');
 s([[27.8,21],[30.1,25],[29,31],[28.2,34],[29.6,47],[27,48],[25.2,39],[26,32]],'redDark');
 l(15.7,48.4,19.2,48.4,'white');l(19.2,48.4,23,38,'white');l(23,38,25.2,49.2,'white');l(25.2,49.2,29.6,48.6,'white');
 s([[25,21],[28.4,22],[29.4,27],[27.6,30],[27.1,36],[27.3,43.2],['Q',25.9,45,23.9,43.4],[24,36],[23.7,29],[22.9,25]],'skin','ink');
 s([[25,21],[28.4,22],[29.4,27],[27.6,29],[24,28],[22.9,25]],'redMid','ink');l(24,28,27.6,29,'white');ring(a,26.1,24.9,1.7,2.1,'white','redMid');
 s([[28.1,33],[31.8,32.8],[32.5,36],[30.8,38],[28.2,37]],'pouch','ink');l(28.8,34,31.5,34,'pouchLight');
 }
}
function head(a,side,back){const {s,l,r}=a;
 if(!side){
 s([[15,10],['Q',15,3.3,23.8,3],['Q',32,3.3,33,10],[33,16],[30,21],[18,21],[15,16]],'hair','ink');
 s([[16,9],['Q',18,4.5,23.5,4.5],[27,5],[29,7],[24,7.2],[20,8],[17,12]],'hairLight');
 if(back){s([[16,10],[21,7],[25,8],[28,7],[32,10],[32,22],[30,29],[28,32],[25,29],[23,33],[20,29],[18,32],[16,26]],'hair','ink');s([[17,10],[22,8],[24,9],[22,23],[20,29],[18,27]],'hairLight');s([[29,10],[32,12],[31,25],[29,31],[26,28]],'hairDark');return}
 // Hairband across the crown; forehead remains open below center part.
 s([[16,7.1],['Q',24,3.8,32,7.1],[32,9],['Q',24,5.8,16,9.2]],'blueDark','ink');s([[20,5.8],[27.8,5.8],[29,7.5],[19.7,7.5]],'metal','metalDark');l(21,6.1,27,6.1,'metalLight');
 s([[18,9],['Q',20,8,24,10],['Q',28,8,30,9],[31,14],['Q',30.3,18.2,26.5,20.4],[24,21],[21.5,20.4],['Q',17.7,18.2,17,14]],'skin','ink');
 s([[19,10],[23.9,11],[29,10],[29.6,14],[28,17.6],[24,20],[20.8,18.4],[18.2,14]],'skinLight');
 s([[29.8,12],[30.1,15],[28.5,18.2],[24.8,20.2],[26.3,18.3],[28.2,15.2]],'skinShadow');
 // Center part and long tapered face-framing locks, clear wide forehead.
 s([[15.7,8],['Q',19.5,5.8,24,10],[21,9.2],[19,10.4],[18.4,15],[19,22],[20.5,27],[17,24],[15,20],[14.7,14]],'hair','ink');
 s([[16.3,8.4],[19.4,7.6],[21.3,8.2],[18.1,11],[17.2,17],[17.5,22],[15.9,19]],'hairLight');
 s([[24,10],['Q',28.7,5.8,32,8.2],[33.3,13],[32.5,21],[30,27],[29.5,21],[30.2,16],[29,10.5],[27,9.4]],'hair','ink');s([[29.5,8.3],[31.5,9],[32.2,14],[31.5,20],[30.5,16]],'hairLight');
 l(19.1,12.8,22.1,13.1,'hairDark');l(26,13.1,29,12.8,'hairDark');s([[19,14],[22.5,14],[22.1,15.7],[19.5,15.6]],'white','eye');s([[25.5,14],[29,14],[28.6,15.6],[26,15.7]],'white','eye');r(20.3,14,1.2,1.5,'iris');r(26.6,14,1.2,1.5,'iris');r(20.7,14.2,.6,.8,'eye');r(27,14.2,.6,.8,'eye');r(24,16.4,.7,.8,'skinShadow');l(23,18.5,25,18.5,'skinDeep');
 }else{
 s([[15,10],['Q',16,3,24,3],['Q',33,3,33.5,11],[33,17],[30,23],[25,23],[16,19]],'hair','ink');s([[16.5,9],[19,5.7],[24,4.6],[28,6],[24,7.7],[20,10]],'hairLight');
 s([[16,8],[23,5],[29,6],[30,8],[22,7.5],[16,10]],'blueDark','ink');s([[19,6.5],[23,5.6],[25,6.7],[20,8]],'metal','metalDark');
 s([[16.2,10],[23,9.5],[26,13],[25.3,16.6],[22.5,19.7],[19,21],[16.4,18.6],[15.2,16.9],[13.8,16],[15.4,14]],'skin','ink');s([[17,11],[22,10.7],[23,14],[21,17.5],[19,19.6],[16.7,17.7],[14.8,16]],'skinLight');
 s([[15.5,8.8],[20,7.5],[22,9],[19.5,11],[18.7,16],[19,22],[20,27],[16.8,24],[15.2,20],[15.1,14]],'hair','ink');s([[16.2,9],[19,8.4],[20,9],[17.8,12],[17.3,18],[16.4,16]],'hairLight');
 s([[25,8.5],[30,8],[32.5,13],[32,21],[30,28],[27,30],[26,25],[26,18]],'hair','ink');s([[28,9],[30.5,11],[31.2,17],[29.5,24],[28,27],[28,19]],'hairLight');
 l(14.8,12.8,17.5,13,'hairDark');s([[15,14],[17.5,14],[17.1,15.6],[15.2,15.5]],'white','eye');r(15.7,14,.9,1.3,'iris');l(16.1,18,17.4,18.2,'skinDeep');
 }
}
export function makeSakuraMasterB(){const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*96);const a=artist(g,d===2),side=d===1||d===2,back=d===3;feet(a,side,back);hairBack(a,side);body(a,side,back);head(a,side,back);g.restore()}return c}
