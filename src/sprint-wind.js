// VR12.1.1: shared, deterministic, world-space sprint wind; no actor pixels.
export const WIND_COUNT=24;
const clamp01=x=>Math.max(0,Math.min(1,x));
export function createSprintWind(){return {gain:0,last:null};}
export function sprintWind(state,active,time,x,z,dx,dz,strength,draw){
 const length=Math.hypot(dx,dz);
 if(!active||!Number.isFinite(time)||!Number.isFinite(length)||length<.001){state.gain=0;state.last=null;return 0;}
 const dt=state.last===null?1/60:Math.max(0,Math.min(.05,time-state.last));state.last=time;
 state.gain=Math.min(1,state.gain+dt*7.5);
 const ux=dx/length,uz=dz/length,amount=.65+.35*clamp01(strength);
 for(let i=0;i<WIND_COUNT;i++){
  const phase=((time*(2.6+(i%3)*.32)+i*.381966)%1+1)%1;
  const side=i%2?1:-1,band=Math.floor(i/2);
  const offset=side*(.83+(band%6)*.19+Math.floor(band/6)*.11);
  const back=.48+phase*1.95+Math.floor(band/6)*.42;
  const len=(1.0+(i%4)*.31)*amount*(.78+.70*phase);
  const height=.18+((i*3)%7)*.20;
  const ax=x-ux*back-uz*offset,az=z-uz*back+ux*offset;
  const bx=ax-ux*len,bz=az-uz*len;
  const alpha=state.gain*amount*Math.sin(phase*Math.PI)*(.69+(i%3)*.13);
  draw(ax,height,az,bx,height-.035,bz,.042+(i%3)*.014,alpha);
 }
 return WIND_COUNT;
}

// Screen-space exclusion for the approved atlas's union of opaque bounds (36,51)-(91,127).
export function actorWindExclusion(cx,cy,w,h,pad=3){return {left:cx+w*(36/128-.5)-pad,top:cy+h*(51/128-.5)-pad,right:cx+w*(91/128-.5)+pad,bottom:cy+h*(127/128-.5)+pad};}
