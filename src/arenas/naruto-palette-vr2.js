// Art-only palette treatment of the existing 24×32 atlas. No rescaling or animation changes.
import {ACTOR_W,ACTOR_H} from '../pixel-art.js';
const MAP=Object.freeze({'f4c848':'eebc48','fff0a1':'ffe5a0','bf8739':'b78638','f58b36':'ed853e','b94b30':'a94d39','ffb650':'ffc06e','26344c':'304362','273044':'292d43','bacfd3':'c6d7dc','f7c08a':'f5bd91','bc795d':'c38774','ffe0a8':'ffe0b4','657286':'617d9c','61b8d7':'79c6de','536b79':'526b89','9d574e':'a76560'});
const rgb=h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
const key=(r,g,b)=>[r,g,b].map(n=>n.toString(16).padStart(2,'0')).join('');
export function refinePixels(data,width,height,cellW=ACTOR_W,cellH=ACTOR_H){
 if(data.length!==width*height*4||width%cellW||height%cellH)throw Error('Invalid atlas dimensions');
 const src=new Uint8ClampedArray(data),out=new Uint8ClampedArray(src);
 const at=(x,y)=>{const i=(y*width+x)*4;return src[i+3]?key(src[i],src[i+1],src[i+2]):'';};
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=(y*width+x)*4;if(!src[i+3])continue;
  const k=at(x,y),top=y%cellH?at(x,y-1):'',left=x%cellW?at(x-1,y):'',right=x%cellW<cellW-1?at(x+1,y):'',bottom=y%cellH<cellH-1?at(x,y+1):'';
  let h=MAP[k]||k;
  // Sparse intentional light/shadow clusters inside existing color regions only.
  if(k==='f58b36'&&left==='b94b30'&&right==='f58b36')h='f49a53';
  else if(k==='f58b36'&&top==='26344c'&&bottom==='f58b36')h='f6a25b';
  else if(k==='f58b36'&&bottom==='273044'&&top==='f58b36')h='cf623c';
  else if(k==='f4c848'&&top==='273044'&&bottom==='f4c848')h='fbd470';
  else if(k==='f7c08a'&&bottom==='bc795d'&&top==='f7c08a')h='e6a27e';
  const v=rgb(h);out[i]=v[0];out[i+1]=v[1];out[i+2]=v[2];
 }return out;
}
export function refineAtlas(sheet){if(!sheet)throw Error('Missing original atlas');const c=document.createElement('canvas');c.width=sheet.width;c.height=sheet.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(sheet,0,0);const image=g.getImageData(0,0,c.width,c.height);image.data.set(refinePixels(image.data,c.width,c.height));g.putImageData(image,0,0);return c;}
