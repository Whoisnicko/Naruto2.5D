// Independent native 32×48 pixel drawing, never resamples the legacy atlas.
export const W=32,H=48;
const P={ink:'#283040',hair:'#f4c648',gold:'#c58b32',shine:'#ffe69a',skin:'#f7c08a',skinShade:'#c28064',skinLight:'#ffdda4',blue:'#344968',blueShade:'#26344c',blueLight:'#536a89',orange:'#ef8639',orangeShade:'#b94f32',orangeLight:'#ffb65b',metal:'#b9cbd0',white:'#e5e9d9',eye:'#56a5ce',mark:'#995a51'};
export const POSES={idle:{count:4,fps:4},walk:{count:6,fps:9},run:{count:6,fps:12},attack:{count:5,fps:12}};
export function drawNaruto(dir,pose,frame){
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const side=dir===1||dir===2,back=dir===3,run=pose==='run',walk=pose==='walk',attack=pose==='attack';
 if(dir===1){g.translate(W,0);g.scale(-1,1);}
 function r(x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 function poly(points,col){const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<Math.min(H,Math.ceil(Math.max(...ys)));y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<Math.min(W,Math.ceil(Math.max(...xs)));x++){let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){let a=points[i],b=points[j];if((a[1]>y+.5)!==(b[1]>y+.5)&&x+.5<(b[0]-a[0])*(y+.5-a[1])/(b[1]-a[1])+a[0])hit=!hit;}if(hit)r(x,y,1,1,col);}}
 function line(x,y,xx,yy,w,col){const n=Math.max(1,Math.ceil(Math.max(Math.abs(xx-x),Math.abs(yy-y))));for(let i=0;i<=n;i++)r(x+(xx-x)*i/n-Math.floor(w/2),y+(yy-y)*i/n-Math.floor(w/2),w,w,col);}
 function limb(x,y,xx,yy,w,col,light){line(x,y,xx,yy,w+2,P.ink);line(x,y,xx,yy,w,col);if(light)line(x,y,xx,yy,1,light);}
 const f=frame%POSES[pose].count,step=(run||walk)?[-5,-3,1,5,3,-1][f]:0,bob=run?[0,1,2,0,1,2][f]:walk?[0,1,0,0,1,0][f]:pose==='idle'?[0,0,1,0][f]:[1,0,0,1,0][f],lean=side?(run?3:attack?[0,-1,3,2,0][f]:0):0;
 const x=15+lean,y=8+bob,body=23+bob,hip=33+bob;
 const leftX=side?12-step:10+(step>0?-1:0),rightX=side?18+step:21+(step<0?1:0),leftY=42-(step>0?Math.min(4,step):0),rightY=42-(step<0?Math.min(4,-step):0);
 function foot(x,y,front){r(x-4,y-1,8,5,P.ink);r(x-3,y,6,3,P.blue);r(x+(front?1:-2),y+1,3,2,P.skin);r(x-3,y+3,6,1,P.ink);}
 limb(12,hip,leftX,leftY,5,P.orangeShade,P.orange);foot(leftX,leftY,false);limb(19,hip,rightX,rightY,5,P.orange,P.orangeLight);foot(rightX,rightY,true);
 let far=side?[run?5:12-step,body+9]:[5,body+8],near=side?[run?8:21+step,body+9]:[26,body+8];
 if(attack){near=side?[[14,body+5],[9,body+3],[28,body+1],[25,body+4],[21,body+8]][f]:[[24,body+4],[21,body+2],[27,body+4],[26,body+7],[24,body+8]][f];}
 if(run&&!side){far=[4,body+9];near=[27,body+9];}
 function arm(start,end,shade){limb(start[0],start[1],end[0],end[1],4,shade,P.orange);r(end[0]-2,end[1]-2,5,5,P.ink);r(end[0]-1,end[1]-1,3,3,P.skin);r(end[0]-1,end[1]-1,2,1,P.skinLight);}
 arm([10+lean,body+2],far,P.orangeShade);
 poly([[9+lean,body],[21+lean,body],[24,body+5],[21,hip+2],[10,hip+2],[7,body+5]],P.ink);
 poly([[10+lean,body+1],[20+lean,body+1],[22,body+5],[20,hip],[11,hip],[9,body+5]],P.orange);
 poly([[10+lean,body+1],[20+lean,body+1],[22,body+4],[20,body+6],[10,body+6],[9,body+4]],P.blue);
 r(10,body+6,2,7,P.orangeLight);r(19,body+7,2,6,P.orangeShade);r(11,hip,10,2,P.blueShade);
 if(back){r(13,body+6,5,4,P.orangeShade);r(14,body+7,3,2,P.orangeLight);}else{r(side?19:15,body+5,1,9,P.blueShade);r(side?20:16,body+6,1,6,P.white);r(11+lean,body+1,9,2,P.white);}
 arm([21+lean,body+2],near,P.orange);
 // Dedicated head shape; unchanged scale across every pose.
 poly([[x-9,y+1],[x-8,y-3],[x-4,y-5],[x+5,y-5],[x+9,y],[x+9,y+9],[x+6,y+14],[x-5,y+14],[x-9,y+9]],P.ink);
 poly([[x-7,y+1],[x+6,y],[x+8,y+5],[x+7,y+9],[x+5,y+12],[x-4,y+12],[x-7,y+8]],back?P.gold:P.skin);
 if(!back){r(x-6,y+8,2,3,P.skinShade);r(x+4,y+10,2,2,P.skinShade);r(x-3,y+11,7,1,P.skinShade);r(x-4,y+5,3,1,P.skinLight);}
 // Recognizable spiky silhouette, 3 tones, no gradients.
 poly([[x-10,y+2],[x-10,y-4],[x-7,y-3],[x-8,y-7],[x-3,y-5],[x-2,y-8],[x+1,y-6],[x+4,y-8],[x+5,y-5],[x+10,y-7],[x+8,y-2],[x+11,y-2],[x+9,y+4],[x+5,y+6],[x-7,y+5]],P.ink);
 poly([[x-9,y+1],[x-9,y-2],[x-6,y-1],[x-6,y-5],[x-2,y-3],[x-1,y-6],[x+2,y-4],[x+4,y-6],[x+5,y-3],[x+8,y-5],[x+6,y],[x+9,y-1],[x+8,y+3],[x+4,y+4],[x-6,y+3]],P.hair);
 poly([[x-6,y-3],[x-2,y-1],[x+1,y-3],[x+5,y-2],[x+3,y+1],[x-5,y+1]],P.shine);r(x+4,y+1,4,2,P.gold);
 r(x-8,y+3,17,4,P.blueShade);r(x-7,y+3,15,1,P.blueLight);
 if(back){r(x-1,y+5,3,3,P.blueLight);poly([[x,y+6],[x-7,y+10],[x-10,y+9],[x-4,y+5]],P.blueShade);poly([[x+1,y+6],[x+7,y+11],[x+9,y+10],[x+3,y+5]],P.blue);}
 else{const mx=side?x+1:x-5;r(mx,y+3,side?7:11,3,P.metal);r(mx+1,y+3,side?5:9,1,P.white);r(mx+(side?2:4),y+4,2,1,P.blueLight);r(mx+(side?3:5),y+5,1,1,P.blueShade);
 const eye=(ex)=>{r(ex,y+7,4,2,P.ink);r(ex+1,y+7,2,1,P.eye);r(ex+1,y+7,1,1,P.white);};if(side)eye(x+3);else{eye(x-5);eye(x+2);}
 r(x-5,y+10,2,1,P.mark);r(x-5,y+12,2,1,P.mark);if(!side){r(x+4,y+10,2,1,P.mark);r(x+4,y+12,2,1,P.mark);}r(side?x+4:x-1,y+11,2,1,P.mark);}
 return c;
}
