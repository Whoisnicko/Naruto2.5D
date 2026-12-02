// VR13.1 — original pixel-art Kakashi master candidate.
// Native 32x48 cell, same four-direction convention and adult scale as Kabuto.
// Art-only review: 4 static views, no synthesized animation claims.
export const KAKASHI_MASTER=Object.freeze({id:'kakashi',width:32,height:48,columns:1,rows:4,feetY:46,worldW:1.6,worldH:2.4,directions:['down','left','right','up']});
const P={ink:'#151b27',navy:'#252f43',navyLight:'#3e4b64',navyDark:'#1e2535',hairDark:'#626d83',hair:'#aab7cb',hairLight:'#dce4ed',hairWhite:'#f4f6f9',skin:'#e3ae83',skinShadow:'#a96b51',skinLight:'#f5c89b',greenDark:'#3d5141',green:'#687b57',greenLight:'#89976b',greenShade:'#4d6149',metal:'#929eab',metalLight:'#c7d2dc',metalDark:'#536071',sole:'#27303b',wrap:'#b4b8ad',red:'#9a5154',eye:'#111a24'};
function painter(ctx,mirror=false){
 const pt=(x)=>mirror?31-x:x;
 function rect(x,y,w,h,c){ctx.fillStyle=P[c]||c;ctx.fillRect(mirror?32-x-w:x,y,w,h);}
 function px(x,y,c){rect(x,y,1,1,c);}
 function poly(points,c){
  // Pixel-center scan conversion avoids fractional alpha at polygon edges.
  for(let y=0;y<48;y++)for(let x=0;x<32;x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[d,e]=points[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)inside=!inside;}if(inside)px(x,y,c);}
 }
 return {rect,px,poly};
}
function front(ctx){
 const {rect:r,px,poly:p}=painter(ctx);
 // Feet, trousers, shin wraps and tabi.
 p([[10,31],[22,31],[23,39],[22,44],[25,46],[25,47],[17,47],[16,42],[15,47],[7,47],[7,45],[10,43],[9,38]],'ink');
 r(10,32,6,8,'navy');r(17,32,5,8,'navy');r(11,35,2,5,'navyLight');r(19,34,2,6,'navyLight');
 r(10,40,5,4,'wrap');r(17,40,5,4,'wrap');r(10,41,5,1,'metalDark');r(17,41,5,1,'metalDark');r(9,44,6,2,'navy');r(17,44,6,2,'navy');r(8,45,5,1,'skinShadow');r(19,45,5,1,'skinShadow');r(8,46,7,1,'sole');r(17,46,7,1,'sole');
 // Sleeves and gloves, behind vest.
 p([[11,19],[7,20],[5,24],[5,32],[7,34],[10,33],[12,26],[20,26],[22,33],[25,34],[27,32],[26,24],[24,20],[21,19]],'ink');
 p([[8,21],[11,21],[10,27],[9,30],[6,30],[6,25]],'navy');p([[21,21],[24,21],[26,25],[26,30],[23,30],[22,27]],'navy');
 r(7,24,2,4,'navyLight');r(24,24,1,5,'navyLight');r(6,29,3,1,'metalDark');r(23,29,3,1,'metalDark');r(6,30,3,3,'navyDark');r(23,30,3,3,'navyDark');px(7,32,'skin');px(24,32,'skin');r(7,30,2,1,'metal');
 // Jōnin vest and layered pockets.
 p([[11,18],[14,17],[18,17],[21,18],[23,23],[22,32],[20,34],[11,34],[9,32],[9,23]],'ink');
 p([[12,19],[15,19],[15,32],[11,32],[10,30],[10,24]],'green');p([[17,19],[20,19],[22,24],[21,32],[17,32]],'greenShade');
 r(12,19,3,1,'greenLight');r(17,19,3,1,'greenLight');r(15,22,2,11,'greenDark');r(15,23,1,9,'metalDark');
 r(11,23,4,5,'greenDark');r(11,23,4,2,'greenLight');r(12,25,2,2,'green');r(17,23,4,5,'greenDark');r(17,23,4,2,'greenLight');r(18,25,2,2,'green');r(10,30,5,2,'greenShade');r(17,30,4,2,'green');r(12,32,8,1,'navyDark');
 // Collar and masked face.
 p([[12,16],[20,16],[21,19],[19,22],[16,23],[12,21],[10,19]],'ink');r(12,17,8,2,'greenShade');r(14,18,4,3,'navy');r(11,19,2,2,'greenLight');r(19,19,2,2,'greenLight');
 p([[10,9],[12,7],[20,7],[23,11],[23,16],[20,20],[13,20],[9,17],[9,12]],'ink');
 r(10,12,2,4,'skinShadow');r(11,11,10,5,'skin');r(12,12,4,2,'skinLight');r(21,13,1,3,'skinShadow');
 p([[10,15],[13,15],[16,14],[20,15],[22,16],[21,18],[19,20],[13,20],[10,18]],'navyDark');r(12,16,6,1,'navy');r(13,17,4,1,'navy');px(20,16,'navyLight');
 r(12,13,3,1,'eye');px(13,14,'eye');px(12,12,'skinLight');
 // Asymmetric forehead protector covers Kakashi's left eye.
 p([[9,9],[14,8],[23,10],[23,14],[19,15],[15,12],[9,12]],'ink');
 p([[10,10],[14,9],[22,11],[22,13],[19,14],[15,11],[10,11]],'navyLight');
 p([[13,9],[19,10],[20,13],[15,12],[13,11]],'metal');px(14,10,'metalLight');px(18,11,'metalDark');px(17,11,'metalDark');px(17,12,'metalDark');
 // Swept silver hair, stepped highlights and spikes.
 p([[7,9],[9,6],[6,5],[11,4],[9,2],[14,3],[14,0],[18,3],[21,1],[21,5],[25,3],[23,7],[27,7],[24,10],[23,12],[20,10],[17,9],[13,9],[10,11]],'ink');
 p([[8,8],[11,6],[9,5],[13,5],[11,3],[15,4],[15,1],[18,4],[20,3],[20,6],[24,5],[22,8],[25,8],[23,10],[20,9],[17,8],[13,8],[10,10]],'hair');
 p([[11,5],[15,5],[16,3],[18,5],[20,4],[19,7],[16,8],[12,8]],'hairLight');p([[9,7],[13,6],[16,6],[14,8],[10,9]],'hairLight');px(15,3,'hairWhite');px(17,5,'hairWhite');r(20,7,2,1,'hairDark');px(21,9,'hairDark');px(10,8,'hairWhite');
}
function side(ctx,right){
 const {rect:r,px,poly:p}=painter(ctx,right);
 // Side silhouette: rear is right in native coordinates.
 p([[12,31],[21,31],[22,39],[20,43],[23,45],[23,47],[15,47],[13,43],[10,46],[7,47],[7,45],[10,42],[10,36]],'ink');
 p([[12,33],[19,33],[20,39],[17,42],[12,41],[11,37]],'navy');r(13,34,3,5,'navyLight');r(15,39,5,4,'wrap');r(16,40,4,1,'metalDark');r(15,43,6,3,'navy');r(15,45,5,1,'skinShadow');r(15,46,7,1,'sole');r(9,43,4,2,'navyDark');r(8,46,5,1,'sole');
 p([[12,18],[17,17],[22,20],[24,25],[23,32],[20,34],[11,33],[10,28],[10,22]],'ink');p([[12,19],[17,19],[21,21],[22,26],[21,32],[12,32],[11,27]],'greenShade');p([[12,20],[15,20],[16,25],[15,31],[12,31]],'green');r(12,23,3,2,'greenLight');r(12,25,3,4,'greenDark');r(13,26,1,2,'green');r(13,31,7,1,'greenLight');
 // Near shoulder, sleeve, arm and glove.
 p([[17,20],[20,20],[22,23],[21,28],[20,34],[17,35],[15,33],[15,28],[15,24]],'ink');p([[17,21],[19,21],[21,24],[19,28],[16,28],[16,24]],'navy');r(17,22,2,3,'navyLight');r(16,27,4,1,'red');r(16,28,4,3,'navyLight');r(16,31,4,3,'navyDark');r(17,31,2,1,'metal');px(17,34,'skin');
 p([[11,17],[18,16],[21,19],[19,22],[14,22],[10,20]],'ink');r(12,18,6,2,'navy');r(12,19,2,2,'greenLight');r(19,19,2,2,'greenShade');
 // Independent covered/uncovered eye for each profile.
 p([[8,9],[12,7],[19,8],[22,11],[21,16],[18,20],[11,20],[8,17],[7,14]],'ink');p([[9,11],[17,10],[20,12],[19,16],[15,18],[9,16],[8,14]],'skin');r(10,12,3,2,'skinLight');r(18,13,2,3,'skinShadow');px(19,13,'skinLight');
 p([[8,15],[12,15],[16,14],[20,16],[18,19],[14,20],[10,19],[8,17]],'navyDark');r(10,16,5,1,'navy');r(14,17,3,1,'navy');px(18,17,'navyLight');
 p([[8,9],[17,8],[22,10],[21,13],[18,14],[12,12],[8,12]],'ink');p([[9,10],[17,9],[21,11],[20,12],[17,13],[12,11],[9,11]],'navyLight');r(9,10,5,2,'metal');px(10,10,'metalLight');px(12,11,'metalDark');
 if(right){r(9,12,4,2,'navyLight');r(10,12,2,1,'metal');}else{r(10,13,3,1,'eye');px(11,14,'eye');px(10,12,'skinLight');}
 p([[7,9],[9,6],[6,5],[11,4],[10,2],[15,3],[16,0],[19,3],[22,1],[21,5],[26,3],[23,7],[27,8],[23,11],[20,12],[18,10],[13,9],[10,11]],'ink');p([[8,8],[11,6],[9,5],[13,5],[12,3],[16,4],[16,1],[19,4],[21,3],[20,6],[24,5],[22,8],[25,8],[22,10],[20,10],[17,9],[13,8],[10,10]],'hair');
 p([[10,6],[15,5],[17,3],[19,5],[18,7],[15,8],[11,8]],'hairLight');px(16,3,'hairWhite');px(14,6,'hairWhite');r(20,7,2,1,'hairDark');px(22,9,'hairDark');
}
function back(ctx){
 const {rect:r,px,poly:p}=painter(ctx);
 p([[10,31],[22,31],[23,39],[22,43],[24,45],[24,47],[17,47],[16,42],[15,47],[8,47],[8,45],[10,43],[9,38]],'ink');
 r(10,33,6,7,'navy');r(17,33,5,7,'navy');r(10,35,2,5,'navyLight');r(19,35,2,5,'navyLight');r(10,40,5,4,'wrap');r(17,40,5,4,'wrap');r(10,41,5,1,'metalDark');r(17,41,5,1,'metalDark');r(9,44,6,3,'navyDark');r(17,44,6,3,'navyDark');
 p([[10,19],[7,20],[5,24],[5,32],[7,34],[10,33],[12,26],[20,26],[22,33],[25,34],[27,32],[26,24],[24,20],[22,19]],'ink');p([[8,21],[11,21],[10,27],[9,30],[6,30],[6,25]],'navy');p([[21,21],[24,21],[26,25],[26,30],[23,30],[22,27]],'navy');r(7,24,2,4,'navyLight');r(24,24,1,5,'navyLight');r(6,30,3,3,'navyDark');r(23,30,3,3,'navyDark');
 p([[11,18],[14,17],[18,17],[21,18],[23,23],[22,32],[20,34],[11,34],[9,32],[9,23]],'ink');p([[12,19],[20,19],[22,23],[21,32],[11,32],[10,23]],'green');r(11,22,2,9,'greenShade');r(20,22,1,9,'greenDark');r(13,20,6,1,'greenLight');r(12,31,8,1,'greenDark');
 // Red spiral on the back of the vest.
 p([[14,23],[18,23],[20,25],[19,29],[14,29],[12,27],[12,25]],'greenDark');p([[14,24],[18,24],[19,26],[18,28],[14,28],[13,26]],'red');r(15,25,3,2,'greenShade');px(16,26,'red');
 p([[11,17],[21,17],[21,20],[18,22],[14,22],[11,20]],'ink');r(12,18,8,2,'greenShade');r(14,19,4,1,'navy');
 p([[9,8],[11,5],[8,4],[13,3],[13,1],[17,3],[20,0],[21,4],[25,3],[24,7],[27,8],[23,12],[23,16],[20,19],[12,19],[9,16]],'ink');
 p([[10,8],[12,5],[10,4],[14,4],[14,2],[17,4],[20,2],[20,5],[23,4],[22,8],[25,8],[22,12],[22,15],[20,18],[12,18],[10,15]],'hair');
 p([[11,7],[14,5],[17,5],[20,3],[20,7],[18,10],[12,11]],'hairLight');r(11,12,10,2,'hairDark');r(12,15,8,2,'hairLight');px(16,6,'hairWhite');px(14,8,'hairWhite');r(11,17,10,1,'navyLight');r(14,18,4,1,'navyDark');px(21,16,'hairDark');
}
export function makeKakashiMaster(){const c=document.createElement('canvas');c.width=32;c.height=192;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let d=0;d<4;d++){g.save();g.translate(0,d*48);if(d===0)front(g);else if(d===3)back(g);else side(g,d===2);g.restore();}return c;}
