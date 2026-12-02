// VR13.2A — Sasuke Uchiha, classic Team 7 costume.
// Four static native pixel views. No animation or campaign integration.
// Each entry: [x, pixel run], indexed vertically from TOP. "." is transparent.
export const SASUKE_MASTER=Object.freeze({id:'sasuke',width:32,height:48,columns:1,rows:4,feetY:46,worldW:1.5,worldH:2.2,directions:['down','left','right','up']});
const PALETTE=Object.freeze({
 k:'#202337', d:'#292d46', h:'#3c4564', H:'#535e80', a:'#6b7694',
 b:'#293c6d', B:'#3c5188', c:'#52669a', C:'#667ba7', n:'#202c51',
 s:'#a56d59', o:'#c28b71', f:'#e4ae89', p:'#f5cba5', q:'#f9dcb9',
 e:'#232539', i:'#56556a', t:'#8d9caf', T:'#c5d0d9', m:'#536274',
 w:'#e2dfd8', W:'#f5f1e7', g:'#b9bfc3', G:'#929eaa', j:'#606f80',
 r:'#b44e54', R:'#df7876', u:'#eee1db', x:'#192638'
});
const TOP=3;
const FRONT=[
 [16,'k'],[14,'kdkdk'],[11,'kdhdhhdk'],[9,'kddhHhhhddk'],
 [8,'kdhHHHhhdhddk'],[7,'kddhHHhhddhdddk'],[7,'kdhHhhdddddhdddhk'],
 [6,'kdhhhdkdddhhddddkk'],[6,'kdhdkkbBTTTBbdddkk'],
 [7,'kdhkfobTmtmTBbdhk'],[7,'kddkfppfTtmBppdhk'],
 [7,'kdksfpeefpoeefskk'],[8,'kksfqeppffeqfosk'],[8,'kkofppfpfpfpfosk'],
 [9,'ksfpppfofppfosk'],[10,'koffffofffosk'],[11,'koffffffosk'],[12,'ksoffosk'],
 [11,'knBBfobBnk'],[9,'kncBBnBBcbnk'],[8,'kncBBbnBBBcbnk'],
 [7,'kncCBBbnBBBcBbnk'],[7,'kBccBBBBnBBBBCbnk'],
 [6,'knBcBBbnBBBBBBcBnk'],[6,'kNBcBBbnBBBBBnBBnk'.replace('N','n')],
 [6,'knbBBbbnBBBBbnbbnk'],[6,'kBnbBbnBBBBBbnBBnk'],
 [6,'knbBbbnBBBBBbnBBnk'],[6,'kfsnBBnBBBBbnBnfsk'],
 [7,'kfpknBBnBBbnknpfk'],[7,'ksfknBBbbBBnksfok'],
 [8,'kkgWWWgkgWWWgkk'],[9,'kWWWwwgkWWwwgk'],[9,'kwWWwggkwWwggk'],
 [9,'kgwwggGkgwggGk'],[10,'kwggGGk.GggGk'],[10,'kggGjk..kgGjk'],
 [10,'kofosk..kofosk'],[10,'kfpofk..kfofpk'],[10,'kffosk..kofosk'],
 [9,'knBBnk...knBBnk'],[9,'knbBnk...knbBnk'],[8,'knBffnk...knffBnk'],[8,'kxxxxkk...kkxxxxk']
];
const LEFT=[
 [18,'k'],[15,'kddk'],[12,'kdhdhdk'],[9,'kdHhhhddk'],
 [8,'kdhHHhhdddkk'],[7,'kdHHhhdhddddk'],[6,'kdhhhhdddhddddk'],
 [6,'kdhhddkkdhhddddk'],[7,'kdkkbBTttBbddddk'],
 [7,'kdkfBTmTtBbdddhk'],[7,'kkofppTtBbbdddk'],
 [7,'kofeefppfkkdddk'],[6,'kofqeepffskdddk'],[7,'koffffpffsokddk'],
 [8,'ksfppffosofkdk'],[9,'kofffoffofkkk'],[10,'koffffoskk'],
 [11,'ksffosk'],[11,'knbffbBnk'],[10,'kncBBbBBnk'],[9,'kncBBnBBBnk'],
 [9,'kbcCBnBBBbknk'],[8,'kncBBnBccBnbnk'],[8,'knbBBnBccBnbnk'],
 [8,'knbBBnBBcBnbnk'],[8,'knbBBnBBbBnbnk'],[8,'knbBBnBbBBnbnk'],
 [8,'knbBBnBBbnBnk'],[9,'knBBbnBffnBnk'],[9,'knBBbnBfponk'],
 [10,'knBBbnBofs k'.replace(' ','')],[10,'kgWWgkWgkk'],[10,'kWWwwgkWgk'],
 [10,'kwWWwggkwGk'],[10,'kgwwggGkgGk'],[11,'kwwggGkgGk'],[11,'kgGGjkGGk'],
 [12,'kofskofk'],[12,'kfpoko fk'.replace(' ','')],[12,'kofskofk'],
 [11,'knBBknBk'],[10,'knbBnkxk'],[9,'knffBnkxk'],[9,'kxxxxkkkk']
];
// Back keeps the same head mass and high collar; Uchiha fan on the shirt.
const BACK=[
 [16,'k'],[14,'kdkdk'],[11,'kdhdhhdk'],[9,'kddhHhhhddk'],
 [8,'kdhHHHhhdhddk'],[7,'kddhHHhhddhdddk'],[7,'kdhHhhdddddhdddhk'],
 [6,'kdhhhdkdddhhddddkk'],[6,'kdhdhhdddhhdddddk'],
 [7,'kdhHhhdddhhddddk'],[7,'kdhhhddhhdhdddk'],[7,'kddhhddhhddhddk'],
 [8,'kdhhdddhhddhddk'],[8,'kddhddhhdddhddk'],[9,'kdddhdddhdddk'],
 [10,'kddhdddhddk'],[11,'kdddhdhddk'],[12,'kdddddkk'],
 [11,'knBBBBBBnk'],[9,'kncBBBBBBcbnk'],[8,'kncBBBBBBBcbnk'],
 [7,'kncCBBbBBBBcBbnk'],[7,'kBccBBBBBBBBBCbnk'],
 [6,'knBcBBBbrrbBBBcBnk'],[6,'knBcBBbrRRrbBnBBnk'],
 [6,'knbBBbrRRRRrbnbbnk'],[6,'kBnbBbbuuuubbnBBnk'],
 [6,'knbBbbnbuubbbnBBnk'],[6,'kfsnBBnbubbbnBnfsk'],
 [7,'kfpknBBnbbbnknpfk'],[7,'ksfknBBbbBBnksfok'],
 [8,'kkgWWWgkgWWWgkk'],[9,'kWWWwwgkWWwwgk'],[9,'kwWWwggkwWwggk'],
 [9,'kgwwggGkgwggGk'],[10,'kwggGGk.GggGk'],[10,'kggGjk..kgGjk'],
 [10,'kofosk..kofosk'],[10,'kfpofk..kfofpk'],[10,'kffosk..kofosk'],
 [9,'knBBnk...knBBnk'],[9,'knbBnk...knbBnk'],[9,'knBBnk...knBBnk'],[8,'kxxxxkk...kkxxxxk']
];
function drawRows(ctx,rows,mirror=false){
 if(rows.length!==44)throw Error('Unexpected Sasuke height '+rows.length);
 for(let i=0;i<rows.length;i++){const [x,run]=rows[i];for(let j=0;j<run.length;j++){const p=run[j];if(p==='.')continue;const xx=mirror?31-x-j:x+j,y=TOP+i;if(xx<1||xx>30||y>46||!PALETTE[p])throw Error('Invalid Sasuke pixel '+p+' '+xx+' '+y);ctx.fillStyle=PALETTE[p];ctx.fillRect(xx,y,1,1);}}
}
export function makeSasukeMaster(){
 const c=document.createElement('canvas');c.width=32;c.height=192;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let row=0;row<4;row++){g.save();g.translate(0,row*48);drawRows(g,row===0?FRONT:row===3?BACK:LEFT,row===2);g.restore();}
 return c;
}
