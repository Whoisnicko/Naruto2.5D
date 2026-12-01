import * as THREE from 'three';
import {createArenaCombatPresentation} from './arena-combat-presentation.js?v=6c2';
import {KABUTO_OUTPOST} from './kabuto-outpost-data.js';
import {createKabutoOutpost} from './kabuto-outpost-scene.js';
import {createKabutoPerspective} from './kabuto-perspective-art.js';
import {attachApprovedStoneFloor} from './kabuto-stone-floor-art.js';
import {prepareCleanScene} from './kabuto-clean-vr87.js';
async function buildScene(args){try{const arena=await createKabutoPerspective(args);const floor=await attachApprovedStoneFloor({...args,arena});const art=await prepareCleanScene({...args,arena});floor.setVariant('b');art.setMode(true,'approved',true);arena.setAtmosphere(true);return {...arena,failures:[...arena.failures,...floor.failures,...art.failures]};}catch(e){console.warn('VR106 arena fallback',e);return createKabutoOutpost(args);}}
export function createKabutoCombatPresentation({scene,arena}){return createArenaCombatPresentation({THREE,scene,arena,spec:KABUTO_OUTPOST,buildScene,palette:{background:'#253b38',fog:'#526d63',sky:'#d9e5d6',ground:'#43534b',sun:'#d7e8cf'}});}
