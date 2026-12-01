// Matched to main src/renderer.js + game.js active art arena camera contract.
export const GAME_VIEW=Object.freeze({actorHeight:2.4,halfHeight:12,distance:120,height:100,arenaBlend:.75});
export function gameFrustum(width,height,mode='game'){
 const aspect=Math.max(.1,width/Math.max(1,height)),half=mode==='game'?Math.max(12,9/aspect):mode==='near'?Math.max(7,7/aspect):Math.max(22,18/aspect);
 return {left:-half*aspect,right:half*aspect,top:half,bottom:-half};
}
export function gameFocus(hero,mode){return mode==='rear'?{x:0,z:-12}:mode==='center'?{x:0,z:0}:mode==='follow'?{x:hero.x,z:hero.z}:{x:hero.x*GAME_VIEW.arenaBlend,z:hero.z*GAME_VIEW.arenaBlend};}
