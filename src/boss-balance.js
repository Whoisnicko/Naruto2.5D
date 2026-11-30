// Fixed reference loadout for isolated boss testing only. Never modifies campaign data.
export const BOSS_BALANCE_KIT=Object.freeze({xp:600,equipment:Object.freeze({head:'headband',torso:'vest',legs:'pants',feet:'sandals',weapon:'kunai',offhand:'bracer',accessory:'charm'}),skills:Object.freeze(['fists','reflex','focus','giant','guardMaster','chakraMaster'])});
export function wantsBalanceKit(search,sandbox){return sandbox===true&&new URLSearchParams(search).get('arenaPractice')==='1'&&new URLSearchParams(search).get('balanceKit')==='1';}
export function createBalanceKit(newRPG){const r=newRPG();r.equipment={...BOSS_BALANCE_KIT.equipment};r.skills=[...BOSS_BALANCE_KIT.skills];return {rpg:r,xp:BOSS_BALANCE_KIT.xp};}
export function balanceBuildLabel({reference=false,level,attack,defense,chakra,ninjutsu}){return (reference?'Reference start':'Current build')+' · LVL '+level+' · ATK +'+attack+' · DEF +'+defense+' · Chakra/s +'+chakra+' · Ninjutsu +'+Math.round(ninjutsu*100)+'%';}
