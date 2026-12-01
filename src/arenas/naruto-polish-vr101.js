import {COMBAT} from '../combat-data.js';
import {advanceCombo,actionFrame} from './naruto-combo-vr10.js';
import {POLISH,DIR} from './naruto-polish-vr101-data.js';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
export function contactFor(index,dir,hero,target){
 const [dx,dz]=DIR[dir],x=target.x-hero.x,z=target.z-hero.z,d=Math.hypot(x,z);
 return d<=COMBAT.combos[index].range&& (d<.001||(x*dx+z*dz)/d>=COMBAT.hades.meleeDot);
}
export function presentation(index,age,enabled=true){
 if(index<0||index>2)return {frame:null,offset:0};
 const t=COMBAT.combos[index],p=POLISH[index];
 if(!enabled)return {frame:actionFrame(index,age),offset:0};
 const a=Math.max(0,age);
 if(a<t.windup){const u=a/t.windup;
 return {frame:u<.23?0:1,offset:-p.anticipation*Math.sin(u*Math.PI)};}
 const q=clamp((a-t.windup)/(t.duration-t.windup));
 const off=q<p.hold?p.thrust*(1-.18*smooth(q/p.hold)):p.thrust*.82*(1-smooth((q-p.hold)/(1-p.hold)));
 return {frame:q<p.hold?2:q<p.follow?3:q<.88?4:5,offset:q>=.88?off*(1-smooth((q-.88)/.12)):off};
}
export function newPolish(){return {freeze:0,event:null,serial:0,dir:2};}
export function updatePolish(state,combo,dt,hero,target,dir,enabled){
 const delta=Math.max(0,dt);
 if(state.event){state.event.age+=delta;if(state.event.age>=Math.max(POLISH[state.event.index].trail,POLISH[state.event.index].hitLife))state.event=null;}
 if(!enabled)state.freeze=0;
 const held=Math.min(state.freeze,delta);state.freeze-=held;const step=delta-held;
 if(step<=0)return {impact:false};
 const index=combo.index,result=advanceCombo(combo,step);
 if(result.impact&&index>=0){
 const hit=contactFor(index,dir,hero,target),[dx,dz]=DIR[dir],p=POLISH[index];
 state.event={index,dir,hit,x:hero.x,z:hero.z,targetX:target.x,targetZ:target.z,age:0,serial:++state.serial};
 if(enabled&&hit)state.freeze=COMBAT.combos[index].freeze;
 }
 return result;
}
export function visualPoint(event){
 const p=POLISH[event.index],[dx,dz]=DIR[event.dir],reach=[.88,1.08,1.12][event.index];
 return {x:event.x+dx*reach,z:event.z+dz*reach,y:p.height};
}
export function recoil(event){
 if(!event?.hit)return 0;
 return [ .12,.17,.25 ][event.index]*Math.sin(Math.PI*clamp(event.age/.18))*(1-clamp(event.age/.20));
}
