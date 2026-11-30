import assert from 'node:assert/strict';
import {hdColumn,loadNarutoHD,enabled,ATLAS} from '../src/naruto-e4-render.js';
const n={character:'naruto'};for(let i=0;i<4;i++){assert.equal(hdColumn(n,{state:'walk'},0,{gait:i}),4+i);assert.equal(hdColumn(n,{state:'run'},0,{gait:i}),8+i);assert.equal(hdColumn(n,{state:'idle'},i/4,{}),i);}
for(const state of ['kick','finish','rasengan','cast','guard','dash','hit','charge','guardBreak','dashStrike'])assert.equal(hdColumn(n,{state},0,{}),null);
for(const a of [{character:'sasuke'},{...n,kyubi:1},{...n,fallen:true},{...n,air:1}])assert.equal(hdColumn(a,{state:'idle'},0,{}),null);
for(const [left,col] of [[1,12],[.75,13],[.55,14],[.1,15]])assert.equal(hdColumn({...n,anim:{k:'j',combo:1,total:1,left,windup:.4}},{state:'attack'},0,{}),col===13&&left===.75?13:col);
assert.equal(hdColumn({...n,anim:{k:'j',combo:2,total:1,left:.8}},{state:'attack'},0,{}),null);assert.equal(enabled('?narutoHD=0'),false);assert.equal(ATLAS.anchorY,118);
let img={naturalWidth:2048,naturalHeight:512};let l=loadNarutoHD(true,{createImage:()=>img,url:'test'});assert.equal(l.state,'loading');img.onload();assert.equal(l.state,'ready');img={naturalWidth:1,naturalHeight:1};l=loadNarutoHD(true,{createImage:()=>img,url:'test'});img.onload();assert.equal(l.state,'fallback');console.log('E4 adapter checks passed');
