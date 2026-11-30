import * as api from '../src/naruto-classic-hd.js';
import {readFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const checks=(()=>{
const checks=[];const ck=(name,pass)=>checks.push({name,pass:!!pass});
const {classicHDRequested,hasClassicHDFrame,useClassicHDFrame,loadClassicHD,HD_CELL}=api;
for(const [surface,query,expected] of [['field','?sandbox=1&narutoHD=1',true],['field','?sandbox=1&narutoHD=1&campaign=1',false],['field','?narutoHD=1',false],['field','?sandbox=1',false],['arena','?arenaPractice=1&narutoHD=1',true],['arena','?classicSandbox=1&narutoHD=1',true],['arena','?arenaPractice=1&narutoHD=0',false],['arena','?narutoHD=1',false],['arena','?arenaPractice=1&narutoHD=1&campaign=1',false]])ck('query '+surface+' '+query,classicHDRequested(query,surface)===expected);
ck('24 covered cells',Array.from({length:4},(_,r)=>Array.from({length:64},(_,c)=>hasClassicHDFrame(r,c))).flat().filter(Boolean).length===24);
for(const row of [0,1,2,3])ck('idle row '+row,hasClassicHDFrame(row,0)&&hasClassicHDFrame(row,1));
ck('front and left movement',Array.from({length:8},(_,i)=>i+2).every(c=>hasClassicHDFrame(0,c)&&hasClassicHDFrame(1,c)));
ck('right and rear movement absent',Array.from({length:8},(_,i)=>i+2).every(c=>!hasClassicHDFrame(2,c)&&!hasClassicHDFrame(3,c)));
ck('invalid and action frames rejected',!hasClassicHDFrame(-1,0)&&!hasClassicHDFrame(4,0)&&!hasClassicHDFrame(0,10)&&!hasClassicHDFrame(0,38)&&!hasClassicHDFrame(0,0.5));
const good={enabled:true,ready:true,actor:{character:'naruto'},row:0,col:6};ck('HD available',useClassicHDFrame(good));for(const [name,over] of [['disabled',{enabled:false}],['loading',{ready:false}],['other hero',{actor:{character:'sasuke'}}],['kyubi',{actor:{character:'naruto',kyubi:1}}],['kyubi timer',{actor:{character:'naruto',kyubiLeft:1}}],['kyubi anim',{actor:{character:'naruto',anim:{kyubi:true}}}],['fallen',{actor:{character:'naruto',fallen:true}}],['missing direction',{row:3}],['attack',{col:10}]])ck('fallback '+name,!useClassicHDFrame({...good,...over}));
let created=0,img={naturalWidth:720,naturalHeight:384};const make=()=>{created++;return img};let off=loadClassicHD(false,{createImage:make,url:'mock'});ck('no request in production',off.state==='off'&&created===0);let ld=loadClassicHD(true,{createImage:make,url:'mock'});ck('loading keeps null image',ld.state==='loading'&&ld.image===null&&img.src==='mock');img.onload();ck('valid dimensions ready',ld.state==='ready'&&ld.image===img);img={naturalWidth:71,naturalHeight:96};ld=loadClassicHD(true,{createImage:make,url:'mock'});img.onload();ck('wrong dimensions fallback',ld.state==='fallback'&&!ld.image);img={};ld=loadClassicHD(true,{createImage:make,url:'mock'});img.onerror();ck('load error fallback',ld.state==='fallback'&&!ld.image);ld=loadClassicHD(true,{createImage:()=>{throw Error('no image')},url:'mock'});ck('constructor exception fallback',ld.state==='fallback');
ck('cell geometry',HD_CELL.w===72&&HD_CELL.h===96&&HD_CELL.cols===10&&HD_CELL.rows===4);
ck('arena active sandbox gate',read('src/game.js').includes('classicHDActive:()=>sandbox&&narutoHDRequested'));
ck('arena independent material map',read('src/pixel-renderer.js').includes('item.material.map=selected')&&read('src/pixel-renderer.js').includes('hdMap=texture(hd.image)'));
ck('field independent sandbox guard',read('src/konoha-three-lab.js').includes('enabled:narutoHDRequested&&!campaignSession'));
ck('legacy map preserved',read('src/pixel-renderer.js').includes('let selected=item.map')&&read('src/konoha-three-lab.js').includes('else if(sheet)ag.drawImage(sheet'));
ck('navigation preserves opt-in',read('src/game.js').includes("narutoHDRequested?'&narutoHD=1':''")&&read('src/konoha-three-lab.js').includes("narutoHDRequested?'&narutoHD=1':''"));
ck('versioned entrypoints',read('index.html').includes('game.js?v=9a6c')&&read('konoha-three-lab.html').includes('konoha-three-lab.js?v=9a6c'));
ck('original arena world scale',read('src/pixel-renderer.js').includes('1.80*item.baseScale*scale.sx,2.40*item.baseScale'));
ck('original field world scale',read('src/konoha-three-lab.js').includes('new THREE.PlaneGeometry(1.5,2)'));

for(const row of [0,1,2,3])for(const col of [0,1,2,5,6,9,56,57]){const opt={...good,row,col};ck('HD motion '+row+'/'+col,api.classicHDColumn(opt)===(hasClassicHDFrame(row,col)?col:0));}
for(const col of [10,13,38,52,60])ck('no invented combat '+col,api.classicHDColumn({...good,col})===null);
ck('no HD in Kyubi',api.classicHDColumn({...good,row:3,actor:{character:'naruto',kyubi:1}})===null);
ck('no HD if missing',api.classicHDColumn({...good,ready:false,row:3})===null);
ck('fixed sprite proportions',api.classicHDScale(true,{sx:1.2,sy:.8}).sx===1&&api.classicHDScale(true,{sx:1.2,sy:.8}).sy===1);
ck('legacy pose unchanged',api.classicHDScale(false,{sx:1.2,sy:.8}).sx===1.2&&api.classicHDScale(false,{sx:1.2,sy:.8}).sy===.8);
return checks;
})();
const png=readFileSync(new URL('../assets/characters/naruto-9a6a-locomotion.png',import.meta.url));checks.push({name:'PNG dimensions',pass:png.readUInt32BE(16)===720&&png.readUInt32BE(20)===384});
for(const c of checks)console.log((c.pass?'OK ':'FAIL ')+c.name);if(checks.some(c=>!c.pass))process.exitCode=1;
