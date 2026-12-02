// VR13.4A – Shikamaru, Part I (pre-chunin outfit).
// Original pixel reconstruction using the Studio Pierrot turnaround as a guide.
// Native 64x96, four static directions; no runtime integration.
export const SHIKAMARU_MASTER_A=Object.freeze({id:'shikamaru',width:64,height:96,columns:1,rows:4,feetY:92,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const P={ink:'#27272c',hair:'#242629',hairL:'#383d40',hairD:'#171b20',skin:'#dfb49a',skinL:'#efc8aa',skinS:'#bb8977',skinD:'#94695e',jacket:'#92969b',jacketL:'#b7b9bb',jacketS:'#6a7378',green:'#596c52',greenL:'#819174',mesh:'#535048',meshL:'#777268',pants:'#776b59',pantsL:'#9c8c72',pantsS:'#514c43',blue:'#2d4566',blueL:'#526a8b',blueD:'#202d43',metal:'#bdc5cd',metalS:'#717e8e',wrap:'#c4bdb0',wrapS:'#938c80',white:'#e8e3d9',eye:'#333238'};
function brush(g,mirror=false){
 function px(x,y,c){if(x<0||x>63||y<0||y>95)return;g.fillStyle=P[c];g.fillRect(mirror?63-x:x,y,1,1)}
 function poly(p,c,o){let xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x0=Math.floor(Math.min(...xs)),x1=Math.ceil(Math.max(...xs)),y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys));let m=new Set();for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let inside=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let [a,b]=p[i],[d,e]=p[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside}if(inside)m.add(y*64+x)}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let z=y*64+x;if(m.has(z))px(x,y,o&&(!m.has(z-1)||!m.has(z+1)||!m.has(z-64)||!m.has(z+64))?o:c)}}
 function line(x,y,X,Y,c){let dx=Math.abs(X-x),dy=-Math.abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1,e=dx+dy;while(true){px(x,y,c);if(x===X&&y===Y)break;let z=2*e;if(z>=dy){e+=dy;x+=sx}if(z<=dx){e+=dx;y+=sy}}}
 const rect=(x,y,w,h,c)=>{for(let a=x;a<x+w;a++)for(let b=y;b<y+h;b++)px(a,b,c)};
 const ring=(x,y,rx,ry,c,inside)=>{const e=(a,b)=>Array.from({length:24},(_,i)=>[x+a*Math.cos(i*Math.PI/12),y+b*Math.sin(i*Math.PI/12)]);poly(e(rx,ry),c);poly(e(rx-1.3,ry-1.3),inside)};
 return {p:poly,l:line,r:rect,ring}
}
function front(a,back){const {p,l,r,ring}=a;
 // Calves and open-toe sandals. Stable foot baseline.
 for(const x of [23,36]){p([[x,72],[x+8,72],[x+7,82],[x+8,86],[x+11,89],[x+10,92],[x-3,92],[x-4,89],[x,84]],'skin','ink');p([[x+4,74],[x+7,74],[x+6,84],[x+7,86],[x+3,87]],'skinS');p([[x-1,82],[x+8,82],[x+8,85],[x+11,89],[x+10,92],[x-3,92],[x-4,89],[x,85]],'blue','ink');l(x,84,x+7,84,'blueL');l(x-2,89,x+9,89,'blueD');if(!back)r(x-2,89,4,2,'skinL')}
 // Cropped trousers with slightly offset, separated legs.
 p([[21,52],[43,52],[44,64],[45,77],[36,78],[33,65],[31,64],[29,78],[19,77],[20,64]],'pants','ink');
 p([[22,55],[29,55],[27,66],[25,76],[21,76],[22,64]],'pantsL');p([[38,55],[42,55],[43,66],[44,76],[39,76],[37,65]],'pantsS');l(32,55,32,63,'pantsS');l(21,77,28,77,'pantsS');l(37,77,43,77,'pantsS');
 if(!back){p([[19,63],[29,62],[29,69],[19,70]],'wrap','wrapS');l(20,65,28,64,'wrapS');l(20,68,28,67,'wrapS');p([[17,62],[22,62],[22,71],[17,70]],'pantsS','ink')}else{p([[36,53],[44,54],[45,61],[38,63],[35,60]],'pantsS','ink');l(37,55,43,56,'pantsL')}
 // Arms with simple neutral pose.
 p([[17,35],[23,37],[21,47],[19,56],[19,60],[16,62],[13,59],[14,53],[14,44]],'skin','ink');
 p([[47,35],[41,37],[43,47],[45,56],[45,60],[48,62],[51,59],[50,53],[50,44]],'skin','ink');l(16,45,15,57,'skinL');l(49,44,50,57,'skinS');
 p([[27,24],[37,24],[38,33],[26,33]],'skin','ink');
 // Dark mesh underlayer, cropped gray-green jacket.
 p([[24,31],[30,29],[34,29],[40,31],[44,52],[42,57],[22,57],[20,52]],back?'jacket':'mesh','ink');
 if(!back){for(let y=34;y<54;y+=4){l(27,y,36,Math.min(54,y+9),'meshL');l(36,y,27,Math.min(54,y+9),'meshL')}p([[24,30],[29,30],[27,36],[26,43],[27,54],[21,55],[20,47],[21,39],[17,41],[13,37],[16,32]],'jacket','ink');p([[40,30],[35,30],[37,36],[38,43],[37,54],[43,55],[44,47],[43,39],[47,41],[51,37],[48,32]],'jacket','ink');p([[19,33],[23,32],[21,37],[17,39],[15,37]],'jacketL');p([[44,33],[48,34],[49,37],[46,39],[43,37]],'jacketS');l(28,31,25,39,'green');l(25,39,26,53,'green');l(36,31,39,39,'green');l(39,39,38,53,'green');l(30,31,34,31,'greenL')}
 else{p([[24,30],[29,29],[35,29],[40,30],[48,32],[51,37],[47,41],[43,39],[44,52],[42,55],[22,55],[20,52],[21,39],[17,41],[13,37],[16,32]],'jacket','ink');p([[19,33],[26,31],[27,43],[24,52],[22,52],[22,38],[17,39],[15,37]],'jacketL');p([[40,32],[47,34],[49,37],[46,39],[42,37],[43,52],[39,53]],'jacketS');ring(32,42,6,6,'green','jacket');l(29,37,35,47,'green');l(28,31,36,31,'green')}
 l(15,38,19,40,'green');l(45,40,49,38,'green');
 const arm=back?14:43;p([[arm,39],[arm+7,39],[arm+8,44],[arm,44]],'blue','ink');r(arm+1,40,5,3,'metal');l(arm+1,40,arm+5,40,'white');r(arm+3,41,1,1,'metalS');
 // Neck and head; hair tied into high spiky ponytail, not larger skull.
 p([[29,9],[25,4],[27,4],[25,0],[31,4],[32,0],[35,5],[40,2],[39,7],[44,7],[38,11],[34,14]],'hair','ink');p([[30,5],[34,7],[38,5],[36,9],[32,11]],'hairL');
 p([[23,14],[25,11],[31,9],[37,10],[41,13],[43,19],[41,25],[37,29],[32,31],[27,29],[23,25],[21,20]],back?'hair':'skin','ink');
 if(back){p([[24,14],[28,11],[34,11],[39,13],[41,18],[39,25],[35,28],[28,27],[24,23]],'hair','ink');p([[25,14],[30,12],[34,12],[30,16],[28,24],[25,22]],'hairL');l(28,27,36,27,'hairD');return}
 p([[23,15],[26,11],[31,10],[37,11],[41,14],[42,19],[39,17],[37,15],[35,17],[32,15],[29,16],[27,15],[24,18]],'hair','ink');
 p([[26,13],[31,11],[36,12],[38,14],[33,14],[29,13],[26,15]],'hairL');
 p([[24,19],[28,17],[32,18],[37,17],[40,19],[39,24],[36,28],[32,29],[28,27],[25,24]],'skinL');p([[38,18],[40,19],[39,24],[36,28],[33,29],[36,26],[37,23]],'skinS');
 l(25,19,30,20,'eye');l(34,20,39,19,'eye');r(26,21,4,1,'white');r(34,21,4,1,'white');r(28,21,1,1,'eye');r(35,21,1,1,'eye');r(32,23,1,2,'skinS');l(30,27,34,27,'skinD');r(22,23,1,2,'metal');r(41,23,1,2,'metal');
}
function profile(a,right){const {p,l,r,ring}=a;
 p([[34,72],[41,72],[40,84],[44,88],[43,92],[31,92],[30,89],[34,85]],'skinS','ink');p([[33,82],[41,82],[41,85],[44,88],[43,92],[31,92],[30,89]],'blueD','ink');
 p([[24,72],[32,72],[30,84],[31,87],[22,92],[15,92],[14,89],[22,84]],'skin','ink');p([[22,82],[31,82],[30,86],[31,88],[22,92],[15,92],[14,89]],'blue','ink');l(22,84,30,84,'blueL');r(16,89,4,2,'skinL');
 p([[24,53],[41,53],[43,64],[42,77],[34,78],[32,65],[30,65],[30,77],[21,77],[22,64]],'pants','ink');p([[25,56],[31,55],[28,66],[27,76],[23,76]],'pantsL');p([[37,55],[41,55],[42,65],[41,76],[36,76]],'pantsS');p([[38,54],[45,55],[45,61],[39,63],[37,60]],'pantsS','ink');
 if(!right){p([[22,62],[30,62],[30,69],[22,69]],'wrap','wrapS');l(23,65,29,65,'wrapS');p([[20,62],[24,62],[24,71],[20,70]],'pantsS','ink')}
 p([[26,24],[35,24],[36,32],[25,32]],'skin','ink');
 p([[25,30],[32,29],[40,32],[43,41],[40,48],[42,54],[23,55],[21,48],[22,39]],'jacket','ink');p([[25,32],[28,31],[26,40],[25,49],[26,54],[23,54],[22,48],[23,39]],'mesh','ink');l(27,31,24,42,'green');l(24,42,25,53,'green');p([[37,33],[40,35],[41,42],[39,49],[41,53],[37,53]],'jacketS');
 p([[33,34],[39,35],[40,42],[37,46],[36,53],[37,59],[34,62],[31,59],[31,50],[30,43]],'skin','ink');p([[33,32],[39,34],[42,39],[39,44],[31,43],[30,37]],'jacket','ink');p([[33,34],[36,34],[37,40],[32,42],[31,38]],'jacketL');l(31,42,39,43,'green');ring(36,38,3,3,'green','jacket');l(35,36,37,40,'green');
 if(!right){p([[31,43],[39,44],[38,48],[31,47]],'blue','ink');r(32,44,5,2,'metal');r(34,45,1,1,'metalS')}
 // Ponytail extends backwards in profile.
 p([[38,12],[39,7],[40,3],[43,7],[46,3],[47,8],[52,6],[50,11],[55,12],[49,15],[44,15],[40,18]],'hair','ink');p([[41,9],[45,8],[48,9],[46,12],[42,13]],'hairL');r(39,11,2,3,'green');
 p([[24,12],[30,9],[37,10],[41,14],[42,20],[40,25],[35,28],[29,30],[25,28],[22,24],[19,22],[22,19],[21,16]],'skin','ink');
 p([[23,15],[26,11],[32,10],[38,12],[41,15],[41,21],[37,23],[36,18],[33,15],[30,15],[27,17],[25,16],[22,18]],'hair','ink');p([[25,14],[30,11],[35,12],[38,14],[33,14],[29,13],[25,16]],'hairL');
 p([[24,18],[28,17],[34,18],[36,22],[33,27],[29,29],[25,27],[23,24],[21,22]],'skinL');p([[34,19],[37,19],[38,22],[35,26],[32,27],[33,24]],'skinS');ring(36,22,2.5,3,'skinD','skin');r(36,25,1,2,'metal');l(23,19,27,20,'eye');r(24,21,3,1,'white');r(24,21,1,1,'eye');l(23,25,26,26,'skinD');
}
export function makeShikamaruMasterA(){const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*96);const a=brush(g,d===2);if(d===1||d===2)profile(a,d===2);else front(a,d===3);g.restore()}return c}
