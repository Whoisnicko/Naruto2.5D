import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const run=()=>{
const strip=s=>s.replace(/^import .*?;\s*$/gm,"").replace(/\bexport\s+(?=(?:const|let|function|class)\b)/g,"");
const src=read("src/boss-data.js"),game=read("src/game.js"),html=read("index.html");
const combat=new Function(strip(read("src/combat-data.js"))+"\nreturn {directionToward};")();
const api=new Function("directionToward",strip(src)+"\nreturn {WORLD_BOSSES,KABUTO_RULES,makeWorldBoss,tickKabuto,chooseKabutoAttack,bossContains,applyPracticeStage};")(combat.directionToward);
const tests=[];const ck=(name,pass)=>tests.push({name,pass:!!pass});
const spec=api.WORLD_BOSSES.kabuto,mk=()=>api.makeWorldBoss("kabuto"),pat=id=>spec.patterns.find(a=>a.id===id),p0=b=>({x:b.x-3,z:b.z,hp:100}),nop=()=>{},mv=(b,x,z)=>{b.x+=x;b.z+=z},tick=(b,p,dt=.02,move=mv,hit=nop,signal=nop,r=()=>.5)=>api.tickKabuto(b,p,[],dt,move,hit,signal,r);
ck("HP, speed, arena and rewards",spec.hp===1500&&spec.speed===4.9&&spec.arena.r===12&&spec.xp===650&&spec.coins===420&&JSON.stringify(spec.reward)===JSON.stringify([["medicalGloves",1],["pill",3]]));
ck("10 unique actions with finite initial cooldowns",spec.patterns.length===10&&new Set(spec.patterns.map(a=>a.id)).size===10&&spec.patterns.every(a=>Number.isFinite(mk().cooldowns[a.id])));
ck("annulus inner / danger / outside",!api.bossContains({...pat("sterileField"),x:0,z:0},{x:2,z:0})&&api.bossContains({...pat("sterileField"),x:0,z:0},{x:5,z:0})&&!api.bossContains({...pat("sterileField"),x:0,z:0},{x:9,z:0}));
{const b=mk();b.lastPattern="scalpel";ck("avoids last attack",api.chooseKabutoAttack(b,[pat("scalpel"),pat("incisionDash")],5,()=>0).id==="incisionDash");ck("heal priority",api.chooseKabutoAttack(b,[pat("medicalPulse"),pat("heal")],3).id==="heal");const arr=[pat("scalpel"),pat("incisionDash"),pat("medicalPulse")];ck("random selection",new Set([0,.4,.999].map(n=>api.chooseKabutoAttack(b,arr,3,()=>n).id)).size>=2);}
{const b=mk(),p=p0(b),a=pat("incisionDash");b.intent={...a,x:b.x,z:b.z,dx:-1,dz:0,left:.02,total:a.windup};const x=b.x;let n=0;tick(b,p,.02,mv,()=>n++);ck("dash fixed line and one hit",n===1&&b.x===x-a.lunge&&b.attack===a.recovery);ck("punish flag set",b.kabutoRecovery===true);tick(b,p,.1,mv,()=>n++);ck("no movement or additional damage while recovering",n===1&&b.x===x-a.lunge&&b.kabutoRecovery);for(const id of Object.keys(b.cooldowns))b.cooldowns[id]=100;tick(b,p,1);ck("punish flag cleared after recovery",b.kabutoRecovery===false);}
{const b=mk(),p=p0(b),a=pat("medicalPulse");b.intent={...a,x:b.x,z:b.z,dx:-1,dz:0,left:.02,total:a.windup};const x=b.x;tick(b,p);ck("pulse retreat",b.x===x+a.retreat&&b.kabutoRecovery);}
for(const flag of ["dashGuard","dashTime","invuln","substitution",null]){const b=mk(),p=p0(b);b.phase=2;b.cooldowns.extract=0;if(flag)p[flag]=1;const a=pat("disrupt");b.intent={...a,x:p.x,z:p.z,left:.01,total:a.windup};let signals=[];tick(b,p,.02,mv,nop,e=>signals.push(e));ck("disrupt chain "+(flag||"on exposed hit"),flag?!b.intent&&!signals.includes("kabutoDisrupt"):b.intent?.id==="extract"&&signals.includes("kabutoDisrupt"));}
{const b=mk(),p=p0(b);b.hp=700;b.healed=1200;b.intent={...pat("heal"),left:.01,total:2.8};tick(b,p);ck("heal cap and phase delay",b.hp===850&&b.healed===1350&&b.phase===1);tick(b,p);ck("phase transition after heal",b.phase===2&&!b.kabutoRecovery);}
{const b=mk(),p=p0(b);b.phase=2;const a=pat("autopsy");b.intent={...a,x:p.x,z:p.z,left:.01,total:a.windup};let count=0;for(let i=0;i<3;i++){tick(b,p,1,mv,nop,e=>{if(e==="strike")count++})}ck("autopsy 3 pulses, cooldown and recovery",count===3&&b.intent===null&&b.cooldowns.autopsy===15&&b.attack===1.35&&b.kabutoRecovery);}
{const b=mk();ck("direct phase 2 clean",api.applyPracticeStage(b,2)&&b.phase===2&&b.hp===750&&!b.intent&&!b.kabutoRecovery);}
for(const phase of [1,2]){const b=mk();b.phase=phase;b.hp=phase===1?1500:750;const p=p0(b);let seen=new Set(),bad=false;let rng=123;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};const bounded=(b,x,z)=>{let nx=b.x+x,nz=b.z+z;const d=Math.hypot(nx-spec.arena.x,nz-spec.arena.z);if(d>11.5){nx=spec.arena.x+(nx-spec.arena.x)*11.5/d;nz=spec.arena.z+(nz-spec.arena.z)*11.5/d;}b.x=nx;b.z=nz};for(let i=0;i<12000;i++){const angle=i*.002;p.x=spec.arena.x+Math.cos(angle)*(4+3*Math.sin(i*.004));p.z=spec.arena.z+Math.sin(angle)*(4+3*Math.sin(i*.004));tick(b,p,.01,bounded,nop,(e,b,a)=>{if(e==="windup"){seen.add(a.id);if(phase===1&&a.phase===2)bad=true}},random);if(!Number.isFinite(b.x+b.z+b.hp)||b.healed>1350)bad=true;}ck("120s phase "+phase+" stable and diverse ["+[...seen].join(",")+"]",!bad&&seen.size>=(phase===1?5:7));}
ck("reactive evasion respects punish",game.includes("e.phase===2&&!e.intent&&!e.kabutoRecovery&&e.cooldowns.evasion<=0"));
ck("heal interrupt marks punish",game.includes("if(e.id==='kabuto')e.kabutoRecovery=true"));
ck("versioned import and entry",game.includes("from './boss-data.js?v=8b1';")&&html.includes("./src/game.js?v=8b1"));
ck("new warning colors",["sterileField","medicalPulse","incisionDash"].every(id=>game.includes("a.id==='"+id+"'?")));
let syntax=true;try{new (Object.getPrototypeOf(async function(){}).constructor)(strip(game).replace(/import\.meta/g,"({url:'https://example.invalid/'})"));}catch(e){syntax=false;}ck("game module body syntax",syntax);
return tests;
};
const tests=run();for(const t of tests)console.log((t.pass?'OK ':'FAIL ')+t.name);if(tests.some(t=>!t.pass))process.exitCode=1;
