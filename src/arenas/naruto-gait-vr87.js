export function gaitAdvance(state,pose,distance,dt,manual=false){
 const locomotion=p=>p==='walk'||p==='run';
 if(state.pose!==pose){if(!(locomotion(state.pose)&&locomotion(pose)))state.phase=0;state.pose=pose;}
 if(locomotion(pose))state.phase+=(manual?Math.max(0,dt)*2:Math.max(0,distance)/(pose==='run'?4.5:2.4));
 state.phase%=1;return state.phase;
}
export function gaitIndex(phase,count){return Math.min(count-1,Math.floor(Math.max(0,phase)*count));}
