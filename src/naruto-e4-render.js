// 9A.6.E.5: presentation-only adapter for the approved E.4 atlas.
export const ATLAS=Object.freeze({cell:128,cols:16,rows:4,anchorX:64,anchorY:118});
export function enabled(search){return new URLSearchParams(search).get('narutoHD')!=='0';}
export function loadNarutoHD(on,{createImage=()=>new Image(),url=new URL('../assets/characters/naruto_atlas_candidate_128_e4.png?v=9a6e4',import.meta.url).href}={}){
 let state=on?'loading':'off',image=null;
 if(on)try{const i=createImage();i.onload=()=>{if(state!=='loading')return;if(i.naturalWidth===2048&&i.naturalHeight===512){image=i;state='ready';}else state='fallback';};i.onerror=()=>{if(state==='loading')state='fallback';};i.src=url;}catch{state='fallback';}
 return {get state(){return state;},get image(){return image;}};
}
// Existing simulation selects the action; atlas only chooses presentation frames.
export function hdColumn(a,selected,clock,pose){
 if(a?.character!=='naruto'||a.kyubi||a.kyubiLeft>0||a.anim?.kyubi||a.fallen||a.air>0)return null;
 const state=selected?.state;
 if(state==='idle'||state==='brake')return Math.floor(Math.max(0,clock)*4)%4;
 if(state==='walk'||state==='run')return (state==='walk'?4:8)+Math.floor(Math.max(0,pose?.gait??0))%4;
 if(state==='attack'&&a.anim?.k==='j'&&(a.anim.combo==null||a.anim.combo===1)&&!a.anim.dashStrike){
  const total=a.anim.total,left=a.anim.left;if(!(total>0&&left>0))return null;
  const age=Math.max(0,total-left),windup=Math.max(.001,Math.min(total,a.anim.windup||total*.35));
  return 12+(age<windup?(age<windup*.5?0:1):age<windup+(total-windup)*.55?2:3);
 }
 return null;
}
