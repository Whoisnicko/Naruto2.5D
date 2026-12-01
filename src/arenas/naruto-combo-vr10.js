import {COMBAT} from '../combat-data.js';
export const POSES=['attack','kick','finish'];
export const LABELS=['Puñetazo','Patada','Remate'];
export function createCombo(){return {index:-1,age:0,queued:false,remaining:0,previous:-1,hit:false};}
function begin(s,index){s.index=index;s.age=0;s.hit=false;s.queued=false;}
export function pressCombo(s){if(s.index>=0){if(s.index<2)s.queued=true;return;}begin(s,s.remaining>0&&s.previous<2?s.previous+1:0);}
export function advanceCombo(s,dt){
 const delta=Math.max(0,dt);let impact=false;
 if(s.index<0){s.remaining=Math.max(0,s.remaining-delta);return {impact:false};}
 const move=COMBAT.combos[s.index],before=s.age;s.age+=delta;
 if(!s.hit&&before<move.windup&&s.age>=move.windup){s.hit=true;impact=true;}
 if(s.age>=move.duration){const i=s.index,extra=s.age-move.duration;
 if(s.queued&&i<2){begin(s,i+1);s.age=Math.min(extra,COMBAT.combos[s.index].windup*.5);}
 else{s.previous=i;s.index=-1;s.remaining=Math.max(0,COMBAT.comboWindow-extra);s.queued=false;}}
 return {impact};
}
export function actionFrame(index,age){const t=COMBAT.combos[index],a=Math.max(0,age);if(a<t.windup)return a<t.windup*.32?0:1;const q=(a-t.windup)/(t.duration-t.windup);return q<.23?2:q<.49?3:q<.85?4:5;}
export function manualFrame(pose,clock){const i=POSES.indexOf(pose);return i<0?null:actionFrame(i,clock%COMBAT.combos[i].duration);}
