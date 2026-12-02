// VR13.1C — native 32x48 hand-pixelled master. No resolution inflation.
// Each row is a hand-authored run of single pixels; dots are transparent.
// Body starts from A, with selective contour and fabric refinements.
import {makeKakashiMaster} from './kakashi-vr131-master.js';
export const KAKASHI_MASTER_C=Object.freeze({id:'kakashi',width:32,height:48,columns:1,rows:4,feetY:46,worldW:1.6,worldH:2.4,directions:['down','left','right','up']});
const C=Object.freeze({
 k:'#252739',j:'#3e4356',d:'#59657b',h:'#7b879e',m:'#a5b0c3',l:'#cbd5e1',w:'#edf1f5',a:'#f9fafc',
 n:'#202a3c',b:'#303d53',v:'#46566c',u:'#52647b',
 s:'#aa715d',f:'#e1ac88',p:'#f4c9a4',o:'#c48b70',e:'#20212c',q:'#e5d9cb',
 z:'#586578',t:'#a1adbb',T:'#e0e5eb',g:'#52654b',G:'#75865e',H:'#9ca77e'
});
// Front: asymmetric silver locks, exposed right eye, metal plate over left brow.
const FRONT=[
 [18,'k'],[17,'kwk'],[9,'k......kwlk'],[8,'kwk..kwllmk'],
 [9,'kwlkkwllmhk'],[7,'kwklllwwlmhdkk'],[6,'kwllwwlllmhdmmlk'],
 [7,'kllwlllmhmmhmlldk'],[5,'kwlllmlllhdmhlmmdkk'],
 [6,'klllmhllmhdhmlmhkk'],[7,'kmhdmmhhdjdhmmhdk'],
 [8,'kdvvbbTTTttzvdjk'],[8,'jvbbfbbtztTtzbbk'],
 [8,'jbpjee pbtztzbbsk'.replace(' ','')],[8,'kofqefpbbzzbnfsk'],
 [8,'ksfpofpnbbbnnosk'],[9,'knbvvbnnnbnnsk'],
 [9,'knbvbbnnnnbnkk'],[10,'knbbnnnbnnk'],[11,'knnbbnnnk'],
 [13,'knnnnk']
];
// The left-facing view exposes the covered eye. Right-facing uses a distinct
// eye/plate treatment, and mirrors only the silhouette coordinates.
const SIDE=[
 [17,'k'],[16,'kwk'],[10,'k....kwlk'],[9,'kwk.kwllmk'],
 [8,'kwlkkwllmhk'],[7,'kwllwwlllmhdkk'],[6,'kllwwllmhdhmmlk'],
 [7,'kwlllmmhmmhmllmdk'],[6,'kllwllmhdmhlmmdkk'],
 [7,'klllmhldhmmhmmdk'],[7,'kmhddmhdjdhmmhdk'],
 [7,'jvTTttzbbvvvdjk'],[7,'jvTtzttzbbbnbbk'],[7,'ktztzzbbfposfnk'],
 [7,'knbbbnfppossfk'],[6,'knbvvbnfososfk'],
 [7,'knvbnnnbnnnkk'],[8,'knbbnnnbnnk'],[9,'knbbnnnbnk'],
 [11,'knnnnnk'],[13,'knnnk']
];
const SIDE_OPEN=SIDE.map(([x,s],y)=>y===12?[7,'jvTttzbbfppsfbk']:y===13?[7,'jbppepfbfpofs nk'.replace(' ','')]:y===14?[7,'kofqefpnbposs fk'.replace(' ','')]:[x,s]);
const BACK=[
 [18,'k'],[17,'kwk'],[11,'k....kwlk'],[10,'kwk.kwllmk'],
 [8,'kwlkkwllmhk'],[7,'kwllwwlllmhdkk'],[7,'kllwwllmhdhmlmlk'],
 [6,'kwlllmmhmmhmlldk'],[7,'kllwllmhdmhlmmdkk'],
 [7,'klllmhldhmmhmmdk'],[8,'kmhllmhdjdhmmhdk'],
 [8,'jmlwllmhmmhmdhjk'],[8,'jmlwlhmlmhmdhmdk'],[9,'jmlmhllmhmdhmdk'],
 [9,'jmlhdmllmhdhmhk'],[9,'jmhmdmhhdmhmhdk'],
 [10,'jdhmhdhmdhmdk'],[10,'kbddbbdhbbddk'],[11,'knbvbbbvbnnk'],
 [12,'knbbnnnnk'],[13,'knnnnk']
];
function drawRows(g,rows,mirror=false){for(let y=0;y<rows.length;y++){const [x,row]=rows[y];for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;if(!C[ch])throw Error('Unknown art color '+ch);g.fillStyle=C[ch];g.fillRect(mirror?31-x-i:x+i,y,1,1)}}}
// Fine fabric highlights within the existing silhouette; no new bulk.
// [x,y,color] are in native cell coordinates.
const FRONT_FABRIC=[[11,21,'#89966b'],[12,22,'#85946b'],[13,22,'#697d5a'],[18,21,'#84906a'],[19,22,'#71845f'],[20,23,'#9ca77e'],[11,24,'#75875e'],[12,25,'#81906a'],[13,26,'#52654b'],[18,25,'#72825d'],[19,26,'#87946d'],[20,27,'#53664c'],[12,29,'#778b62'],[13,30,'#5d7351'],[19,30,'#758961'],[15,27,'#a1a795'],[15,28,'#6d796b'],[7,23,'#46566c'],[8,26,'#526079'],[24,25,'#45556d'],[23,28,'#354358'],[12,35,'#46566c'],[13,36,'#39495e'],[19,36,'#46566c'],[18,38,'#344459'],[11,41,'#d2d1bd'],[18,42,'#d2d1bd'],[10,44,'#415167'],[20,44,'#415167']];
const SIDE_FABRIC=[[12,21,'#82936a'],[13,22,'#93a079'],[13,24,'#75875e'],[12,28,'#778b62'],[14,30,'#87976e'],[18,22,'#46566c'],[19,23,'#526079'],[17,25,'#3b4d63'],[18,28,'#53647a'],[17,31,'#7c899a'],[14,35,'#48576c'],[15,36,'#354459'],[17,40,'#d2d1bd'],[17,42,'#87918d'],[18,44,'#46566c']];
const BACK_FABRIC=[[12,21,'#89976e'],[13,22,'#7e9068'],[18,21,'#82936a'],[20,23,'#687d5a'],[11,26,'#778961'],[12,28,'#647955'],[19,29,'#778961'],[18,30,'#82936a'],[13,30,'#62764f'],[14,25,'#bf7778'],[18,26,'#a85a60'],[7,24,'#46566c'],[24,25,'#45556d'],[12,35,'#46566c'],[19,36,'#46566c'],[11,41,'#d2d1bd'],[18,42,'#d2d1bd']];
export function makeKakashiMasterC(){
 const c=makeKakashiMaster(),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let row=0;row<4;row++){g.save();g.translate(0,row*48);
  g.clearRect(0,0,32,18); // retain approved collar and body below head
  drawRows(g,row===0?FRONT:row===1?SIDE:row===2?SIDE_OPEN:BACK,row===2);
  // Round the wrist/elbow and calf corners without changing the overall scale.
  const cuts=row===0||row===3?[[5,31,6,31],[5,32,6,32],[26,30,25,30],[26,31,25,31],[9,39,10,39],[22,39,21,39]]:[[10,29,11,29],[23,27,22,27],[10,39,11,39],[21,38,20,38]];
  const before=g.getImageData(0,row*48,32,48).data;
  for(const [x,y,inner,iy] of cuts){const xx=row===2?31-x:x,ii=row===2?31-inner:inner;if(before[(y*32+xx)*4+3]!==255||before[(iy*32+ii)*4+3]!==255)continue;g.clearRect(xx,y,1,1);g.fillStyle='#252b3c';g.fillRect(ii,iy,1,1);}
  const pixels=g.getImageData(0,row*48,32,48).data;
  for(const [x,y,color] of row===0?FRONT_FABRIC:row===3?BACK_FABRIC:SIDE_FABRIC){let xx=row===2?31-x:x;if(pixels[(y*32+xx)*4+3]!==255)continue;g.fillStyle=color;g.fillRect(xx,y,1,1);}
  g.restore();
 }
 return c;
}
