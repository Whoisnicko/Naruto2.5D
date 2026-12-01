// Distance-driven gait, no physics modification. Six-frame sprint repeats every 4.5 world units.
export function gaitAdvance(state,pose,distance,dt,manual=false){
 if(state.pose!==pose){state.pose=pose;state.phase=0;}
 const length=pose==='run'?4.5:pose==='walk'?2.4:1;
 if(manual)state.phase+=(pose==='run'?2:pose==='walk'?2:1)*dt;
 else if(pose==='walk'||pose==='run')state.phase+=Math.max(0,distance)/length;
 state.phase%=1;
 return state.phase;
}
export function gaitIndex(phase,count){return Math.min(count-1,Math.floor(Math.max(0,phase)*count));}
