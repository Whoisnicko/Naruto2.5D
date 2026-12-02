// VR13.1B — refined head art over the approved candidate-A body.
// 64x96 cells; exact 2x body pixels, hand-rasterized head with no antialiasing.
// This is a static art candidate, not a movement atlas.
import {makeKakashiMaster} from './kakashi-vr131-master.js';
export const KAKASHI_MASTER_B=Object.freeze({id:'kakashi',width:64,height:96,columns:1,rows:4,feetY:93,worldW:1.6,worldH:2.4,directions:['down','left','right','up']});
const C={ink:'#151925',deep:'#20283a',mask:'#283448',maskMid:'#34445a',maskHi:'#46566c',maskShade:'#1c2536',hairDeep:'#59667d',hairShadow:'#79869c',hairMid:'#a8b5c9',hairLit:'#d0d9e4',hairHi:'#eaf0f5',hairWhite:'#f9fafb',skinDeep:'#985e50',skinShade:'#bd8568',skin:'#e2ad83',skinLit:'#f1c69e',skinHi:'#f9d8b1',cloth:'#28384c',clothHi:'#46586f',steelDark:'#566475',steel:'#929faf',steelLit:'#c2ced7',steelHi:'#e3e8ec',eye:'#192330',iris:'#435464',white:'#e7dcd1'};
function pen(g,mirror=false){
 const rect=(x,y,w,h,c)=>{g.fillStyle=C[c]||c;g.fillRect(mirror?64-x-w:x,y,w,h)};
 const dot=(x,y,c)=>rect(x,y,1,1,c);
 function poly(points,c){for(let y=0;y<42;y++)for(let x=0;x<64;x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[d,e]=points[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside;}if(inside)dot(x,y,c)}}
 function line(x,y,x2,y2,c){let dx=Math.abs(x2-x),sx=x<x2?1:-1,dy=-Math.abs(y2-y),sy=y<y2?1:-1,err=dx+dy;while(true){dot(x,y,c);if(x===x2&&y===y2)break;let z=2*err;if(z>=dy){err+=dy;x+=sx}if(z<=dx){err+=dx;y+=sy}}}
 return {rect,dot,poly,line};
}
function front(g){
 const {rect:r,dot:d,poly:p,line:l}=pen(g);
 // Tapered jaw with earlobes and shaded mask.
 p([[21,15],[39,14],[46,20],[46,30],[42,36],[37,40],[27,40],[21,36],[17,29],[17,23]],'ink');
 p([[21,18],[39,17],[44,21],[43,31],[39,36],[25,36],[20,30],[19,23]],'skin');
 p([[20,23],[24,21],[26,30],[23,33],[20,29]],'skinShade');p([[25,22],[35,21],[37,27],[31,30],[25,28]],'skinLit');
 p([[43,23],[47,23],[47,29],[44,33],[41,31]],'skinDeep');r(44,25,2,4,'skinShade');d(44,25,'skinLit');d(45,28,'skinDeep');
 // Fabric mask with sloping nose, soft cheek highlights and jaw outline.
 p([[19,29],[24,28],[30,26],[34,27],[39,29],[44,29],[43,35],[38,39],[28,39],[23,36]],'ink');
 p([[21,30],[25,29],[30,27],[34,28],[39,30],[42,30],[41,34],[37,38],[28,38],[24,35]],'mask');
 p([[23,30],[30,28],[33,29],[31,32],[25,33]],'maskMid');p([[34,31],[41,31],[40,35],[36,37],[29,37]],'maskShade');l(25,35,29,36,'maskHi');
 // Kakashi's right eye, visible on viewer-left: relaxed, not a square visor.
 l(23,24,29,23,'skinDeep');p([[23,26],[26,25],[30,25],[30,27],[25,28]],'eye');r(25,26,4,1,'white');r(27,25,2,2,'iris');d(28,26,'eye');d(27,26,'steelHi');l(24,28,28,28,'skinShade');
 // Slanted fabric headband, metal plate and Konoha engraving.
 p([[17,17],[26,15],[40,17],[46,21],[45,29],[40,32],[34,26],[27,22],[18,23]],'ink');
 p([[19,18],[26,16],[40,18],[44,21],[44,28],[40,30],[35,25],[27,21],[19,22]],'cloth');
 l(20,19,30,18,'clothHi');l(36,24,43,28,'clothHi');
 p([[26,17],[39,19],[41,25],[36,26],[25,22]],'steelDark');
 p([[27,18],[38,20],[39,24],[36,25],[26,21]],'steel');l(27,18,38,20,'steelLit');l(27,21,35,24,'steelDark');d(28,20,'steelHi');d(38,23,'steelHi');
 l(31,20,34,20,'steelDark');l(34,20,35,21,'steelDark');l(35,21,34,23,'steelDark');l(34,23,32,22,'steelDark');d(33,21,'steelDark');d(36,21,'steelDark');
 // Directional silver locks rather than a symmetrical star.
 p([[13,19],[17,13],[12,12],[19,9],[16,6],[24,8],[23,2],[31,7],[34,0],[38,7],[45,3],[44,10],[52,8],[49,14],[55,15],[49,21],[45,23],[40,20],[34,18],[29,16],[22,18],[18,22]],'ink');
 p([[15,18],[20,13],[16,12],[23,10],[20,8],[26,10],[25,5],[32,9],[34,2],[38,9],[43,6],[42,12],[49,10],[46,15],[52,16],[48,19],[45,21],[40,19],[34,17],[29,15],[22,17],[18,20]],'hairMid');
 p([[17,17],[22,13],[28,12],[26,9],[32,11],[34,5],[36,12],[32,15],[25,15],[20,18]],'hairLit');
 p([[34,5],[36,12],[42,9],[40,14],[47,12],[44,16],[49,16],[44,19],[39,17],[35,17]],'hairShadow');
 p([[24,12],[29,11],[34,5],[34,11],[31,14],[26,14]],'hairHi');l(20,15,25,13,'hairHi');l(33,10,34,6,'hairWhite');l(38,15,42,11,'hairLit');l(42,18,46,16,'hairLit');d(25,12,'hairWhite');
}
function profile(g,mirror){
 // Left-facing view exposes the character's covered left eye; right-facing exposes right eye.
 const {rect:r,dot:d,poly:p,line:l}=pen(g,mirror);
 p([[17,17],[27,14],[39,16],[44,22],[43,31],[37,39],[27,40],[19,35],[16,30],[14,28],[16,24]],'ink');
 p([[19,20],[28,17],[38,18],[42,23],[40,31],[35,36],[25,36],[19,31],[17,28]],'skin');
 p([[18,24],[24,22],[29,23],[27,28],[20,29],[17,28]],'skinLit');p([[36,22],[40,22],[41,28],[38,32],[34,30]],'skinShade');r(37,24,2,4,'skin');d(38,25,'skinDeep');d(37,23,'skinLit');
 p([[16,29],[21,28],[25,26],[31,29],[36,30],[40,29],[39,34],[35,38],[27,39],[21,36],[18,33]],'ink');
 p([[18,30],[23,29],[25,27],[30,30],[35,31],[38,30],[37,34],[34,37],[27,38],[22,35]],'mask');
 p([[20,30],[25,28],[28,30],[25,32],[21,32]],'maskMid');p([[31,32],[37,31],[36,35],[33,37],[28,37]],'maskShade');l(23,35,27,36,'maskHi');
 p([[16,18],[27,15],[39,17],[43,21],[42,26],[36,26],[30,24],[22,23],[16,24]],'ink');
 p([[18,19],[27,17],[38,19],[41,21],[40,24],[36,24],[29,22],[22,22],[18,23]],'cloth');
 if(!mirror){p([[17,22],[24,21],[29,23],[27,29],[19,29],[17,27]],'ink');p([[18,23],[24,22],[27,24],[25,27],[19,27]],'steel');l(19,23,24,23,'steelLit');l(20,26,24,26,'steelDark');d(21,24,'steelHi');}
 else{p([[17,19],[25,18],[29,20],[27,23],[18,23]],'steelDark');p([[18,20],[24,19],[27,20],[26,22],[18,22]],'steel');l(19,20,24,20,'steelLit');l(19,24,25,24,'skinDeep');p([[19,26],[23,25],[26,25],[25,27],[20,28]],'eye');r(21,26,4,1,'white');r(22,25,2,2,'iris');d(23,26,'eye');d(22,26,'steelHi');}
 p([[13,19],[17,13],[12,11],[21,9],[18,6],[26,8],[25,2],[33,7],[37,0],[40,8],[46,4],[45,11],[54,9],[49,15],[55,16],[49,22],[43,24],[39,21],[33,19],[28,16],[22,18],[17,22]],'ink');
 p([[15,18],[20,13],[16,11],[24,10],[22,8],[28,10],[27,5],[34,9],[37,2],[39,10],[44,7],[43,13],[51,11],[46,16],[52,17],[48,20],[43,22],[38,20],[33,18],[28,15],[22,17],[17,20]],'hairMid');
 p([[18,17],[24,13],[30,12],[28,9],[34,11],[37,5],[37,12],[32,15],[25,15],[21,18]],'hairLit');p([[38,8],[39,12],[45,10],[43,15],[49,14],[46,18],[50,18],[43,21],[38,18],[34,17]],'hairShadow');
 p([[25,12],[31,11],[36,5],[35,11],[31,14],[26,14]],'hairHi');l(20,15,25,13,'hairHi');l(36,8,37,5,'hairWhite');l(39,15,44,11,'hairLit');l(42,20,47,17,'hairLit');
}
function rear(g){
 const {rect:r,dot:d,poly:p,line:l}=pen(g);
 p([[18,18],[22,14],[42,14],[47,21],[46,32],[41,38],[25,38],[19,33]],'ink');
 p([[20,18],[25,16],[40,16],[45,22],[44,31],[40,36],[26,36],[21,31]],'hairShadow');
 // The fabric wrap is visible below the nape.
 p([[20,30],[26,32],[39,32],[45,30],[44,35],[39,37],[26,37],[21,34]],'cloth');l(23,33,40,34,'clothHi');
 p([[15,17],[21,12],[15,10],[24,8],[21,4],[29,7],[29,1],[35,6],[40,0],[42,8],[49,5],[47,12],[54,11],[50,18],[48,27],[45,32],[40,34],[34,31],[29,35],[23,32],[19,28]],'ink');
 p([[18,17],[24,12],[19,10],[27,10],[25,6],[31,9],[31,4],[36,8],[40,3],[41,10],[46,8],[45,14],[51,13],[48,18],[46,26],[43,30],[40,32],[34,29],[29,33],[24,30],[21,27]],'hairMid');
 p([[22,16],[28,12],[34,10],[39,5],[39,12],[43,13],[37,18],[32,21],[26,22],[22,25]],'hairLit');
 p([[44,15],[48,14],[46,22],[43,28],[40,30],[35,27],[30,30],[27,27],[33,24],[39,22]],'hairShadow');p([[26,15],[33,11],[38,7],[37,12],[32,16],[27,18]],'hairHi');l(24,24,28,29,'hairLit');l(34,20,38,16,'hairHi');l(35,26,40,23,'hairDeep');l(30,31,34,27,'hairDeep');d(33,13,'hairWhite');
}
export function makeKakashiMasterB(){
 const c=document.createElement('canvas');c.width=64;c.height=384;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const base=makeKakashiMaster();
 for(let row=0;row<4;row++){g.save();g.translate(0,row*96);g.drawImage(base,0,row*48,32,48,0,0,64,96);g.clearRect(0,0,64,36);if(row===0)front(g);else if(row===3)rear(g);else profile(g,row===2);g.restore();}
 return c;
}
