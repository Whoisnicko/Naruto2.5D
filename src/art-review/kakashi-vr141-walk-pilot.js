// Experimental Kakashi walk only. Native pixel remapping below the hips.
// Keep the entire approved upper body and head intact. No rotating sprites.
const STEP=Object.freeze([{stride:1,lift:0},{stride:2,lift:2},{stride:1,lift:1},{stride:-1,lift:0},{stride:-2,lift:2},{stride:-1,lift:1}]);
export function makeKakashiWalk(master,spec){
 if(spec.id!=='kakashi'||spec.w!==32||spec.h!==48)throw Error('Kakashi pilot only');
 const {w,h,feetY}=spec,c=document.createElement('canvas');c.width=w*STEP.length;c.height=h*4;const g=c.getContext('2d'),src=master.getContext('2d');g.imageSmoothingEnabled=false;
 const hip=35;
 for(let dir=0;dir<4;dir++){
  const input=src.getImageData(0,dir*h,w,h).data;
  const side=dir===1||dir===2,split=dir===1?14:dir===2?17:16;
  for(let f=0;f<STEP.length;f++){
   const {stride,lift}=STEP[f],out=g.createImageData(w,h),pixels=out.data;
   // The approved head, neck, torso and sleeves are copied byte for byte.
   pixels.set(input.subarray(0,hip*w*4));
   for(let leg=0;leg<2;leg++){
    const lo=leg===0?0:split,hi=leg===0?split:w;
    const raised=(stride>0?leg===0:leg===1),up=raised?lift:0;
    const end=feetY-up,sign=leg===0?1:-1;
    for(let y=hip;y<=end;y++){
     const t=(y-hip)/(end-hip),sy=hip+Math.round(t*(feetY-hip));
     const dx=side?Math.round(sign*stride*t):Math.round(sign*Math.abs(stride)*t*.45);
     for(let x=lo;x<hi;x++){
      const a=(sy*w+x)*4,xx=x+dx;
      if(!input[a+3]||xx<0||xx>=w)continue;
      pixels.set(input.subarray(a,a+4),(y*w+xx)*4);
     }
    }
   }
   g.putImageData(out,f*w,dir*h);
  }
 }
 return c;
}
