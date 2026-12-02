// VR13.2B: independent native 32x48 sprite, classic Sasuke.
// Row data is authored at pixel resolution; no scaled polygons.
export const SASUKE_MASTER_B=Object.freeze({id:'sasuke',width:32,height:48,columns:1,rows:4,feetY:46,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const P=Object.freeze({k:'#202130',K:'#181b29',d:'#25283d',h:'#343b55',H:'#48536f',a:'#626c87',n:'#202c4b',b:'#304478',B:'#425b92',c:'#5976ac',C:'#7189b8',s:'#9d6354',o:'#bf856b',f:'#e0aa85',p:'#f0c29b',q:'#f8d5ae',e:'#282536',i:'#5b5868',t:'#8494a5',T:'#b9c5ce',v:'#dfe6e8',w:'#d8d8d2',W:'#efede4',g:'#b0b7bf',G:'#8995a3',j:'#657386',r:'#a6444e',R:'#cf6164',u:'#f2e7d9',x:'#192638'});
// 40 rows, local y=7..46. Hair spikes, angular bangs, short sleeves,
// pale arm warmers and shorts, wrapped calves and open-toe sandals.
const FRONT=[
[15,'KkK'],[12,'Kkhhdk..K'],[9,'KkdHHhddKkhK'],[8,'KkhHHhhddkhhdK'],
[7,'KkhHhhdhdddhhdK'],[7,'KkhhhdhdddhhddKkK'],[6,'KkhdhkdddhddddKkK'],
[6,'KkdhkBTvTTtBkddK'],[6,'KkdkbTTttTvbKdhK'],
[7,'KkdKofpBbtBpfKk'],[7,'KdkKpeefpeefoKk'],
[8,'KdksoqefoeqfsK'],[8,'KkofpppffppfoK'],
[9,'Ksofppfofpfsk'],[10,'KsofppppfosK'],[11,'KksoffosK'],
[11,'KnBoffoBnK'],[10,'KncbnBBbcnK'],
[8,'KncbCBnBBcBnK'],[7,'KnBcBBbnBcBBbnK'],
[6,'KnBcBBbnBBBBBbnK'],[6,'KnbBBbnBBbBBbbnK'],
[7,'KofknBBbBBbnkfoK'],[7,'KpfknBBbBBbnkfpK'],
[7,'KwwknBBbBBbnkwgK'],[7,'KwgknbBBBBbnkgwK'],
[8,'KfsknnbbbnnksfK'],[9,'KkkgWWwwgkkK'],
[9,'KgWWWgwWWwgK'],[9,'KwWWwgkwWwgK'],
[10,'KwWwgk.gWwgK'],[10,'KggGjk.KgGjk'],
[10,'Kofok..Kofok'],[10,'Kppsk..Kfpfk'],
[10,'Kgwgk..Kwggk'],[10,'KwgGk..KgwGk'],
[10,'Kjggk..KgGjk'],[9,'KnBBnk..KnBBnk'],
[9,'Knbffk..Kffbnk'],[8,'Kxxxxkk..kkxxxxK']
];
const LEFT=[
[15,'KkK..K'],[12,'KkhhdkkhK'],[9,'KkdHHhhddkhhK'],[8,'KkhHHhhdddhdhK'],
[7,'KkhHhhddhdddhhdK'],[7,'KkhhhdhdddhddkK..K'],[6,'KkdhhKdddhdddhKkK'],
[6,'KkdkbTTvTbddddkhK'],[6,'KkdKBTtttbdddhkkK'],
[7,'KkKofpBTbKdddkK'],[7,'KofpeepfoKddkK'],
[6,'KofpqeppfosKdk'],[7,'KofpppffosfKk'],
[8,'KsofppfofsKK'],[9,'KsoffppfosK'],[10,'KksofosK'],
[10,'KnBofBBnK'],[9,'KncbnBBBbnK'],
[9,'KnBcBnBcBbnK'],[8,'KnBcBnBcBBbnK'],
[8,'KnbBBnBcBBbnK'],[8,'KnbBBnBBbBbnK'],
[9,'KnbBBnBffbnK'],[9,'KnbBBnBfpbnK'],
[9,'KnbBBnBwgKnK'],[9,'KnbBBnBgWK nK'.replace(' ','')],
[10,'KnbBBnBfsnK'],[10,'KkgWWgkgkK'],
[10,'KgWWWgkwgK'],[10,'KwWWwgkwgK'],
[10,'KgwwgGkgGK'],[11,'KggGjkGjk'],
[11,'Kofokofk'],[11,'Kppskofk'],
[11,'KwgGkgGk'],[11,'KgwgkgGk'],
[11,'KjggkGjk'],[10,'KnBBknBk'],
[9,'Knbffknxk'],[9,'Kxxxxkkkk']
];
const BACK=[
[15,'KkK'],[12,'Kkhhdk..K'],[9,'KkdHHhddKkhK'],[8,'KkhHHhhddkhhK'],
[7,'KkhHhhdhdddhhdK'],[6,'KkKhhhdhdddhhddKkK'],[6,'KkhdhhdddhddddKkK'],
[6,'KkdhhddhhddhdddK'],[6,'KkdhhdhhdddhdddK'],
[7,'Kkdhhddhhddhdk'],[7,'Kkddhddhhddhdk'],
[8,'KkdhhddhdhddK'],[8,'KkddhddhhddkK'],
[9,'KkddhddhddkK'],[10,'Kkdddhdddk'],[11,'Kkdddddk'],
[11,'KnBBBBBBnK'],[10,'KncbBBBBbcnK'],
[8,'KnBcBBBBBBcBnK'],[7,'KnBcBBbBBBBcBbnK'],
[6,'KnBcBBrrbBBBBbnK'],[6,'KnbBbrRRrbBBbbnK'],
[7,'KofknrRRrbBnkfoK'],[7,'KpfknbuuubBnkfpK'],
[7,'KwwknBBubBBnkwgK'],[7,'KwgknbBBBBbnkgwK'],
[8,'KfsknnbbbnnksfK'],[9,'KkkgWWwwgkkK'],
[9,'KgWWWgwWWwgK'],[9,'KwWWwgkwWwgK'],
[10,'KwWwgk.gWwgK'],[10,'KggGjk.KgGjk'],
[10,'Kofok..Kofok'],[10,'Kffsk..Kfofk'],
[10,'Kgwgk..Kwggk'],[10,'KwgGk..KgwGk'],
[10,'Kjggk..KgGjk'],[9,'KnBBnk..KnBBnk'],
[9,'KnbBnk..KBBbnk'],[8,'Kxxxxkk..kkxxxxK']
];
function paint(g,rows,mirror){if(rows.length!==40)throw Error('Expected 40 art rows');for(let y=0;y<40;y++){const [x,run]=rows[y];for(let j=0;j<run.length;j++){const p=run[j];if(p==='.')continue;const xx=mirror?31-x-j:x+j;if(xx<1||xx>30||!P[p])throw Error('Invalid native art pixel '+p);g.fillStyle=P[p];g.fillRect(xx,y+7,1,1)}}}
export function makeSasukeMasterB(){const c=document.createElement('canvas');c.width=32;c.height=192;const g=c.getContext('2d');g.imageSmoothingEnabled=false;for(let row=0;row<4;row++){g.save();g.translate(0,row*48);paint(g,row===0?FRONT:row===3?BACK:LEFT,row===2);g.restore()}return c}
