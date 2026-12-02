// VR13.2D — head sculpt over approved C body. 32x48 native pixels.
// The body (y>=25), including its alpha and palette, is retained verbatim.
import {makeSasukeMasterC,SASUKE_MASTER_C} from './sasuke-vr132c-master.js';
export const SASUKE_MASTER_D=Object.freeze({...SASUKE_MASTER_C});
const P=Object.freeze({
 X:'#181a29',k:'#232536',d:'#303449',h:'#414962',H:'#525e7b',a:'#68758f',
 N:'#202c4b',b:'#32487a',B:'#435d94',c:'#5974a3',
 s:'#985f52',o:'#ba8065',f:'#dfa985',p:'#f0c39d',q:'#f9d8b2',
 e:'#242333',i:'#66505b',u:'#e7d8c7',t:'#657589',T:'#a6b4c2',v:'#e0e6eb'
});
// Local y5..24. The forehead plate sits above the eyes and is partly
// obscured by long, divided bangs; hair flares outward behind the ears.
const FRONT=[
 [17,'X'],
 [10,'X.....XdX'],
 [9,'XdX...XdhkX'],
 [8,'XhdX.XdhhdkX.X'],
 [7,'XdhhXXhhHhddXX'],
 [6,'XdHhHHhhHhdddkXX'],
 [6,'XdHHhHhhddhdddkXhX'],
 [6,'XdhhHhddhddhhddX'],
 [6,'XdhhddhhddhhdddX'],
 [6,'XdhXNbTvTTbNXddX'],
 [6,'XddXbTTtTtTbXddX'],
 [6,'XddXbfpppfbXdddX'],
 [6,'XdXofppppfoXddX'],
 [7,'XXofeepe efoXX'.replace(' ','')],
 [7,'XofouefoeufosX'],
 [8,'XofpppfppfosX'],
 [9,'XsofpofpfosX'],
 [10,'XsofpifosX'],
 [11,'XoffffoX'],
 [12,'Xsof osX'.replace(' ','')]
];
// True profile: one visible eye, short stepped nose, defined chin,
// and a swept rear mass instead of a front-facing face stretched sideways.
const LEFT=[
 [18,'X'],
 [14,'X...XdkX'],
 [11,'XdX.XdhddXkXX'],
 [9,'XhdXXdhhhddXX'],
 [8,'XdhHhhHhddhddkX.X'],
 [8,'XhHHhHhhddhdddkXhX'],
 [7,'XdhhHhddhhdddhdkXddX'],
 [7,'XdhhhddhhddhhddXkX'],
 [7,'XdhXddhdddhdddhXhX'],
 [7,'XdXNbTvTTbXddhXkX'],
 [7,'XdXbTTtTbNXddhX'],
 [8,'XXbfpfoXddhddX'],
 [8,'XofppfoXddhddX'],
 [8,'XofeefoXodhddX'],
 [7,'XofuefpXfodhddX'],
 [8,'XofppfpooXdhdkX'],
 [9,'XoffppfosXddX'],
 [10,'XoffiofsXXdX'],
 [11,'XoffosXddX'],
 [12,'XsofosX']
];
// Opposite profile shares anatomy but has independent highlight clusters.
const RIGHT=LEFT.map(([x,s],i)=>[x,i===5?s.replace('HHhH','hHHh'):i===6?s.replace('hhHh','hHhh'):i===10?s.replace('TTtT','Tvtt'):s]);
const BACK=[
 [17,'X'],
 [10,'X.....XdX'],
 [9,'XdX...XdhkX'],
 [8,'XhdX.XdhhdkX.X'],
 [7,'XdhhXXhhHhddXX'],
 [6,'XdHhHHhhHhdddkXX'],
 [6,'XdHHhHhhddhdddkXhX'],
 [6,'XdhhHhddhddhhddX'],
 [6,'XdhhddhhddhhdddX'],
 [6,'XdhHhddHhddhdddX'],
 [6,'XdhhhddhhddhdddX'],
 [6,'XddhddhhddhhdddX'],
 [6,'XodhhddhhddhddoX'],
 [7,'XfodhddhddhddofX'],
 [8,'XodhddhhddhdfoX'],
 [8,'XddhdddhhddhddX'],
 [9,'XddhddhhddhddX'],
 [10,'XdhdddhdddX'],
 [11,'XdXddhddXdX'],
 [12,'XddkddkX']
];
function draw(g,rows,mirror){if(rows.length!==20)throw Error('Invalid head row count');for(let i=0;i<rows.length;i++){const [x,run]=rows[i];for(let j=0;j<run.length;j++){const ch=run[j];if(ch==='.')continue;const xx=mirror?31-x-j:x+j;if(xx<1||xx>30||!P[ch])throw Error('Invalid head pixel '+ch);g.fillStyle=P[ch];g.fillRect(xx,5+i,1,1)}}}
export function makeSasukeMasterD(){
 const c=makeSasukeMasterC(),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let r=0;r<4;r++){g.save();g.translate(0,r*48);g.clearRect(0,0,32,25);draw(g,[FRONT,LEFT,RIGHT,BACK][r],r===2);g.restore()}
 return c;
}
