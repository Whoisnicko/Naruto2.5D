// VR13.3A — Sakura Haruno, classic Team 7, early long-haired design.
// 48x72 native, binary alpha, curves sampled at pixel centers. Static art only.
export const SAKURA_MASTER=Object.freeze({id:'sakura',width:48,height:72,columns:1,rows:4,feetY:69,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const P=Object.freeze({ink:'#332a3a',hair:'#d78d9c',hairLight:'#f4b4ba',hairMid:'#e6a0aa',hairDark:'#ae647e',skin:'#ebba9e',skinLight:'#f8d6b8',skinShadow:'#c88b7a',skinDeep:'#995e61',red:'#a93650',redLight:'#cc5268',redDark:'#76283f',redMid:'#b94660',white:'#e8e4df',whiteShade:'#bdb7bc',blue:'#344661',blueDark:'#243149',blueLight:'#526683',metal:'#aebcc6',metalDark:'#637487',metalLight:'#e2e7e6',eye:'#344f43',iris:'#699371',shorts:'#465260'});
function artist(g,mirror=false){
 const pixel=(x,y,c)=>{if(x<0||x>=48||y<0||y>=72)return;g.fillStyle=P[c];g.fillRect(mirror?47-x:x,y,1,1)};
 function points(path){let out=[],x=0,y=0;for(const v of path){if(v[0]==='C'){const [_,a,b,c,d,e,f]=v;for(let i=1;i<=12;i++){const t=i/12,u=1-t;out.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*e,u*u*u*y+3*u*u*t*b+3*u*t*t*d+t*t*t*f])}x=e;y=f}else if(v[0]==='Q'){const [_,a,b,c,d]=v;for(let i=1;i<=10;i++){const t=i/10,u=1-t;out.push([u*u*x+2*u*t*a+t*t*c,u*u*y+2*u*t*b+t*t*d])}x=c;y=d}else{[x,y]=v;out.push(v)}}return out}
 function shape(path,c,outline=null){const pts=points(path).map(([x,y])=>[x,y]);const xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1]),x0=Math.max(0,Math.floor(Math.min(...xs))),x1=Math.min(47,Math.ceil(Math.max(...xs))),y0=Math.max(0,Math.floor(Math.min(...ys))),y1=Math.min(71,Math.ceil(Math.max(...ys)));const mask=new Uint8Array(48*72);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[d,e]=pts[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside}if(inside)mask[y*48+x]=1}
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!mask[y*48+x])continue;const edge=outline&&(!mask[y*48+x-1]||!mask[y*48+x+1]||!mask[(y-1)*48+x]||!mask[(y+1)*48+x]);pixel(x,y,edge?outline:c)}}
 function line(x,y,x2,y2,c,width=1){let a=Math.round(x),b=Math.round(y),d=Math.round(x2),e=Math.round(y2),dx=Math.abs(d-a),sx=a<d?1:-1,dy=-Math.abs(e-b),sy=b<e?1:-1,err=dx+dy;while(true){pixel(a,b,c);if(width>1)pixel(a,b+1,c);if(a===d&&b===e)break;const z=2*err;if(z>=dy){err+=dy;a+=sx}if(z<=dx){err+=dx;b+=sy}}}
 const rect=(x,y,w,h,c)=>{for(let yy=Math.round(y);yy<Math.round((y+h));yy++)for(let xx=Math.round(x);xx<Math.round((x+w));xx++)pixel(xx,yy,c)};
 return {s:shape,l:line,r:rect};
}

function legs(a,side=false,back=false){
 const {s,l,r}=a;
 if(!side){
 s([[17,47],[24,47],[22.8,58],[21.3,64],[22,67],[21,69.8],[12.5,69.8],[12,67.8],[16.5,64],[17.1,56]],'skin','ink');
 s([[24,47],[31,47],[30.7,57],[31.5,64],[35,67.6],[34.5,69.8],[26,69.8],[24.7,67],[25,61],[24.7,55]],'skinShadow','ink');
 s([[18,52],[21.4,52],[20.3,61],[17.5,62]],'skinLight');
 s([[17.2,58],[22.2,58],[21.6,64],[16.4,64]],'white','ink');s([[25,58],[31,58],[31.5,64],[25,64]],'whiteShade','ink');
 l(17.2,60,21.6,60,'whiteShade');l(17,62,21.4,62,'whiteShade');
 s([[16.5,63],[21.6,63],[22,67],[21,69.8],[12.5,69.8],[12,68],[16,65]],'blueDark','ink');s([[25,63],[31.4,63],[32,65],[35,67.6],[34.5,69.8],[26,69.8],[24.7,67]],'blueDark','ink');
 s([[17,64],[19.5,64],[20,67],[14,68]],'blue');s([[26,64],[29.3,64],[32.8,68],[27,67]],'blue');
 if(!back){r(13,68,3,1,'skin');r(31,68,3,1,'skin')}
 }else{
 s([[24,48],[30,48],[29.4,63],[32.8,67],[33,69.8],[24,69.8],[23,67],[24.5,62]],'skinShadow','ink');
 s([[24.5,58],[29.6,58],[29.6,64],[24,64]],'whiteShade','ink');
 s([[24,63],[29.8,63],[30.5,65],[33,68],[32,69.8],[24,69.8],[23,67]],'blueDark','ink');
 s([[16.7,47],[23.7,47],[22.8,56],[21.2,63],[21.8,67],[20,69.8],[11,69.8],[11,67.7],[15.8,64]],'skin','ink');
 s([[17.5,54],[21.5,54],[20,62],[17,62]],'skinLight');
 s([[16.7,58],[22.2,58],[21.4,64],[15.8,64]],'white','ink');l(16.5,60,21.6,60,'whiteShade');l(16.3,62,21.2,62,'whiteShade');
 s([[15.8,63],[21.4,63],[21.8,67],[20,69.8],[11,69.8],[11,67.7]],'blueDark','ink');s([[16.5,64],[19.5,64],[19.8,67],[13,68]],'blue');r(12,68,3,1,'skin');
 }
 s(side?[[16,43],[30,43],[30,52],[25,53],[23,50],[22,53],[16,52]]:[[15,43],[33,43],[32,52],[25,53],[24,50],[23,53],[16,52]],'shorts','ink');
}
function rearHair(a,side){
 const {s}=a;
 if(side){
 s([[16,15],[31,13],['Q',36,18,35,27],[36,33],['Q',35,39,39,43],[33,42],[31,46],[27,43],[24,44],[23,30],[15,27]],'hair','ink');
 s([[29,19],[33,20],[33,31],['Q',32,38,36,42],[32,41],[30,43],[27,35]],'hairDark');
 }else{
 s([[14,16],[34,16],['Q',36,25,34.8,32],['Q',34.5,40,37,44],[30,42],[27,45],[23,42],[20,45],[16,42],[11,44],['Q',14,36,12.8,29]],'hair','ink');
 s([[14.6,25],[18,21],[18,34],[15,42],[12.8,42]],'hairDark');s([[30,23],[34,25],[33,36],[35,42],[30,41],[28,35]],'hairDark');
 s([[19,24],[23,22],[24,33],[21,41],[18,40]],'hairMid');
 }
}
function frontBody(a,back){
 const {s,l,r}=a;
 s([[20,23],[28,23],[28,31],[20,31]],'skinShadow','ink');
 s([[16,29],[19,33],[16,41],[15.5,47],['Q',13,50,11,48],[11,42],[12,35],['Q',13,30,16,29]],'skin','ink');
 s([[32,29],[29,33],[32,41],[32.5,47],['Q',35,50,37,48],[37,42],[36,35],['Q',35,30,32,29]],'skinShadow','ink');
 s([[13,33],[15,33],[14.3,40],[12,43]],'skinLight');
 // Sakura's sleeveless red tunic; split lower hem exposes dark shorts.
 s([[19.2,27],[21,26],[27,26],[29,27],['Q',32,28,33,31],[30.8,35],[30,39],[32.8,46],[33.5,51],[25.2,51.5],[24,47.5],[22.8,51.5],[14.5,51],[15.2,46],[18,39],[17.2,35],[15,31],['Q',16,28,19.2,27]],'red','ink');
 s([[19,28],[21.8,28],[22,34],[20,39],[18,46],[16.2,49],[15.8,47],[18.7,39],[18,35]],'redLight');
 s([[29.3,29],[31.5,31],[29.6,35],[29.1,39],[31.6,46],[32.4,50],[27,50],[26,46],[28,40]],'redDark');
 s([[18.7,44],[23,43],[25,44],[28,43],[28.5,47],[25,48],[24,46],[22.8,48],[17.3,49]],'redMid');
 if(!back){l(24,29,24,46,'whiteShade');r(23.5,30,1,2,'metal');l(24,34,24,43,'redDark')}
 else{s([[21,35],['Q',24,32.5,27,35],['Q',29,39,25,40.5],['Q',21,41,20,37]],'white','whiteShade');s([[22,35.5],['Q',24,34,26,36],['Q',27,38.6,24,39],['Q',22,39,22,35.5]],'red')}
 s([[19,26],[21,25.6],[27,25.6],[29,27],[28,29],[20,29]],'redDark','ink');l(20,27,27,27,'redLight');
}
function head(a,back){
 const {s,l,r}=a;
 s([[14,13],['Q',13,8,18,5],[22,3],[26,3],['Q',34,3,35,10],[35,19],[33,26],[29,29],[20,29],[15,25],[12.5,19]],'hair','ink');
 s([[15,12],['Q',16,6,23,5],[27,5],['Q',31,6,32.5,10],[30,13],[25,10],[20,11],[15,16]],'hairLight');
 if(back){
 s([[16,13],[21,10],[24,13],[22,25],[19,30],[16,27]],'hairMid');s([[28,10],[33,12],[33,24],[30,30],[26,28]],'hairDark');s([[20,14],[26,11],[28,19],[26,28],[23,31],[20,27]],'hairLight');return;
 }
 s([[17,14],[31,14],['Q',33,20,29,25],[25,28],[23,28],[19,25],['Q',15,21,17,14]],'skin','ink');
 s([[18,16],[28,16],[30,20],[27,24],[24,26],[21,25],[18,21]],'skinLight');
 s([[30,17],[31,20],[29,24],[25,27],[24,26],[27,23]],'skinShadow');
 s([[14,11],['Q',24,8,34,11],[34,14],['Q',24,12,14,15]],'blueDark','ink');s([[19,10],[28,9.5],[30,12.5],[19,13]],'metal','metalDark');l(20,10,28,10,'metalLight');r(23,11,2,1,'metalDark');
 s([[15,13],[20,10],[23,12],[21,15],[18,21],[16,25],[14,23]],'hair','ink');s([[16,13],[19,12],[20,13],[17,19]],'hairLight');
 s([[25,12],[30,10],[34,13],[34,20],[31,26],[30,22],[31,17]],'hairMid','ink');s([[29,13],[32,13],[32,19],[31,20]],'hairLight');
 l(19,18,22,18,'hairDark');l(26,18,29,18,'hairDark');s([[19,19],[23,19],[22,21],[19,21]],'white','ink');s([[25,19],[29,19],[29,21],[26,21]],'white','ink');r(21,19,1,2,'eye');r(26,19,1,2,'iris');r(24,22,1,1,'skinShadow');l(23,25,25,25,'skinDeep');
}
function sideBody(a){
 const {s,l}=a;
 s([[18,24],[26,24],[27,31],[19,31]],'skinShadow','ink');
 s([[18,27],[26,26],['Q',30,28,31,33],[28,39],[30,46],[32,51],[24,51],[23,48],[21,51],[14,51],[16,45],[18,39],[15,33]],'red','ink');
 s([[18,29],[22,29],[22,35],[20,41],[17,48],[15,50],[17,43],[19,38]],'redLight');s([[28,29],[30,33],[27,39],[29,47],[30,50],[25,50],[24,45],[26,38]],'redDark');
 s([[24,29],[27,30],[28,35],[27,40],[27.5,47],['Q',26,50,23.5,48],[23,42],[23.5,36],[22,32]],'skin','ink');s([[24,31],[25.5,31],[25.5,39],[24,43]],'skinLight');l(25,47,25,48,'skinShadow');
 s([[18,26],[25,25],[28,27],[27,29],[19,29],[17,28]],'redDark','ink');l(19,27,25,26.5,'redLight');
}
function sideHead(a){
 const {s,l,r}=a;
 s([[14,12],['Q',15,4,24,3],['Q',33,3,35,12],[35,20],[32,27],[28,30],[18,28],[13,23]],'hair','ink');
 s([[16,10],['Q',20,5,26,5],[29,7],[26,10],[21,12],[16,15]],'hairLight');s([[29,7],[33,11],[33,21],[31,26],[27,28],[27,18]],'hairDark');
 s([[15,14],[23,14],[27,19],[25,24],[20,28],[17,26],[15,23],[12.5,22],[14,20]],'skin','ink');
 s([[16,16],[22,16],[23,20],[21,24],[18,26],[16,23],[14,22],[15,20]],'skinLight');
 s([[23,18],[26,18],[26,22],[23,24],[22,22]],'skinShadow','ink');r(24,20,1,1,'skinLight');
 s([[14,11],[27,9],[30,12],[29,14],[15,15]],'blueDark','ink');s([[16,11],[22,10],[24,13],[16,14]],'metal','metalDark');l(17,11,22,10.5,'metalLight');
 s([[14,12],[19,10],[22,12],[20,16],[18,22],[16,25],[15,20]],'hair','ink');s([[15,12],[19,11],[20,12],[17,18]],'hairLight');
 s([[25,12],[30,10],[33,14],[32,24],[28,29],[26,26],[26,19]],'hairMid','ink');s([[28,13],[31,13],[31,20],[29,24]],'hairLight');
 l(15,18,18,18,'hairDark');s([[15,19],[18,19],[18,21],[15,21]],'white','ink');r(16,19,1,2,'eye');l(15,24,17,24,'skinDeep');
}
export function makeSakuraMaster(){
 const c=document.createElement('canvas');c.width=48;c.height=288;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let d=0;d<4;d++){g.save();g.translate(0,d*72);const a=artist(g,d===2),side=d===1||d===2,back=d===3;legs(a,side,back);rearHair(a,side);if(side){sideBody(a);sideHead(a)}else{frontBody(a,back);head(a,back);if(back){ // long hair falls behind the shoulders and covers the upper back only
 const {s}=a;s([[15,18],[21,19],[22,30],[20,35],[17,33],[14,35]],'hairDark','ink');s([[28,18],[33,18],[34,34],[30,33],[28,35],[26,28]],'hairMid','ink');s([[20,21],[26,19],[28,28],[24,33],[22,30]],'hair','ink');}
 }g.restore()}return c;
}
