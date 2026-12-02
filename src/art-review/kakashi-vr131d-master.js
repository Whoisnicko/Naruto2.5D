// VR13.1D — clothing-only finishing pass on accepted C head/silhouette.
// No pixels above y=21, no alpha changes. Palette clusters rather than random noise.
import {makeKakashiMasterC,KAKASHI_MASTER_C} from './kakashi-vr131c-master.js';
export const KAKASHI_MASTER_D=Object.freeze({...KAKASHI_MASTER_C});
const P=Object.freeze({
 A:'#a4b18a',L:'#889971',M:'#71845e',G:'#60754f',S:'#4c6049',D:'#354b3d',
 X:'#202839',N:'#2b394e',B:'#3c4d65',H:'#52647a',I:'#64758a',
 W:'#d1d2c1',R:'#aeb5a7',V:'#818e87',T:'#657471',F:'#e0ae88',
 Z:'#7e8e9d',Q:'#b5c0c9',r:'#a85c60',s:'#713f49',t:'#c17a79'
});
// Each tuple is [y, x, palette string]. Dot preserves existing pixel.
// Highlights occupy coherent stepped clusters, with deep shadow at seams.
export const CLOTHING_ROWS=Object.freeze({
 front:[
 [21,11,'LM..D..GM'],[22,10,'GAMG.S.DMG'],[23,10,'DALL.D.LLGD'],[24,10,'SMMG.D.GMSD'],
 [25,10,'SGMS.D.MGSD'],[26,10,'DSSG.D.GSSD'],[27,10,'GMMG.Z.GMSD'],
 [28,10,'LMSG.X.GMSD'],[29,10,'GLLM.D.MGSD'],[30,10,'SGMG.D.SGSD'],[31,11,'DSSG.S.SSD'],
 [23,6,'BH'],[24,6,'BHB'],[25,6,'NBH'],[26,6,'NBB'],[27,6,'XNB'],[28,6,'NB'],[29,6,'NZ'],[30,6,'BQ'],[31,7,'Z'],
 [23,23,'BN'],[24,23,'HBN'],[25,23,'BBN'],[26,23,'NBN'],[27,23,'NXN'],[28,23,'BN'],[29,23,'ZN'],[30,23,'QN'],[31,23,'Z'],
 [34,10,'BBNNX.HBNN'],[35,10,'HB.BX.BHNN'],[36,10,'BHBNX.NBBN'],[37,10,'NBBNX.BBNX'],[38,10,'NNBNX.NBNX'],[39,10,'XNNBX.XNNX'],
 [40,10,'RWVRR..RWRVR'],[41,10,'VRRWV..VRRWV'],[42,10,'WRRVV..WRRVV'],[43,10,'VRTVV..VRTVV'],
 [44,9,'NBBNX...NBBNX'],[45,8,'NFFBNX.....NFFBNX'],[46,8,'XNNNXX.....XNNNXX']
 ],
 side:[
 [21,11,'GLMD'],[22,11,'SLLG'],[23,11,'DALD'],[24,11,'SMLD'],[25,11,'SGMD'],[26,11,'DSGD'],[27,11,'GMSD'],[28,11,'LMSD'],[29,11,'GMGD'],[30,12,'SGMD'],[31,12,'DSSG'],
 [22,16,'BHBN'],[23,16,'HBBN'],[24,16,'BHNX'],[25,16,'NBBX'],[26,16,'NBNX'],[27,16,'rsrX'],[28,16,'BHBX'],[29,16,'NBBX'],[30,16,'NZNX'],[31,16,'NQZN'],[32,16,'NBXN'],
 [34,12,'BBNXBN'],[35,12,'HBBNBN'],[36,12,'BHBNNX'],[37,12,'NBBXNN'],[38,12,'NNBNXX'],[39,15,'RWRVV'],
 [40,15,'VRRWV'],[41,15,'WRRVV'],[42,15,'VRTVV'],[43,15,'NBBNX'],[44,15,'BBNNX'],[45,15,'NFFBN'],[46,15,'XNNNXX'],
 [43,9,'BBNX'],[44,9,'NBNX'],[46,8,'XNNXX']
 ],
 back:[
 [21,11,'LMMGGGSSG'],[22,11,'GLMGGSSGD'],[23,11,'SGDsrrsSD'],[24,11,'GMSrttrsD'],[25,11,'GMSrGGrsD'],[26,11,'GMSrGtrsD'],[27,11,'SGDsrtsSD'],[28,11,'GMSDSSGSD'],[29,11,'LMMGGSMSD'],[30,11,'SGMGGSSSD'],[31,12,'DSSSSSDD'],
 [23,6,'BH'],[24,6,'BHB'],[25,6,'NBH'],[26,6,'NBB'],[27,6,'XNB'],[28,6,'NB'],[29,6,'NZ'],[30,6,'BQ'],[31,7,'Z'],
 [23,23,'BN'],[24,23,'HBN'],[25,23,'BBN'],[26,23,'NBN'],[27,23,'NXN'],[28,23,'BN'],[29,23,'ZN'],[30,23,'QN'],[31,23,'Z'],
 [34,10,'BBNNX.HBNN'],[35,10,'HB.BX.BHNN'],[36,10,'BHBNX.NBBN'],[37,10,'NBBNX.BBNX'],[38,10,'NNBNX.NBNX'],[39,10,'XNNBX.XNNX'],
 [40,10,'RWVRR..RWRVR'],[41,10,'VRRWV..VRRWV'],[42,10,'WRRVV..WRRVV'],[43,10,'VRTVV..VRTVV'],[44,9,'NBBNX...NBBNX'],[45,9,'NBBNX...NBBNX'],[46,9,'XNNXX...XNNXX']
 ]
});
export function makeKakashiMasterD(){
 const c=makeKakashiMasterC(),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 for(let row=0;row<4;row++){
  const original=g.getImageData(0,row*48,32,48).data;
  for(const [y,x,run] of CLOTHING_ROWS[row===0?'front':row===3?'back':'side']){
   if(y<21||y>46)throw Error('Clothing bounds');
   for(let i=0;i<run.length;i++){
    const key=run[i];if(key==='.')continue;
    const xx=row===2?31-x-i:x+i;
    if(xx<0||xx>31||!P[key])throw Error('Invalid clothing pixel');
    const j=(y*32+xx)*4;
    if(original[j+3]!==255)continue;
    // Keep dark silhouette outlines and skin original, except explicitly designated sandal toes.
    const [r,bg,b]=original.subarray(j,j+3);
    if(r<45&&bg<48&&b<65)continue;
    if(r>135&&r>bg*1.15&&bg>b*1.08&&y<44&&!(row===3&&y>=23&&y<=27&&xx>=13&&xx<=19))continue;
    g.fillStyle=P[key];g.fillRect(xx,row*48+y,1,1);
   }
  }
 }
 return c;
}
