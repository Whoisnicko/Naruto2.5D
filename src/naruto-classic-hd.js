// 9A.6.A: isolated presentation only. No gameplay or save state.
export const HD_CELL=Object.freeze({w:72,h:96,cols:10,rows:4});
export function classicHDRequested(search,surface){
 const q=new URLSearchParams(search);
 return q.get('narutoHD')==='1'&&q.get('campaign')!=='1'&&(surface==='field'?q.get('sandbox')==='1':surface==='arena'&&(q.get('arenaPractice')==='1'||q.get('classicSandbox')==='1'));
}
export function hasClassicHDFrame(row,col){
 return Number.isInteger(row)&&row>=0&&row<4&&Number.isInteger(col)&&col>=0&&(col<2||row<2&&col<10);
}
export function useClassicHDFrame({enabled,ready,actor,row,col}){
 return enabled===true&&ready===true&&actor?.character==='naruto'&&!actor.kyubi&&!actor.kyubiLeft&&!actor.anim?.kyubi&&!actor.fallen&&hasClassicHDFrame(row,col);
}
export function loadClassicHD(enabled,{createImage=()=>new Image(),url=new URL('../assets/characters/naruto-9a6a-locomotion.png?v=9a6a',import.meta.url).href}={}){
 let state=enabled?'loading':'off',image=null;
 if(enabled){try{const img=createImage();img.onload=()=>{if(state!=='loading')return;if(img.naturalWidth===HD_CELL.w*HD_CELL.cols&&img.naturalHeight===HD_CELL.h*HD_CELL.rows){image=img;state='ready';}else state='fallback';};img.onerror=()=>{if(state==='loading')state='fallback';};img.src=url;}catch{state='fallback';}}
 return {get state(){return state;},get image(){return image;}};
}
export function classicHDLabel(state){return state==='ready'?'9A.6.C · fixed scale · missing motion holds HD idle · legacy combat':state==='loading'?'Naruto HD loading · legacy visible':state==='fallback'?'Naruto HD unavailable · legacy fallback':'Legacy sprites';}

// 9A.6.C: keep the same anatomy during ordinary locomotion. Missing motion holds the directional HD idle; no fabricated frames.
export function classicHDColumn(options){
 if(useClassicHDFrame(options))return options.col;
 const c=options.col;
 if(Number.isInteger(c)&&((c>=2&&c<=9)||(c>=56&&c<=57))&&useClassicHDFrame({...options,col:0}))return 0;
 return null;
}
export function classicHDScale(usesHD,pose){return usesHD?{sx:1,sy:1}:{sx:pose.sx,sy:pose.sy};}
