/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
"use strict";(()=>{var Id=Object.defineProperty;var Pd=(i,e,t)=>e in i?Id(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ee=(i,e,t)=>Pd(i,typeof e!="symbol"?e+"":e,t);var at={west:-27.5,east:27.5,north:-31,south:22},V={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},Wt=(V.north+V.south)/2,Xt=({x:i,z:e})=>i>=V.start&&i<V.end&&e>V.north&&e<V.south,Ns=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],Fh={x:Ns[2].x,z:Ns[2].z+.55,y:Ns[2].h+.03},Pe={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},br=i=>i<-10&&i>-18.5?Pe.back:at.south,Yc=[-1,1].map(i=>({kind:"hoist",x:Pe.x+i*Pe.post,z:Pe.carZ,w:.57,d:.7,h:4.16})),Zc=[{kind:"toolwall",x:Pe.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...Yc],Mr=[{x:Pe.x,z:Pe.carZ,w:2.04,d:4.62,bottom:Pe.rise+.21,h:Pe.rise+.96},{x:Pe.x,z:Pe.carZ+.17,w:1.84,d:2.51,bottom:Pe.rise+.96,h:Pe.rise+1.52},...[-1,1].flatMap(i=>[{x:Pe.x+i*1.2,z:Pe.carZ,w:1.23,d:1.95,bottom:Pe.rise-.012,h:Pe.rise+.23},...[-1.388,1.471].map(e=>({x:Pe.x+i*.98,z:Pe.carZ+e,w:.27,d:.75,bottom:Pe.rise,h:Pe.rise+.77}))])],Ii=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],tn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5"},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff"},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function zn({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var cs=[];function Mt(i,e,t,n,r="brick",s=4.18){cs.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}Mt(-27.5,-10,-31,-19,"brick",10);Mt(-27.5,-18.5,19,22,"brick",10);Mt(10,27.5,-31,-24,"concrete",9);Mt(10,27.5,18,22,"brick",9);for(let i of Ii){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,a=Math.max(i.z-7,n?-19:-24),o=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){Mt(10,18.5,a,V.storeNorth,"shop"),Mt(V.back,18.5,V.storeNorth,e,"rear");for(let[h,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Mt(h,c,V.storeSouth,e,"partition");Mt(10,18.5,t,V.north,"partition"),Mt(10,18.5,V.south,o,"shop"),Mt(V.end,18.5,V.north,V.south,"rear",4.06)}else if(i.id==="auto"){for(let[h,c]of[[r,Pe.x-Pe.width/2],[Pe.x+Pe.width/2,s]])Mt(h,c,e-.29,e,"partition"),Mt(h,c,t,t+.29,"partition");for(let[h,c]of[[r,r+.36],[s-.36,s]])Mt(h,c,9.05,e,"shop"),Mt(h,c,t,Pe.back,"shop",5);Mt(r,s,Pe.back-.3,Pe.back,"concrete",5)}else if(i.id==="rialto")Mt(r,s,a,e,"partition"),Mt(r,s,t,o,"partition");else for(let h of[!0,!1]){if(!h&&i.id==="garage")continue;let c=n===h?s-.34:r;Mt(c,c+.34,a,e,h?"shop":"rear"),Mt(c,c+.34,t,o,h?"shop":"rear")}}Mt(-18.5,-10,-5.04,-4.75,"partition");Mt(-18.5,-10,8.75,9.05,"partition");Mt(10,18.5,-10.16,-9.8,"partition");Mt(10,18.5,3.75,4.08,"partition");var Pi=[...Ns,...Zc,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},{kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.83},{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],Oh=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],qt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));var Le=4.06,Hh=3.28,Yt=7.51,Di=10.35,Ld=9.14,Li=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],Bs={x:-14.22,z:2,y:Le},dn={x:4.35,z:-1.68};function $n(i){if(i.x>Di-.23&&i.x<=V.back&&i.z>=V.stockNorth&&(i.z<=V.north||i.z<=V.south&&i.x>=V.end))return Li[1];if(-i.x>Di-.23&&-i.x<16.12&&Math.abs(i.z-Li[0].z)<4.14)return Li[0]}function Sr(i,e,t,n,r,s,a){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:a}}var wr=[-1,1].map(i=>Sr(i*(Yt+Di)/2,-4.5,Di-Yt,53,Le,"awning","Awning")),Kc=[Sr(-13.1,2,6,8.2,Le,"office",Li[0].name),Sr((10.1+V.back)/2,(V.stockNorth+V.south)/2,V.back-10.1,V.south-V.stockNorth,Le,"office",Li[1].name)],jc=[{x:(10+V.back)/2,z:(V.stockNorth+V.north)/2,w:V.back-10,d:V.north-V.stockNorth,h:Le},{x:(V.end+V.back)/2,z:Wt,w:V.back-V.end,d:V.south-V.north,h:Le}],zh=(V.end-V.start)/V.steps,Ao=Array.from({length:V.steps},(i,e)=>({x:V.start+(e+.5)*zh,z:Wt,w:zh,d:V.south-V.north,h:Le*(e+1)/V.steps})),Tr=i=>Math.max(0,Math.min(Le,(i-V.start)*Le/(V.end-V.start))),Dd=Sr((V.start+V.end)/2,Wt,V.end-V.start,V.south-V.north,Le,"stairs","Pharmacy stairs");function Gh(i){return{...Dd,h:Tr(i)}}var Er=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>Sr(i.side*(Yt+Di)/2,i.z,Di-Yt,5.88,Le+(t+1)*Hh,"escape",i.name+" \xB7 L"+(t+2)))})),Wh=[...wr,...Kc,...Er.flatMap(i=>i.floors)],ls=Er.flatMap(i=>{let e=wr.find(t=>t.x*i.side>0);return i.floors.map((t,n)=>{let r=n%2===0?-1:1,s=i.side*Ld,a=i.z+r*1.86,o=n===0?e:i.floors[n-1],h={x:s,z:a,w:1.26,d:1.34,h:t.h},c=a+r*.55,l=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:a,plane:c,approach:l,low:o,high:t,side:i.side,hole:h}})}),Fs=new Map([[Kc[1],jc]]);for(let i of ls){let{high:e,hole:t}=i,n=e.x-e.w/2,r=e.x+e.w/2,s=e.z-e.d/2,a=e.z+e.d/2,o=t.x-t.w/2,h=t.x+t.w/2,c=t.z-t.d/2,l=t.z+t.d/2,u=(g,p,f,x)=>({x:(g+p)/2,z:(f+x)/2,w:p-g,d:x-f,h:e.h});Fs.set(e,[u(n,r,s,c),u(n,r,l,a),u(n,o,c,l),u(h,r,c,l)])}var Xh=(i,e,t)=>Math.abs(i.x-e.x)<e.w/2+t-1e-6&&Math.abs(i.z-e.z)<e.d/2+t-1e-6;function Os(i,e,t=i.y){if(Xt(i)||t<Le-1e-5||Math.abs(i.x)<Yt-e)return;let n;for(let r of Wh)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!Fs.has(r)||Fs.get(r).some(s=>Xh(i,s,e)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function Bh(i){let e=i.x<0?-1:1;return Er.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function Co(i){if(i.x<-10&&i.x>-18.5&&i.y<Le&&i.z>9.05){if(i.z<Pe.parts)return"East End \xB7 Parts";if(i.z>Pe.bay)return"East End \xB7 Lift bay"}if(Xt(i))return"Pharmacy stairs";if(i.y<Le&&i.x>10&&i.x<=V.back&&i.z>V.storeNorth&&i.z<V.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=Le-.001)return $n(i)?.name??Os(i,.32)?.label}function qh(i,e){return{x:i.x,z:i.approach,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function Qc(i,e){if(!i.grounded||i.climb||i.y<Le-.001)return null;for(let t of ls){let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=(i.z-t.tower.z)*t.dir;if(!(-Math.cos(e)*t.dir<.56||Math.abs(i.x-t.x)>.64||r<.28||r>2.13))return qh(t,n)}return null}var Jc=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function Yh(i){let e=i.climb,{ladder:t}=e.ride,n=e.progress,r=Jc(n/.2),s=Jc((n-.8)/.2);i.x=e.from.x+(t.x-e.from.x)*r,i.z=e.from.z+(t.z-e.from.z)*r+(e.z-t.z)*s;let a=Jc((n-.21)/.58);i.y=e.from.y+(e.surface.h-e.from.y)*a+.045*Math.sin(Math.PI*n)}function Zh(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=Le||i.y<2.25)return null;let a=Yt-.32-Math.abs(i.x);if(a<-.03||a>n*e*r/s)return null;let o=i.z+Math.max(0,a+.27)*t/(e*r);return o<at.north+.34||o>at.south-.34?null:{x:r*(Yt+.52),z:o,surface:wr[r===1?1:0]}}var zs=[],el=[];function fn(i,e,t,n,r,s=3.75,a=30){zs.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:a,bottom:s})}for(let{side:i,z:e}of Li){if(fn(i,10,10.45,-31,e-1.28,3.75,Le+2.8),fn(i,10,10.45,e+1.28,22,3.75,Le+2.8),fn(i,10,18.5,-31,22,Le+2.8),i===1){fn(1,10.38,18.5,-31,V.stockNorth),fn(1,10.38,18.5,V.south,22),fn(1,V.back,18.5,V.stockNorth,V.south),fn(1,10.38,V.end,V.rail,V.north,Le,Le+1.16),fn(1,10.38,V.front,V.north,V.south),fn(1,V.front,V.back,V.stockNorth,V.stockNorth+.76,Le,Le+2.46);continue}fn(i,10.38,18.5,-31,e-3.96),fn(i,10.38,18.5,e+3.96,22),fn(i,15.87,18.5,e-3.96,e+3.96),fn(i,14.76,15.9,e-2.31,e+2.31,Le,Le+1.05);for(let t of[-1,1])fn(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,Le,Le+2.53)}for(let i of Wh)for(let e of Fs.get(i)??[i])el.push({...e,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of ls){zs.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let e of[-1,1])zs.push({x:i.x+e*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var To=[...zs,...el];function Jh(i){if(i.climb?.ride)return 32;if(Xt(i))return Le+2.72;if(i.y<Le-.001)return 1/0;if($n(i))return Le+2.72;for(let e of el)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function $h(i,e,t,n){let r=i.x,s=i.z,a=Os(i,n),o=a?.host.kind==="escape"&&i.y-a.h<.95?a:void 0,h=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,o&&Math.abs(i.x)<Yt+n&&(i.x=Math.sign(r)*(Yt+n)),To.some(h)&&(i.x=r),i.z=Math.max(at.north+n,Math.min(at.south-n,i.z+t)),o&&Math.abs(i.z-o.z)>o.d/2-n&&(i.z=o.z+Math.sign(i.z-o.z)*(o.d/2-n)),To.some(h)&&(i.z=s)}function kh(i,e){return{x:i.x,z:i.approach,board:qh(i,e),fromY:e?i.low.h:i.high.h}}function tl(i,e){let n=e.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function Ud(i,e,t){let{x:n,z:r,roof:s}=tl(e,t),a=i.grounded&&t.find(o=>i.x*e.x>0&&Math.abs(o.h-i.y)<.02&&Xh(i,o,.27));if(a){let o=Math.sign(a.x);return{x:a.x+o*.51,z:a.z,fromY:a.h,board:{x:o*(Yt+.52),z:a.z,surface:wr[o>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function Nd(i,e){let t=$n(i),n=$n(e),r=t??n;if(!r||t===n)return e;let s=!!t,a=r.side;return Math.abs(i.z-r.z)>.58?{x:a*(s?11.48:8.85),z:r.z}:{x:a*(s?8.85:11.48),z:r.z}}var Kh={x:V.start+1,z:Wt},$c={x:(V.end+V.back)/2,z:Wt},Eo={x:$c.x,z:11.7},Vh=i=>i.x>=V.end&&i.z>V.rail-.42,nl=i=>$n(i)===Li[1]||Xt(i)?Kh:null;function Fd(i,e){return Vh(i)&&e.x<V.end+.34||Vh(e)&&i.x<V.end+.34?Eo:e}function wo(i,e){let t=Nd(i,e);if($n(i)===Li[1])return Fd(i,t);if($n(i))return t;let n=Math.sign(i.x)*8.03;return Math.abs(t.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:t.z}:t}function jh(i,e,t){let n=e.climb??e,r=e.climb?.surface.h??e.y,s=r>=Le-.001?Os({x:n.x,z:n.z,y:r},.32):void 0,a=i.y>=Le-.001?Os(i,.27):void 0,o=Xt(n);if(Xt(i))return o?n:s&&s.x>0?$c:{x:9.42,z:Wt};if(!a)return s?nl(n)??Ud(i,n,t):null;if(a===Kc[1]&&(!s||s.x<0))return i.x<V.end+.34&&i.z<V.rail?Eo:i.z<V.north+.46?$c:o?n:Kh;if(a===wr[1]&&o)return wo(i,Eo);let h=Bh(i),c=Math.round((a.h-Le)/Hh),l=s&&s.x*i.x>0,u=l&&s.host.kind==="escape"?Bh(s):null;if(c>0&&(!l||u!==h||s.h<a.h))return kh(ls.find(g=>g.tower===h&&g.index===c),!1);if(!l)return wo(i,{x:Math.sign(i.x)*6.26,z:5.35});if(u&&s.h>a.h){let g=kh(ls.find(p=>p.tower===u&&p.index===c+1),!0);return c?g:wo(i,g)}return c?n:wo(i,n)}var Bn=window.dcStartup,Ar=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",il=new URLSearchParams(location.search).get("low")==="1",hs=Ar||il;async function Kn(i,e){if(Bn.stopped())throw new Error("Startup interrupted");if(Bn.status(i,e),await new Promise(t=>setTimeout(t,20)),Bn.stopped())throw new Error("Startup interrupted")}var Zt=(i,e,t)=>Math.max(e,Math.min(t,i)),Ni=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.9,z:-13.81,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Fi=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],jn=[...Ni,...Fi.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...cs.map(i=>({...i,kind:"wall"})),...Pi];function kn(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var Od={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},fi=jn.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function a(o,h,c,l){return{host:i,x:e,z:t+(o+h)*.5,w:n,d:h-o,h:c,label:l}}return s==="car"?[a(-r/2,-.87,.925,"Hood"),a(-.87,1.14,1.51,"Car roof"),a(1.14,r/2,.978,"Trunk")]:s==="truck"?[a(-r/2,-.89,2.63,"Van roof"),a(-.89,1.23,2.31,"Cab roof"),a(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:Od[s]??""}]}),zd=fi.filter(i=>i.label),Ui=1e-6;function Io(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,a=(n.x+n.w/2+r-i.x)*e,o=(n.z-n.d/2-r-i.z)*t,h=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,a),Math.min(o,h));return c<=Math.min(Math.max(s,a),Math.max(o,h))?c:1/0}function Pn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if(n>=Le){for(let a of zs)if(a.bottom<=n+1.42&&a.h>n&&Io(i,r,s,a,t)<=1)return!1;return!0}for(let a of n>0?fi:jn)if(a.h>n&&Io(i,r,s,a,t)<=1)return!1;return!0}function Cr(i,e,t=1/0){if(Xt(i))return Gh(i.x);if(t>=Le&&Number.isFinite(t)){let r=Os({...i,y:t},e);if(r)return r}let n;for(let r of zd)r.h<=t+Ui&&r.h>(n?.h??0)&&kn(i.x,i.z,e-Ui,r)&&(n=r);return n}function Po(i,e){return!i.label||i.h>e+Ui}function Rr(i,e,t,n){let r=Xt(i);if(r?(i.x+=e,i.z=Zt(i.z+t,V.north+n,V.south-n)):i.y>=Le?$h(i,e,t,n):Bd(i,e,t,n),r||Xt(i)){let s=Tr(i.x);(i.grounded||i.y<=s)&&(i.y=s,i.vy=0,i.grounded=!0)}}function Bd(i,e,t,n){let{north:r,east:s,west:a}=at,o=i.x,h=i.z,c=()=>i.y>.36&&i.z>=Pe.bay&&i.x<-10&&Mr.some(l=>i.y+1.6>l.bottom&&kn(i.x,i.z,n,l));i.x=Zt(i.x+e,a+n,s-n),c()&&(i.x=o),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>Yt-n&&(i.x=Math.sign(i.x)*(Yt-n));for(let l of fi)Po(l,i.y)&&kn(i.x,i.z,n-Ui,l)&&(i.x=l.x+(i.x>l.x?1:-1)*(l.w/2+n));i.z=Zt(i.z+t,r+n,br(i.x)-n),c()&&(i.z=h);for(let l of fi)Po(l,i.y)&&kn(i.x,i.z,n-Ui,l)&&(i.z=l.z+(i.z>l.z?1:-1)*(l.d/2+n))}function Ir(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=Le||Xt(i))return null;let a=Zh(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let o=Math.hypot(e,t);if(o<.001)return null;e/=o,t/=o;let h=1/(e||1e-9),c=1/(t||1e-9),l,u=r;for(let m of fi){if(!Po(m,i.y))continue;let d=Io(i,h,c,m,n-Ui);d<u&&(l=m,u=d)}if(!l?.label||l.h-i.y>s+Ui)return null;let g=l,p=(m,d,_)=>m+Zt(_-m,-Math.max(0,d/2-n-.055),Math.max(0,d/2-n-.055)),f=p(g.x,g.w,i.x+e*(u+n+.39)),x=p(g.z,g.d,i.z+t*(u+n+.39));if((f-i.x)*e+(x-i.z)*t<.48*Math.hypot(f-i.x,x-i.z)||f<at.west+n||f>at.east-n||x<at.north+n||x>at.south-n)return null;for(let m of fi)if(!(m===g||!Po(m,i.y))&&Io(i,1/(f-i.x||1e-9),1/(x-i.z||1e-9),m,n-Ui)<=1)return null;return{x:f,z:x,surface:g}}function Lo(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var Ro=i=>{let e=Zt(i,0,1);return e*e*(3-2*e)};function sl(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.leap){let r=Ro(n);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*Ro(n/.79)+.34*Math.sin(n*Math.PI)}else if(t.ride)Yh(i);else{let r=Ro((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*Ro(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function Qh(i){let e=Jh(i);if(e!==1/0)return e+qt(i.x);if(i.x>9.5&&i.x<10.58&&(i.z>=V.storeNorth&&i.z<=V.storeSouth||i.z>=V.north&&i.z<=V.south))return 2.6;let t=zn(i);if(t===4&&i.z>Pe.bay){let n=3.15;for(let r of Mr)kn(i.x,i.z,.325,r)&&(n=Math.min(n,r.bottom+qt(i.x)-.065));return n}return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function eu(i,e){return Math.max(.89,Math.min(e,Qh(i)-qt(i.x)-i.y))}function Do(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=Cr(i,t,n)?.h??0,a=Math.max(s,Qh(i)-1.58);i.y>a&&i.vy>0&&(i.y=Math.max(n,a),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var Dr=1/90,tu=24,Ur=1.35,cl=3;function jt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Pr=.51,Lr=.153,ru=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Uo(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&zn(i)===6?.16:0))}var Qn=(at.east-at.west)*2-1,ol=(Pe.back-at.north)*2-1,ks=Qn*ol,ou=at.west+.5,au=at.north+.5,Oi=Array.from({length:ks},(i,e)=>({x:e%Qn*.5+ou,z:Math.floor(e/Qn)*.5+au})),No=Oi.map(i=>i.z<br(i.x)&&!jn.some(e=>kn(i.x,i.z,.31,e))),cu=new Int16Array(ks*4).fill(-1);for(let i=0;i<ks;i++)if(No[i]){let e=i*4;for(let t of[i-1,i+1,i-Qn,i+Qn])No[t]&&Math.abs(Oi[t].x-Oi[i].x)<=.5&&Pn(Oi[i],Oi[t],.27)&&(cu[e++]=t)}function rl(i){let e=Zt(Math.round((i.x-ou)*2),0,Qn-1),t=Zt(Math.round((i.z-au)*2),0,ol-1);if(No[e+t*Qn])return e+t*Qn;let n=jn.some(a=>kn(i.x,i.z,0,a)),r=1/0,s=-1;for(let a=Math.max(0,t-5);a<=Math.min(ol-1,t+5);a++)for(let o=Math.max(0,e-5);o<=Math.min(Qn-1,e+5);o++){let h=a*Qn+o;if(!No[h])continue;let c=Oi[h],l=(i.x-c.x)**2+(i.z-c.z)**2;if(l<r){let u=l+(n||Pn(i,c,0)?0:12);u<r&&(r=u,s=h)}}if(s<0)throw new Error("Position outside walkable map");return s}var al=class{constructor(){ee(this,"next",new Int16Array(ks));ee(this,"queue",new Int16Array(ks));ee(this,"cost",new Int16Array(ks));ee(this,"from",-1);ee(this,"lastX",1/0);ee(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z)return;this.lastX=e.x,this.lastZ=e.z;let t=rl(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let a=s*4;a<s*4+4;a++){let o=cu[a];if(o===-1)break;this.next[o]===-1&&(this.next[o]=s,this.cost[o]=this.cost[s]+1,this.queue[n++]=o)}}}distance(e,t){return this.update(t),this.cost[rl(e)]*.5}target(e,t){if(Pn(e,t,.27))return t;this.update(t);let n=rl(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!Pn(e,Oi[s],.26999))break;n=s}return Oi[n]}};function nu(i,e,t,n,r,s){let a=(s.x-s.w/2-i.x)/(t||1e-9),o=(s.x+s.w/2-i.x)/(t||1e-9),h=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),l=((s.bottom===void 0?0:s.bottom+qt(s.x))-e)/(n||1e-9),u=(s.h+qt(s.x)-e)/(n||1e-9),g=Math.max(.01,Math.min(a,o),Math.min(h,c),Math.min(l,u));return g<=Math.min(Math.max(a,o),Math.max(h,c),Math.max(l,u))?g:1/0}var iu=fi.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),su=[...fi,...To,...Mr,...Ao],Vs=class{constructor(e=!1){ee(this,"task","search");ee(this,"notice",0);ee(this,"holdRail",0);ee(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:tu,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});ee(this,"mobs",[]);ee(this,"flow",new al);ee(this,"rand",jt(606));ee(this,"time",0);ee(this,"kills",0);ee(this,"wave",1);ee(this,"pending",5);ee(this,"delay",2.8);ee(this,"spawnIn",0);ee(this,"serial",0);ee(this,"stepAt",2);ee(this,"endless",!1);ee(this,"mode","survival");ee(this,"state","running");ee(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:tu}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let e=this.p;return e.y<.7&&e.z<dn.z&&Math.abs(e.x-dn.x)<1.54&&dn.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-Bs.y)<.08&&Math.hypot(t.x-Bs.x,t.z-Bs.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:dn.x-1.16,z:dn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t){let n={x:e,z:t,y:0,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(n),n}spawn(){let e=this.p,t=Oh.filter(l=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(l.x)<10).filter(l=>Math.hypot(l.x-e.x,l.z-e.z)>10&&!this.mobs.some(u=>Math.hypot(u.x-l.x,u.z-l.z)<.8));if(!t.length)return!1;let n=e.y>=Le||e.climb?.ride?nl(e)??tl(e,iu):e,r=t.map(l=>({o:l,d:this.flow.distance(l,n)})).filter(l=>l.d>0).sort((l,u)=>l.d-u.d);if(!r.length)return!1;let s=r.filter(l=>l.d<Math.max(33,r[0].d+9)).map(l=>l.o),a=s.filter(l=>(l.x-e.x)*Math.sin(e.yaw)-(l.z-e.z)*Math.cos(e.yaw)>6),o=a.length&&(this.serial<3||this.rand()<.56)?a:s,h=o[Math.floor(this.rand()*o.length)],c=this.add(h.x,h.z);return this.effect("growl",c),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=Le||Xt(e)||e.climb?.ride){this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(!Xt({x:n,z:r})&&Math.abs(n)<at.east-.4&&r>-30.5&&r<br(n)-.4&&Pn(e,{x:n,z:r},.37,e.y)&&!jn.some(s=>kn(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!tn[e])return!1;this.holdRail=0,this.notice=0;let{x:t,z:n,yaw:r}=tn[e].arrival??tn[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:tn[e].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+qt(e.x),a=60,o,h=!1;for(let l of su)a=Math.min(a,nu(e,s,t,r,n,l));for(let l of this.mobs)if(l.hp>0){let u=Uo(l);for(let[g,p,f]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let x=p*l.scale/(f*u),m=l.x-e.x,d=(g*u+l.y+qt(l.x)-s)*x,_=l.z-e.z,y=t*t+r*r*x*x+n*n,v=m*t+d*r*x+_*n,b=v*v-y*(m*m+d*d+_*_-(p*l.scale)**2);if(b<0)continue;let M=(v-Math.sqrt(b))/y;M>0&&M<a&&(a=M,o=l,h=g>1.4)}}let c={x:e.x+t*a,z:e.z+n*a};o?(o.hp-=h?100:34,o.pain=.15,e.hit=.16,e.critical=h,o.hp<=0?(this.kills++,this.effect("kill",c,s+r*a)):this.effect("hit",c,s+r*a)):this.effect("impact",c,s+r*a)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=Qc(e,e.yaw);return t||(e.pitch>.79?null:Ir(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>.01?Cr(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,Lo(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,a=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),o=Math.cos(n.yaw),h=Math.sin(n.yaw),c=(e.side*o+e.forward*h)*a,l=(e.side*h-e.forward*o)*a;this.holdRail&&(e.forward<.2||-o*this.holdRail<.56||Math.abs(e.side)>.35?this.holdRail=0:(c=0,l=0));let u=Math.hypot(c,l)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let g=Qc(n,n.yaw);g?.ride&&Math.abs(n.x-g.ride.ladder.x)<.42&&(n.z-g.ride.ladder.tower.z)*g.ride.ladder.dir>.79&&this.beginClimb(g)}if(e.jump&&n.grounded&&r&&!n.climb){let g=e.forward>=-.1?this.climbTarget():null;g&&(g.ride||!u||g.surface.h-n.y>1.02||["car","truck"].includes(g.surface.host.kind))?this.beginClimb(g):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let g=Ir(n,c,l,.32,n.altitude>=2.25?.64:.27);g&&g.surface.h-n.altitude>1.02&&g.surface.h-n.altitude<=(g.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(g)}else if(n.grounded&&n.y>.5){let g=this.standing();if(g?.host.kind==="car"||g?.host.kind==="truck"){let p=Ir(n,c,l,.32,.06,.7);p&&p.surface.host===g.host&&this.beginClimb(p)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let g=n.climb,p=Math.floor(g.progress*6);sl(n,t)?(this.holdRail=g.ride&&e.forward>.2?g.ride.ladder.dir:0,n.land=.72,this.effect("land")):g.ride&&Math.floor(g.progress*6)!==p&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let g=n.vy,p=n.x,f=n.z;Do(n,t,.32),n.grounded&&(n.grab=0,g<-3.1&&(n.land=Math.min(1,-g*.12),this.effect("land"))),Rr(n,c,l,.32);let x=Math.hypot(n.x-p,n.z-f);n.bob+=x*3.5,n.moving+=((n.grounded?Math.min(1,x/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=eu(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let h of this.mobs){if(h.hp<=0)continue;let c=h.x-e.x,l=h.z-e.z,u=Math.hypot(c,l),g=h.y+qt(h.x)-e.y-qt(e.x),p=(t*c-n*l)/Math.max(.001,u);if(u>1.83||p<.59||Math.abs(g)>1.65||Math.hypot(u,g*.72)>1.94)continue;let f=g+1.32*Uo(h)-e.eye;if(Math.abs(Math.atan2(f,u)-e.pitch)>1.16)continue;let x=u+(.98-p)*.86;if(x>=r)continue;let m=e.y+qt(e.x)+e.eye;su.some(d=>nu(e,m,c,f,l,d)<.98)||(s=h,r=x)}if(!s)return;let a=s;a.hp-=50,a.wind=0,a.bite=Math.max(.67,a.bite),a.pain=.15,a.stagger=.35;let o=Math.max(.01,Math.hypot(a.x-e.x,a.z-e.z));a.shoveX=(a.x-e.x)/o*3.95,a.shoveZ=(a.z-e.z)/o*3.95,e.hit=.175,e.impact=.13,e.critical=!1,a.hp<=0&&this.kills++,this.effect(a.hp<=0?"finish":"strike",a,a.y+qt(a.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=Pr,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>Pr-Lr&&n.swing<=Pr-Lr&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=Ur,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=Dr){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>.15?Cr(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let m=s.climb;s.y<m.surface.h&&(s.x=m.from.x,s.z=m.from.z),s.climb=null}s.grounded||Do(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&sl(s,t)&&(s.bite=.34);continue}if(s.y>0&&Do(s,t,.27),s.stagger>0){Rr(s,s.shoveX*t,s.shoveZ*t,.27);let m=Math.exp(-9*t);s.shoveX*=m,s.shoveZ*=m;continue}let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.y,s.y),h=Math.abs(s.y-n.y)<1.09,c=Xt(n)||Xt(s)||n.y>=Le||s.y>=Le||n.climb?.ride?jh(s,n,iu):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-c.fromY)<.08){let m=c.board;s.yaw=m.ride?m.ride.ladder.dir>0?0:Math.PI:Math.atan2(m.x-s.x,m.z-s.z),Lo(s,m,m.ride?1.95:m.leap?1.09:1.38),this.effect("scramble",s);continue}let l=!c&&r&&s.y>0&&Cr(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(l||r.h>s.y+.03)&&kn(s.x,s.z,.95,r.host)){let m=Ir(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(m&&m.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),Lo(s,m,.58+.34*(m.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?Xt(s)||s.y>=Le||s.y>0&&Pn(s,c,.26999,s.y)?c:this.flow.target(s,c):l||s.y>0&&Pn(s,n,.26999,s.y)?n:this.flow.target(s,n),g=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(g-s.yaw),Math.cos(g-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&a<1.6&&n.inv===0&&h&&Pn(s,n,0,o)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else a<1.28&&s.bite<=0&&h&&Pn(s,n,0,o)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let p=(s.pain>0?.18:s.wind?.35:1)*s.pace,f=0,x=0;(a>1.06||u!==n)&&(f=p*Math.sin(g),x=p*Math.cos(g),s.walk+=p*t*4.3);for(let m of this.mobs)if(m.hp>0&&m!==s&&Math.abs(m.y-s.y)<.8&&!c?.board){let d=s.x-m.x,_=s.z-m.z,y=Math.hypot(d,_);y<.75&&y>0&&(f+=d/y*(.75-y)*4,x+=_/y*(.75-y)*4)}if(Rr(s,f*t,x*t,.27),a<.73&&h&&Pn(s,n,0,o)){let m=Math.atan2(n.x-s.x,n.z-s.z);Rr(s,-Math.sin(m)*(.73-a),-Math.cos(m)*(.73-a),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===cl&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var kd=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function lu(i,e,t,n,r="search"){let s=i.getContext("2d"),a=at.east-at.west,o=Pe.back-at.north,h=at.south-at.north;i.width=(a+4)*20,i.height=(o+4)*20,s.setTransform(20,0,0,20,i.width/2,(-at.north+2)*20);function c(p,f,x,m,d,_){s.fillStyle=d,s.fillRect(p-x/2,f-m/2,x,m),_&&(s.lineWidth=.09,s.strokeStyle=_,s.strokeRect(p-x/2,f-m/2,x,m))}function l(p,f,x,m){s.beginPath(),s.arc(p,f,x,0,2*Math.PI),s.fillStyle=m,s.fill()}c(0,-4.5,a,h,"#34444a","#9eaeac"),c(0,-4.5,12.8,h,"#253136");for(let p=-29;p<22;p+=4)c(0,p,.126,1.93,"#869596");for(let p=-25;p<=25;p+=5)c(p,-4.5,.043,h,"#a0bec123");for(let p=-30;p<=20;p+=5)c(0,p,a,.043,"#a0bec123");for(let p of Ii){let{side:f,z:x,size:m}=p,d=zn({x:f*14.25,z:x});c(f*14.25,x,8.5,["hotel","garage","diner"].includes(p.id)?13.83:m,tn[d].color+(d===t?"71":"2c"));for(let _ of p.id==="garage"?[10]:[10,18.5])c(_*f,x,.32,m,tn[d].color)}c(Pe.x,17.5,8.5,17,"#364349");for(let[p,f]of[[9.05,Pe.parts],[Pe.bay,Pe.back]])c(Pe.x,(p+f)/2,8.5,f-p,tn[4].color+(t===4?"66":"2b"));c(Pe.x,Pe.carZ,2.15,4.6,"#925f3e","#efac65"),c(Pe.x,Pe.carZ,1.88,2.25,"#2a3c47");let u=tn[8].color;for(let[p,f]of[[V.storeNorth,V.storeSouth],[V.north,V.south]])c(14.25,(p+f)/2,8.5,f-p,u+(t===8?"66":"2c")),c(10,(p+f)/2,.32,f-p,u);for(let p=0;p<8;p++)c(V.start+p*(V.end-V.start)/8,Wt,.2,2.82,"#adcbbe");for(let p of cs)c(p.x,p.z,p.w,p.d,"#121c21","#627075");for(let p of[...Ni,...Pi])c(p.x,p.z,p.w,p.d,"#152125","#8a9390");for(let[p,f]of Fi)l(p,f,.247,"#a6a28f");c(dn.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",dn.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif";let g=kd.map(([p,f],x)=>{let m=tn[x].color;return Math.hypot(p-e.x,f-e.z)<3.09&&(x===0||x===3||x===7?f+=e.z>f?-4:4:p+=e.x>=p?-2.64:2.64),x===t&&l(p,f,2.02,"#fff9e3"),l(p,f,1.82,"#0a1015"),l(p,f,1.58,m),s.fillStyle="#11171a",s.fillText(String(x+1),p,f+.073),{x:p,z:f}});if(r==="carrying"){let p=dn.x,f=dn.z-1.55;l(p,f,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(p-.49,f-.45,.47,0,Math.PI*2),s.moveTo(p-.16,f-.12),s.lineTo(p+.71,f+.75),s.lineTo(p+.98,f+.49),s.stroke()}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),i.onclick=n?p=>{let f=i.getBoundingClientRect(),x=(p.clientX-f.left)/f.width*(a+4)-a/2-2,m=(p.clientY-f.top)/f.height*(o+4)+at.north-2,d=g.findIndex(_=>Math.hypot(_.x-x,_.z-m)<2.51);d!==-1&&n(d)}:null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pu=0,zl=1,Lu=2;var Bl=1,Du=2,ii=3,yi=0,Qt=1,si=2,Mi=0,vi=1,Ss=2,kl=3,Vl=4,Uu=5,Yi=100,Nu=101,Fu=102,Ou=103,zu=104,Bu=200,ku=201,Vu=202,Hu=203,ia=204,sa=205,Gu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,La=0,Da=1,Ua=2,gs=3,Na=4,Fa=5,Oa=6,za=7,Hl=0,ju=1,Qu=2,Si=0,ef=1,tf=2,nf=3,sf=4,rf=5,of=6,af=7;var Gl=300,ws=301,Ts=302,Ba=303,ka=304,ao=306,tr=1e3,Xi=1001,ra=1002,pn=1003,cf=1004;var co=1005;var wn=1006,Va=1007;var ri=1008;var oi=1009,Wl=1010,Xl=1011,cr=1012,Ha=1013,es=1014,ai=1015,lr=1016,Ga=1017,Wa=1018,hr=1020,ql=35902,Yl=35899,Zl=1021,Jl=1022,Nn=1023,nr=1026,ur=1027,$l=1028,Xa=1029,Kl=1030,qa=1031;var Ya=1033,lo=33776,ho=33777,uo=33778,fo=33779,Za=35840,Ja=35841,$a=35842,Ka=35843,ja=36196,Qa=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,yc=36284,vc=36285,bc=36286;var kr=2300,oa=2301,na=2302,Dl=2400,Ul=2401,Nl=2402;var lf=3200,hf=3201;var uf=0,ff=1,wi="",Sn="srgb",xs="srgb-linear",Vr="linear",rt="srgb";var ms=7680;var Fl=519,df=512,pf=513,mf=514,jl=515,gf=516,xf=517,_f=518,yf=519,aa=35044,Ql=35048;var eh="300 es",Wn=2e3,Hr=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,ca=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function hl(i,e,t){return(1-t)*i+t*e}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let h=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],g=s[a+0],p=s[a+1],f=s[a+2],x=s[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=g,e[t+1]=p,e[t+2]=f,e[t+3]=x;return}if(u!==x||h!==g||c!==p||l!==f){let m=1-o,d=h*g+c*p+l*f+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,d*_);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b}let v=o*_;if(h=h*m+g*v,c=c*m+p*v,l=l*m+f*v,u=u*m+x*v,m===1-o){let b=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=b,c*=b,l*=b,u*=b}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],h=n[r+1],c=n[r+2],l=n[r+3],u=s[a],g=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+l*u+h*p-c*g,e[t+1]=h*f+l*g+c*u-o*p,e[t+2]=c*f+l*p+o*g-h*u,e[t+3]=l*f-o*u-h*g-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(r/2),u=o(s/2),g=h(n/2),p=h(r/2),f=h(s/2);switch(a){case"XYZ":this._x=g*l*u+c*p*f,this._y=c*p*u-g*l*f,this._z=c*l*f+g*p*u,this._w=c*l*u-g*p*f;break;case"YXZ":this._x=g*l*u+c*p*f,this._y=c*p*u-g*l*f,this._z=c*l*f-g*p*u,this._w=c*l*u+g*p*f;break;case"ZXY":this._x=g*l*u-c*p*f,this._y=c*p*u+g*l*f,this._z=c*l*f+g*p*u,this._w=c*l*u-g*p*f;break;case"ZYX":this._x=g*l*u-c*p*f,this._y=c*p*u+g*l*f,this._z=c*l*f-g*p*u,this._w=c*l*u+g*p*f;break;case"YZX":this._x=g*l*u+c*p*f,this._y=c*p*u+g*l*f,this._z=c*l*f-g*p*u,this._w=c*l*u-g*p*f;break;case"XZY":this._x=g*l*u-c*p*f,this._y=c*p*u-g*l*f,this._z=c*l*f+g*p*u,this._w=c*l*u+g*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],g=n+o+u;if(g>0){let p=.5/Math.sqrt(g+1);this._w=.25/p,this._x=(l-h)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(l-h)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(h+l)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(h+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-s*h,this._y=r*l+a*h+s*o-n*c,this._z=s*l+a*c+n*h-r*o,this._w=a*l-n*o-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,g=Math.sin(t*l)/c;return this._w=a*u+this._w*g,this._x=n*u+this._x*g,this._y=r*u+this._y*g,this._z=s*u+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*r-o*n),l=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-s*u,this.z=r+h*u+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*a-n*h,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new D,hu=new Xn,He=class i{constructor(e,t,n,r,s,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c)}set(e,t,n,r,s,a,o,h,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],g=n[2],p=n[5],f=n[8],x=r[0],m=r[3],d=r[6],_=r[1],y=r[4],v=r[7],b=r[2],M=r[5],A=r[8];return s[0]=a*x+o*_+h*b,s[3]=a*m+o*y+h*M,s[6]=a*d+o*v+h*A,s[1]=c*x+l*_+u*b,s[4]=c*m+l*y+u*M,s[7]=c*d+l*v+u*A,s[2]=g*x+p*_+f*b,s[5]=g*m+p*y+f*M,s[8]=g*d+p*v+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*s*l+n*o*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,g=o*h-l*s,p=c*s-a*h,f=t*u+n*g+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(r*c-l*n)*x,e[2]=(o*n-r*a)*x,e[3]=g*x,e[4]=(l*t-r*h)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-r*c,r*h,-r*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fl.makeScale(e,t)),this}rotate(e){return this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fl=new He;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=Gr("canvas");return i.style.display="block",i}var uu={};function ir(i){i in uu||(uu[i]=!0,console.warn(i))}function bf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var fu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===rt&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wi?Vr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:fu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var Ke=Hd();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,la=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=Gr("canvas")),Hs.width=e.width,Hs.height=e.height;let r=Hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=_i(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gd=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(dl(r[a].image)):s.push(dl(r[a]))}else s=dl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wd=0,pl=new D,ln=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,r=Xi,s=wn,a=ri,o=Nn,h=oi,c=i.DEFAULT_ANISOTROPY,l=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=qi(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Gl;ln.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],l=h[4],u=h[8],g=h[1],p=h[5],f=h[9],x=h[2],m=h[6],d=h[10];if(Math.abs(l-g)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(l+g)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,b=(d+1)/2,M=(l+g)/4,A=(u+x)/4,C=(f+m)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=A/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=M/r,s=C/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=C/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(g-l)*(g-l));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-x)/_,this.z=(g-l)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ha=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new ln(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(s,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Oo.subVectors(this.max,Nr),Gs.subVectors(e.a,Nr),Ws.subVectors(e.b,Nr),Xs.subVectors(e.c,Nr),zi.subVectors(Ws,Gs),Bi.subVectors(Xs,Ws),us.subVectors(Gs,Xs);let t=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-us.z,us.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,us.z,0,-us.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-us.y,us.x,0];return!ml(t,Gs,Ws,Xs,Oo)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,Gs,Ws,Xs,Oo))?!1:(zo.crossVectors(zi,Bi),t=[zo.x,zo.y,zo.z],ml(t,Gs,Ws,Xs,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new D,new D,new D,new D,new D,new D,new D,new D],Vn=new D,Fo=new Zi,Gs=new D,Ws=new D,Xs=new D,zi=new D,Bi=new D,us=new D,Nr=new D,Oo=new D,zo=new D,fs=new D;function ml(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fs.fromArray(i,s);let o=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),h=e.dot(fs),c=t.dot(fs),l=n.dot(fs);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var Xd=new Zi,Fr=new D,gl=new D,_s=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(gl)),this.expandByPoint(Fr.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=new D,xl=new D,Bo=new D,ki=new D,_l=new D,ko=new D,yl=new D,Xr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(xl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=ki.dot(this.direction),h=-ki.dot(Bo),c=ki.lengthSq(),l=Math.abs(1-a*a),u,g,p,f;if(l>0)if(u=a*h-o,g=a*o-h,f=s*l,u>=0)if(g>=-f)if(g<=f){let x=1/l;u*=x,g*=x,p=u*(u+a*g+2*o)+g*(a*u+g+2*h)+c}else g=s,u=Math.max(0,-(a*g+o)),p=-u*u+g*(g+2*h)+c;else g=-s,u=Math.max(0,-(a*g+o)),p=-u*u+g*(g+2*h)+c;else g<=-f?(u=Math.max(0,-(-a*s+o)),g=u>0?-s:Math.min(Math.max(-s,-h),s),p=-u*u+g*(g+2*h)+c):g<=f?(u=0,g=Math.min(Math.max(-s,-h),s),p=g*(g+2*h)+c):(u=Math.max(0,-(a*s+o)),g=u>0?s:Math.min(Math.max(-s,-h),s),p=-u*u+g*(g+2*h)+c);else g=a>0?-s:s,u=Math.max(0,-(a*g+o)),p=-u*u+g*(g+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xl).addScaledVector(Bo,g),p}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,g=this.origin;return c>=0?(n=(e.min.x-g.x)*c,r=(e.max.x-g.x)*c):(n=(e.max.x-g.x)*c,r=(e.min.x-g.x)*c),l>=0?(s=(e.min.y-g.y)*l,a=(e.max.y-g.y)*l):(s=(e.max.y-g.y)*l,a=(e.min.y-g.y)*l),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-g.z)*u,h=(e.max.z-g.z)*u):(o=(e.max.z-g.z)*u,h=(e.min.z-g.z)*u),n>h||o>r)||((o>n||n!==n)&&(n=o),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,s){_l.subVectors(t,e),ko.subVectors(n,e),yl.crossVectors(_l,ko);let a=this.direction.dot(yl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,e);let h=o*this.direction.dot(ko.crossVectors(ki,ko));if(h<0)return null;let c=o*this.direction.dot(_l.cross(ki));if(c<0||h+c>a)return null;let l=-o*ki.dot(yl);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,s,a,o,h,c,l,u,g,p,f,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c,l,u,g,p,f,x,m)}set(e,t,n,r,s,a,o,h,c,l,u,g,p,f,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=h,d[2]=c,d[6]=l,d[10]=u,d[14]=g,d[3]=p,d[7]=f,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/qs.setFromMatrixColumn(e,0).length(),s=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(r),c=Math.sin(r),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let g=a*l,p=a*u,f=o*l,x=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=p+f*c,t[5]=g-x*c,t[9]=-o*h,t[2]=x-g*c,t[6]=f+p*c,t[10]=a*h}else if(e.order==="YXZ"){let g=h*l,p=h*u,f=c*l,x=c*u;t[0]=g+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=p*o-f,t[6]=x+g*o,t[10]=a*h}else if(e.order==="ZXY"){let g=h*l,p=h*u,f=c*l,x=c*u;t[0]=g-x*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*l,t[9]=x-g*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let g=a*l,p=a*u,f=o*l,x=o*u;t[0]=h*l,t[4]=f*c-p,t[8]=g*c+x,t[1]=h*u,t[5]=x*c+g,t[9]=p*c-f,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let g=a*h,p=a*c,f=o*h,x=o*c;t[0]=h*l,t[4]=x-g*u,t[8]=f*u+p,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=p*u+f,t[10]=g-x*u}else if(e.order==="XZY"){let g=a*h,p=a*c,f=o*h,x=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=g*u+x,t[5]=a*l,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*l,t[10]=x*u+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Vi.crossVectors(n,bn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Vi.crossVectors(n,bn)),Vi.normalize(),Vo.crossVectors(bn,Vi),r[0]=Vi.x,r[4]=Vo.x,r[8]=bn.x,r[1]=Vi.y,r[5]=Vo.y,r[9]=bn.y,r[2]=Vi.z,r[6]=Vo.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],g=n[9],p=n[13],f=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],b=n[15],M=r[0],A=r[4],C=r[8],w=r[12],T=r[1],P=r[5],F=r[9],N=r[13],z=r[2],G=r[6],X=r[10],ne=r[14],k=r[3],le=r[7],xe=r[11],Te=r[15];return s[0]=a*M+o*T+h*z+c*k,s[4]=a*A+o*P+h*G+c*le,s[8]=a*C+o*F+h*X+c*xe,s[12]=a*w+o*N+h*ne+c*Te,s[1]=l*M+u*T+g*z+p*k,s[5]=l*A+u*P+g*G+p*le,s[9]=l*C+u*F+g*X+p*xe,s[13]=l*w+u*N+g*ne+p*Te,s[2]=f*M+x*T+m*z+d*k,s[6]=f*A+x*P+m*G+d*le,s[10]=f*C+x*F+m*X+d*xe,s[14]=f*w+x*N+m*ne+d*Te,s[3]=_*M+y*T+v*z+b*k,s[7]=_*A+y*P+v*G+b*le,s[11]=_*C+y*F+v*X+b*xe,s[15]=_*w+y*N+v*ne+b*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],g=e[10],p=e[14],f=e[3],x=e[7],m=e[11],d=e[15];return f*(+s*h*u-r*c*u-s*o*g+n*c*g+r*o*p-n*h*p)+x*(+t*h*p-t*c*g+s*a*g-r*a*p+r*c*l-s*h*l)+m*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*l-n*c*l)+d*(-r*o*l-t*h*u+t*o*g+r*a*u-n*a*g+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],g=e[10],p=e[11],f=e[12],x=e[13],m=e[14],d=e[15],_=u*m*c-x*g*c+x*h*p-o*m*p-u*h*d+o*g*d,y=f*g*c-l*m*c-f*h*p+a*m*p+l*h*d-a*g*d,v=l*x*c-f*u*c+f*o*p-a*x*p-l*o*d+a*u*d,b=f*u*h-l*x*h-f*o*g+a*x*g+l*o*m-a*u*m,M=t*_+n*y+r*v+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(x*g*s-u*m*s-x*r*p+n*m*p+u*r*d-n*g*d)*A,e[2]=(o*m*s-x*h*s+x*r*c-n*m*c-o*r*d+n*h*d)*A,e[3]=(u*h*s-o*g*s-u*r*c+n*g*c+o*r*p-n*h*p)*A,e[4]=y*A,e[5]=(l*m*s-f*g*s+f*r*p-t*m*p-l*r*d+t*g*d)*A,e[6]=(f*h*s-a*m*s-f*r*c+t*m*c+a*r*d-t*h*d)*A,e[7]=(a*g*s-l*h*s+l*r*c-t*g*c-a*r*p+t*h*p)*A,e[8]=v*A,e[9]=(f*u*s-l*x*s-f*n*p+t*x*p+l*n*d-t*u*d)*A,e[10]=(a*x*s-f*o*s+f*n*c-t*x*c-a*n*d+t*o*d)*A,e[11]=(l*o*s-a*u*s-l*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=b*A,e[13]=(l*x*r-f*u*r+f*n*g-t*x*g-l*n*m+t*u*m)*A,e[14]=(f*o*r-a*x*r-f*n*h+t*x*h+a*n*m-t*o*m)*A,e[15]=(a*u*r-l*o*r+l*n*h-t*u*h-a*n*g+t*o*g)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,c=s*a,l=s*o;return this.set(c*a+n,c*o-r*h,c*h+r*o,0,c*o+r*h,l*o+n,l*h-r*a,0,c*h-r*o,l*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,c=s+s,l=a+a,u=o+o,g=s*c,p=s*l,f=s*u,x=a*l,m=a*u,d=o*u,_=h*c,y=h*l,v=h*u,b=n.x,M=n.y,A=n.z;return r[0]=(1-(x+d))*b,r[1]=(p+v)*b,r[2]=(f-y)*b,r[3]=0,r[4]=(p-v)*M,r[5]=(1-(g+d))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(f+y)*A,r[9]=(m-_)*A,r[10]=(1-(g+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=qs.set(r[0],r[1],r[2]).length(),a=qs.set(r[4],r[5],r[6]).length(),o=qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let c=1/s,l=1/a,u=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=l,Hn.elements[5]*=l,Hn.elements[6]*=l,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Wn,h=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),g=(t+e)/(t-e),p=(n+r)/(n-r),f,x;if(h)f=s/(a-s),x=a*s/(a-s);else if(o===Wn)f=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Hr)f=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Wn,h=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),g=-(t+e)/(t-e),p=-(n+r)/(n-r),f,x;if(h)f=1/(a-s),x=a/(a-s);else if(o===Wn)f=-2/(a-s),x=-(a+s)/(a-s);else if(o===Hr)f=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new D,Hn=new _t,qd=new D(0,0,0),Yd=new D(1,1,1),Vi=new D,Vo=new D,bn=new D,pu=new _t,mu=new Xn,Un=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],h=r[1],c=r[5],l=r[9],u=r[2],g=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,gu=new D,Ys=new Xn,mi=new _t,Ho=new D,Or=new D,Jd=new D,$d=new Xn,xu=new D(1,0,0),_u=new D(0,1,0),yu=new D(0,0,1),vu={type:"added"},Kd={type:"removed"},Zs={type:"childadded",child:null},vl={type:"childremoved",child:null},Tn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Un,n=new Xn,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new He}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Or,Ho,this.up):mi.lookAt(Ho,Or,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Ys.setFromRotationMatrix(mi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(e.materials,this.material[h]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),g=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),g.length>0&&(n.skeletons=g),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=r,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Tn.DEFAULT_UP=new D(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new D,gi=new D,bl=new D,xi=new D,Js=new D,$s=new D,bu=new D,Ml=new D,Sl=new D,wl=new D,Tl=new Tt,El=new Tt,Al=new Tt,Wi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Gn.subVectors(r,t),gi.subVectors(n,t),bl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(gi),h=Gn.dot(bl),c=gi.dot(gi),l=gi.dot(bl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let g=1/u,p=(c*h-o*l)*g,f=(a*l-o*h)*g;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,s,a,o,h){return this.getBarycoord(e,t,n,r,xi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,xi.x),h.addScaledVector(a,xi.y),h.addScaledVector(o,xi.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return Tl.setScalar(0),El.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Tl,s.x),a.addScaledVector(El,s.y),a.addScaledVector(Al,s.z),a}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),gi.subVectors(e,t),Gn.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Js.subVectors(r,n),$s.subVectors(s,n),Ml.subVectors(e,n);let h=Js.dot(Ml),c=$s.dot(Ml);if(h<=0&&c<=0)return t.copy(n);Sl.subVectors(e,r);let l=Js.dot(Sl),u=$s.dot(Sl);if(l>=0&&u<=l)return t.copy(r);let g=h*u-l*c;if(g<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(Js,a);wl.subVectors(e,s);let p=Js.dot(wl),f=$s.dot(wl);if(f>=0&&p<=f)return t.copy(s);let x=p*c-h*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector($s,o);let m=l*f-p*u;if(m<=0&&u-l>=0&&p-f>=0)return bu.subVectors(s,r),o=(u-l)/(u-l+(p-f)),t.copy(r).addScaledVector(bu,o);let d=1/(m+x+g);return a=x*d,o=g*d,t.copy(n).addScaledVector(Js,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Vd(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Cl(a,s,e+1/3),this.g=Cl(a,s,e),this.b=Cl(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=Sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=Mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Ke.workingToColorSpace(sn.copy(this),e),Math.round($e(sn.r*255,0,255))*65536+Math.round($e(sn.g*255,0,255))*256+Math.round($e(sn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Sn){Ke.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Go);let n=hl(Hi.h,Go.h,t),r=hl(Hi.s,Go.s,t),s=hl(Hi.l,Go.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new nt;nt.NAMES=Mf;var jd=0,Ji=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=vi,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ys=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new D,Wo=new je,Qd=0,rn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==aa&&(e.usage=this.usage),e}};var Yr=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},e0=0,Ln=new _t,Rl=new Tn,Ks=new D,Mn=new Zi,zr=new Zi,Jt=new D,Et=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Mn.min,zr.min),Mn.expandByPoint(Jt),Jt.addVectors(Mn.max,zr.max),Mn.expandByPoint(Jt)):(Mn.expandByPoint(zr.min),Mn.expandByPoint(zr.max))}Mn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Jt.fromBufferAttribute(o,c),h&&(Ks.fromBufferAttribute(e,c),Jt.add(Ks)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<n.count;C++)o[C]=new D,h[C]=new D;let c=new D,l=new D,u=new D,g=new je,p=new je,f=new je,x=new D,m=new D;function d(C,w,T){c.fromBufferAttribute(n,C),l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),g.fromBufferAttribute(s,C),p.fromBufferAttribute(s,w),f.fromBufferAttribute(s,T),l.sub(c),u.sub(c),p.sub(g),f.sub(g);let P=1/(p.x*f.y-f.x*p.y);isFinite(P)&&(x.copy(l).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(l,-f.x).multiplyScalar(P),o[C].add(x),o[w].add(x),o[T].add(x),h[C].add(m),h[w].add(m),h[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let T=_[C],P=T.start,F=T.count;for(let N=P,z=P+F;N<z;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new D,v=new D,b=new D,M=new D;function A(C){b.fromBufferAttribute(r,C),M.copy(b);let w=o[C];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(M,w);let P=v.dot(h[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,w=_.length;C<w;++C){let T=_[C],P=T.start,F=T.count;for(let N=P,z=P+F;N<z;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,p=n.count;g<p;g++)n.setXYZ(g,0,0,0);let r=new D,s=new D,a=new D,o=new D,h=new D,c=new D,l=new D,u=new D;if(e)for(let g=0,p=e.count;g<p;g+=3){let f=e.getX(g+0),x=e.getX(g+1),m=e.getX(g+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),o.fromBufferAttribute(n,f),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(l),h.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let g=0,p=t.count;g<p;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),n.setXYZ(g+0,l.x,l.y,l.z),n.setXYZ(g+1,l.x,l.y,l.z),n.setXYZ(g+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,h){let c=o.array,l=o.itemSize,u=o.normalized,g=new c.constructor(h.length*l),p=0,f=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?p=h[x]*o.data.stride+o.offset:p=h[x]*l;for(let d=0;d<l;d++)g[f++]=c[p++]}return new rn(g,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],c=e(h,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let g=c[l],p=e(g,n);h.push(p)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,g=c.length;u<g;u++){let p=c[u];l.push(p.toJSON(e.data))}l.length>0&&(r[h]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let g=0,p=u.length;g<p;g++)l.push(u[g].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mu=new _t,ds=new Xr,Xo=new _s,Su=new D,qo=new D,Yo=new D,Zo=new D,Il=new D,Jo=new D,wu=new D,$o=new D,Dt=class extends Tn{constructor(e=new Et,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Jo.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=o[h],u=s[h];l!==0&&(Il.fromBufferAttribute(u,e),a?Jo.addScaledVector(Il,l):Jo.addScaledVector(Il.sub(t),l))}t.add(Jo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(Xo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Xo,Su)===null||ds.origin.distanceToSquared(Su)>(e.far-e.near)**2))&&(Mu.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,g=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=g.length;f<x;f++){let m=g[f],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let M=o.getX(v),A=o.getX(v+1),C=o.getX(v+2);r=Ko(this,d,e,n,c,l,u,M,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,d=x;m<d;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);r=Ko(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let f=0,x=g.length;f<x;f++){let m=g[f],d=a[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,b=y;v<b;v+=3){let M=v,A=v+1,C=v+2;r=Ko(this,d,e,n,c,l,u,M,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),x=Math.min(h.count,p.start+p.count);for(let m=f,d=x;m<d;m+=3){let _=m,y=m+1,v=m+2;r=Ko(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function t0(i,e,t,n,r,s,a,o){let h;if(e.side===Qt?h=n.intersectTriangle(a,s,r,!0,o):h=n.intersectTriangle(r,s,a,e.side===yi,o),h===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function Ko(i,e,t,n,r,s,a,o,h,c){i.getVertexPosition(o,qo),i.getVertexPosition(h,Yo),i.getVertexPosition(c,Zo);let l=t0(i,e,t,n,qo,Yo,Zo,wu);if(l){let u=new D;Wi.getBarycoord(wu,qo,Yo,Zo,u),r&&(l.uv=Wi.getInterpolatedAttribute(r,o,h,c,u,new je)),s&&(l.uv1=Wi.getInterpolatedAttribute(s,o,h,c,u,new je)),a&&(l.normal=Wi.getInterpolatedAttribute(a,o,h,c,u,new D),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let g={a:o,b:h,c,normal:new D,materialIndex:0};Wi.getNormal(qo,Yo,Zo,g.normal),l.face=g,l.barycoord=u}return l}var $i=class i extends Et{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],u=[],g=0,p=0;f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,r,a,2),f("x","z","y",1,-1,e,n,-t,r,a,3),f("x","y","z",1,-1,e,t,n,r,s,4),f("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2));function f(x,m,d,_,y,v,b,M,A,C,w){let T=v/A,P=b/C,F=v/2,N=b/2,z=M/2,G=A+1,X=C+1,ne=0,k=0,le=new D;for(let xe=0;xe<X;xe++){let Te=xe*P-N;for(let qe=0;qe<G;qe++){let $=qe*T-F;le[x]=$*_,le[m]=Te*y,le[d]=z,c.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[d]=M>0?1:-1,l.push(le.x,le.y,le.z),u.push(qe/A),u.push(1-xe/C),ne+=1}}for(let xe=0;xe<C;xe++)for(let Te=0;Te<A;Te++){let qe=g+Te+G*xe,$=g+Te+G*(xe+1),K=g+(Te+1)+G*(xe+1),De=g+(Te+1)+G*xe;h.push(qe,$,De),h.push($,K,De),k+=6}o.addGroup(p,k,w),p+=k,g+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let r in n)e[r]=n[r]}return e}function n0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Sf={clone:Es,merge:on},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new D,Tu=new je,Eu=new je,Pt=class extends Jr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Eu),t.subVectors(Eu,Tu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Qs=1,fa=class extends Tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(js,Qs,e,t);r.layers=this.layers,this.add(r);let s=new Pt(js,Qs,e,t);s.layers=this.layers,this.add(s);let a=new Pt(js,Qs,e,t);a.layers=this.layers,this.add(a);let o=new Pt(js,Qs,e,t);o.layers=this.layers,this.add(o);let h=new Pt(js,Qs,e,t);h.layers=this.layers,this.add(h);let c=new Pt(js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,h]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,c,l]=this.children,u=e.getRenderTarget(),g=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,g,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},$r=class extends ln{constructor(e=[],t=ws,n,r,s,a,o,h,c,l){super(e,t,n,r,s,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $r(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $i(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Mi});s.uniforms.tEquirect.value=t;let a=new Dt(r,s),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=wn),new fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Lt=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],g=l.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&g>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var vs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=aa,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new D,Ki=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Kr=class extends ln{constructor(e=null,t=1,n=1,r,s,a,o,h,c=pn,l=pn,u,g){super(null,a,o,h,c,l,r,s,u,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pl=new D,o0=new D,a0=new He,ei=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pl.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new _s,c0=new je(.5,.5),jo=new D,jr=class{constructor(e=new ei,t=new ei,n=new ei,r=new ei,s=new ei,a=new ei){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],h=s[2],c=s[3],l=s[4],u=s[5],g=s[6],p=s[7],f=s[8],x=s[9],m=s[10],d=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-a,p-l,d-f,b-_).normalize(),r[1].setComponents(c+a,p+l,d+f,b+_).normalize(),r[2].setComponents(c+o,p+u,d+x,b+y).normalize(),r[3].setComponents(c-o,p-u,d-x,b-y).normalize(),n)r[4].setComponents(h,g,m,v).normalize(),r[5].setComponents(c-h,p-g,d-m,b-v).normalize();else if(r[4].setComponents(c-h,p-g,d-m,b-v).normalize(),t===Wn)r[5].setComponents(c+h,p+g,d+m,b+v).normalize();else if(t===Hr)r[5].setComponents(h,g,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=c0.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var or=class extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ma=new D,ga=new D,Au=new _t,Br=new Xr,Qo=new _s,Ll=new D,Cu=new D,xa=class extends Tn{constructor(e=new Et,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ma.fromBufferAttribute(t,r-1),ga.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ma.distanceTo(ga);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Qo.radius+=s,e.ray.intersectsSphere(Qo)===!1)return;Au.copy(r).invert(),Br.copy(e.ray).applyMatrix4(Au);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,g=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let d=l.getX(x),_=l.getX(x+1),y=ea(this,e,Br,h,d,_,x);y&&t.push(y)}if(this.isLineLoop){let x=l.getX(f-1),m=l.getX(p),d=ea(this,e,Br,h,x,m,f-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),f=Math.min(g.count,a.start+a.count);for(let x=p,m=f-1;x<m;x+=c){let d=ea(this,e,Br,h,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ea(this,e,Br,h,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ea(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(ma.fromBufferAttribute(o,r),ga.fromBufferAttribute(o,s),t.distanceSqToSegment(ma,ga,Ll,Cu)>n)return;Ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ll);if(!(c<e.near||c>e.far))return{distance:c,point:Cu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ru=new D,Iu=new D,bs=class extends xa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ru.fromBufferAttribute(t,r),Iu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ru.distanceTo(Iu);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ni=class extends ln{constructor(e,t,n,r,s,a,o,h,c){super(e,t,n,r,s,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class extends ln{constructor(e,t,n=es,r,s,a,o=pn,h=pn,c,l=nr,u=1){if(l!==nr&&l!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:u};super(g,r,s,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var to=class i extends Et{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let l=[],u=[],g=[],p=[],f=0,x=[],m=n/2,d=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(p,2));function _(){let v=new D,b=new D,M=0,A=(t-e)/n;for(let C=0;C<=s;C++){let w=[],T=C/s,P=T*(t-e)+e;for(let F=0;F<=r;F++){let N=F/r,z=N*h+o,G=Math.sin(z),X=Math.cos(z);b.x=P*G,b.y=-T*n+m,b.z=P*X,u.push(b.x,b.y,b.z),v.set(G,A,X).normalize(),g.push(v.x,v.y,v.z),p.push(N,1-T),w.push(f++)}x.push(w)}for(let C=0;C<r;C++)for(let w=0;w<s;w++){let T=x[w][C],P=x[w+1][C],F=x[w+1][C+1],N=x[w][C+1];(e>0||w!==0)&&(l.push(T,P,N),M+=3),(t>0||w!==s-1)&&(l.push(P,F,N),M+=3)}c.addGroup(d,M,0),d+=M}function y(v){let b=f,M=new je,A=new D,C=0,w=v===!0?e:t,T=v===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*T,0),g.push(0,T,0),p.push(.5,.5),f++;let P=f;for(let F=0;F<=r;F++){let z=F/r*h+o,G=Math.cos(z),X=Math.sin(z);A.x=w*X,A.y=m*T,A.z=w*G,u.push(A.x,A.y,A.z),g.push(0,T,0),M.x=G*.5+.5,M.y=X*.5*T+.5,p.push(M.x,M.y),f++}for(let F=0;F<r;F++){let N=b+F,z=P+F;v===!0?l.push(z,z+1,N):l.push(z+1,z,N),C+=3}c.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _a=class i extends Et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),l(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new D,v=new D,b=new D;for(let M=0;M<t.length;M+=3)p(t[M+0],y),p(t[M+1],v),p(t[M+2],b),h(y,v,b,_)}function h(_,y,v,b){let M=b+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let w=_.clone().lerp(v,C/M),T=y.clone().lerp(v,C/M),P=M-C;for(let F=0;F<=P;F++)F===0&&C===M?A[C][F]=w:A[C][F]=w.clone().lerp(T,F/P)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let T=Math.floor(w/2);w%2===0?(g(A[C][T+1]),g(A[C+1][T]),g(A[C][T])):(g(A[C][T+1]),g(A[C+1][T+1]),g(A[C+1][T]))}}function c(_){let y=new D;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function l(){let _=new D;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=d(_)/Math.PI+.5;a.push(v,1-b)}f(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],b=a[_+4],M=Math.max(y,v,b),A=Math.min(y,v,b);M>.9&&A<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function g(_){s.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function f(){let _=new D,y=new D,v=new D,b=new D,M=new je,A=new je,C=new je;for(let w=0,T=0;w<s.length;w+=9,T+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),M.set(a[T+0],a[T+1]),A.set(a[T+2],a[T+3]),C.set(a[T+4],a[T+5]),b.copy(_).add(y).add(v).divideScalar(3);let P=m(b);x(M,T+0,_,P),x(A,T+2,y,P),x(C,T+4,v,P)}}function x(_,y,v,b){b<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},no=class i extends _a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qn=class i extends Et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(r),c=o+1,l=h+1,u=e/o,g=t/h,p=[],f=[],x=[],m=[];for(let d=0;d<l;d++){let _=d*g-a;for(let y=0;y<c;y++){let v=y*u-s;f.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-d/h)}}for(let d=0;d<h;d++)for(let _=0;_<o;_++){let y=_+c*d,v=_+c*(d+1),b=_+1+c*(d+1),M=_+1+c*d;p.push(y,v,M),p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class i extends Et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new D,g=new D,p=[],f=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,v=0;d===0&&a===0?v=.5/t:d===n&&h===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),g.copy(u).normalize(),x.push(g.x,g.y,g.z),m.push(M+v,1-y),_.push(c++)}l.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let y=l[d][_+1],v=l[d][_],b=l[d+1][_],M=l[d+1][_+1];(d!==0||a>0)&&p.push(y,v,M),(d!==n-1||h<Math.PI)&&p.push(v,b,M)}this.setIndex(p),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var io=class i extends Et{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],h=[],c=[],l=new D,u=new D,g=new D;for(let p=0;p<=n;p++)for(let f=0;f<=r;f++){let x=f/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),g.subVectors(u,l).normalize(),h.push(g.x,g.y,g.z),c.push(f/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=r;f++){let x=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,d=(r+1)*(p-1)+f,_=(r+1)*p+f;a.push(x,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ya=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},va=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends Ms{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],h=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:s=e,o=2*t-n;break;case Nl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ul:a=e,h=2*n-t;break;case Nl:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,g=this._weightPrev,p=this._weightNext,f=(n-t)/(r-t),x=f*f,m=x*f,d=-g*m+2*g*x-g*f,_=(1+g)*m+(-1.5-2*g)*x+(-.5+g)*f+1,y=(-1-p)*m+(1.5+p)*x+.5*f,v=p*m-p*x;for(let b=0;b!==o;++b)s[b]=d*a[l+b]+_*a[c+b]+y*a[h+b]+v*a[u+b];return s}},Ma=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=(n-t)/(r-t),u=1-l;for(let g=0;g!==o;++g)s[g]=a[c+g]*u+a[h+g]*l;return s}},Sa=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(r!==void 0&&l0(r))for(let o=0,h=r.length;o!==h;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)h=!0;else{let u=o*n,g=u-n,p=u+n;for(let f=0;f!==n;++f){let x=t[u+f];if(x!==t[g+f]||x!==t[p+f]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,g=a*n;for(let p=0;p!==n;++p)t[g+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=oa;var ji=class extends En{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=kr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName="color";var Ta=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName="number";var Ea=class extends Ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)Xn.slerpFlat(s,0,a,c-o,a,c,h);return s}},so=class extends En{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends En{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends En{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName="vector";var Ca=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,g=c.length;u<g;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wf=new Ca,Ra=class{constructor(e){this.manager=e!==void 0?e:wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=class extends Jr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ro=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pa=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ih="\\[\\]\\.:\\/",h0=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",u0="[^"+ih.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",sh),d0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],Ol=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);x0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ol;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var oo=class extends pa{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function rh(i,e,t,n){let r=_0(n);switch(t){case Zl:return i*e;case $l:return i*e/r.components*r.byteLength;case Xa:return i*e/r.components*r.byteLength;case Kl:return i*e*2/r.components*r.byteLength;case qa:return i*e*2/r.components*r.byteLength;case Jl:return i*e*3/r.components*r.byteLength;case Nn:return i*e*4/r.components*r.byteLength;case Ya:return i*e*4/r.components*r.byteLength;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(e,8)/2;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case oi:case Wl:return{byteLength:1,components:1};case cr:case Xl:case lr:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case es:case Ha:case ai:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function v0(i){let e=new WeakMap;function t(o,h){let c=o.array,l=o.usage,u=c.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,c,l),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((p,f)=>p.start-f.start);let g=0;for(let p=1;p<u.length;p++){let f=u[g],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++g,u[g]=x)}u.length=g+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:s,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,U0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,N0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,W0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,q0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ip=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Am=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:b0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:E0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:B0,color_fragment:k0,color_pars_fragment:V0,color_pars_vertex:H0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:j0,envmap_fragment:Q0,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:cp,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:fp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:vp,lights_fragment_maps:bp,lights_fragment_end:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ep,map_fragment:Ap,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:zp,normal_fragment_maps:Bp,normal_pars_fragment:kp,normal_pars_vertex:Vp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:em,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:nm,shadowmap_pars_vertex:im,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:cm,skinnormal_vertex:lm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:fm,tonemapping_pars_fragment:dm,transmission_fragment:pm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:xm,uv_vertex:_m,worldpos_vertex:ym,background_vert:vm,background_frag:bm,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:wm,cube_frag:Tm,depth_vert:Em,depth_frag:Am,distanceRGBA_vert:Cm,distanceRGBA_frag:Rm,equirect_vert:Im,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Um,meshbasic_frag:Nm,meshlambert_vert:Fm,meshlambert_frag:Om,meshmatcap_vert:zm,meshmatcap_frag:Bm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Hm,meshphong_frag:Gm,meshphysical_vert:Wm,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:Jm,shadow_vert:$m,shadow_frag:Km,sprite_vert:jm,sprite_frag:Qm},ue={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ci={basic:{uniforms:on([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:on([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:on([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:on([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:on([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:on([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:on([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:on([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:on([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:on([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:on([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:on([ue.common,ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:on([ue.lights,ue.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ci.physical={uniforms:on([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Mc={r:0,b:0,g:0},As=new Un,eg=new _t;function tg(i,e,t,n,r,s,a){let o=new nt(0),h=s===!0?0:1,c,l,u=null,g=0,p=null;function f(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=f(y);b===null?d(o,h):b&&b.isColor&&(d(b,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let b=f(v);b&&(b.isCubeTexture||b.mapping===ao)?(l===void 0&&(l=new Dt(new $i(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Es(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),As.copy(v.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),l.material.uniforms.envMap.value=b,l.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(As)),l.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,(u!==b||g!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,g=b.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Dt(new qn(2,2),new Ut({name:"BackgroundMaterial",uniforms:Es(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||g!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,g=b.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Mc,nh(i)),n.buffers.color.setClear(Mc.r,Mc.g,Mc.b,v,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),h=v,d(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,d(o,h)},render:x,addToRenderList:m,dispose:_}}function ng(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),s=r,a=!1;function o(T,P,F,N,z){let G=!1,X=u(N,F,P);s!==X&&(s=X,c(s.object)),G=p(T,N,F,z),G&&f(T,N,F,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(T,P,F,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function h(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function l(T){return i.deleteVertexArray(T)}function u(T,P,F){let N=F.wireframe===!0,z=n[T.id];z===void 0&&(z={},n[T.id]=z);let G=z[P.id];G===void 0&&(G={},z[P.id]=G);let X=G[N];return X===void 0&&(X=g(h()),G[N]=X),X}function g(T){let P=[],F=[],N=[];for(let z=0;z<t;z++)P[z]=0,F[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:N,object:T,attributes:{},index:null}}function p(T,P,F,N){let z=s.attributes,G=P.attributes,X=0,ne=F.getAttributes();for(let k in ne)if(ne[k].location>=0){let xe=z[k],Te=G[k];if(Te===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(Te=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(Te=T.instanceColor)),xe===void 0||xe.attribute!==Te||Te&&xe.data!==Te.data)return!0;X++}return s.attributesNum!==X||s.index!==N}function f(T,P,F,N){let z={},G=P.attributes,X=0,ne=F.getAttributes();for(let k in ne)if(ne[k].location>=0){let xe=G[k];xe===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(xe=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(xe=T.instanceColor));let Te={};Te.attribute=xe,xe&&xe.data&&(Te.data=xe.data),z[k]=Te,X++}s.attributes=z,s.attributesNum=X,s.index=N}function x(){let T=s.newAttributes;for(let P=0,F=T.length;P<F;P++)T[P]=0}function m(T){d(T,0)}function d(T,P){let F=s.newAttributes,N=s.enabledAttributes,z=s.attributeDivisors;F[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),z[T]!==P&&(i.vertexAttribDivisor(T,P),z[T]=P)}function _(){let T=s.newAttributes,P=s.enabledAttributes;for(let F=0,N=P.length;F<N;F++)P[F]!==T[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(T,P,F,N,z,G,X){X===!0?i.vertexAttribIPointer(T,P,F,z,G):i.vertexAttribPointer(T,P,F,N,z,G)}function v(T,P,F,N){x();let z=N.attributes,G=F.getAttributes(),X=P.defaultAttributeValues;for(let ne in G){let k=G[ne];if(k.location>=0){let le=z[ne];if(le===void 0&&(ne==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),ne==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),le!==void 0){let xe=le.normalized,Te=le.itemSize,qe=e.get(le);if(qe===void 0)continue;let $=qe.buffer,K=qe.type,De=qe.bytesPerElement,Y=K===i.INT||K===i.UNSIGNED_INT||le.gpuType===Ha;if(le.isInterleavedBufferAttribute){let H=le.data,de=H.stride,Ne=le.offset;if(H.isInstancedInterleavedBuffer){for(let he=0;he<k.locationSize;he++)d(k.location+he,H.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);i.bindBuffer(i.ARRAY_BUFFER,$);for(let he=0;he<k.locationSize;he++)y(k.location+he,Te/k.locationSize,K,xe,de*De,(Ne+Te/k.locationSize*he)*De,Y)}else{if(le.isInstancedBufferAttribute){for(let H=0;H<k.locationSize;H++)d(k.location+H,le.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let H=0;H<k.locationSize;H++)m(k.location+H);i.bindBuffer(i.ARRAY_BUFFER,$);for(let H=0;H<k.locationSize;H++)y(k.location+H,Te/k.locationSize,K,xe,Te*De,Te/k.locationSize*H*De,Y)}}else if(X!==void 0){let xe=X[ne];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(k.location,xe);break;case 3:i.vertexAttrib3fv(k.location,xe);break;case 4:i.vertexAttrib4fv(k.location,xe);break;default:i.vertexAttrib1fv(k.location,xe)}}}}_()}function b(){C();for(let T in n){let P=n[T];for(let F in P){let N=P[F];for(let z in N)l(N[z].object),delete N[z];delete P[F]}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let P=n[T.id];for(let F in P){let N=P[F];for(let z in N)l(N[z].object),delete N[z];delete P[F]}delete n[T.id]}function A(T){for(let P in n){let F=n[P];if(F[T.id]===void 0)continue;let N=F[T.id];for(let z in N)l(N[z].object),delete N[z];delete F[T.id]}}function C(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function ig(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let f=0;f<u;f++)p+=l[f];t.update(p,n,1)}function h(c,l,u,g){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<c.length;f++)a(c[f],l[f],g[f]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,l,0,g,0,u);let f=0;for(let x=0;x<u;x++)f+=l[x]*g[x];t.update(f,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function sg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!C)}function h(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:M}}function rg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ei,o=new He,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,g){let p=u.length!==0||g||n!==0||r;return r=g,n=u.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,g){t=l(u,g,0)},this.setState=function(u,g,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!r||f===null||f.length===0||s&&!m)s?l(null):c();else{let _=s?0:n,y=_*4,v=d.clippingState||null;h.value=v,v=l(f,g,y,p);for(let b=0;b!==y;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,g,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=h.value,f!==!0||m===null){let d=p+x*4,_=g.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function og(i){let e=new WeakMap;function t(a,o){return o===Ba?a.mapping=ws:o===ka&&(a.mapping=Ts),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ba||o===ka)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new da(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var dr=4,Tf=[.125,.215,.35,.446,.526,.582],Is=20,oh=new Ia,Ef=new nt,ah=null,ch=0,lh=0,hh=!1,Rs=(1+Math.sqrt(5))/2,fr=1/Rs,Af=[new D(-Rs,fr,0),new D(Rs,fr,0),new D(-fr,0,Rs),new D(fr,0,Rs),new D(0,Rs,-fr),new D(0,Rs,fr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ag=new D,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=ag}=s;ah=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,ch,lh),this._renderer.xr.enabled=hh,e.scissorTest=!1,Sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:lr,format:Nn,colorSpace:xs,depthBuffer:!1},r=Cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(s)),this._blurMaterial=lg(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,r,s){let h=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,g=u.autoClear,p=u.toneMapping;u.getClearColor(Ef),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ys({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new Dt(new $i,x),d=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,d=!0):(x.color.copy(Ef),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+l[y],s.y,s.z)):v===1?(h.up.set(0,0,c[y]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+l[y],s.z)):(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+l[y]));let b=this._cubeSize;Sc(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),d&&u.render(m,h),u.render(e,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=g,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ws||e.mapping===Ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let h=this._cubeSize;Sc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Af[(r-s-1)%Af.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Dt(this._lodPlanes[r],c),g=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Is-1),x=s/f,m=isFinite(s)?1+Math.floor(l*x):Is;m>Is&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let d=[],_=0;for(let A=0;A<Is;++A){let C=A/x,w=Math.exp(-C*C/2);d.push(w),A===0?_+=w:A<m&&(_+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;g.envMap.value=e.texture,g.samples.value=m,g.weights.value=d,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:y}=this;g.dTheta.value=f,g.mipInt.value=y-n;let v=this._sizeLods[r],b=3*v*(r>y-dr?r-y+dr:0),M=4*(this._cubeSize-v);Sc(t,b,M,3*v,2*v),h.setRenderTarget(t),h.render(u,oh)}};function cg(i){let e=[],t=[],n=[],r=i,s=i-dr+1+Tf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let h=1/o;a>i-dr?h=Tf[a-i+dr-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),l=-c,u=1+c,g=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,f=6,x=3,m=2,d=1,_=new Float32Array(x*f*p),y=new Float32Array(m*f*p),v=new Float32Array(d*f*p);for(let M=0;M<p;M++){let A=M%3*2/3-1,C=M>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(w,x*f*M),y.set(g,m*f*M);let T=[M,M,M,M,M,M];v.set(T,d*f*M)}let b=new Et;b.setAttribute("position",new rn(_,x)),b.setAttribute("uv",new rn(y,m)),b.setAttribute("faceIndex",new rn(v,d)),e.push(b),r>dr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cf(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lg(i,e,t){let n=new Float32Array(Is),r=new D(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Rf(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function If(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function vh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===Ba||h===ka,l=h===ws||h===Ts;if(c||l){let u=e.get(o),g=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return t===null&&(t=new Tc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||l&&p&&r(p)?(t===null&&(t=new Tc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let h=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function s(o){let h=o.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ug(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function fg(i,e,t,n){let r={},s=new WeakMap;function a(u){let g=u.target;g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete r[g.id];let p=s.get(g);p&&(e.remove(p),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(u,g){return r[g.id]===!0||(g.addEventListener("dispose",a),r[g.id]=!0,t.memory.geometries++),g}function h(u){let g=u.attributes;for(let p in g)e.update(g[p],i.ARRAY_BUFFER)}function c(u){let g=[],p=u.index,f=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],M=_[y+1],A=_[y+2];g.push(b,M,M,A,A,b)}}else if(f!==void 0){let _=f.array;x=f.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,M=y+1,A=y+2;g.push(b,M,M,A,A,b)}}else return;let m=new(th(g)?Zr:Yr)(g,1);m.version=x;let d=s.get(u);d&&e.remove(d),s.set(u,m)}function l(u){let g=s.get(u);if(g){let p=u.index;p!==null&&g.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function dg(i,e,t){let n;function r(g){n=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function h(g,p){i.drawElements(n,p,s,g*a),t.update(p,n,1)}function c(g,p,f){f!==0&&(i.drawElementsInstanced(n,p,s,g*a,f),t.update(p,n,f))}function l(g,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,g,0,f);let m=0;for(let d=0;d<f;d++)m+=p[d];t.update(m,n,1)}function u(g,p,f,x){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g.length;d++)c(g[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,g,0,x,0,f);let d=0;for(let _=0;_<f;_++)d+=p[_]*x[_];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function mg(i,e,t){let n=new WeakMap,r=new Tt;function s(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,g=n.get(o);if(g===void 0||g.count!==u){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*u),A=new Wr(M,v,b,u);A.type=ai,A.needsUpdate=!0;let C=y*4;for(let T=0;T<u;T++){let P=m[T],F=d[T],N=_[T],z=v*b*4*T;for(let G=0;G<P.count;G++){let X=G*C;p===!0&&(r.fromBufferAttribute(P,G),M[z+X+0]=r.x,M[z+X+1]=r.y,M[z+X+2]=r.z,M[z+X+3]=0),f===!0&&(r.fromBufferAttribute(F,G),M[z+X+4]=r.x,M[z+X+5]=r.y,M[z+X+6]=r.z,M[z+X+7]=0),x===!0&&(r.fromBufferAttribute(N,G),M[z+X+8]=r.x,M[z+X+9]=r.y,M[z+X+10]=r.z,M[z+X+11]=N.itemSize===4?r.w:1)}}g={count:u,texture:A,size:new je(v,b)},n.set(o,g),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",f),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function gg(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,l=h.geometry,u=e.get(h,l);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return u}function a(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Jf=new ln,Pf=new Qr(1,1),$f=new Wr,Kf=new ua,jf=new $r,Lf=[],Df=[],Uf=new Float32Array(16),Nf=new Float32Array(9),Ff=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Lf[r];if(s===void 0&&(s=new Float32Array(r),Lf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Ft(t,n)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),Ft(t,n)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),Ft(t,n)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Lg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Pf.compareFunction=jl,s=Pf):s=Jf,t.setTexture2D(e||s,r)}function Dg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Kf,r)}function Ug(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||jf,r)}function Ng(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||$f,r)}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return yg;case 35666:return vg;case 35674:return bg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Rg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function Og(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Bg(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function kg(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vg(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hg(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gg(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function Xg(i,e){i.uniform2iv(this.addr,e)}function qg(i,e){i.uniform3iv(this.addr,e)}function Yg(i,e){i.uniform4iv(this.addr,e)}function Zg(i,e){i.uniform1uiv(this.addr,e)}function Jg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function Kg(i,e){i.uniform4uiv(this.addr,e)}function jg(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Jf,s[a])}function Qg(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Kf,s[a])}function e1(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||jf,s[a])}function t1(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||$f,s[a])}function n1(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Bg;case 35666:return kg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fg(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function i1(i,e,t){let n=i.name,r=n.length;for(uh.lastIndex=0;;){let s=uh.exec(n),a=uh.lastIndex,o=s[1],h=s[2]==="]",c=s[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===r){Of(t,c===void 0?new fh(o,i,e):new dh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ph(o),Of(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);i1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s1=37297,r1=0;function o1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bf=new He;function a1(i){Ke._getMatrix(Bf,Ke.workingColorSpace,i);let e=`mat3( ${Bf.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+o1(i.getShaderSource(e),o)}else return s}function c1(i,e){let t=a1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l1(i,e){let t;switch(e){case ef:t="Linear";break;case tf:t="Reinhard";break;case nf:t="Cineon";break;case sf:t="ACESFilmic";break;case of:t="AgX";break;case af:t="Neutral";break;case rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new D;function h1(){Ke.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function f1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function po(i){return i!==""}function Vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(p1,g1)}var m1=new Map;function g1(i,e){let t=Ye[e];if(t===void 0){let n=m1.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(x1,_1)}function _1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function y1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function v1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Ts:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:e="ENVMAP_MODE_REFRACTION";break}return e}function M1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:e="ENVMAP_BLENDING_MULTIPLY";break;case ju:e="ENVMAP_BLENDING_MIX";break;case Qu:e="ENVMAP_BLENDING_ADD";break}return e}function S1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,h=y1(t),c=v1(t),l=b1(t),u=M1(t),g=S1(t),p=u1(t),f=f1(s),x=r.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),d.length>0&&(d+=`
`)):(m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),d=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Si?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),a=mh(a),a=Vf(a,t),a=Hf(a,t),o=mh(o),o=Vf(o,t),o=Hf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+a,v=_+d+o,b=zf(r,r.VERTEX_SHADER,y),M=zf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(M)||"",G=F.trim(),X=N.trim(),ne=z.trim(),k=!0,le=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,b,M);else{let xe=kf(r,b,"vertex"),Te=kf(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+xe+`
`+Te)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||ne==="")&&(le=!1);le&&(P.diagnostics={runnable:k,programLog:G,vertexShader:{log:X,prefix:m},fragmentShader:{log:ne,prefix:d}})}r.deleteShader(b),r.deleteShader(M),C=new pr(r,x),w=d1(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,s1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var T1=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function E1(i,e,t,n,r,s,a){let o=new qr,h=new gh,c=new Set,l=[],u=r.logarithmicDepthBuffer,g=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,T,P,F,N){let z=F.fog,G=N.geometry,X=w.isMeshStandardMaterial?F.environment:null,ne=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),k=ne&&ne.mapping===ao?ne.image.height:null,le=f[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=xe!==void 0?xe.length:0,qe=0;G.morphAttributes.position!==void 0&&(qe=1),G.morphAttributes.normal!==void 0&&(qe=2),G.morphAttributes.color!==void 0&&(qe=3);let $,K,De,Y;if(le){let st=ci[le];$=st.vertexShader,K=st.fragmentShader}else $=w.vertexShader,K=w.fragmentShader,h.update(w),De=h.getVertexShaderID(w),Y=h.getFragmentShaderID(w);let H=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,he=N.isBatchedMesh===!0,Ze=!!w.map,xt=!!w.matcap,I=!!ne,it=!!w.aoMap,Be=!!w.lightMap,Fe=!!w.bumpMap,be=!!w.normalMap,lt=!!w.displacementMap,ye=!!w.emissiveMap,Ge=!!w.metalnessMap,Gt=!!w.roughnessMap,At=w.anisotropy>0,R=w.clearcoat>0,S=w.dispersion>0,B=w.iridescence>0,J=w.sheen>0,Q=w.transmission>0,Z=At&&!!w.anisotropyMap,Ce=R&&!!w.clearcoatMap,oe=R&&!!w.clearcoatNormalMap,we=R&&!!w.clearcoatRoughnessMap,Ee=B&&!!w.iridescenceMap,se=B&&!!w.iridescenceThicknessMap,ge=J&&!!w.sheenColorMap,ke=J&&!!w.sheenRoughnessMap,Ae=!!w.specularMap,fe=!!w.specularColorMap,Xe=!!w.specularIntensityMap,L=Q&&!!w.transmissionMap,re=Q&&!!w.thicknessMap,ae=!!w.gradientMap,ve=!!w.alphaMap,te=w.alphaTest>0,j=!!w.alphaHash,Se=!!w.extensions,We=Si;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(We=i.toneMapping);let ft={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:K,defines:w.defines,customVertexShaderID:De,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:he,batchingColor:he&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xs,alphaToCoverage:!!w.alphaToCoverage,map:Ze,matcap:xt,envMap:I,envMapMode:I&&ne.mapping,envMapCubeUVHeight:k,aoMap:it,lightMap:Be,bumpMap:Fe,normalMap:be,displacementMap:g&&lt,emissiveMap:ye,normalMapObjectSpace:be&&w.normalMapType===ff,normalMapTangentSpace:be&&w.normalMapType===uf,metalnessMap:Ge,roughnessMap:Gt,anisotropy:At,anisotropyMap:Z,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:S,iridescence:B,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:J,sheenColorMap:ge,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:fe,specularIntensityMap:Xe,transmission:Q,transmissionMap:L,thicknessMap:re,gradientMap:ae,opaque:w.transparent===!1&&w.blending===vi&&w.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:j,combine:w.combine,mapUv:Ze&&x(w.map.channel),aoMapUv:it&&x(w.aoMap.channel),lightMapUv:Be&&x(w.lightMap.channel),bumpMapUv:Fe&&x(w.bumpMap.channel),normalMapUv:be&&x(w.normalMap.channel),displacementMapUv:lt&&x(w.displacementMap.channel),emissiveMapUv:ye&&x(w.emissiveMap.channel),metalnessMapUv:Ge&&x(w.metalnessMap.channel),roughnessMapUv:Gt&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:Ce&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(w.sheenRoughnessMap.channel),specularMapUv:Ae&&x(w.specularMap.channel),specularColorMapUv:fe&&x(w.specularColorMap.channel),specularIntensityMapUv:Xe&&x(w.specularIntensityMap.channel),transmissionMapUv:L&&x(w.transmissionMap.channel),thicknessMapUv:re&&x(w.thicknessMap.channel),alphaMapUv:ve&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(be||At),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Ze||ve),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ze&&w.map.isVideoTexture===!0&&Ke.getTransfer(w.map.colorSpace)===rt,decodeVideoTextureEmissive:ye&&w.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(w.emissiveMap.colorSpace)===rt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===si,flipSided:w.side===Qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Se&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&w.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function d(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)T.push(P),T.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(T,w),y(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function _(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function y(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let T=f[w.type],P;if(T){let F=ci[T];P=Sf.clone(F.uniforms)}else P=w.uniforms;return P}function b(w,T){let P;for(let F=0,N=l.length;F<N;F++){let z=l[F];if(z.cacheKey===T){P=z,++P.usedTimes;break}}return P===void 0&&(P=new w1(i,T,w,s),l.push(P)),P}function M(w){if(--w.usedTimes===0){let T=l.indexOf(w);l[T]=l[l.length-1],l.pop(),w.destroy()}}function A(w){h.remove(w)}function C(){h.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:C}}function A1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,h){i.get(a)[o]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function C1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,g,p,f,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:g,material:p,groupOrder:f,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=g,d.material=p,d.groupOrder=f,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,g,p,f,x,m){let d=a(u,g,p,f,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function h(u,g,p,f,x,m){let d=a(u,g,p,f,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(u,g){t.length>1&&t.sort(u||C1),n.length>1&&n.sort(g||Xf),r.length>1&&r.sort(g||Xf)}function l(){for(let u=e,g=i.length;u<g;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:l,sort:c}}function R1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new qf,i.set(n,[a])):r>=s.length?(a=new qf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new nt};break;case"SpotLight":t={position:new D,direction:new D,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function P1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L1=0;function D1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U1(i){let e=new I1,t=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let r=new D,s=new _t,a=new _t;function o(c){let l=0,u=0,g=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,f=0,x=0,m=0,d=0,_=0,y=0,v=0,b=0,M=0,A=0;c.sort(D1);for(let w=0,T=c.length;w<T;w++){let P=c[w],F=P.color,N=P.intensity,z=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=F.r*N,u+=F.g*N,g+=F.b*N;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],N);A++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,k=t.get(P);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=P.shadow.matrix,_++}n.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(N),X.distance=z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[x]=X;let ne=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,ne.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[x]=ne.matrix,P.castShadow){let k=t.get(P);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=G,v++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(F).multiplyScalar(N),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ne=P.shadow,k=t.get(P);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,k.shadowCameraNear=ne.camera.near,k.shadowCameraFar=ne.camera.far,n.pointShadow[f]=k,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=P.shadow.matrix,y++}n.point[f]=X,f++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(N),X.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=g;let C=n.hash;(C.directionalLength!==p||C.pointLength!==f||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=f,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,C.directionalLength=p,C.pointLength=f,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=A,n.version=L1++)}function h(c,l){let u=0,g=0,p=0,f=0,x=0,m=l.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=n.rectArea[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),f++}else if(y.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:n}}function Yf(i){let e=new U1(i),t=[],n=[];function r(l){c.camera=l,t.length=0,n.length=0}function s(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function N1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Yf(i),e.set(r,[o])):s>=a.length?(o=new Yf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z1(i,e,t){let n=new jr,r=new je,s=new je,a=new Tt,o=new ya({depthPacking:hf}),h=new va,c={},l=t.maxTextureSize,u={[yi]:Qt,[Qt]:yi,[si]:si},g=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let f=new Et;f.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(f,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let d=this.type;this.render=function(M,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Mi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=d!==ii&&this.type===ii,z=d===ii&&this.type!==ii;for(let G=0,X=M.length;G<X;G++){let ne=M[G],k=ne.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let le=k.getFrameExtents();if(r.multiply(le),s.copy(k.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/le.x),r.x=s.x*le.x,k.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/le.y),r.y=s.y*le.y,k.mapSize.y=s.y)),k.map===null||N===!0||z===!0){let Te=this.type!==ii?{minFilter:pn,magFilter:pn}:{};k.map!==null&&k.map.dispose(),k.map=new Dn(r.x,r.y,Te),k.map.texture.name=ne.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let xe=k.getViewportCount();for(let Te=0;Te<xe;Te++){let qe=k.getViewport(Te);a.set(s.x*qe.x,s.y*qe.y,s.x*qe.z,s.y*qe.w),F.viewport(a),k.updateMatrices(ne,Te),n=k.getFrustum(),v(A,C,k.camera,ne,this.type)}k.isPointLightShadow!==!0&&this.type===ii&&_(k,C),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,P)};function _(M,A){let C=e.update(x);g.defines.VSM_SAMPLES!==M.blurSamples&&(g.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Dn(r.x,r.y)),g.uniforms.shadow_pass.value=M.map.texture,g.uniforms.resolution.value=M.mapSize,g.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,C,g,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,C,p,x,null)}function y(M,A,C,w){let T=null,P=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)T=P;else if(T=C.isPointLight===!0?h:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=T.uuid,N=A.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let G=z[N];G===void 0&&(G=T.clone(),z[N]=G,A.addEventListener("dispose",b)),T=G}if(T.visible=A.visible,T.wireframe=A.wireframe,w===ii?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=C}return T}function v(M,A,C,w,T){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===ii)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let N=e.update(M),z=M.material;if(Array.isArray(z)){let G=N.groups;for(let X=0,ne=G.length;X<ne;X++){let k=G[X],le=z[k.materialIndex];if(le&&le.visible){let xe=y(M,le,w,T);M.onBeforeShadow(i,M,A,C,N,xe,k),i.renderBufferDirect(C,null,N,xe,M,k),M.onAfterShadow(i,M,A,C,N,xe,k)}}}else if(z.visible){let G=y(M,z,w,T);M.onBeforeShadow(i,M,A,C,N,G,null),i.renderBufferDirect(C,null,N,G,M,null),M.onAfterShadow(i,M,A,C,N,G,null)}}let F=M.children;for(let N=0,z=F.length;N<z;N++)v(F[N],A,C,w,T)}function b(M){M.target.removeEventListener("dispose",b);for(let C in c){let w=c[C],T=M.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var B1={[La]:Da,[Ua]:Oa,[Na]:za,[gs]:Fa,[Da]:La,[Oa]:Ua,[za]:Na,[Fa]:gs};function k1(i,e){function t(){let L=!1,re=new Tt,ae=null,ve=new Tt(0,0,0,0);return{setMask:function(te){ae!==te&&!L&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){L=te},setClear:function(te,j,Se,We,ft){ft===!0&&(te*=We,j*=We,Se*=We),re.set(te,j,Se,We),ve.equals(re)===!1&&(i.clearColor(te,j,Se,We),ve.copy(re))},reset:function(){L=!1,ae=null,ve.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,ae=null,ve=null,te=null;return{setReversed:function(j){if(re!==j){let Se=e.get("EXT_clip_control");j?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),re=j;let We=te;te=null,this.setClear(We)}},getReversed:function(){return re},setTest:function(j){j?H(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(j){ae!==j&&!L&&(i.depthMask(j),ae=j)},setFunc:function(j){if(re&&(j=B1[j]),ve!==j){switch(j){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=j}},setLocked:function(j){L=j},setClear:function(j){te!==j&&(re&&(j=1-j),i.clearDepth(j),te=j)},reset:function(){L=!1,ae=null,ve=null,te=null,re=!1}}}function r(){let L=!1,re=null,ae=null,ve=null,te=null,j=null,Se=null,We=null,ft=null;return{setTest:function(st){L||(st?H(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(st){re!==st&&!L&&(i.stencilMask(st),re=st)},setFunc:function(st,ui,Jn){(ae!==st||ve!==ui||te!==Jn)&&(i.stencilFunc(st,ui,Jn),ae=st,ve=ui,te=Jn)},setOp:function(st,ui,Jn){(j!==st||Se!==ui||We!==Jn)&&(i.stencilOp(st,ui,Jn),j=st,Se=ui,We=Jn)},setLocked:function(st){L=st},setClear:function(st){ft!==st&&(i.clearStencil(st),ft=st)},reset:function(){L=!1,re=null,ae=null,ve=null,te=null,j=null,Se=null,We=null,ft=null}}}let s=new t,a=new n,o=new r,h=new WeakMap,c=new WeakMap,l={},u={},g=new WeakMap,p=[],f=null,x=!1,m=null,d=null,_=null,y=null,v=null,b=null,M=null,A=new nt(0,0,0),C=0,w=!1,T=null,P=null,F=null,N=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=ne>=1):k.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=ne>=2);let le=null,xe={},Te=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),$=new Tt().fromArray(Te),K=new Tt().fromArray(qe);function De(L,re,ae,ve){let te=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ae;Se++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return j}let Y={};Y[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(gs),Fe(!1),be(zl),H(i.CULL_FACE),it(Mi);function H(L){l[L]!==!0&&(i.enable(L),l[L]=!0)}function de(L){l[L]!==!1&&(i.disable(L),l[L]=!1)}function Ne(L,re){return u[L]!==re?(i.bindFramebuffer(L,re),u[L]=re,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function he(L,re){let ae=p,ve=!1;if(L){ae=g.get(re),ae===void 0&&(ae=[],g.set(re,ae));let te=L.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Se=te.length;j<Se;j++)ae[j]=i.COLOR_ATTACHMENT0+j;ae.length=te.length,ve=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ae)}function Ze(L){return f!==L?(i.useProgram(L),f=L,!0):!1}let xt={[Yi]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};xt[Ou]=i.MIN,xt[zu]=i.MAX;let I={[Bu]:i.ZERO,[ku]:i.ONE,[Vu]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function it(L,re,ae,ve,te,j,Se,We,ft,st){if(L===Mi){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),L!==Uu){if(L!==m||st!==w){if((d!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),d=Yi,v=Yi),st)switch(L){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,y=null,b=null,M=null,A.set(0,0,0),C=0,m=L,w=st}return}te=te||re,j=j||ae,Se=Se||ve,(re!==d||te!==v)&&(i.blendEquationSeparate(xt[re],xt[te]),d=re,v=te),(ae!==_||ve!==y||j!==b||Se!==M)&&(i.blendFuncSeparate(I[ae],I[ve],I[j],I[Se]),_=ae,y=ve,b=j,M=Se),(We.equals(A)===!1||ft!==C)&&(i.blendColor(We.r,We.g,We.b,ft),A.copy(We),C=ft),m=L,w=!1}function Be(L,re){L.side===si?de(i.CULL_FACE):H(i.CULL_FACE);let ae=L.side===Qt;re&&(ae=!ae),Fe(ae),L.blending===vi&&L.transparent===!1?it(Mi):it(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ve=L.stencilWrite;o.setTest(ve),ve&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(L){T!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),T=L)}function be(L){L!==Pu?(H(i.CULL_FACE),L!==P&&(L===zl?i.cullFace(i.BACK):L===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),P=L}function lt(L){L!==F&&(X&&i.lineWidth(L),F=L)}function ye(L,re,ae){L?(H(i.POLYGON_OFFSET_FILL),(N!==re||z!==ae)&&(i.polygonOffset(re,ae),N=re,z=ae)):de(i.POLYGON_OFFSET_FILL)}function Ge(L){L?H(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Gt(L){L===void 0&&(L=i.TEXTURE0+G-1),le!==L&&(i.activeTexture(L),le=L)}function At(L,re,ae){ae===void 0&&(le===null?ae=i.TEXTURE0+G-1:ae=le);let ve=xe[ae];ve===void 0&&(ve={type:void 0,texture:void 0},xe[ae]=ve),(ve.type!==L||ve.texture!==re)&&(le!==ae&&(i.activeTexture(ae),le=ae),i.bindTexture(L,re||Y[L]),ve.type=L,ve.texture=re)}function R(){let L=xe[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function ke(L){K.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function Ae(L,re){let ae=c.get(re);ae===void 0&&(ae=new WeakMap,c.set(re,ae));let ve=ae.get(L);ve===void 0&&(ve=i.getUniformBlockIndex(re,L.name),ae.set(L,ve))}function fe(L,re){let ve=c.get(re).get(L);h.get(re)!==ve&&(i.uniformBlockBinding(re,ve,L.__bindingPointIndex),h.set(re,ve))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},le=null,xe={},u={},g=new WeakMap,p=[],f=null,x=!1,m=null,d=null,_=null,y=null,v=null,b=null,M=null,A=new nt(0,0,0),C=0,w=!1,T=null,P=null,F=null,N=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:H,disable:de,bindFramebuffer:Ne,drawBuffers:he,useProgram:Ze,setBlending:it,setMaterial:Be,setFlipSided:Fe,setCullFace:be,setLineWidth:lt,setPolygonOffset:ye,setScissorTest:Ge,activeTexture:Gt,bindTexture:At,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Ee,texImage3D:se,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:we,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:ge,viewport:ke,reset:Xe}}function V1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,l=new WeakMap,u,g=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,S){return p?new OffscreenCanvas(R,S):Gr("canvas")}function x(R,S,B){let J=1,Q=At(R);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*Q.width),Ce=Math.floor(J*Q.height);u===void 0&&(u=f(Z,Ce));let oe=S?f(Z,Ce):u;return oe.width=Z,oe.height=Ce,oe.getContext("2d").drawImage(R,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ce+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,B,J,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=S;if(S===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),S===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let Ce=Q?Vr:Ke.getTransfer(J);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Ce===rt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,S){let B;return R?S===null||S===es||S===hr?B=i.DEPTH24_STENCIL8:S===ai?B=i.DEPTH32F_STENCIL8:S===cr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===hr?B=i.DEPTH_COMPONENT24:S===ai?B=i.DEPTH_COMPONENT32F:S===cr&&(B=i.DEPTH_COMPONENT16),B}function b(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function M(R){let S=R.target;S.removeEventListener("dispose",M),C(S),S.isVideoTexture&&l.delete(S)}function A(R){let S=R.target;S.removeEventListener("dispose",A),T(S)}function C(R){let S=n.get(R);if(S.__webglInit===void 0)return;let B=R.source,J=g.get(B);if(J){let Q=J[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(R),Object.keys(J).length===0&&g.delete(B)}n.remove(R)}function w(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let B=R.source,J=g.get(B);delete J[S.__cacheKey],a.memory.textures--}function T(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let Q=0;Q<S.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=R.textures;for(let J=0,Q=B.length;J<Q;J++){let Z=n.get(B[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(R)}let P=0;function F(){P=0}function N(){let R=P;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),P+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function G(R,S){let B=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,S);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function X(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function ne(R,S){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function k(R,S){let B=n.get(R);if(R.version>0&&B.__version!==R.version){H(B,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let le={[tr]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},xe={[pn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Te={[df]:i.NEVER,[yf]:i.ALWAYS,[pf]:i.LESS,[jl]:i.LEQUAL,[mf]:i.EQUAL,[_f]:i.GEQUAL,[gf]:i.GREATER,[xf]:i.NOTEQUAL};function qe(R,S){if(S.type===ai&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wn||S.magFilter===Va||S.magFilter===co||S.magFilter===ri||S.minFilter===wn||S.minFilter===Va||S.minFilter===co||S.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xe[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xe[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==co&&S.minFilter!==ri||S.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(R,S){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",M));let J=S.source,Q=g.get(J);Q===void 0&&(Q={},g.set(J,Q));let Z=z(S);if(Z!==R.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;let Ce=Q[R.__cacheKey];Ce!==void 0&&(Q[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&w(S)),R.__cacheKey=Z,R.__webglTexture=Q[Z].texture}return B}function K(R,S,B){return Math.floor(Math.floor(R/B)/S)}function De(R,S,B,J){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,J,S.data);else{Z.sort((se,ge)=>se.start-ge.start);let Ce=0;for(let se=1;se<Z.length;se++){let ge=Z[Ce],ke=Z[se],Ae=ge.start+ge.count,fe=K(ke.start,S.width,4),Xe=K(ge.start,S.width,4);ke.start<=Ae+1&&fe===Xe&&K(ke.start+ke.count-1,S.width,4)===fe?ge.count=Math.max(ge.count,ke.start+ke.count-ge.start):(++Ce,Z[Ce]=ke)}Z.length=Ce+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let se=0,ge=Z.length;se<ge;se++){let ke=Z[se],Ae=Math.floor(ke.start/4),fe=Math.ceil(ke.count/4),Xe=Ae%S.width,L=Math.floor(Ae/S.width),re=fe,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Xe,L,re,ae,B,J,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function Y(R,S,B){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let Q=$(R,S),Z=S.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+B);let Ce=n.get(Z);if(Z.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let oe=Ke.getPrimaries(Ke.workingColorSpace),we=S.colorSpace===wi?null:Ke.getPrimaries(S.colorSpace),Ee=S.colorSpace===wi||oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=x(S.image,!1,r.maxTextureSize);se=Gt(S,se);let ge=s.convert(S.format,S.colorSpace),ke=s.convert(S.type),Ae=y(S.internalFormat,ge,ke,S.colorSpace,S.isVideoTexture);qe(J,S);let fe,Xe=S.mipmaps,L=S.isVideoTexture!==!0,re=Ce.__version===void 0||Q===!0,ae=Z.dataReady,ve=b(S,se);if(S.isDepthTexture)Ae=v(S.format===ur,S.type),re&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,ge,ke,null));else if(S.isDataTexture)if(Xe.length>0){L&&re&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)fe=Xe[te],L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,ke,fe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,ge,ke,fe.data);S.generateMipmaps=!1}else L?(re&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,se.width,se.height),ae&&De(S,se,ge,ke)):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,ge,ke,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){L&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ae,Xe[0].width,Xe[0].height,se.depth);for(let te=0,j=Xe.length;te<j;te++)if(fe=Xe[te],S.format!==Nn)if(ge!==null)if(L){if(ae)if(S.layerUpdates.size>0){let Se=rh(fe.width,fe.height,S.format,S.type);for(let We of S.layerUpdates){let ft=fe.data.subarray(We*Se/fe.data.BYTES_PER_ELEMENT,(We+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,We,fe.width,fe.height,1,ge,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,ge,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,ge,ke,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,se.depth,0,ge,ke,fe.data)}else{L&&re&&t.texStorage2D(i.TEXTURE_2D,ve,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)fe=Xe[te],S.format!==Nn?ge!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,ge,ke,fe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,ge,ke,fe.data)}else if(S.isDataArrayTexture)if(L){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ae,se.width,se.height,se.depth),ae)if(S.layerUpdates.size>0){let te=rh(se.width,se.height,S.format,S.type);for(let j of S.layerUpdates){let Se=se.data.subarray(j*te/se.data.BYTES_PER_ELEMENT,(j+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,ge,ke,Se)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,se.width,se.height,se.depth,0,ge,ke,se.data);else if(S.isData3DTexture)L?(re&&t.texStorage3D(i.TEXTURE_3D,ve,Ae,se.width,se.height,se.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,se.width,se.height,se.depth,0,ge,ke,se.data);else if(S.isFramebufferTexture){if(re)if(L)t.texStorage2D(i.TEXTURE_2D,ve,Ae,se.width,se.height);else{let te=se.width,j=se.height;for(let Se=0;Se<ve;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,te,j,0,ge,ke,null),te>>=1,j>>=1}}else if(Xe.length>0){if(L&&re){let te=At(Xe[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ae,te.width,te.height)}for(let te=0,j=Xe.length;te<j;te++)fe=Xe[te],L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ge,ke,fe):t.texImage2D(i.TEXTURE_2D,te,Ae,ge,ke,fe);S.generateMipmaps=!1}else if(L){if(re){let te=At(se);t.texStorage2D(i.TEXTURE_2D,ve,Ae,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ge,ke,se);m(S)&&d(J),Ce.__version=Z.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function H(R,S,B){if(S.image.length!==6)return;let J=$(R,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let Ce=Ke.getPrimaries(Ke.workingColorSpace),oe=S.colorSpace===wi?null:Ke.getPrimaries(S.colorSpace),we=S.colorSpace===wi||Ce===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=S.isCompressedTexture||S.image[0].isCompressedTexture,se=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let j=0;j<6;j++)!Ee&&!se?ge[j]=x(S.image[j],!0,r.maxCubemapSize):ge[j]=se?S.image[j].image:S.image[j],ge[j]=Gt(S,ge[j]);let ke=ge[0],Ae=s.convert(S.format,S.colorSpace),fe=s.convert(S.type),Xe=y(S.internalFormat,Ae,fe,S.colorSpace),L=S.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,ae=Q.dataReady,ve=b(S,ke);qe(i.TEXTURE_CUBE_MAP,S);let te;if(Ee){L&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,ke.width,ke.height);for(let j=0;j<6;j++){te=ge[j].mipmaps;for(let Se=0;Se<te.length;Se++){let We=te[Se];S.format!==Nn?Ae!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,We.width,We.height,Ae,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,We.width,We.height,Ae,fe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Xe,We.width,We.height,0,Ae,fe,We.data)}}}else{if(te=S.mipmaps,L&&re){te.length>0&&ve++;let j=At(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(se){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ge[j].width,ge[j].height,Ae,fe,ge[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,ge[j].width,ge[j].height,0,Ae,fe,ge[j].data);for(let Se=0;Se<te.length;Se++){let ft=te[Se].image[j].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,ft.width,ft.height,Ae,fe,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Xe,ft.width,ft.height,0,Ae,fe,ft.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,fe,ge[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Ae,fe,ge[j]);for(let Se=0;Se<te.length;Se++){let We=te[Se];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ae,fe,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Xe,Ae,fe,We.image[j])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function de(R,S,B,J,Q,Z){let Ce=s.convert(B.format,B.colorSpace),oe=s.convert(B.type),we=y(B.internalFormat,Ce,oe,B.colorSpace),Ee=n.get(S),se=n.get(B);if(se.__renderTarget=S,!Ee.__hasExternalTextures){let ge=Math.max(1,S.width>>Z),ke=Math.max(1,S.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,we,ge,ke,S.depth,0,Ce,oe,null):t.texImage2D(Q,Z,we,ge,ke,0,Ce,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,se.__webglTexture,0,lt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(R,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(S.stencilBuffer,Q),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=lt(S);ye(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Z,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{let J=S.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Ce=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),we=y(Z.internalFormat,Ce,oe,Z.colorSpace),Ee=lt(S);B&&ye(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,S.width,S.height):ye(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let Q=J.__webglTexture,Z=lt(S);if(S.depthTexture.format===nr)ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ur)ye(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ze(R){let S=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?he(S.__webglFramebuffer[0],R):he(S.__webglFramebuffer,R)}else if(B){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Ne(S.__webglDepthbuffer[J],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ne(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(R,S,B){let J=n.get(R);S!==void 0&&de(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(R)}function I(R){let S=R.texture,B=n.get(R),J=n.get(S);R.addEventListener("dispose",A);let Q=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let we=0;we<S.mipmaps.length;we++)B.__webglFramebuffer[oe][we]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let oe=0,we=Q.length;oe<we;oe++){let Ee=n.get(Q[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let we=Q[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Ee=s.convert(we.format,we.colorSpace),se=s.convert(we.type),ge=y(we.internalFormat,Ee,se,we.colorSpace,R.isXRRenderTarget===!0),ke=lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ge,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),qe(i.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)de(B.__webglFramebuffer[oe][we],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else de(B.__webglFramebuffer[oe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let oe=0,we=Q.length;oe<we;oe++){let Ee=Q[oe],se=n.get(Ee),ge=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),qe(ge,Ee),de(B.__webglFramebuffer,R,Ee,i.COLOR_ATTACHMENT0+oe,ge,0),m(Ee)&&d(ge)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),qe(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)de(B.__webglFramebuffer[we],R,S,i.COLOR_ATTACHMENT0,oe,we);else de(B.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,oe,0);m(S)&&d(oe),t.unbindTexture()}R.depthBuffer&&Ze(R)}function it(R){let S=R.textures;for(let B=0,J=S.length;B<J;B++){let Q=S[B];if(m(Q)){let Z=_(R),Ce=n.get(Q).__webglTexture;t.bindTexture(Z,Ce),d(Z),t.unbindTexture()}}}let Be=[],Fe=[];function be(R){if(R.samples>0){if(ye(R)===!1){let S=R.textures,B=R.width,J=R.height,Q=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),oe=S.length>1;if(oe)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let we=R.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let se=n.get(S[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,Q,i.NEAREST),h===!0&&(Be.length=0,Fe.length=0,Be.push(i.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Be.push(Z),Fe.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let se=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&h){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function lt(R){return Math.min(r.maxSamples,R.samples)}function ye(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ge(R){let S=a.render.frame;l.get(R)!==S&&(l.set(R,S),R.update())}function Gt(R,S){let B=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==xs&&B!==wi&&(Ke.getTransfer(B)===rt?(J!==Nn||Q!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=k,this.rebindTextures=xt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ye}function H1(i,e){function t(n,r=wi){let s,a=Ke.getTransfer(r);if(n===oi)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===Nn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Kl)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(a===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Qa||n===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ja||n===Qa)return a===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ec)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return a===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===vc||n===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:G1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends bi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,g=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new _h,d={},_=t.getContextAttributes(),y=null,v=null,b=[],M=[],A=new je,C=null,w=new Pt;w.viewport=new Tt;let T=new Pt;T.viewport=new Tt;let P=[w,T],F=new Pa,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let H=b[Y];return H===void 0&&(H=new rr,b[Y]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Y){let H=b[Y];return H===void 0&&(H=new rr,b[Y]=H),H.getGripSpace()},this.getHand=function(Y){let H=b[Y];return H===void 0&&(H=new rr,b[Y]=H),H.getHandSpace()};function G(Y){let H=M.indexOf(Y.inputSource);if(H===-1)return;let de=b[H];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<b.length;Y++){let H=M[Y];H!==null&&(M[Y]=null,b[Y].disconnect(H))}N=null,z=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(y),p=null,g=null,u=null,r=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return g!==null?g:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ne=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?ur:nr,Ne=_.stencil?hr:es);let Ze={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};u=this.getBinding(),g=u.createProjectionLayer(Ze),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),v=new Dn(g.textureWidth,g.textureHeight,{format:Nn,type:oi,depthTexture:new Qr(g.textureWidth,g.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Dn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let H=0;H<Y.removed.length;H++){let de=Y.removed[H],Ne=M.indexOf(de);Ne>=0&&(M[Ne]=null,b[Ne].disconnect(de))}for(let H=0;H<Y.added.length;H++){let de=Y.added[H],Ne=M.indexOf(de);if(Ne===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=M.length){M.push(de),Ne=Ze;break}else if(M[Ze]===null){M[Ze]=de,Ne=Ze;break}if(Ne===-1)break}let he=b[Ne];he&&he.connect(de)}}let k=new D,le=new D;function xe(Y,H,de){k.setFromMatrixPosition(H.matrixWorld),le.setFromMatrixPosition(de.matrixWorld);let Ne=k.distanceTo(le),he=H.projectionMatrix.elements,Ze=de.projectionMatrix.elements,xt=he[14]/(he[10]-1),I=he[14]/(he[10]+1),it=(he[9]+1)/he[5],Be=(he[9]-1)/he[5],Fe=(he[8]-1)/he[0],be=(Ze[8]+1)/Ze[0],lt=xt*Fe,ye=xt*be,Ge=Ne/(-Fe+be),Gt=Ge*-Fe;if(H.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Gt),Y.translateZ(Ge),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),he[10]===-1)Y.projectionMatrix.copy(H.projectionMatrix),Y.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let At=xt+Ge,R=I+Ge,S=lt-Gt,B=ye+(Ne-Gt),J=it*I/R*At,Q=Be*I/R*At;Y.projectionMatrix.makePerspective(S,B,J,Q,At,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Te(Y,H){H===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(H.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let H=Y.near,de=Y.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(de=m.depthFar)),F.near=T.near=w.near=H,F.far=T.far=w.far=de,(N!==F.near||z!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),N=F.near,z=F.far),F.layers.mask=Y.layers.mask|6,w.layers.mask=F.layers.mask&3,T.layers.mask=F.layers.mask&5;let Ne=Y.parent,he=F.cameras;Te(F,Ne);for(let Ze=0;Ze<he.length;Ze++)Te(he[Ze],Ne);he.length===2?xe(F,w,T):F.projectionMatrix.copy(w.projectionMatrix),qe(Y,F,Ne)};function qe(Y,H,de){de===null?Y.matrix.copy(H.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(H.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(H.projectionMatrix),Y.projectionMatrixInverse.copy(H.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ca*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(g===null&&p===null))return h},this.setFoveation=function(Y){h=Y,g!==null&&(g.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return d[Y]};let $=null;function K(Y,H){if(l=H.getViewerPose(c||a),f=H,l!==null){let de=l.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ne=!1;de.length!==F.cameras.length&&(F.cameras.length=0,Ne=!0);for(let I=0;I<de.length;I++){let it=de[I],Be=null;if(p!==null)Be=p.getViewport(it);else{let be=u.getViewSubImage(g,it);Be=be.viewport,I===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let Fe=P[I];Fe===void 0&&(Fe=new Pt,Fe.layers.enable(I),Fe.viewport=new Tt,P[I]=Fe),Fe.matrix.fromArray(it.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(it.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Be.x,Be.y,Be.width,Be.height),I===0&&(F.matrix.copy(Fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ne===!0&&F.cameras.push(Fe)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(de[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<de.length;I++){let it=de[I].camera;if(it){let Be=d[it];Be||(Be=new eo,d[it]=Be);let Fe=u.getCameraImage(it);Be.sourceTexture=Fe}}}}for(let de=0;de<b.length;de++){let Ne=M[de],he=b[de];Ne!==null&&he!==void 0&&he.update(Ne,H,c||a)}$&&$(Y,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),f=null}let De=new Zf;De.setAnimationLoop(K),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},Cs=new Un,X1=new _t;function q1(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,nh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),l(m,d)):d.isMeshStandardMaterial?(s(m,d),g(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),f(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?h(m,d,_,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Cs.copy(v),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Cs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function h(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function g(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Y1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(f(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(_,b);let M=e.render.frame;s[_.id]!==M&&(g(_),s[_.id]=M)}function l(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),b=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(_){let y=r[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,A=v.length;M<A;M++){let C=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,T=C.length;w<T;w++){let P=C[w];if(p(P,M,w,b)===!0){let F=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],z=0;for(let G=0;G<N.length;G++){let X=N[G],ne=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+z,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,z),z+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,y,v,b){let M=_.value,A=y+"_"+v;if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:b[A]=M.clone(),!0;{let C=b[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function f(_){let y=_.uniforms,v=0,b=16;for(let A=0,C=y.length;A<C;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,P=w.length;T<P;T++){let F=w[T],N=Array.isArray(F.value)?F.value:[F.value];for(let z=0,G=N.length;z<G;z++){let X=N[z],ne=x(X),k=v%b,le=k%ne.boundary,xe=k+le;v+=le,xe!==0&&b-xe<ne.storage&&(v+=b-xe),F.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=ne.storage}}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:h,update:c,dispose:d}}var Ec=class{constructor(e={}){let{canvas:t=vf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Sn;let M=0,A=0,C=null,w=-1,T=null,P=new Tt,F=new Tt,N=null,z=new nt(0),G=0,X=t.width,ne=t.height,k=1,le=null,xe=null,Te=new Tt(0,0,X,ne),qe=new Tt(0,0,X,ne),$=!1,K=new jr,De=!1,Y=!1,H=new _t,de=new D,Ne=new Tt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function xt(){return C===null?k:1}let I=n;function it(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let U="webgl2";if(I=it(U,E),I===null)throw it(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Be,Fe,be,lt,ye,Ge,Gt,At,R,S,B,J,Q,Z,Ce,oe,we,Ee,se,ge,ke,Ae,fe,Xe;function L(){Be=new ug(I),Be.init(),Ae=new H1(I,Be),Fe=new sg(I,Be,e,Ae),be=new k1(I,Be),Fe.reversedDepthBuffer&&g&&be.buffers.depth.setReversed(!0),lt=new pg(I),ye=new A1,Ge=new V1(I,Be,be,ye,Fe,Ae,lt),Gt=new og(v),At=new hg(v),R=new v0(I),fe=new ng(I,R),S=new fg(I,R,lt,fe),B=new gg(I,S,R,lt),se=new mg(I,Fe,Ge),oe=new rg(ye),J=new E1(v,Gt,At,Be,Fe,fe,oe),Q=new q1(v,ye),Z=new R1,Ce=new N1(Be),Ee=new tg(v,Gt,At,be,B,p,h),we=new z1(v,B,Fe),Xe=new Y1(I,lt,Fe,be),ge=new ig(I,Be,lt),ke=new dg(I,Be,lt),lt.programs=J.programs,v.capabilities=Fe,v.extensions=Be,v.properties=ye,v.renderLists=Z,v.shadowMap=we,v.state=be,v.info=lt}L();let re=new yh(v,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(X,ne,!1))},this.getSize=function(E){return E.set(X,ne)},this.setSize=function(E,U,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,ne=U,t.width=Math.floor(E*k),t.height=Math.floor(U*k),W===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(X*k,ne*k).floor()},this.setDrawingBufferSize=function(E,U,W){X=E,ne=U,k=W,t.width=Math.floor(E*W),t.height=Math.floor(U*W),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Te)},this.setViewport=function(E,U,W,q){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,U,W,q),be.viewport(P.copy(Te).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,U,W,q){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,U,W,q),be.scissor(F.copy(qe).multiplyScalar(k).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(E){be.setScissorTest($=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,W=!0){let q=0;if(E){let O=!1;if(C!==null){let ie=C.texture.format;O=ie===Ya||ie===qa||ie===Xa}if(O){let ie=C.texture.type,pe=ie===oi||ie===es||ie===cr||ie===hr||ie===Ga||ie===Wa,Me=Ee.getClearColor(),_e=Ee.getClearAlpha(),ze=Me.r,Ve=Me.g,Ue=Me.b;pe?(f[0]=ze,f[1]=Ve,f[2]=Ue,f[3]=_e,I.clearBufferuiv(I.COLOR,0,f)):(x[0]=ze,x[1]=Ve,x[2]=Ue,x[3]=_e,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}U&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),Z.dispose(),Ce.dispose(),ye.dispose(),Gt.dispose(),At.dispose(),B.dispose(),fe.dispose(),Xe.dispose(),J.dispose(),re.dispose(),re.removeEventListener("sessionstart",Jn),re.removeEventListener("sessionend",Ih),os.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=lt.autoReset,U=we.enabled,W=we.autoUpdate,q=we.needsUpdate,O=we.type;L(),lt.autoReset=E,we.enabled=U,we.autoUpdate=W,we.needsUpdate=q,we.type=O}function te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let U=E.target;U.removeEventListener("dispose",j),Se(U)}function Se(E){We(E),ye.remove(E)}function We(E){let U=ye.get(E).programs;U!==void 0&&(U.forEach(function(W){J.releaseProgram(W)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,q,O,ie){U===null&&(U=he);let pe=O.isMesh&&O.matrixWorld.determinant()<0,Me=wd(E,U,W,q,O);be.setMaterial(q,pe);let _e=W.index,ze=1;if(q.wireframe===!0){if(_e=S.getWireframeAttribute(W),_e===void 0)return;ze=2}let Ve=W.drawRange,Ue=W.attributes.position,Je=Ve.start*ze,ot=(Ve.start+Ve.count)*ze;ie!==null&&(Je=Math.max(Je,ie.start*ze),ot=Math.min(ot,(ie.start+ie.count)*ze)),_e!==null?(Je=Math.max(Je,0),ot=Math.min(ot,_e.count)):Ue!=null&&(Je=Math.max(Je,0),ot=Math.min(ot,Ue.count));let wt=ot-Je;if(wt<0||wt===1/0)return;fe.setup(O,q,Me,W,_e);let pt,ht=ge;if(_e!==null&&(pt=R.get(_e),ht=ke,ht.setIndex(pt)),O.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*xt()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(O.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),be.setLineWidth(Oe*xt()),O.isLineSegments?ht.setMode(I.LINES):O.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else O.isPoints?ht.setMode(I.POINTS):O.isSprite&&ht.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Oe=O._multiDrawStarts,vt=O._multiDrawCounts,tt=O._multiDrawCount,yn=_e?R.get(_e).bytesPerElement:1,Us=ye.get(q).currentProgram.getUniforms();for(let vn=0;vn<tt;vn++)Us.setValue(I,"_gl_DrawID",vn),ht.render(Oe[vn]/yn,vt[vn])}else if(O.isInstancedMesh)ht.renderInstances(Je,wt,O.count);else if(W.isInstancedBufferGeometry){let Oe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,vt=Math.min(W.instanceCount,Oe);ht.renderInstances(Je,wt,vt)}else ht.render(Je,wt)};function ft(E,U,W){E.transparent===!0&&E.side===si&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,So(E,U,W),E.side=yi,E.needsUpdate=!0,So(E,U,W),E.side=si):So(E,U,W)}this.compile=function(E,U,W=null){W===null&&(W=E),d=Ce.get(W),d.init(U),y.push(d),W.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let Me=ie[pe];ft(Me,W,O),q.add(Me)}else ft(ie,W,O),q.add(ie)}),d=y.pop(),q},this.compileAsync=function(E,U,W=null){let q=this.compile(E,U,W);return new Promise(O=>{function ie(){if(q.forEach(function(pe){ye.get(pe).currentProgram.isReady()&&q.delete(pe)}),q.size===0){O(E);return}setTimeout(ie,10)}Be.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let st=null;function ui(E){st&&st(E)}function Jn(){os.stop()}function Ih(){os.start()}let os=new Zf;os.setAnimationLoop(ui),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(E){st=E,re.setAnimationLoop(E),E===null?os.stop():os.start()},re.addEventListener("sessionstart",Jn),re.addEventListener("sessionend",Ih),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,U,C),d=Ce.get(E,y.length),d.init(U),y.push(d),H.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(H,Wn,U.reversedDepth),Y=this.localClippingEnabled,De=oe.init(this.clippingPlanes,Y),m=Z.get(E,_.length),m.init(),_.push(m),re.enabled===!0&&re.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&Xc(ie,U,-1/0,v.sortObjects)}Xc(E,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(le,xe),Ze=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ze&&Ee.addToRenderList(m,E),this.info.render.frame++,De===!0&&oe.beginShadows();let W=d.state.shadowsArray;we.render(W,E,U),De===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,O=m.transmissive;if(d.setupLights(),U.isArrayCamera){let ie=U.cameras;if(O.length>0)for(let pe=0,Me=ie.length;pe<Me;pe++){let _e=ie[pe];Lh(q,O,E,_e)}Ze&&Ee.render(E);for(let pe=0,Me=ie.length;pe<Me;pe++){let _e=ie[pe];Ph(m,E,_e,_e.viewport)}}else O.length>0&&Lh(q,O,E,U),Ze&&Ee.render(E),Ph(m,E,U);C!==null&&A===0&&(Ge.updateMultisampleRenderTarget(C),Ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,U),fe.resetDefaultState(),w=-1,T=null,y.pop(),y.length>0?(d=y[y.length-1],De===!0&&oe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Xc(E,U,W,q){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){q&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(H);let pe=B.update(E),Me=E.material;Me.visible&&m.push(E,pe,Me,W,Ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let pe=B.update(E),Me=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ne.copy(pe.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(H)),Array.isArray(Me)){let _e=pe.groups;for(let ze=0,Ve=_e.length;ze<Ve;ze++){let Ue=_e[ze],Je=Me[Ue.materialIndex];Je&&Je.visible&&m.push(E,pe,Je,W,Ne.z,Ue)}}else Me.visible&&m.push(E,pe,Me,W,Ne.z,null)}}let ie=E.children;for(let pe=0,Me=ie.length;pe<Me;pe++)Xc(ie[pe],U,W,q)}function Ph(E,U,W,q){let O=E.opaque,ie=E.transmissive,pe=E.transparent;d.setupLightsView(W),De===!0&&oe.setGlobalState(v.clippingPlanes,W),q&&be.viewport(P.copy(q)),O.length>0&&Mo(O,U,W),ie.length>0&&Mo(ie,U,W),pe.length>0&&Mo(pe,U,W),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Lh(E,U,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Dn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?lr:oi,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=d.state.transmissionRenderTarget[q.id],pe=q.viewport||P;ie.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),_e=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(z),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&Ee.render(W);let Ve=v.toneMapping;v.toneMapping=Si;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),De===!0&&oe.setGlobalState(v.clippingPlanes,q),Mo(E,W,q),Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ot=0,wt=U.length;ot<wt;ot++){let pt=U[ot],ht=pt.object,Oe=pt.geometry,vt=pt.material,tt=pt.group;if(vt.side===si&&ht.layers.test(q.layers)){let yn=vt.side;vt.side=Qt,vt.needsUpdate=!0,Dh(ht,W,q,Oe,vt,tt),vt.side=yn,vt.needsUpdate=!0,Je=!0}}Je===!0&&(Ge.updateMultisampleRenderTarget(ie),Ge.updateRenderTargetMipmap(ie))}v.setRenderTarget(Me,_e,ze),v.setClearColor(z,G),Ue!==void 0&&(q.viewport=Ue),v.toneMapping=Ve}function Mo(E,U,W){let q=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ie=E.length;O<ie;O++){let pe=E[O],Me=pe.object,_e=pe.geometry,ze=pe.group,Ve=pe.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),Me.layers.test(W.layers)&&Dh(Me,U,W,_e,Ve,ze)}}function Dh(E,U,W,q,O,ie){E.onBeforeRender(v,U,W,q,O,ie),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,U,W,q,E,ie),O.transparent===!0&&O.side===si&&O.forceSinglePass===!1?(O.side=Qt,O.needsUpdate=!0,v.renderBufferDirect(W,U,q,O,E,ie),O.side=yi,O.needsUpdate=!0,v.renderBufferDirect(W,U,q,O,E,ie),O.side=si):v.renderBufferDirect(W,U,q,O,E,ie),E.onAfterRender(v,U,W,q,O,ie)}function So(E,U,W){U.isScene!==!0&&(U=he);let q=ye.get(E),O=d.state.lights,ie=d.state.shadowsArray,pe=O.state.version,Me=J.getParameters(E,O.state,ie,U,W),_e=J.getProgramCacheKey(Me),ze=q.programs;q.environment=E.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(E.isMeshStandardMaterial?At:Gt).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",j),ze=new Map,q.programs=ze);let Ve=ze.get(_e);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===pe)return Nh(E,Me),Ve}else Me.uniforms=J.getUniforms(E),E.onBeforeCompile(Me,v),Ve=J.acquireProgram(Me,_e),ze.set(_e,Ve),q.uniforms=Me.uniforms;let Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),Nh(E,Me),q.needsLights=Ed(E),q.lightsStateVersion=pe,q.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function Uh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Nh(E,U){let W=ye.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function wd(E,U,W,q,O){U.isScene!==!0&&(U=he),Ge.resetTextureUnits();let ie=U.fog,pe=q.isMeshStandardMaterial?U.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xs,_e=(q.isMeshStandardMaterial?At:Gt).get(q.envMap||pe),ze=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!W.morphAttributes.position,Je=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color,wt=Si;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=v.toneMapping);let pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=pt!==void 0?pt.length:0,Oe=ye.get(q),vt=d.state.lights;if(De===!0&&(Y===!0||E!==T)){let an=E===T&&q.id===w;oe.setState(q,E,an)}let tt=!1;q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==vt.state.version||Oe.outputColorSpace!==Me||O.isBatchedMesh&&Oe.batching===!1||!O.isBatchedMesh&&Oe.batching===!0||O.isBatchedMesh&&Oe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Oe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Oe.instancing===!1||!O.isInstancedMesh&&Oe.instancing===!0||O.isSkinnedMesh&&Oe.skinning===!1||!O.isSkinnedMesh&&Oe.skinning===!0||O.isInstancedMesh&&Oe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Oe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Oe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Oe.instancingMorph===!1&&O.morphTexture!==null||Oe.envMap!==_e||q.fog===!0&&Oe.fog!==ie||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==oe.numPlanes||Oe.numIntersection!==oe.numIntersection)||Oe.vertexAlphas!==ze||Oe.vertexTangents!==Ve||Oe.morphTargets!==Ue||Oe.morphNormals!==Je||Oe.morphColors!==ot||Oe.toneMapping!==wt||Oe.morphTargetsCount!==ht)&&(tt=!0):(tt=!0,Oe.__version=q.version);let yn=Oe.currentProgram;tt===!0&&(yn=So(q,U,O));let Us=!1,vn=!1,vr=!1,bt=yn.getUniforms(),Rn=Oe.uniforms;if(be.useProgram(yn.program)&&(Us=!0,vn=!0,vr=!0),q.id!==w&&(w=q.id,vn=!0),Us||T!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(I,"projectionMatrix",E.projectionMatrix),bt.setValue(I,"viewMatrix",E.matrixWorldInverse);let un=bt.map.cameraPosition;un!==void 0&&un.setValue(I,de.setFromMatrixPosition(E.matrixWorld)),Fe.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,vn=!0,vr=!0)}if(O.isSkinnedMesh){bt.setOptional(I,O,"bindMatrix"),bt.setOptional(I,O,"bindMatrixInverse");let an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),bt.setValue(I,"boneTexture",an.boneTexture,Ge))}O.isBatchedMesh&&(bt.setOptional(I,O,"batchingTexture"),bt.setValue(I,"batchingTexture",O._matricesTexture,Ge),bt.setOptional(I,O,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",O._indirectTexture,Ge),bt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",O._colorsTexture,Ge));let In=W.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&se.update(O,W,yn),(vn||Oe.receiveShadow!==O.receiveShadow)&&(Oe.receiveShadow=O.receiveShadow,bt.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rn.envMap.value=_e,Rn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),vn&&(bt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&Td(Rn,vr),ie&&q.fog===!0&&Q.refreshFogUniforms(Rn,ie),Q.refreshMaterialUniforms(Rn,q,k,ne,d.state.transmissionRenderTarget[E.id]),pr.upload(I,Uh(Oe),Rn,Ge)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(pr.upload(I,Uh(Oe),Rn,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(I,"center",O.center),bt.setValue(I,"modelViewMatrix",O.modelViewMatrix),bt.setValue(I,"normalMatrix",O.normalMatrix),bt.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let an=q.uniformsGroups;for(let un=0,qc=an.length;un<qc;un++){let as=an[un];Xe.update(as,yn),Xe.bind(as,yn)}}return yn}function Td(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Ed(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,W){let q=ye.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ye.get(E.texture).__webglTexture=U,ye.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let W=ye.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let Ad=I.createFramebuffer();this.setRenderTarget=function(E,U=0,W=0){C=E,M=U,A=W;let q=!0,O=null,ie=!1,pe=!1;if(E){let _e=ye.get(E);if(_e.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(_e.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ge.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ue=E.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&ye.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(pe=!0);let Ve=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?O=Ve[U][W]:O=Ve[U],ie=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?O=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[W]:O=Ve,P.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else P.copy(Te).multiplyScalar(k).floor(),F.copy(qe).multiplyScalar(k).floor(),N=$;if(W!==0&&(O=Ad),be.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&be.drawBuffers(E,O),be.viewport(P),be.scissor(F),be.setScissorTest(N),ie){let _e=ye.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,W)}else if(pe){let _e=U;for(let ze=0;ze<E.textures.length;ze++){let Ve=ye.get(E.textures[ze]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,W,_e)}}else if(E!==null&&W!==0){let _e=ye.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(E,U,W,q,O,ie,pe,Me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e){be.bindFramebuffer(I.FRAMEBUFFER,_e);try{let ze=E.textures[Me],Ve=ze.format,Ue=ze.type;if(!Fe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-q&&W>=0&&W<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(U,W,q,O,Ae.convert(Ve),Ae.convert(Ue),ie))}finally{let ze=C!==null?ye.get(C).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,q,O,ie,pe,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e)if(U>=0&&U<=E.width-q&&W>=0&&W<=E.height-O){be.bindFramebuffer(I.FRAMEBUFFER,_e);let ze=E.textures[Me],Ve=ze.format,Ue=ze.type;if(!Fe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(U,W,q,O,Ae.convert(Ve),Ae.convert(Ue),0);let ot=C!==null?ye.get(C).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,ot);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await bf(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Je),I.deleteSync(wt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,W=0){let q=Math.pow(2,-W),O=Math.floor(E.image.width*q),ie=Math.floor(E.image.height*q),pe=U!==null?U.x:0,Me=U!==null?U.y:0;Ge.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,pe,Me,O,ie),be.unbindTexture()};let Cd=I.createFramebuffer(),Rd=I.createFramebuffer();this.copyTextureToTexture=function(E,U,W=null,q=null,O=0,ie=null){ie===null&&(O!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let pe,Me,_e,ze,Ve,Ue,Je,ot,wt,pt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(W!==null)pe=W.max.x-W.min.x,Me=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,Ve=W.min.y,Ue=W.isBox3?W.min.z:0;else{let In=Math.pow(2,-O);pe=Math.floor(pt.width*In),Me=Math.floor(pt.height*In),E.isDataArrayTexture?_e=pt.depth:E.isData3DTexture?_e=Math.floor(pt.depth*In):_e=1,ze=0,Ve=0,Ue=0}q!==null?(Je=q.x,ot=q.y,wt=q.z):(Je=0,ot=0,wt=0);let ht=Ae.convert(U.format),Oe=Ae.convert(U.type),vt;U.isData3DTexture?(Ge.setTexture3D(U,0),vt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),vt=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let tt=I.getParameter(I.UNPACK_ROW_LENGTH),yn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Us=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),vr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue);let bt=E.isDataArrayTexture||E.isData3DTexture,Rn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let In=ye.get(E),an=ye.get(U),un=ye.get(In.__renderTarget),qc=ye.get(an.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,un.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,qc.__webglFramebuffer);for(let as=0;as<_e;as++)bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,O,Ue+as),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,ie,wt+as)),I.blitFramebuffer(ze,Ve,pe,Me,Je,ot,pe,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||ye.has(E)){let In=ye.get(E),an=ye.get(U);be.bindFramebuffer(I.READ_FRAMEBUFFER,Cd),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rd);for(let un=0;un<_e;un++)bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,O,Ue+un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,O),Rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,ie,wt+un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,ie),O!==0?I.blitFramebuffer(ze,Ve,pe,Me,Je,ot,pe,Me,I.COLOR_BUFFER_BIT,I.NEAREST):Rn?I.copyTexSubImage3D(vt,ie,Je,ot,wt+un,ze,Ve,pe,Me):I.copyTexSubImage2D(vt,ie,Je,ot,ze,Ve,pe,Me);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(vt,ie,Je,ot,wt,pe,Me,_e,ht,Oe,pt.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(vt,ie,Je,ot,wt,pe,Me,_e,ht,pt.data):I.texSubImage3D(vt,ie,Je,ot,wt,pe,Me,_e,ht,Oe,pt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Je,ot,pe,Me,ht,Oe,pt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Je,ot,pt.width,pt.height,ht,pt.data):I.texSubImage2D(I.TEXTURE_2D,ie,Je,ot,pe,Me,ht,Oe,pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,yn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Us),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vr),ie===0&&U.generateMipmaps&&I.generateMipmap(vt),be.unbindTexture()},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,be.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function ts(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var Ot=1,en=2,me=3,nd=4,ce=5,Z1=6,Re=7,gt=8,gr=9,Qf=new $i,J1=new ar(.5,10,7),$1=new no(.55,0),ed=new to(.5,.5,1,12),K1=new qn,j1=new io(.38,.12,7,20),Q1=new D(0,1,0),Ti=new D,td=new He,bh=new Xn,ex=new Un,tx=new D,nx=new D,Mh=new _t,ut=class{constructor(){ee(this,"positions",[]);ee(this,"normals",[]);ee(this,"color",[]);ee(this,"indices",[]);ee(this,"uvs",[]);ee(this,"root",new _t)}frame(e,t,n,r,s){let a=this.root;this.root=a.clone().multiply(new _t().makeRotationY(r).setPosition(e,t,n)),s(),this.root=a}shape(e,t,n,r,s,a,o,h,c=0,l=0,u=0,g=0,p){Number.isNaN(l)||bh.setFromEuler(ex.set(l,u,g,"YXZ")),Mh.compose(tx.set(t,n,r),bh,nx.set(s,a,o)).premultiply(this.root),td.getNormalMatrix(Mh);let{position:f,normal:x,uv:m}=e.attributes,d=this.positions.length/3,_=(h>>16)/255,y=(h>>8&255)/255,v=(h&255)/255;for(let b=0;b<f.count;b++)Ti.fromBufferAttribute(f,b).applyMatrix4(Mh),this.positions.push(Ti.x,Ti.y,Ti.z),Ti.fromBufferAttribute(x,b).applyNormalMatrix(td),this.normals.push(Ti.x,Ti.y,Ti.z),this.color.push(_,y,v,c),p?this.uvs.push(p[0]+m.getX(b)*p[2],p[1]+m.getY(b)*p[3]):this.uvs.push(0,0);if(e.index)for(let b=0;b<e.index.count;b++)this.indices.push(e.index.getX(b)+d);else for(let b=0;b<f.count;b++)this.indices.push(b+d)}b(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(Qf,e,t,n,r,s,a,o,h,c,l,u)}s(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(J1,e,t,n,r,s,a,o,h,c,l,u)}r(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape($1,e,t,n,r,s,a,o,h,c,l,u)}c(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(ed,e,t,n,r,s,a,o,h,c,l,u)}ring(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(j1,e,t,n,r,s,a,o,h,c,l,u)}label(e,t,n,r,s,a,o=0,h=0){this.shape(K1,e,t,n,r,s,1,16777215,Z1,h,o,0,a)}line(e,t,n,r,s=0,a=!1){let o=Ti.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),h=o.length();bh.setFromUnitVectors(Q1,o.normalize()),this.shape(a?Qf:ed,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,h,n,r,s,NaN)}panel(e,t,n,r,s,a,o=0){let h=[e,t,n,r].map(u=>new D(...u).applyMatrix4(this.root)),c=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();c.dot(new D(...s).transformDirection(this.root))<0&&(c.negate(),h.reverse());let l=this.positions.length/3;for(let u of h)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((a>>16)/255,(a>>8&255)/255,(a&255)/255,o),this.uvs.push(0,0);this.indices.push(l,l+1,l+2,l,l+2,l+3)}mesh(e){let t=new Et;return t.setAttribute("position",new Qe(this.positions,3)),t.setAttribute("normal",new Qe(this.normals,3)),t.setAttribute("coat",new Qe(this.color,4)),t.setAttribute("uv",new Qe(this.uvs,2)),t.setIndex(this.indices),new Dt(t,e)}};function id(i=512){let e=jt(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let a=Float32Array.from({length:s*s},()=>e()-.5);for(let o=0;o<i*i;o++){let h=o%i*s/i,c=Math.floor(o/i)*s/i,l=Math.floor(h),u=Math.floor(c),g=h-l,p=c-u,f=(l+1)%s,x=(u+1)%s;n[o]+=((a[l+u*s]*(1-g)+a[f+u*s]*g)*(1-p)+(a[l+x*s]*(1-g)+a[f+x*s]*g)*p)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new Kr(t,i,i);return r.wrapS=r.wrapT=tr,r.generateMipmaps=!0,r.minFilter=ri,r.magFilter=wn,r.needsUpdate=!0,r}function ix(){let i=ts(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of jn)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of jn)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new ni(i.canvas);return e.flipY=!1,e}function sx(){let i=ts(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,a){let o=i.createRadialGradient(n,r,0,n,r,s);o.addColorStop(0,a),o.addColorStop(.43,a+"95"),o.addColorStop(1,a+"00"),i.fillStyle=o,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])e(n,6.62,4.56,"#83c5b1"),e(n,15.37,4.21,"#bd813e");for(let n of[-16.52,-12.11])e(n,10.7,4.7,"#dc9e61"),e(n,20.21,4.72,"#6f9ebc"),e(n,24.24,4.1,"#657e92");e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new ni(i.canvas);return t.flipY=!1,t}var rx=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],ox=`
attribute vec4 coat;
varying vec4 pigment;
varying vec3 P,N;
varying vec2 tex;
varying vec4 clipPos;
void main(){
  pigment=coat;
  tex=uv;
  P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
  clipPos=projectionMatrix*viewMatrix*vec4(P,1.);
  gl_Position=clipPos;
}`,ax=`
uniform sampler2D noiseMap,atlas,ao,mirror,spill;
uniform float t,flash,reflectOn,hand,wet;
uniform vec3 pulse;
varying vec4 pigment;
varying vec3 P,N;
varying vec2 tex;
varying vec4 clipPos;
float ns(vec2 x){return texture2D(noiseMap,x).r;}
vec3 lamp(vec3 loc, float r, vec3 color,vec3 n,vec3 v,float shiny) {
  vec3 delta=loc-P;
  float d=dot(delta,delta);
  if(d>=r*r)return vec3(0.);
  float a=1.-d/(r*r);
  vec3 l=normalize(delta);
  float ndl=max(dot(l,n),0.);
  float spec=pow(max(0.,dot(reflect(-l,n),v)),22.);
  return color*(a*a/(1.+d*.085))*(.16+ndl*.94+spec*shiny);
}
// View-dependent light streaks keep the road wet even without a second render pass.
float streak(vec3 loc,vec3 v,float breakup){
 vec3 d=loc-P;
 vec3 r=reflect(-normalize(d),vec3(0.,1.,0.));
 float slope=abs(r.y-v.y);
 float off=abs(r.x*v.z-r.z*v.x);
 return max(0.,dot(r,v)-.27)*max(0.,1.-slope*1.5)*max(0.,1.-off*(5.+breakup*7.))/(1.+.013*dot(d,d));
}
void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  float dist=length(cameraPosition-P);
  float type=floor(pigment.w+.5);
  vec3 col=pigment.rgb;
  vec2 p=abs(n.y)>.64?P.xz:(abs(n.x)>.6?P.zy:P.xy);
  vec3 rough=texture2D(noiseMap,p*.27).rgb;
  vec3 fine=texture2D(noiseMap,p*1.57).rgb;
  float dirt=ns(p*.074);
  float shine=.6;
  float grain=(rough.r-.5)*.25+(fine.g-.5)*.24+(fine.r-.5)*.19+(dirt-.5)*.34;
  float window=0.;
  if(type==1.){
    vec2 brick=p*vec2(2.95,7.2);
    brick.x+=mod(floor(brick.y),2.)*.5;
    vec2 f=abs(fract(brick)-.5);
    float b=1.-smoothstep(.435,.5,max(f.x,f.y));
    col*=.72+texture2D(noiseMap,floor(brick)/512.).g*.44;
    col=mix(col*1.31,col,b);
    float stain=ns(p*vec2(.42,.031));
    col*=.77+.36*stain;
    shine=.063;
  }else if(type==2.){
    vec3 env=reflect(-v,n);
    float skyBand=smoothstep(-.19,.64,env.y+ns(env.xz*.44)*.24);
    float skyline=step(.49,ns(vec2((env.x+env.z)*.8,.74)));
    window=.067+.119*dirt+skyBand*(.198+.22*skyline)+.119*ns(env.xy*.48);
    window*=.8+.31*ns(p*vec2(1.4,.082));
    shine=1.7;
  }else if(type==3.){
    shine=.17;
    grain*=1.45;
    if(abs(n.y)<.35)col*=.75+.41*ns(p*vec2(.47,.054));
  }else if(type==4.){
    float x=abs(P.x);
    float flake=smoothstep(.05,.43,rough.r*.67+fine.g*.33);
    if(abs(x-.16)<.048)col=mix(col,vec3(.75,.53,.24),flake*.81);
    if(abs(x-5.77)<.065 || (abs(x-3.25)<.065 && mod(P.z,5.5)<2.4))col=mix(col,vec3(.83,.8,.69),flake*.7);
    if((abs(P.z+14.)<1.5 || abs(P.z-15.)<1.5)&&x<6.2&&mod(x,1.04)<.55)col=mix(col,vec3(.75,.71,.6),flake*.72);
    if(x>6.43)col*=.5;
    float crack=abs(ns(p*.102+rough.r*.004)-.51);
    col*=.67+.33*smoothstep(.001,.01,crack);
    grain*=1.7;
    shine=1.9;
  }else if(type==6.){
    vec4 pixel=texture2D(atlas,tex);
    col=pixel.rgb;
  }else if(type==9.){
    vec2 tile=P.xz*(P.x<0.?2.25:1.39);
    vec2 edge=abs(fract(tile)-.5);
    float odd=mod(floor(tile.x)+floor(tile.y),2.);
    col*=P.x<0.?mix(.19,.93,odd):mix(.65,.92,odd);
    col*=1.-.49*smoothstep(.468,.492,max(edge.x,edge.y));
    shine=1.07;
  }else if(type>=7.){
    grain*=1.6;shine=.25;
  }
  float flick=.92+.09*sin(21.*t)+.04*sin(45.*t);
  vec3 moon=normalize(vec3(-.33,.79,-.58));
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 light=vec3(.34,.445,.55)*(.63+.37*n.y)+max(0.,dot(n,moon))*vec3(.38,.44,.5);
  vec2 footprint=(P.xz+vec2(32.,36.))/64.;
  vec3 bounce=vec3(0.);
  if(hand>.5){
    light=vec3(.25,.31,.41)+max(0.,dot(n,normalize(vec3(-.5,.73,.5))))*vec3(.68,.8,.9)
    +max(0.,n.x)*vec3(.53,.28,.12)+vec3(1.,.52,.23)*flash;
    if(type==0.){
      vec3 reflected=reflect(-v,n);
      light*=.82+.28*ns(p*vec2(6.,78.));
      light+=vec3(.54,.73,.95)*pow(max(0.,reflected.y),8.);
      shine=1.06;
    }
  }else{
    ${rx.map(([i,e,t,n,r,s,a,o])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${a})${o?"*flick":""},n,v,shine);`).join(`
`)}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
    if(P.x<-10. && P.x>-18.5 && P.z>18.28){
      light+=lamp(vec3(-14.25,4.18,19.),6.,vec3(.8,1.1,1.47),n,v,shine);
      light+=lamp(vec3(-12.06,4.21,24.4),5.,vec3(1.,.79,.55),n,v,shine);
      vec2 local=abs(P.xz-vec2(-14.25,22.06));
      if(P.y<.22)light*=.47+.53*smoothstep(.84,1.6,max(local.x,local.y*.49));
    }
    if(P.y>4.18&&abs(P.x)>9.9){
      vec3 tint=P.x<0.?vec3(1.75,1.02,.48):vec3(.44,1.46,1.21);
      light+=lamp(vec3(sign(P.x)*13.36,6.62,P.x<0.?2.:11.),5.6,tint,n,v,shine);
      if(P.x>10. && P.z>4. && P.z<18.){
        light+=lamp(vec3(15.6,6.56,7.1),5.4,vec3(.87,1.27,1.33),n,v,shine);
        light+=lamp(vec3(16.6,6.46,15.42),5.8,vec3(1.87,1.06,.46),n,v,shine);
      }
    }
    light*=.69+.31*smoothstep(.12,.92,P.y+abs(n.y)*.9);
    light+=lamp(pulse,5.,vec3(.32,.78,1.)*flash*2.,n,v,shine);
  }
  vec3 outColor=col*light*(1.+grain);
  float spec=pow(max(dot(reflect(-moon,n),v),0.),14.);
  outColor+=vec3(.48,.64,.82)*((.21*spec+.128*rim)*shine+window*(.5+n.y*.3));
  if(type==7.||type==8.)outColor+=vec3(.18,.2,.215)*rim+col*(.12+max(0.,n.x)*.39)*vec3(1.,.66,.4);
  if(type==5.)outColor=col;
  if(type==6.)outColor=col*(.89+grain*.23);
  if(type==4.){
    float occ=texture2D(ao,footprint).r;
    float damp=smoothstep(.21,.69,rough.r*.29+dirt*.65+fine.r*.11);
    float puddle=smoothstep(.49,.59,dirt*.58+rough.r*.4+fine.r*.13);
    vec2 s=clipPos.xy/clipPos.w*vec2(.5,-.5)+.5;
    float rn=ns(p*vec2(.43,1.75)+vec2(0.,t*.048));
    vec2 jitter=(fine.gb-.5)*.037+(rough.gb-.5)*.024+vec2(0.,rn-.5)*.043;
    s+=jitter*(1.3-puddle*.94)*min(1.,6./max(dist,.1));
    vec3 refl=texture2D(mirror,clamp(s,.002,.998)).rgb;
    float amt=(.14+.2*damp+.24*puddle+.15*rim)*(.66+.34*wet);
    outColor=mix(outColor,refl,amt*reflectOn);
    outColor+=light*vec3(.037,.041,.045)*damp;
    vec3 wetGlow=vec3(1.,.69,.28)*(streak(vec3(3.47,1.11,4.22),v,rn)+streak(vec3(5.23,1.11,4.22),v,rn))
        +vec3(1.,.25,.035)*(streak(vec3(-3.65,2.,-7.2),v,rn)*flick+streak(vec3(8.,5.,-3.),v,rn))
        +vec3(.06,.55,.61)*streak(vec3(-8.51,3.45,2.),v,rn);
    outColor+=wetGlow*(.12+fine.g*.38+puddle*.39)*(.81-.51*reflectOn);
    outColor*=.23+.77*occ;
  }
  if(hand<.5){
    if(P.y<.239 && n.y>.74 && type!=4. && type!=5.){
      outColor+=bounce*(.055+.11*rim)*(.46+rough.r);
      outColor*=.3+.7*texture2D(ao,footprint).r;
    }
    float haze=(1.-exp(-max(0.,dist-2.2)*.027))*(.93+.13*ns(P.xz*.027));
    vec3 fog=mix(vec3(.31,.385,.47),vec3(.53,.60,.66),smoothstep(4.,34.,P.y));
    outColor=mix(outColor,fog,haze*(type==5.?.58:.96));
  }
  gl_FragColor=vec4(outColor,1.);
}`;function sd(i,e,t){return new Ut({vertexShader:ox,fragmentShader:ax,uniforms:{noiseMap:{value:e},ao:{value:ix()},spill:{value:sx()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new D}}})}function rd(i){let e=new Ut({side:Qt,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Dt(new ar(104,32,18),e);return t.renderOrder=-1,t}var cx={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function od(i,e=!1){let t=i.getContext("2d"),n=jt(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(o,h,c){t.save(),t.translate(1,h),t.scale(c,1),t.fillStyle="#eae8d9";for(let l of o)t.fill(new Path2D(cx[l]),"evenodd"),t.translate(l==="E"?66:l==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let o=0;o<(e?6500:35e3);o++){let h=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let l=n()**7+.15;if(t.fillRect(h,c,l,l*n()*2),o%97===0){t.fillRect(h,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(h+n()*11,c+n()*2,.9,.56)}}for(let o=0;o<26;o++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let h=n()*510,c=n()*247;t.beginPath(),t.moveTo(h,c);for(let l=0;l<6;l++)h+=n()*3-2.5,c+=n()*3,t.lineTo(h,c);t.stroke()}let s=ts(160,160),a=s.createImageData(160,160);for(let o=0;o<a.data.length;o+=4){let h=n()*255;a.data[o]=a.data[o+1]=a.data[o+2]=h,a.data[o+3]=255}s.putImageData(a,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var xr=2369332,Cc=4674141,lx=7565927,ad=3161666,Rc=1119771,hx=new D(0,1,0),li=i=>{let e=Zt(i,0,1);return e*e*(3-2*e)},Ic=class{constructor(e,t){ee(this,"root",new Lt);ee(this,"bent");ee(this,"open");ee(this,"sleeve");ee(this,"anchor",new D);ee(this,"axis",new D);ee(this,"side");this.side=t;let n=s=>{let a=new ut;a.s(0,0,-.023,.139,.098,.144,xr,Re),a.s(0,.029,-.026,.13,.072,.121,Cc,Re),a.b(0,.061,-.023,.062,.008,.05,xr,Re,.04),a.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let o=0;o<4;o++){let h=(o-1.5)*.031*t,c=[.88,1,.96,.81][o];if(a.s(h,.04,-.076,.036,.057,.061,Rc,Re),a.s(h,.054,-.071,.029,.032,.043,5200225,0,-.24),s)a.s(h,.009,-.091,.036,.091*c,.051,xr,Re,-.13),a.s(h,-.035,-.074,.035,.038,.067,Cc,Re,.45),a.b(h,.025,-.115,.026,.007,.005,lx,Re);else{let l=.092*c;a.s(h,.031,-.052-l*.62,.034,.042,l,Cc,Re,-.12),a.s(h,.002,-.061-l,.032,.059,.037,xr,Re,.48),a.s(h,.043,-.059-l*.79,.029,.017,.024,Rc,Re)}}return a.s(-.057*t,-.017,-.038,.052,.069,.094,Cc,Re,.34,.19*t),a.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,xr,Re,.22,(s?-.81:.34)*t),a.c(0,0,.027,.126,.057,.126,Rc,Re,Math.PI/2),a.c(0,0,.01,.13,.012,.13,5792102,Re,Math.PI/2),a.b(0,.062,.029,.079,.012,.035,2436144,Re),a.b(.013*t,.071,.029,.029,.006,.014,15302976,ce),a.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new ut;r.c(0,.5,0,.158,1,.158,ad,Re);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,ad,Re,.12*t);r.c(0,.899,0,.151,.155,.151,Rc,Re),r.c(0,.856,0,.154,.03,.154,8409913,Re),r.c(0,.99,0,.128,.05,.128,xr,Re),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,a,o){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,a,o,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(hx,this.axis.normalize())}},Pc=class{constructor(e,t){ee(this,"arms");this.arms=[new Ic(t,-1),new Ic(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=li(r/.14)*(1-li((r-.8)/.2));for(let a of this.arms){let o=(e.climb.ride.up?1:-1)*r*6*Math.PI+a.side*Math.PI/2;a.pose(a.side*.215*n,-.44+(.425+.152*Math.sin(o))*s,-.37-(.14+.07*Math.cos(o))*s,!1,1.18-.25*Math.cos(o),a.side*.23,a.side*.07)}return s}for(let[s,a]of this.arms.entries()){let o=Zt((r-.077*s)/.923,0,1),h=li(o/.33),c=li((o-.35)/.65);a.pose(a.side*(.25-.066*h+.06*c)*n,-.412+.29*h-.286*c,-.298-.285*h+.35*c,!1,.24-.52*c,a.side*.16,a.side*.15)}return li(r/.21)*(1-li((r-.72)/.28))}if(e.swing>0){let r=Pr-e.swing,s=li((r-.016)/(Lr-.016)),a=li((r-Lr-.017)/.284),o=s-a,h=Math.sin(Math.PI*o);return this.arms[0].pose((-.295+.268*o-.037*h)*n,-.366+.314*o+.11*h,-.223-.398*o+.025*h,!0,.14+.18*o,-.33+.09*o,-.52+.45*o),li(r/.105)*(1-li((r-.241)/.253))}return 0}};var _r=Math.PI,Sh=11183243,Lc=7413526,wh=2169114,Dc=1250331;function ux(){let i=ts(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Dt(new qn(1.58,1.31),new ys({map:new ni(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-_r/2,t}function fx(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new Et,n=[],r=[],s=jt(i*742);for(let a=0;a<e.length;a++){let[o,h,c]=e[a];for(let l=0;l<20;l++){let u=l*_r/10,g=a*20+l,p=a*20+(l+1)%20;n.push(Math.sin(u)*(h+s()*.022),o-s()*(a===0?.186:.033),Math.cos(u)*(c+s()*.021)+(o-1)*.12),a>0&&r.push(g-20,p-20,p,p,g,g-20)}}return t.setAttribute("position",new Qe(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function dx(i,e){let t=new Lt,n=new Lt,r=new Lt;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],a=[6182216,6308416,3888475][e],o=[3750979,4472635,3749175][e],h=new ut,c=u=>{u.add(h.mesh(i)),h=new ut},l=jt(e*465+952);h.shape(fx(e),0,0,0,1,1,1,a,Re),h.c(0,1.45,.119,.137,.21,.16,s,gt,.43),h.r(0,1.259,.203,.207,.334,.068,3550761,Re,.17);for(let u of[-1,1]){h.r(.111*u,1.294,.198,.09,.287,.083,8746858,Re,.18,0,-u*.44),h.b(.157*u,1.173,.137,.121,.13,.047,a,Re,.17,.58*u,.14*u),h.b(.157*u,1.221,.153,.135,.04,.042,7563099,Re,.17,.58*u,.14*u);for(let g=0;g<5;g++)h.r(u*(.09+l()*.12),.833+l()*.36,.12,.072,l()*.16,.052,5058857,Re,.16,.6*u,l());h.s(.19*u,1.35,.084,.204,.124,.216,a,Re)}for(let u=0;u<19;u++)h.r((l()-.5)*.2,1.33-l()*.26,.224,.01+l()*.024,.03+l()*.104,.019,l()>.35?5250074:Lc,Re,.21,.14,l()-.5);h.b(0,1,.167,.031,.379,.013,3550500,Re,.11);for(let u=0;u<5;u++)h.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,Sh);if(e===2)for(let u of[-1,1])h.b(.141*u,1.26,.194,.052,.261,.02,13865273,Re,.18,.38*u,-.06*u);c(n),h.s(0,.15,.029,.241,.288,.258,s,gt,.12),h.r(0,.069,.069,.202,.141,.195,8416857,gt),h.r(0,.011,.112,.143,.093,.135,5974821,gt,.45),h.s(0,.051,.152,.153,.105,.058,wh,Re),h.r(0,-.004,.138,.149,.065,.091,s,gt,.07);for(let u=-3;u<=3;u++)h.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+l()*.016,.012,Sh,gt,.14,0,l()*.26),u!==1&&h.b(u*.014,.023,.179-.001*u*u,.012,.008+l()*.015,.011,Sh,gt,.24,0,-l()*.31);h.r(0,.133,.16,.047,.09,.063,s,gt,-.29),h.r(0,.104,.183,.042,.025,.022,wh,gt);for(let u of[-1,1]){h.r(.114*u,.13,.022,.044,.084,.047,s,gt),h.r(.073*u,.112,.121,.073,.06,.079,s,gt,-.11,0,u*.36),h.s(.052*u,.158,.143,.092,.07,.046,2958369,Re,0,.23*u,.1*u),h.s(.05*u,.159,.166,.041,.028,.019,16742676,ce,0,.17*u,.18*u),h.s(.05*u,.159,.176,.016,.016,.008,16777133,ce),h.r(.055*u,.19,.137,.118,.049,.067,s,gt,.27,.31*u,.3*u),h.r(.085*u,.058,.111,.042,.106,.051,7419690,gt,.4,0,-.21*u);for(let g=0;g<5;g++)h.r(u*(.035+l()*.043),l()*.065,.163,.012,.047,.022,Lc,gt,.16,0,.13)}if(h.r(-.053,.238,.123,.051,.06,.028,6760224,gt,.6),e!==1){h.s(0,.219,-.024,.253,.182,.235,3223080,Re,-.14);for(let u=0;u<23;u++)h.r(l()*.158-.079,.284+l()*.023,.032+l()*.03,.035,l()*.078+.018,.067,wh,Re,-l(),l(),l())}else h.r(.044,.243,.09,.13,.086,.091,Lc,gt);c(r);for(let u of[-1,1]){let g=new Lt,p=new Lt;n.add(g),g.position.set(.245*u,1.305,.041),g.add(p),p.position.set(.029*u,-.321,0),h.s(.006*u,-.093,0,.18,.356,.199,a,Re),h.c(.021*u,-.209,0,.154,.199,.15,a,Re,0,0,u*.064);for(let m=0;m<7;m++)h.r(.02*u+.05*Math.sin(m),-.31+l()*.036,.047*Math.cos(m),.07,l()*.117,.071,a,Re,.13);h.r(.026*u,-.31,0,.125,.102,.112,s,gt),c(g),h.s(0,-.112,0,.115,.28,.116,s,gt),h.c(0,-.24,0,.077,.147,.086,s,gt),h.r(u*.019,-.143,.029,.063,.135,.042,Lc,gt,.19),h.s(0,-.334,0,.104,.143,.069,s,gt);for(let m=0;m<4;m++){let d=(m-1.5)*.025;h.c(d*1.2,-.41,.01,.021,.084,.023,s,gt,-.2,0,d*4),h.c(d*1.37,-.454+l()*.024,.038,.02,.054,.022,8672072,gt,-.89)}h.s(-u*.055,-.347,.028,.037,.099,.044,s,gt,-.52,0,-.54*u),c(p);let f=new Lt,x=new Lt;t.add(f),f.position.set(u*.126,.852,0),f.add(x),x.position.set(0,-.42,0),h.s(0,-.159,0,.22,.556,.249,o,Re),h.c(0,-.335,0,.176,.195,.19,o,Re),h.r(0,-.383,.052,.16,.137,.111,e===1?6570292:o,Re),c(f),h.c(0,-.175,0,.15,.374,.159,o,Re),h.s(0,-.118,-.021,.17,.308,.188,o,Re),h.b(0,-.36,.046,.177,.126,.295,2433314,Re),h.s(0,-.357,.147,.175,.117,.19,2433314,Re),h.b(0,-.415,.063,.18,.034,.34,Dc,Re),c(x)}return t}var Uc=class{constructor(e,t){ee(this,"world");ee(this,"models");ee(this,"shade",ux());ee(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>dx(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new Lt,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,a]=r.children,[o,h,c]=s.children,[l,,u,g]=o.children,p=Math.min(1,n.dead*2.1),f=n.walk,x=n.pain/.15,m=Math.sin(n.wind/.34*_r),d=qt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;a.visible=!n.climb&&n.grounded,r.position.set(n.x,d,n.z),r.rotation.y=n.yaw,a.position.y=.024,a.scale.y=1+p,s.scale.set(n.scale,Uo(n),n.scale),s.position.y=(.025*Math.sin(2*f)+.012*Math.sin(4*t+n.id))*(1-p)+p*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-p*1.61+_*.29-y*.165,o.rotation.set(.105+m*.27-x*.32+.041*Math.sin(f),.15*Math.cos(f),.064*Math.cos(f)+.026),l.rotation.set(-.123+x*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(f+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,b]of[h,c].entries()){let M=f+v*_r,A=v===0?u:g;b.rotation.x=-Math.sin(M)*.535-.055-_*(v?.33:1.07),b.children[0].rotation.x=Math.max(0,Math.cos(M))*.71+.08,A.rotation.set(-.58-.51*v+.35*Math.sin(M)-m*.6+x*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(M))*(v*2-1)),A.children[0].rotation.x=-.45+.23*Math.sin(M+1)}}}},Nc=class{constructor(e){ee(this,"camera",new Pt(58,1,.01,4));ee(this,"stage",new vs);ee(this,"rig",new Lt);ee(this,"hands");ee(this,"cell");ee(this,"flash");ee(this,"mat");this.mat=new Ut({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new Pc(this.stage,this.mat);let t=new ut,n=1777962,r=4278868,s=9016732,a=13075789,o=16752424,h=6813695,c=(l,u,g,p,f=0,x=0,m=0)=>t.c(x,m,l,u,g,u,p,f,_r/2);c(-.16,.129,.67,n),c(-.34,.109,.31,h,ce);for(let l=0;l<10;l++)c(-.45+l*.022,.134,.013,l%3===0?a:r);for(let l of[-1,1]){t.b(.062*l,.016,-.405,.018,.04,.341,s),t.b(.078*l,-.005,-.456,.013,.018,.205,h,ce),t.b(.07*l,.029,-.501,.014,.032,.068,a),t.b(.069*l,-.021,-.029,.024,.128,.285,r),t.b(.082*l,-.004,-.035,.006,.027,.257,a),t.b(.054*l,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*l,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,Dc);for(let l=0;l<11;l++)t.b(0,.086,.154-l*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,a),t.b(0,.146,-.044,.004,.004,.004,16731164,ce);for(let l=0;l<5;l++)t.b(-.054,.086,.023+l*.021,.011,.005,.012,h,ce);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,Dc);for(let l=0;l<4;l++)t.b(-.031+l*.02,.022,.204,.013,.022,.004,l===3?o:h,ce);for(let l of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,l,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let l of[-1,1]){let u=.061*l,g=l<0?-.197:.112;t.s(u,-.116,g,.154,.166,.207,2631466,Re,-.32);for(let p=0;p<4;p++)t.s(u*1.26,-.064,g-.075+p*.041,.054,.117,.044,3355191,Re,.16,0,-.26),t.b(u*1.58,-.056,g-.068+p*.041,.021,.047,.03,2434342,Re,.09,0,.21);t.s(u*1.31,-.048,g+.041,.069,.111,.063,2369067,Re,-.84),t.line([u,-.144,g+.032],[u*3.5,-.37,g+.316],.19,3291968,Re),t.line([u*1.39,-.176,g+.073],[u*1.68,-.205,g+.107],.182,1514015,Re)}this.rig.add(t.mesh(this.mat)),t=new ut,c(.009,.075,.251,n,0,-.102,.024);for(let l=0;l<7;l++)c(-.086+l*.029,.078,.016,a,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,h,ce,-.102,.024),c(.157,.036,.014,Dc,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new ut;for(let l=0;l<7;l++)t.r(0,0,-.62,.053,.073,.28,l%2===0?12845055:3592191,ce,Math.sin(l*2)*.41,Math.cos(l*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,a=r.moving*(1-.84*s),o=Math.sin(r.reload/Ur*_r);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let h=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(h*.109+c*(1-s)+Math.sin(r.bob)*a*.014-o*.07,-h*.49-.146-(1-s)*(n<1?.171:.084)+.007*a*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+o*.024+r.kick*.015,-.51+r.kick*.052-.018*o),this.rig.rotation.set(-h*.26+(1-s)*.066+r.kick*.09+o*.53,(1-s)*.154+o*.54,(1-s)*(-.054+a*.045*Math.sin(r.bob))-o*.54,"YXZ"),this.cell.position.set(-.062*o,0,.21*o),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var yr=Math.PI,Fn=4739418,zt=1317667,px=14000963,ns=16757818,ld=16379592,cd=1722706,mx=8912877,hd=12074532,Th=.15;function ud(i,e){for(let s of Er){let a=new ut,o=s.side;for(let h of ls.filter(c=>c.tower===s)){let{high:c,low:l,hole:u,plane:g,dir:p}=h,f=c.h+Th,x=l.h+Th;for(let A of Fs.get(c)){let{x:C,z:w,w:T,d:P}=A;a.b(C,f-.092,w,T,.127,P,2304304);let F=Math.ceil(P/.145);for(let N=0;N<F;N++)a.b(C,f-.016,w+(N+.5-F/2)*P/F,T,.032,.039,Fn)}let{x:m,z:d,w:_,d:y}=c,v=o*(Yt+.035);a.b(v,f-.077,d,.1,.17,y,zt),a.b(v,f+.988,d,.076,.071,y,Fn),a.b(v,f+.394,d,.047,.044,y,3554370);for(let A=-12;A<=12;A++){let C=A%6===0;a.b(v,f+.48,d+A*.239,C?.065:.033,.984,C?.062:.033,C?Fn:3554370),C&&a.b(v,f+.084,d+A*.239,.094,.16,.084,zt)}for(let A of[-1,1]){let C=d+A*(y/2-.042);a.b(m,f-.089,C,_,.19,.093,zt),a.b(m,f+.987,C,_,.066,.071,Fn),a.b(m,f+.396,C,_,.04,.04,3554370);for(let w=1;w<11;w++)a.b(o*(Yt+w*.236),f+.477,C,.042,1,.047,3554370);a.line([v,f-.138,C],[o*10.31,f-.958,C],.079,3554370,0,!0),a.b(o*10.26,f-.9,C,.129,.33,.18,zt)}let b=f-x;for(let A of[-1,1]){let C=h.x+A*.465;a.b(C,x+b*.5+.404,g,.061,b+.808,.09,Fn),a.b(C,x+b*.5,g-p*.051,.049,b,.012,6844537);for(let T of[x+.13,f-.123,f+.765])a.b(C,T,g,.096,.11,.127,zt);a.b(C,f+.62,g,.071,.22,.097,9929315);let w=u.x+A*u.w*.5;a.b(w,f-.066,u.z,.054,.152,u.d,3554370),a.b(w,f+.861,u.z,.056,.059,u.d,6844537),a.b(w,f+.431,u.z,.042,.037,u.d,3554370);for(let T of[-1,1])a.b(w,f+.435,u.z+T*(u.d-.05)/2,.062,.872,.057,Fn);a.line([C,f+.78,g],[w,f+.858,g],.053,Fn,0,!0),a.b(w,f+.705,u.z-p*(u.d-.05)/2,.065,.122,.063,9929315)}let M=Math.round(b/.3);for(let A=1;A<=M;A++){let C=x+A*b/M;a.b(h.x,C,g,.914,.054,.073,6844537),a.b(h.x,C+.029,g,.754,.009,.07,10656905)}a.b(h.x,f-.062,u.z-p*u.d/2,u.w,.135,.055,9929315)}i.add(a.mesh(e))}}function fd(i,e,t,n,r){let s=Le+Th,a=s+2.8,o=ns,h=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,Ot),i.b(0,(a+t)/2,-4.08,14,t-a,8.16,r,Ot);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,Ot),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,Ot),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,zt),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,o,ce),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,me),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,zt);for(let l=-4;l<=4;l++)i.b(c*2.64,s+1.5+l*.16,-.23,1.38,.11,.055,Fn,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,me),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,me),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,me),i.b(0,s+2.6,.108,2.62,.41,.207,zt),i.label(0,s+2.61,.226,2.39,.338,e.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,zt),i.label(0,s+2.48,-.21,1.06,.279,e.exit,yr);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,zt);for(let u=0;u<5;u++){let g=-1.41-.775*u;i.b(c*3.48,s+1.18,g,.75,2.28,.737,u===1?3428948:5138021);for(let p of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+p,g,.036,.036,.43,zt);i.b(c*3.07,s+1.16,g+.25,.065,.25,.061,px),i.b(c*3.088,s+1.646,g,.028,.1,.217,13354670)}let l=c===1?-4.1:-1.44;i.b(0,s+2.66,l,2.41,.096,.35,zt);for(let u of[-1,1])i.b(0,s+2.6,l+u*.083,2.21,.05,.046,ld,ce)}i.b(0,s+.5,-4.998,4.55,1,.99,h,me),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,me),i.b(0,s+1.93,-5.452,3.15,1.11,.11,zt),i.label(0,s+2.08,-5.389,2.71,.56,e.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,Fn),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,zt),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,h);for(let l=-2;l<=2;l++)i.b(1.45*c+l*.11,s+1.31,-4.54,.061,l%2?.11:.19,.035,o,ce)}i.b(0,s+1.059,-4.76,.721,.034,.51,zt)}function dd(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,cd),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*yr/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,ns,ce),i.b(t*1.194,.99,-.52,.079,.414,4.13,cd);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,zt)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*yr/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?hd:ns,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,ns,ce),i.b(.63*t,2.42,1.02,.177,.062,.063,ld,ce)}i.b(0,2.345,.883,2.04,.08,.468,zt),i.b(0,2.462,.95,1.42,.138,.16,ns,ce),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,Fn);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,zt),i.label(0,2.275,-2.88,1.279,.222,e.power,yr);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,Fn);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,mx,ce)}}function pd(i,e,t){let n=new ut;n.ring(0,.126,0,.303,.303,.47,ns,ce),n.b(0,-.123,0,.056,.311,.039,ns,ce);for(let a of[-.234,-.146])n.b(.047,a,0,.103,.044,.038,ns,ce);n.b(-.139,-.088,0,.161,.223,.043,hd,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,Bs.z),i.add(r),n=new ut,n.b(0,0,0,1.428,.981,.061,Fn);for(let a=-5;a<=5;a++)n.b(0,.083*a,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,zt),n.label(0,.04,-.11,.684,.309,t.live,yr),n.b(0,-.179,-.112,.612,.033,.036,16737070,ce);let s=n.mesh(e);return s.position.set(dn.x,1.668,dn.z-.172),i.add(s),a=>{r.visible=a.task==="search",r.position.y=5.725+.062*Math.sin(a.time*2.83),r.rotation.y=yr*.5+.7*Math.sin(a.time*1.83);let o=a.task==="open"?Math.max(0,Math.min(1,(a.notice-2.76)/.64)):1;s.scale.y=o,s.position.y=1.668+.49*(1-o),s.visible=o>.005}}var Ei=Math.PI,$t=2106666,gx=8489614,xx=1185563;function Fc(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:gx,a=t?me:0,o=[0,0,1],h=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let l=1;l<c.length;l++){let[u,g,p]=c[l-1],[f,x,m]=c[l];i.panel([-.79,g,u],[.79,g,u],[.79,x,f],[-.79,x,f],h,e,a);for(let d of[-1,1]){let _=[d,.5,0];i.panel([.79*d,g,u],[d*p,g-.079,u],[d*m,x-.079,f],[.79*d,x,f],_,e,a),i.panel([d*p,g-.079,u],[d*p,.642,u],[d*m,.642,f],[d*m,x-.079,f],_,e,a),i.panel([d*p,.642,u],[d*p*.955,.305,u],[d*m*.955,.305,f],[d*m,.642,f],_,e,a),i.line([d*p,.648,u],[d*m,.648,f],.024,$t,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,$t),i.b(0,.547,-2.231,1.803,.494,.081,e,a),i.b(0,.507,2.234,1.696,.34,.084,e,a),i.b(0,.333,0,1.99,.116,2.071,e,a),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,en),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,en),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],h,e,a);for(let l of[-1,1]){let u=[l,0,0];i.panel([l*.946,.981,-1.552],[l*.938,.925,1.209],[l*.782,1.498,.411],[l*.787,1.512,-.807],u,r,en),i.panel([l*.964,.951,-1.578],[l*.967,.937,-1.236],[l*.796,1.515,-.634],[l*.785,1.517,-.811],u,e,a),i.line([l*.954,.918,1.232],[l*.78,1.498,.41],.068,e,0,!0),i.line([l*.958,.949,-1.57],[l*.786,1.51,-.796],.079,e,0,!0),i.line([l*.787,1.505,-.814],[l*.782,1.498,.401],.047,e,0,!0),i.line([l*.956,.945,-.345],[l*.789,1.507,-.255],.093,$t,0,!0),i.line([l*.955,.986,-1.53],[l*.955,.915,1.23],.035,s,0,!0),i.line([l*.969,.929,1.24],[l*.969,.78,2.07],.021,$t,0,!0),i.line([l*.56,.958,1.16],[l*.72,.852,1.958],.016,s,0,!0),i.line([l*.177,1.003,1.143],[l*.74,.964,1.123],.024,$t,0,!0),i.b(1.024*l,.993,.88,.188,.062,.115,$t),i.b(1.13*l,1.042,.903,.166,.115,.165,e,0,0,l*.14),i.b(1.13*l,1.046,.833,.154,.092,.032,s,en,0,l*.14);for(let g of[-.962,-.32,.935])i.line([1.025*l,.869,g],[1.024*l,.673,g],.016,$t,0,!0),i.line([1.024*l,.673,g],[.984*l,.364,g+.031],.014,$t,0,!0);for(let g of[-.765,-.15])i.b(1.028*l,.797,g,.035,.044,.191,s);for(let g of[-1.471,1.388]){i.c(1.016*l,.4,g,.858,.044,.858,790547,0,0,0,Ei/2);let p=f=>[1.046*l,.394+Math.sin(f)*.437,g+Math.cos(f)*.437];for(let f=0;f<10;f++)i.line(p(f*Ei/10),p((f+1)*Ei/10),.044,e,0,!0);i.c(.982*l,.377,g,.753,.201,.753,xx,0,0,0,Ei/2),i.c(1.088*l,.377,g,.47,.024,.47,$t,0,0,0,Ei/2),i.ring(1.104*l,.377,g,.491,.491,.178,s,0,0,Ei/2),i.c(1.127*l,.377,g,.146,.047,.146,s,0,0,0,Ei/2);for(let f=0;f<7;f++){let x=2*Ei*f/7;i.b(1.116*l,.377+.125*Math.sin(x),g+.125*Math.cos(x),.034,.042,.164,s,0,-x)}}i.b(l*.696,.675,2.193,.539,.197,.128,$t,0,0,l*.256),i.b(l*.693,.679,2.21,.525,.154,.131,t?$t:11059146,en,0,l*.256),i.b(l*.912,.68,2.145,.066,.135,.151,t?$t:12608293,0,0,l*.256),i.b(l*.731,.789,-2.222,.434,.18,.11,$t,0,0,-l*.124),i.b(l*.731,.797,-2.237,.391,.14,.127,t?$t:9381659,t?0:ce,0,-l*.124),i.b(l*.714,.818,-2.304,.242,.031,.021,t?$t:14834233,0,0,-l*.124)}i.b(0,.601,2.253,.862,.327,.091,$t);for(let l=0;l<5;l++)i.b(0,.518+l*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,a),i.b(0,.413,-2.268,1.884,.171,.146,e,a),i.b(0,.29,2.297,1.708,.073,.091,$t),i.b(0,.281,-2.248,1.645,.086,.101,$t),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],o,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,Ei))}var mn=Math.PI,Bt=1448735,kt=3291457,hn=11384498,Oc=1316120,Ai=12333092,gn=15181097,On=2251662,Eh=12709375,mo=16767634,Ls=13287330;function md(i,e,t,n){let r=new ut,{x:s,carZ:a,parts:o,bay:h,rise:c}=Pe,l=.15,u=l+c,[g,p,f,x]=Zc;function m(_,y,v,b,M,A=0){r.frame(_,y,v,A,()=>{r.b(0,.065,0,b+.14,.09,.29,kt);for(let C of[-.076,.076])r.b(0,0,C,b,.052,.052,M,ce)}),n(_,y-.06,v,2.3,M,.33)}function d(_,y,v,b){r.b(_,y+.145,v,.195,.29,.155,b),r.b(_,y+.305,v,.145,.044,.116,b),r.b(_+.045,y+.347,v,.074,.04,.09,Bt),r.b(_,y+.15,v+.08,.162,.113,.011,Ls),r.b(_,y+.164,v+.088,.157,.035,.007,On)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,me),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,me),r.b(s,3.89,h+.04,7.8,1.61,.26,kt);for(let _ of[-1,1]){let y=_<0,v=y?o:h,b=y?mo:Eh;r.frame(s,0,v,y?0:mn,()=>{for(let A of[-1,1]){let C=A*(Pe.width*.5+.055);r.b(C,1.69,0,.16,3.16,.32,Bt),r.b(C,1.69,.16,.119,3.12,.06,hn);for(let w=0;w<4;w++)r.b(C,.31+w*.22,.195,.12,.1,.013,gn)}r.b(0,3.25,0,6.28,.5,.37,Bt);for(let A=0;A<6;A++)r.b(0,2.87+A*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,kt),r.b(0,2.777,.196,5.77,.027,.047,b,ce),r.b(0,3.111,.24,1.77,.51,.09,Bt),r.label(0,3.111,.289,1.68,.45,y?t.parts:t.bay),r.b(0,.161,0,5.94,.01,.134,hn);for(let A=-10;A<=10;A++)r.b(A*.275,.164,-.21,.165,.014,.127,gn,0,0,-.37)}),m(s+_*2.12,3.3,16,1.72,mo,mn/2);let M=s+_*3.86;for(let[A,C]of[[11.28,4.44],[22.09,7.18]])r.b(M,.7,A,.074,1.1,C,2966091,me),r.b(M,1.37,A,.08,.147,C,Ai),r.b(M,1.502,A,.081,.052,C,Ls),r.b(M,.225,A,.12,.15,C,Bt),r.line([M-_*.067,2.69,A-C/2],[M-_*.067,2.69,A+C/2],.049,gn);r.b(s+_*1.342,.163,21.87,.08,.012,6.32,gn),r.b(s+_*1.69,.163,24.995,.73,.012,.08,gn),r.b(s+_*2.59,4.48,22,.146,.25,7.31,kt);for(let A of[20.06,24.19])m(s+_*2.59,4.22,A,2.43,Eh,mn/2)}for(let _ of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,_,7.65,.002,.023,4605256,me);for(let _ of[-2.71,2.71])r.b(s+_,.1575,17.35,.021,.003,16.59,4736322,me);for(let[_,y,v,b]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+_,.16,y,v,.003,b,.2<v?3881010:4670530,me,0,y);r.b(s,.161,19.29,2.09,.009,.32,Bt);for(let _=-13;_<=13;_++)r.b(s+.075*_,.169,19.29,.03,.012,.3,kt);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,me),r.b(s,1.99,25.65,7.74,.18,.065,Ai),r.b(s,2.146,25.65,7.74,.046,.065,Ls),r.label(s,1.38,25.618,3.24,.56,t.shop,mn),r.label(-10.436,2.084,23.08,2.015,.6,t.service,-mn/2),m(s,4.195,19.17,3.52,Eh),m(s,3.99,25.14,2.45,mo),r.frame(g.x,0,g.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,Bt),r.b(0,1.164,0,7.68,.106,.932,9397824,me),r.b(0,1.132,.455,7.68,.036,.041,hn),r.b(0,1.984,-.392,7.67,1.55,.12,kt);for(let _ of[-1,1]){let y=_*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let b of[-.69,.69])r.c(y+b,.24,.322,.18,.104,.18,Oc,0,mn/2),r.b(y+b,.69,.45,.047,.83,.04,hn);for(let b=0;b<6;b++){let M=.334+b*.136;r.b(y,M,.425,1.315,.127,.069,Ai),r.b(y,M+.024,.471,1.16,.028,.044,hn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let b=0;b<8;b++){let M=y+_*(b*.192-.678),A=.772-b*.055;r.ring(M,2.39,-.248,.115,.115,.112,hn),r.c(M,2.41,-.258,.04,.113,.04,Bt,0,mn/2),r.b(M,2.35-A*.5,-.252,.042,A,.032,hn);for(let C of[-1,1])r.b(M+.038*C,2.34-A,-.252,.032,.098,.042,hn,0,0,0,C*.25)}let v=_*3.18;for(let b of[-.593,.593])r.b(v+b,1.455,-.065,.064,2.59,.74,kt);for(let b=0;b<5;b++){let M=.231+.497*b;if(r.b(v,M,-.063,1.18,.062,.73,7765372),r.b(v,M,.31,1.16,.057,.028,gn),b<2)r.b(v,M+.211,0,1.04,.35,.644,8414022,me),r.b(v,M+.234,.325,.31,.11,.015,Ls);else for(let A=0;A<4;A++)d(v+(A-1.5)*.256,M+.034,.112,[On,Ai,gn][(b+(A>>1))%3])}r.b(v,2.593,.234,1.14,.267,.074,kt),r.label(v,2.593,.276,.91,.24,t.oil),r.b(_*.773,.641,.13,.075,.95,.53,kt)}r.label(0,2.313,-.32,1.51,.421,t.service),r.b(0,1.821,-.209,1.42,.067,.202,Bt);for(let _=0;_<9;_++){let y=-.552+_*.138;r.c(y,1.93,-.182,.068,.19,.068,_%3===0?gn:Ai),r.c(y,1.65,-.182,.021,.335,.021,hn)}r.c(-.432,1.267,.244,.315,.1,.315,On),r.b(-.432,1.362,.244,.443,.138,.181,On);for(let _ of[-.154,.139])r.b(-.432+_,1.426,.244,.104,.18,.23,On),r.b(-.432+_,1.521,.244,.11,.038,.247,hn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,hn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,hn);for(let _=0;_<3;_++)d(1.76+_*.243,1.219,.115,_===1?gn:On);r.b(0,2.796,-.107,7.59,.116,.676,Bt)});for(let _ of[-1,1])m(s+_*1.865,2.694,9.69,3.48,mo);m(s,3.279,12.15,3.42,mo),r.b(s,4.327,a,2*Pe.post+.43,.238,.363,On),r.b(s,4.141,a,3.3,.05,.074,gn);for(let _ of Yc){let{x:y,z:v}=_,b=Math.sign(y-s);r.b(y,.204,v,_.w,.105,_.d,kt),r.b(y,2.261,v,.394,4.082,.455,On),r.b(y-b*.19,2.132,v,.087,3.738,.261,Bt),r.c(y-b*.233,2.129,v,.085,3.698,.085,hn),r.b(y-b*.132,u+.312,v,.349,.79,.541,On),r.b(y,1.06,v-.237,.235,1.447,.032,Bt);for(let M=0;M<6;M++)r.b(y,.479+.22*M,v-.26,.241,.112,.024,gn,0,0,0,-.41);r.b(y,3.51,v-.237,.223,.735,.035,Ls);for(let M of[-1,1]){r.b(y+b*.13,.469,v+M*.234,.107,.44,.091,On),r.c(y-b*.171,u+.108,v+M*.182,.218,.235,.218,kt);let A=s+b*.769,C=v+M*.874;r.line([y-b*.171,u+.094,v+M*.182],[A,u+.094,C],.15,gn,0,!0),r.c(A,u+.17,C,.197,.16,.197,Bt)}if(r.b(s+b*.69,u+.251,v,.21,.108,2.22,kt),b>0){r.b(y,1.585,v-.291,.278,.546,.158,10067608);for(let M of[-1,1])r.c(y,1.58+M*.106,v-.386,.093,.053,.093,M>0?8388518:Ai,M>0?ce:0,mn/2);r.c(y+.196,1.098,v,.171,.797,.171,Bt),r.line([y+.222,1.396,v],[y+.222,4.337,v],.038,Oc)}}r.frame(s,u,a,mn,()=>{Fc(r,12666925,!1,t.plate),r.b(0,.298,0,1.684,.122,4.321,Bt);for(let _ of[-1.471,1.388])r.line([-.98,.342,_],[.98,.342,_],.144,kt),r.b(0,.28,_,.51,.122,.39,kt);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,hn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,mn/2);for(let _=-1;_<=1;_++)r.b(.192,.233,_*.48,.683,.045,.107,kt)}),r.frame(p.x,0,p.z,mn/2,()=>{for(let _ of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(_,1.281,y,.07,2.247,.078,On);for(let _=0;_<4;_++){let y=.267+_*.551;r.b(0,y,0,p.d,.088,p.w,kt),r.b(0,y,.35,p.d,.062,.018,gn);for(let v=0;v<4;v++){let b=(v-1.5)*.899;if(_===2||v===3)for(let M=-1;M<2;M++)d(b+M*.252,y+.045,.193,_===1?Ai:v%2?On:gn);else r.b(b,y+.253,0,.778,.411,.626,9465680,me),r.b(b,y+.246,.316,.091,.404,.01,11836534),r.b(b-.193,y+.29,.32,.212,.098,.012,Ls)}}});for(let _=0;_<5;_++){let y=.303+_*.281;r.c(f.x,y,f.z,f.w-.027,.262,f.d-.027,Oc);for(let v of[-.069,.069])r.c(f.x,y+v,f.z,f.w-.016,.048,f.d-.016,2369065)}r.c(f.x,1.56,f.z,.66,.031,.66,kt),r.c(f.x,1.58,f.z,.514,.019,.514,Bt),r.frame(x.x,0,x.z,mn/2,()=>{r.c(0,.832,0,.685,1.042,.685,Ai);for(let _ of[-1,1])r.s(0,.832+_*.519,0,.68,.31,.68,Ai),r.c(0,.832+_*.375,0,.697,.049,.697,Bt),r.b(_*.21,.244,0,.093,.171,.46,kt);r.b(0,1.498,0,.701,.075,.466,kt),r.c(.107,1.68,0,.281,.519,.281,Bt,0,0,0,mn/2);for(let _=0;_<5;_++)r.b(-.24,1.56+_*.067,0,.232,.042,.221,hn);r.c(0,1.392,.344,.195,.082,.195,Ls,0,mn/2),r.b(.014,1.408,.391,.014,.085,.011,Bt,0,0,0,-.55);for(let _=0;_<3;_++)r.ring(.12,.893,.315+_*.037,.539,.561,.41,Oc)}),i.add(r.mesh(e))}var Rt=.15,et=Le+Rt,xd=-Math.PI/2,_x=-xd,Vt=2635065,is=8950930,Ah=12373709,gd=12831933,go=14147020,Yn=1659468,zc=1130040,hi=10354653,xo=15771720,_o=16763256,yo=1120800;function _d(i,e,t,n){let r=jt(244),s=new ut;function a(){i.add(s.mesh(e)),s=new ut}function o(f,x,m,d,_){s.b(f,x+.061,m,d+.18,.13,.37,Vt);for(let y of[-1,1])s.b(f,x-.02,m+y*.083,d,.062,.062,_,ce);n(f,x-.08,m,2.6,_,.31)}function h(f,x,m,d,_,y,v=xd){s.b(f,x,m,.098,_+.1,d+.1,yo),s.label(f+Math.sign(v)*.056,x,m,d,_,t[y],v)}function c(f,x,m,d){for(let[_,y]of[[d,.29*d],[.29*d,d]])s.b(f,x,m,.058,_,y,hi,ce)}for(let[f,x,m,d]of[[V.storeNorth,V.storeSouth,"prescriptions",hi],[V.north,V.south,"stairs",_o]]){let _=(f+x)/2,y=x-f;for(let v of[-1,1]){let b=_+v*(y/2+.025);s.b(10.07,1.65,b,.4,3.17,.164,Vt),s.b(9.85,1.62,b,.053,3.06,.086,is),s.b(9.835,1.57,b-v*.049,.062,2.86,.017,d,ce);for(let M=0;M<5;M++)s.b(9.807,.39+M*.56,b,.025,.042,.04,Ah)}s.b(10.22,3.195,_,.59,.686,y+.21,Vt),s.c(10.25,3.09,_,.438,y-.056,.438,is,0,Math.PI/2);for(let v=0;v<4;v++)s.b(9.96,2.786+v*.087,_,.127,.078,y-.08,v===0?is:5792612);s.b(9.951,2.724,_,.22,.052,y-.05,yo),s.b(10.21,2.742,_,.063,.042,y-.23,d,ce);for(let v of[-1,1])s.b(9.874,2.795,_+v*y*.36,.08,.105,.18,Vt);h(9.816,2.952,_,m==="stairs"?1.67:1.87,.334,m),s.b(10.058,.156,_,.21,.023,y-.05,is),s.b(10.039,.17,_,.048,.012,y-.22,m==="stairs"?xo:Yn)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,me);for(let f of[-1,1])s.b(14.21,.159,11+f*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+f*1.86,8.37,.21,.104,Yn);for(let f of[11.93,16.58])o(f,3.225,11,1.48,hi);for(let[f,x]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(f,1.77,9.105,x,3.2,.071,5598567,me),s.b(f,1.18,9.155,x,.166,.041,Yn),s.b(f,.279,9.16,x,.22,.061,Vt);s.b(13.48,1.996,9.18,1.13,1.13,.083,zc),s.b(13.48,1.996,9.232,.82,.247,.044,hi,ce),s.b(13.48,1.996,9.234,.247,.82,.044,hi,ce),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,me);for(let f of[.27,1.22,2.91])s.b(14.25,f,12.815,8.45,.13,.098,f===.27?Vt:Yn);s.b(14.02,2,12.79,2.88,.63,.076,Vt),s.label(14.02,2,12.74,2.71,.49,t.pharm,Math.PI),a(),s.b(14.14,.148,6.73,8.17,.015,4.69,gd,gr);for(let f of[5.48,8.41])s.b(14,.159,f,7.95,.014,.096,Yn);for(let f of[11.36,15.53])o(f,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,me),s.b(14.25,2.829,4.65,8.42,.45,.077,Yn),s.label(13.64,2.825,4.698,1.58,.415,t.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,me),h(17.819,2.86,6.71,2.12,.476,"prescriptions");let l=[4621452,14846281,13392194,8882346,4228957,6397117];function u(f,x,m,d,_,y){let v=d/_,b=.31,M=l[0];for(let A=0;A<_;A++){if(A%3===0&&(b=.182+r()*.14,M=l[Math.floor(r()*l.length)]),r()<.22)continue;let C=f+(A-(_-1)/2)*v,w=r()>.21?go:M;A%9===3?(s.c(C,x+b*.4,m,.134,b*.8,.134,10908231),s.c(C,x+b*.85,m,.132,b*.161,.132,Ah),s.c(C,x+b*.425,m,.137,b*.345,.137,gd)):(s.b(C,x+b/2,m,v*.89,b,.183,w,me),s.b(C,x+b*.57,m+y*.094,v*.877,b*.28,.012,w===go?M:go))}}for(let f of Ns){let{kind:x,x:m,z:d,w:_,d:y,h:v}=f;if(x==="rxShelves"||x==="rxIsland"){let b=x==="rxShelves",M=b?5:3;s.b(m,Rt+.117,d,_,.233,y,Vt),s.b(m,Rt+v*.5,b?d-.237:d,_,v,.091,Yn);for(let A of[-1,1])s.b(m+A*(_/2-.032),Rt+v/2,d,.066,v,y,5862512);for(let A=0;A<M;A++){let C=Rt+.248+A*(b?.403:.341);s.b(m,C,d,_,.047,y,13488584);for(let w of b?[1]:[-1,1])s.b(m,C,d+w*y*.5,_,.055,.022,3626582),u(m,C+.028,d+w*(y/2-.144),_-.103,b?30:10,w)}if(s.b(m,Rt+v,d,_+.01,.076,y+.012,Yn),b){s.b(m,Rt+v-.058,d+.256,_,.021,.044,hi,ce);for(let A=-1;A<=1;A++)s.b(m+A*_/4,Rt+v/2,d,.042,v,y,6720647)}else c(m-_*.5-.024,.846,d,.489)}else if(x==="rxDrawers"){s.b(m,Rt+v/2,d,_-.06,v,y,Vt);for(let b=0;b<6;b++)for(let M=0;M<6;M++){let A=.454+b*.371,C=d+(M-2.5)*.639;s.b(m-.22,A,C,.061,.345,.607,M===3&&b===2?5399907:10596775),s.b(m-.27,A+.076,C,.054,.048,.224,Vt)}}else{s.b(m,Rt+(v-.06)*.5,d,_-.075,v-.06,y-.07,zc,me);for(let M of[-1,0,1])s.b(m-_*.5+.021,.673,d+M*.77,.04,.773,.714,Yn);s.b(m,Rt+v-.04,d,_,.08,y,14801341,me),s.b(m-_*.5,Rt+v-.104,d,.03,.035,y-.09,hi,ce),c(m-_*.5-.022,.659,d,.51),s.b(m,1.228,d-.54,.429,.103,.632,yo),s.c(m,1.424,d-.54,.083,.36,.083,Vt),s.b(m,1.577,d-.54,.089,.456,.678,yo,0,0,0,-.15),s.b(m-.053,1.577,d-.54,.02,.399,.591,2117714,ce,0,0,-.15);for(let M=0;M<4;M++)s.b(m-.099,1.692-M*.066,d-.54,.023,.018,.469-M*.047,10213833,ce);let b=Fh;s.b(b.x,Rt+b.y-.018,b.z,.498,.032,.63,Vt);for(let M of[-1,1])s.b(b.x+M*.24,Rt+b.y+.021,b.z,.027,.062,.64,xo),s.b(b.x,Rt+b.y+.021,b.z+M*.305,.485,.062,.027,xo)}}for(let f=0;f<10;f++)s.b(14.79+r()*.7,.17+f*.001,7.02+r()*1.56,.12,.003,.198,go,me,0,r()*3);a();let g=V.end-V.start;s.b(14.12,.149,Wt,8.26,.02,V.south-V.north,6648429,me),s.b(14.17,2.097,V.south+.025,8.3,4.18,.096,9016976,me),s.b(18.292,5.615,Wt,.224,2.828,V.south-V.north,10266017,me),s.b((V.end+10.38)/2,et+.468,(V.rail+V.north)/2,V.end-10.38,.987,V.north-V.rail,4419427,me),s.b((V.end+10.38)/2,et+.995,(V.rail+V.north)/2,V.end-10.38,.105,.302,Vt),s.b((V.end+10.38)/2,et+1.05,(V.rail+V.north)/2,V.end-10.38,.032,.25,xo),s.b((V.end+10.38)/2,2.188,V.north+.023,V.end-10.38,4.08,.047,7438971,me);for(let[f,x]of Ao.entries()){let m=x.h+Rt,d=x.x-x.w*.5;s.b(x.x,Rt+x.h*.5,x.z,x.w,x.h,x.d,8094076,me),s.b(x.x,m-.027,x.z,x.w+.018,.054,x.d,3489604,me),s.b(d+.019,m+.004,x.z,.046,.014,x.d-.18,14726260),s.b(d-.006,m-.026,x.z,.018,.049,x.d-.18,12554330),s.b(d-.005,m-.151,x.z,.014,.042,x.d-.18,3621953);for(let _ of[-1,1]){let y=Wt+_*(x.d*.5-.087);s.b(x.x,m+.058,y,x.w+.006,.214,.116,zc),f%4===1&&(s.b(d-.005,m-.104,y-_*.293,.036,.082,.252,Vt),s.b(d-.029,m-.104,y-_*.293,.022,.045,.185,_o,ce))}}for(let f of[-1,1]){let x=Wt+f*((V.south-V.north)/2-.185);for(let m of[V.start+.09,V.start+g*.33,V.start+g*.66,V.end-.064]){let d=Rt+Tr(m);s.c(m,d+.55,x,.051,.943,.051,is),s.c(m,d+.156,x,.112,.076,.112,Vt)}s.line([V.start,Rt+1.041,x],[V.end,et+1.041,x],.081,13338433),s.line([V.start,Rt+.586,x],[V.end,et+.586,x],.035,is)}s.b(18.14,et+.667,Wt,.091,1.316,V.south-V.north,Yn),s.b(18.07,et+1.32,Wt,.061,.081,V.south-V.north,xo),h(18.079,et+1.976,Wt-.05,1.132,.96,"floorTwo"),o(16.58,6.716,15.28,1.72,_o),o(12.33,6.72,15.28,1.24,_o);for(let f of[-1,1]){let x=Wt+f*1.68;s.b(10.76,3.66,x,.46,.2,.2,Vt),s.b(10.76,3.623,x,.34,.08,.234,_o,ce)}for(let f of jc)s.b(f.x,et-.26,f.z,f.w,.48,f.d,7831160,me),s.b(f.x,et-.009,f.z,f.w,.026,f.d,9742755,gr);s.b(14.25,et+2.767,10.985,8.46,.096,12.03,11186855,me),s.b(14.25,et+1.39,4.73,8.46,2.8,1.46,7885381,Ot),s.b(14.25,et+1.39,17.64,8.46,2.8,.72,7885381,Ot),s.b(18.309,et+1.39,9.49,.258,2.8,8.06,11450025,me);for(let[f,x]of[[V.stockNorth,9.72],[12.28,V.south]])s.b(10.39,et+1.39,(f+x)/2,.159,2.8,x-f,8413528,Ot),s.b(10.489,et+1.39,(f+x)/2,.051,2.77,x-f,7902347,me);for(let f of[-1,1]){let x=11+f*1.288;s.b(10.278,et+1.365,x,.378,2.78,.124,Vt),s.b(10.074,et+1.365,x,.036,2.72,.043,hi,ce),s.b(10.432,et+1.365,x,.131,2.72,.043,hi,ce)}for(let f of[8.2,13.8,16.6]){s.b(10.525,et+1.407,f,.038,1.766,1.432,yo);for(let x=0;x<9;x++)s.b(10.56,et+.687+x*.174,f,.064,.131,1.324,is,0,0,0,.214)}h(10.097,et+2.569,11,2.49,.356,"stockroom"),h(10.494,et+2.569,11,1.044,.369,"exit",_x),s.b(18.127,et+.662,9.44,.113,1.303,8.06,Yn),s.b(18.042,et+1.313,9.47,.064,.083,8.022,Ah),h(18.041,et+1.991,10.93,2.822,.557,"pharm"),c(17.972,et+.864,10.93,.652);let p=V.stockNorth+.38;s.b(14.32,et+1.17,p,7.59,2.34,.69,zc);for(let f=0;f<6;f++){let x=11.206+1.25*f;for(let m=0;m<4;m++){let d=et+.334+m*.563,_=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(x,d,p+.144,1.165,.481,.463,_,me),s.b(x+.119,d,p+.383,.126,.485,.012,13219205),s.b(x-.267,d+.048,p+.386,.282,.149,.015,go),s.b(x-.267,d+.076,p+.4,.212,.025,.017,Vt),s.b(x,d-.26,p+.275,1.239,.041,.233,is)}s.b(x-.615,et+1.22,p+.37,.062,2.43,.073,Vt)}s.label(12.14,et+2.482,p+.41,1.036,.328,t.supply);for(let f of[12.29,16.16])o(f,et+2.554,8.21,2.12,14479335),o(f,et+2.554,11.763,2.12,hi);a()}var It=Math.PI,Kt=3158326,An=1251358,Ci=11320256,Ht=13145933,ss=16760177,Ds=9175027,rs=6305578,Ri=14010280,vo=9976622,Bc=11197183;function yd(i,e,t,n){let r=jt(122),s=new ut,a=()=>{i.add(s.mesh(e)),s=new ut};function o(h,c,l,u,g=1.6){s.b(h,c+.071,l,g+.22,.1,.37,Kt);for(let p of[-.086,.086])s.b(h,c,l+p,g,.057,.054,u,ce);n(h,c-.055,l,2.3,u,.42)}for(let{x:h,z:c,w:l,d:u,h:g,finish:p}of cs){let f=p==="concrete"||p==="shop";s.b(h,g/2,c,l,g,u,f?6315613:p==="rear"?7557440:7426122,f?me:Ot)}for(let h of[-1,1]){if(s.b(18.93*h,.052,-4.5,17.23,.173,53,6315611,me),h<0)s.b(14.25*h,3.62,(Pe.bay-31)/2,8.5,.36,Pe.bay+31,4736837,me);else for(let[c,l]of[[-31,V.north],[V.south,22]])s.b(14.25,3.62,(c+l)/2,8.5,.36,l-c,4736837,me);s.b(18.49*h,8.9,-4.5,.18,10,53,6769475,Ot);for(let c of[-16,-9,-2,5,12,17])for(let l of[5.9,9.2,12.5])s.b(18.61*h,l,c,.13,1.82,1.32,An),s.b(18.69*h,l,c,.05,1.61,1.14,r()<.13?12227427:2502713,en),s.b(18.76*h,l-.96,c,.52,.12,1.63,Kt),s.b(18.74*h,l,c,.055,.056,1.21,Kt);a()}for(let{id:h,side:c,z:l,size:u}of Ii){let g=h==="garage",p=h==="diner",f=h==="hotel",x=p?Ds:h==="pharm"?10483116:g?Bc:ss,m=f||h==="rialto";for(let d of g?[10]:[10,18.5]){s.b(c*d,3.31,l,.42,.62,u+.28,m?rs:Kt),s.b(c*d,2.984,l,.43,.042,u+.12,x,ce);for(let _ of[-1,1]){let y=l+_*(u/2+.056);s.b(d*c,1.58,y,.44,2.94,.16,m?Ht:Ci),s.b(d*c,1.64,y-_*.062,.46,2.78,.028,x,ce)}d===18.5?(s.label(c*(d+.224),3.31,l,2.67,.49,t[h==="pharm"?"pharm":f?"laurel":p?"diner":h==="auto"?"shop":"theater"],c*It/2),s.label(c*(d-.224),3.31,l,2.08,.4,t[c>0?"yard":"alley"],-c*It/2)):s.label(c*10.23,3.29,l,1.21,.42,t.st,c*It/2),n(d*c,2.9,l,3,x,.35)}if(h==="pharm"){_d(i,e,t,n);continue}if(!(g||f||p)){if(h==="auto"){md(i,e,t,n);continue}for(let d of[-1,1]){let _=l+d*(u/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,_,8.19,.095,.09,Ht);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,_,.13,3.19,.14,Ht),s.b(c*y,1.86,_-d*.081,.66,1.81,.11,8006952);for(let v of[1.12,2.61])s.b(c*y,v,_-d*.141,.67,.04,.036,Ht);for(let v of[-1,1])s.b(c*y+v*.105,1.87,_-d*.149,.07,.96,.026,ss,ce,0,0,v*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,_-d*.29,.12,.18,.15,Kt),s.b(c*y,3.1,_-d*.29,.095,.16,.1,x,ce)}s.b(-14.25,.148,l,8.46,.013,2.51,7481377,Re);for(let d of[-1,1])s.b(-14.25,.158,l+d*1.12,8.46,.013,.052,Ht);for(let d=0;d<14;d++)for(let _ of[-1,1])s.s(-10.51-d*.57,3.18,l+_*1.14,.1,.1,.1,16768674,ce);for(let d of[12,16.5])o(c*d,3.23,l+.87,x,1.22);a()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,gr),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let h of[-4.706,8.7]){s.b(-14.25,1.68,h,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,h,7.99,.06,.095,c>2?Ds:Ci,c>2?ce:0)}for(let h of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(h,1.28,c,.082,2.28,4.78,3564646);let l=h<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(h+l,u,c,.06,.046,4.78,Ci);for(let u=-2;u<=2;u++)s.b(h+l,1.87,c+u*.922,.054,.85,.85,1056547,en),s.b(h+l,3.01,c+u*.94,.068,.048,.87,Ds,ce)}for(let{kind:h,x:c,z:l,w:u,d:g}of Pi)if(h==="booth"){for(let p of[-1,1]){s.b(c,.42,l+p*1.17,u,.51,.81,Kt),s.b(c,.705,l+p*1.17,u,.16,.82,vo),s.b(c,1.03,l+p*1.467,u,.73,.22,vo,0,.085*p),s.b(c,1.4,l+p*1.492,u+.01,.047,.21,Ri);for(let f=-3;f<=3;f++)s.b(c+f*.27,1.05,l+p*1.354,.021,.59,.023,7545887,0,.085*p)}s.c(c,.51,l,.135,.72,.135,Ci),s.b(c,.893,l,u*.85,.089,.97,Ci),s.b(c,.95,l,u*.84,.027,.95,Ri),s.c(c-.38,1.034,l,.143,.16,.143,Ri),s.c(c-.38,1.119,l,.117,.009,.117,rs),s.c(c+.26,1.11,l-.245,.089,.29,.089,vo),s.c(c,2.96,l,.034,.91,.034,Kt),s.s(c,2.555,l,.61,.33,.61,vo),s.c(c,2.49,l,.53,.1,.53,16770739,ce),n(c,2.41,l,1.54,ss,.53)}else if(h==="counter"){s.b(c,.714,l,u-.105,1.14,g-.12,2389624);for(let p of[.276,.38,1.01,1.105])s.b(c,p,l,u-.05,.038,g-.08,Ci);s.b(c,1.25,l,u,.132,g,Ri);for(let p of[-1,1])s.b(c+.17,1.49,l+p*1.27,.33,.36,.34,Ci);s.b(c+.14,1.58,l,.49,.49,.57,An),s.b(c+.39,1.68,l,.02,.123,.45,Ds,ce)}else if(h==="shelf"){s.b(c,1.33,l,u,2.36,g,Kt);for(let p of[.6,1.2,1.8,2.4])s.b(c,p,l+.32,u,.067,.22,Ci);for(let p=0;p<25;p++){let f=.16+r()*.29;s.c(c-3.14+p*.258,1.23+f*.5,l+.31,.121,f,.121,[vo,Ri,4358777,Ht][p%4])}s.label(c,2.13,l+.332,2.8,.49,t.coffee)}else if(h==="jukebox"){s.b(c,.83,l,u,1.37,g,rs),s.c(c,1.52,l,u,g,u,Ht,0,It/2),s.c(c,1.52,l-.422,.94,.03,.94,An,0,It/2),s.ring(c,1.52,l-.452,.84,.84,.29,Ds,ce),s.b(c,1.125,l-.464,.82,.241,.12,ss,ce);for(let p=-3;p<=3;p++)s.b(c+p*.12,.63,l-.45,.035,.57,.049,Ht);n(c,1.51,l-.5,1.68,Ds,.6)}for(let h of[-15.93,-12.58])o(h,3.21,2,Ds,2.62);a(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,gr),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Re);for(let h of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+h*c,8.46,.012,.047,Ht);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+h*.91,.174,.014,.174,Ht,0,0,It/4)}for(let h of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(h,1.782,c,.082,3.28,4.86,rs);let l=h<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(h+l,u,c,.08,.065,4.86,Ht);for(let u=-2;u<=2;u++)s.b(h+l,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(h+l*2.33,2.19,c+u*.92,.11,.59,.15,ss,ce)}for(let{kind:h,x:c,z:l,w:u,d:g}of Pi)if(h==="column"){s.b(c,1.75,l,.63,3.28,.63,7760474,me);for(let p of[.36,3.16])s.b(c,p,l,u,.41,g,rs);for(let p of[.58,.69,2.95,2.83])s.b(c,p,l,.739,.052,.739,Ht);for(let p of[-1,1])s.b(c+p*.316,1.762,l,.035,1.85,.056,ss,ce)}else if(h==="desk"){s.b(c,.705,l,u-.15,1.16,g-.096,rs);for(let p=-2;p<=2;p++)s.b(c+p*.88,.748,l,.747,.72,g-.069,8671287);for(let p of[.255,1.16])s.b(c,p,l,u-.13,.052,g-.028,Ht);s.b(c,1.308,l,u,.152,g,11574136,me),s.s(c-.826,1.43,l-.329,.212,.16,.212,Ht),s.b(c+.79,1.63,l,.724,.46,.1,An,0,-.15),s.b(c+.79,1.45,l,.12,.2,.14,An);for(let p=0;p<5;p++)s.b(c+r()-.62,1.397+p*.007,l+.153,.34,.007,.25,Ri,0,r()*.47)}else if(h==="mail"){s.b(c,1.54,l,u,2.77,g,rs),s.label(c,2.6,l-.288,3.23,.48,t.reception,It);for(let p=-6;p<=6;p++)for(let f=0;f<4;f++)s.b(c+p*.39,1.139+f*.31,l-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+p*.39,1.09+f*.31,l-.301,.22,.105,.05,Ri,0,0,r()*.2),s.b(c+p*.39,1.265+f*.31,l-.305,.103,.042,.023,Ht)}else if(h==="sofa"){s.b(c,.46,l,u,.55,g,2242608),s.b(c,.948,l-.39,u,.74,.32,3165252);for(let p of[-1,1])s.b(c+p*1.63,.76,l,.27,.51,g,3426617);for(let p=-1;p<=1;p++)s.b(c+p,.72,l+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,Ht,0,It/2),s.c(c,2.397,-9.63,1.064,.033,1.064,Ri,0,It/2);for(let p=0;p<12;p++)s.b(c+.46*Math.sin(p*It/6),2.397+.46*Math.cos(p*It/6),-9.603,.036,.09,.02,An,0,0,-p*It/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,An),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,An)}else h==="table"&&(s.b(c,.443,l,u-.42,.57,g-.43,rs),s.b(c,.739,l,u,.132,g,8741195),s.b(c,.826,l,.44,.064,.31,Ri,0,.3));for(let h of[-6.65,-2.96,.73]){s.c(14.24,3.227,h,.075,.39,.075,Ht);for(let[c,l]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,h,l,.129,l,16768938,ce),s.c(14.24,c-.063,h,l+.04,.039,l+.04,Ht);n(14.24,2.653,h,3.19,ss,.64)}a(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,me),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,me),s.b(22.99,4.759,-10.126,9.23,.078,.29,Ht),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.16,1.85,-23.843,2.13,1.15,t.p1);for(let h of[12.26,15.75,19.49,23.17,26.71])s.b(h,.15,-21.22,.072,.018,5.51,12691295),h<23&&s.b(h,.151,-12.36,.072,.017,4.52,12691295);for(let h of[12.5,17.7,24.55]){s.b(h,3.234,-17,.63,.34,13.89,7632505,me);for(let c of[-21.25,-16.88,-12.65])o(h,2.93,c,Bc,2.7)}for(let h of[-20.31,-19.82,-14.54])s.b(18.86,3.011,h,16.52,.127,.14,7946548);for(let{kind:h,x:c,z:l,w:u,d:g,h:p}of Pi)if(h==="pillar"){s.b(c,1.82,l,u,3.62,g,8618108,me),s.b(c,.91,l,u+.044,1.53,g+.044,3158582);for(let f=0;f<4;f++)s.b(c,.42+f*.321,l,u+.058,.128,g+.058,13867828);s.b(c,1.776,l,u+.011,.158,g+.011,3306134);for(let f of[-1,1])s.label(c,2.27,l+f*.482,.718,.42,t.p1,f>0?0:It)}else if(h==="island"){s.b(c,.355,l,u,.44,g,7698297,me);for(let f of[-1,1]){s.b(c,1.55,l+f*1.43,2.54,1.95,2.11,3757650);for(let x of[-1,1]){for(let m=-4;m<=4;m++)s.b(c+x*1.29,1.49,l+f*1.43+m*.189,.213,1.36,.052,5862250);s.c(c+x*.72,2.81,l+f*1.43,.19,.58,.19,An);for(let m=0;m<4;m++)s.c(c+x*.72,2.62+m*.121,l+f*1.43,.332,.054,.332,7440262);s.c(c+x*1.67,1.76,l+f*3.29,.12,3.26,.12,Ci),s.c(c+x*1.67,3.412,l+f*3.29,.117,.153,.117,16734234,ce)}for(let x of[.63,1.19,2.78])s.b(c+1.65*f,x,l,.058,.056,g-.23,Kt),s.b(c,x,l+3.3*f,u-.11,.056,.058,Kt);for(let x=0;x<29;x++)s.b(c+1.65*f,1.68,l-3.212+x*.23,.034,2.22,.034,Kt);for(let x=0;x<15;x++)s.b(c-1.61+x*.23,1.68,l+3.3*f,.036,2.22,.036,Kt);s.label(c,1.751,l+3.35*f,1.43,.764,t.live,f>0?0:It),s.label(c+f*1.716,1.637,l,1.58,.43,t.danger,f*It/2),n(c,3.164,l+f*1.38,3.82,4635391,.54)}}else if(h==="crate"){s.b(c,p/2+.134,l,u,p,g,7163959,me);for(let f of[-1,1])s.b(c,.923,l+f*(g/2-.096),u+.031,p,.119,11239767),s.b(c+f*(u/2-.096),.923,l,.137,p,g+.03,10449228),s.b(c,.921+.669*f,l,u+.041,.113,g+.067,9660747),s.line([c+f*(u/2+.03),.25,l-g/2+.1],[c+f*(u/2+.03),1.563,l+g/2-.1],.113,9597526,0,!0),s.label(c,1.027,l+f*(g/2+.022),u*.47,.32,t.electric,f>0?0:It)}a();for(let h of[-1,1]){s.frame(h*27.5,0,0,-h*It/2,()=>{s.b(0,7.306,-.43,61,14.8,.86,5589061,Ot);for(let c of[.59,3.83,4.14,10.31,14.61])s.b(0,c,.048,59,.151,.222,Kt);for(let c=-5;c<=5;c++){let l=c*4.03;if(c%2===0){s.b(l,1.719,.04,3.53,3.23,.103,An),s.b(l,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(l,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(l,3.43,.27,3.83,.119,.73,Kt)}else{for(let u of[-1,1])s.c(l+u*.91,7.26,.116,.108,14.5,.108,Kt);s.b(l,1.61,.127,1.39,1.657,.21,4412753),s.label(l,1.72,.24,.857,.441,t.live)}for(let u of[5.46,8.47,11.97]){s.b(l,u,.045,2.49,1.687,.203,An),s.b(l,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,en);for(let g of[-.58,.009,.58])s.b(l+g,u,.199,.077,1.52,.072,Kt);s.b(l,u,.201,2.39,.073,.077,Kt),s.b(l,u-.841,.156,2.59,.104,.41,7432544,me)}}for(let c of[-14,-7,1,9,15])s.b(c,3.846,.691,.217,.15,1.49,An),s.b(c,3.756,1.369,.737,.23,.479,Kt),s.b(c,3.616,1.369,.635,.087,.387,h*c>0?ss:Bc,ce),n(26.129*h,3.49,h*c,3.81,h*c>0?16753998:Bc,.69)});for(let c of h===1?[-6,6,14]:[-14,-5,7,13])for(let l of[0,.23])for(let u=0;u<9;u++){let g=p=>[h*(18.43+p*1.02),6.73+l-Math.sin(p*It/9)*1.36,c+p*.246+l];s.line(g(u),g(u+1),.036,An,0,!0)}for(let c=0;c<68;c++){let l=h*(18.8+r()*8.32),u=r()*35-17.42;s.b(l,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,me,0,r()*It)}for(let c of[-1,1]){let l=h===1?c===1?18:-24:c*19;s.label(h*22.81,2.52,l-c*.024,4.3,.79,t[h===1?"yard":"alley"],c===1?It:0)}a()}}var xn=Math.PI,yt=1448219,dt=4276549,Zn=9537657;var vd=15244081,Ch=16774082;function bd(i=!1){let e=i?1024:2048,t=ts(e,e),n=jt(753);i&&t.scale(.5,.5);let r={};function s(o,h,c,l,u,g,p,f,x=!0,m=!1){if(r[o]=[(h+2)/2048,1-(c+u-2)/2048,(l-4)/2048,(u-4)/2048],t.save(),t.translate(h,c),t.fillStyle=f,t.fillRect(0,0,l,u),t.beginPath(),t.rect(0,0,l,u),t.clip(),t.strokeStyle=p,t.shadowColor=p,t.shadowBlur=x?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,l-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=p,m)for(let d=0;d<g.length;d++){t.font="bold 177px sans-serif",t.fillStyle=d===2?"#ffa359":p,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(g[d],l/2,(d+.53)*u/g.length,l*.76)}else t.font=(o==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(g,l/2,u*.542,l*.92),x&&t.fillText(g,l/2,u*.542,l*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let d=0;d<l*u/220;d++)t.fillRect(n()*l,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let a=new ni(t.canvas);return a.anisotropy=i?1:4,{map:a,uv:r}}async function Md(i,e,t,n){let r=jt(72),s=[],a=(f,x,m,d,_,y=.6)=>s.push({x:f,y:x,z:m,size:d,color:_,strength:y}),o=new ut,h=()=>{i.add(o.mesh(e)),o=new ut},c=new ut;c.b(0,-.031,-4,27,.06,85,4540496,nd);let l=c.mesh(e);i.add(l);function u(f,x,m,d){let _=f;for(let y=1;y<=12;y++){let v=y/12,b=[f[0]+v*(x[0]-f[0]),f[1]+v*(x[1]-f[1])-m*v*(1-v)*4,f[2]+v*(x[2]-f[2])];o.line(_,b,d,1381660,0,!0),_=b}}for(let f of[-1,1]){for(let x=-19;x<15;x++)if(o.b(8.46*f,.014,x*2,3.87,.253,1.979,7827818,me),o.b(6.51*f,.036,x*2,.24,.27,1.988,9736330,me),x%4===0){o.b(6.15*f,.006,x*2,.43,.02,.79,yt);for(let m=-4;m<=4;m++)o.b(6.15*f,.022,x*2+m*.08,.42,.016,.034,Zn)}for(let x=0;x<270;x++){let m=(r()**.42*8.5+1)*f,d=r()*54-31,_=Math.abs(m)>6.41?.164:.018;if(x%4===0)o.b(m,_,d,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,me,0,r()*6);else{let y=.026+r()**4*.19;o.r(m,_,d,y*1.8,y,y*1.25,r()>.4?6710886:3682092,me,0,r()*6,r())}}for(let x of[-28,-12,10,19])if(!Ii.some(m=>m.side===f&&Math.abs(x+.75-m.z)<m.size/2+1.5))for(let m=0;m<6;m++){let d=f*(8.45+r()),_=x+1.55*r(),y=.45+r()*.46;o.r(d,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),o.c(d,.19+y,_,.18,.14,.18,1776672)}}for(let[f,x]of[[1,7],[-3,-16],[3,-28]]){o.c(f,.002,x,.95,.022,.95,dt),o.ring(f,.012,x,.86,.86,.089,yt,0,xn/2);for(let m=-3;m<=3;m++)o.b(f+m*.086,.018,x,.03,.01,.54,yt)}h(),await n("Raising the storefronts",55);function g(f,x,m,d,_,y,v){let b=m*3.28+4.6,M=f==="hotel"?9732461:7170661,A=y?3.45:0,C=_&&f==="pharm";if(C){let N=Le+.15+2.8;o.b(0,(b+N)/2,-4.08,x,b-N,8.16,d,Ot)}else v?(o.b(0,(b+4.72)/2,-4.08,x,b-4.72,8.16,d,Ot),f==="shop"&&o.b(0,4.07,-.154,x,1.3,.27,d,Ot)):_?fd(o,t,b,A,d):o.b(0,(b+A)/2,-4.08,x,b-A,8.16,d,Ot);o.b(0,y?3.59:2,.05,x,y?.84:4.01,.21,dt,me);for(let N of[3.97,4.25,b-.68,b-.24,b])_&&N===4.25||(o.b(0,N,.13,x+.05,.18,.53,M,me),o.b(0,N-.135,.22,x+.07,.07,.48,yt));let w=Math.max(2,Math.round(x/2.76)),T=x/w;for(let N=0;N<w;N++){let z=(N+.5)*T-x/2;if(!C&&(!y||Math.abs(z)-T/2>=y/2-.05)){o.b(z-T/2,2,.25,.34,4.08,.58,M,me),o.b(z,1.74,.175,T-.38,2.84,.094,1053981,en);for(let G=-1;G<=1;G++)o.b(z+G*(T-.45)/2,1.72,.239,.065,2.91,.08,Zn);if(o.b(z,2.61,.245,T-.41,.1,.08,dt),f==="garage"||f==="shop"){o.b(z,1.73,.3,T-.31,2.93,.11,4407878);for(let G=0;G<14;G++)o.b(z,.41+G*.198,.37,T-.34,.047,.044,7630967)}else if(r()>.27)for(let G=0;G<3;G++)o.b(z,.73+.61*G,.31+G*.025,T-.1,.22,.072,G===0?7819834:5849908,me,0,0,(r()-.5)*.44)}for(let G=0;G<m;G++){if(_&&G===0&&Math.abs(z)<1.3)continue;let X=5.86+G*3.28,ne=r()<.09;o.b(z,X,.065,1.68,2.41,.17,yt),o.b(z,X,.173,1.39,2.12,.065,ne?11961688:1054500,ne?ce:en);for(let k of[-1,1])o.b(z+.79*k,X,.174,.12,2.27,.19,M,me),o.b(z,X+k*1.173,.21,1.88,.145,.42,M,me);if(o.b(z,X+.11,.23,1.51,.079,.102,dt),o.b(z,X,.23,.055,2.27,.08,dt),r()<.19&&G>0&&!_&&Math.abs(z)>3.3){o.b(z,X-.83,.47,1.02,.59,.69,8617589);for(let k=-2;k<=2;k++)o.b(z,X-.83+k*.084,.821,.89,.027,.015,dt)}}N%2===0&&o.b(z,b+.68,-1.5,1.9,1.26,1.5,dt)}let P=Di-Yt,F=Le+.15;o.b(0,F-.051,P/2,x,.102,P,5263705,me);for(let N of[-6.89,-3.44,0,3.44,6.89])o.b(N,F+.012,P/2,.052,.029,P,Zn);if(o.b(0,F+.008,P-.057,x,.023,.096,14791793),f==="hotel"||f==="theater"){o.b(0,3.56,1.49,x-.58,.88,2.75,5841956);for(let N of[3.08,3.23,3.95,4.08])o.b(0,N,1.59,x-.44,.058,2.74,16749384,ce);o.label(0,3.605,2.88,x*.62,.64,t[f==="hotel"?"laurel":"theater"]);for(let N=0;N<30;N++)o.s((N-14.5)*(x-.64)/30,3.13,2.89,.08,.08,.08,Ch,ce);if(f==="hotel"){for(let N of[7.7,12.79])o.b(0,N,1.25,.3,.17,2.42,dt);o.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let N of[-1,1])o.label(N*.247,10.45,2.27,1.38,6.39,t.hotel,N*xn/2),o.b(N*.23,10.45,3,.054,6.45,.054,16738116,ce);o.b(0,10.45,3,.092,6.41,.052,16729381,ce)}}else{for(let z=0;z<22;z++){let G=(z+.5-11)*x/22,X=z%3===0?10326660:f==="diner"?2114634:3291461;o.b(G,3.534,1.413,x/22,1.115,2.674,X),o.b(G,3.137,2.763,x/22,.316,.147,X)}if(o.b(0,3.67,2.768,x-.41,.793,.105,2106412),_&&f==="pharm")for(let z of[-1,1])o.b(z*5.58,3.66,2.839,.53,.15,.072,7929816,ce),o.b(z*5.58,3.66,2.837,.15,.53,.068,7929816,ce);if(o.label(0,3.656,2.836,Math.min(x-.6,f==="diner"?5.6:7.9),.706,t[f]),f==="diner"){for(let z of[3.21,4.09])o.b(0,z,2.837,x-.28,.049,.061,5373951,ce);o.b(-4.95,7.96,1.53,.28,.95,2.8,yt);for(let z of[-1,1])o.label(-4.95+z*.15,7.96,1.53,2.75,.83,t.cafe,z*xn/2)}}o.c(x/2-.46,b/2,.32,.128,b,.128,yt);for(let N=0;N<5;N++)o.b(x/2-.46,N*3.19+.64,.32,.187,.12,.187,dt)}for(let f of[-1,1]){let x=f>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],m=[6637378,6448235,8411467,7628901,5457992];for(let d=0;d<5;d++){let _=-32+d*14+(f>0?1:6);o.frame(f*10.35,0,_,-f*xn/2,()=>g(x[d],14,[6,4,6,4,6][d],m[d],f===-1&&_===2||f===1&&_===11,Ii.find(y=>y.side===f&&y.z===_)?.size??0,f===-1&&_>=16)),h()}}ud(i,e),a(-13.62,6.19,2,3.4,16759648,.56),a(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let f of[-1,1]){for(let m=-3;m<=3;m++){let d=m*9,_=f*(39+r()*12),y=12+r()*27;o.b(d,y/2,_,9,y,9,4275776,Ot);for(let v=0;v<Math.floor(y/3.5);v++)for(let b=-1;b<=1;b++){let M=r()<.09;o.b(d+b*2.5,v*3.5+1.5,_-4.52*f,1.53,2.25,.12,M?13080418:yt,M?ce:en)}o.b(d,y+.8,_,4,1.6,4,dt),o.c(d-2,y+2,_,.13,6,.13,yt)}let x=f<0?-31.2:22.2;o.frame(0,0,x,f<0?0:xn,()=>{let m=f>0?10.15:10.5;for(let d=-3;d<=3;d++){let _=Math.max(-m,d*3-1.5),y=Math.min(m,d*3+1.5);o.b((_+y)/2,.59,0,y-_-.02,1.18,.65,7762282,me),o.b((_+y)/2,1.15,0,y-_,.18,.76,12558425),o.c(d*3,1.69,0,.09,3.5,.09,yt);for(let v=0;v<12;v++)for(let b of[-1,1]){let M=d*3+b*(v*.25-1.5),A=Math.max(0,-m-M*b),C=Math.min(1.5,m-M*b);A<C&&o.line([M+b*A,1.23+A*2.05/1.5,0],[M+b*C,1.23+C*2.05/1.5,0],.018,dt,0,!0)}}o.b(0,3.28,0,2*m,.054,.054,dt),o.label(0,1.92,.13,3.5,1.1,t.warning);for(let d of[-6,6])o.label(d,.68,.34,2.36,.5,t.danger),o.c(d,3.5,0,.2,.32,.2,16723474,ce),a(d,3.5,x,1.9,16720905)})}h();for(let[f,[x,m]]of Fi.entries()){let d=Math.sign(x),_=x-d*1.02;o.c(x,3.5,m,.22,7,.22,5062711),o.c(x,.62,m,.38,1.3,.38,dt),o.b(x,6.78,m,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(o.c(x+y,6.94,m,.1,.33,.1,yt),f+2<Fi.length){let[v,b]=Fi[f+2];u([x+y,7,m],[v+y,7,b],.9+y*.22,.033)}f%2===0&&(u([x,6.5,m],[-x,6.65,m-7],1.28,.038),u([x,6.58,m],[-x,6.71,m-7],1.54,.018)),o.line([x,5.08,m],[_,5.96,m],.079,dt),o.b(_,5.97,m,.75,.17,.48,dt),o.b(_,5.846,m,.63,.084,.39,f===0||f===5?13627647:Ch,ce),a(_,5.74,m,4.8,f===0||f===5?9293567:16757583,.74),a(_,5.79,m,1.6,16769442,.99),f%2&&(o.b(x,3.3,m,1.55,.42,.12,dt),o.label(x,3.3,m+.063,1.48,.39,t.st),o.b(x,2.26,m,.78,.78,.13,yt),o.label(x,2.26,m+.067,.75,.75,t.stop)),o.b(x,1.3,m,.25,.31,.25,vd)}for(let f of[5.6,7.9,10.2])a(7.6,f,-2.56,5,16722702,.4);a(8,3.1,-3,8,16734742,.41),a(-8.7,3.32,2,7,1697528,.44),h();function p(f){o.b(0,.5,0,2.36-.25,.32,5.5,yt),o.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,f),o.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,f,0,.064),o.b(0,1.33+.41,.06,2.36-.15,.91,1.84,f),o.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,en,-.34),o.b(0,1.33+.46,1.11,.04,.782,.058,yt,0,-.34),o.b(0,1.33+.895,.087,2.36+.025,.136,1.95,f),o.b(0,1.33+.865,1.098,2.36-.12,.063,.224,yt,0,.12);for(let y of[-1,1])o.b(y*1.14,1.071,.02,.068,.094,2.78,Zn),o.b(y*1.191,1.798,-1.25,.041,1.45,.035,dt),o.b(y*1.195,2.41,-1.86,.048,.039,1.629,Zn),o.b(y*1.198,1.28,-1.86,.054,.094,1.627,dt),o.b(y*.987,1.363,1.385,.079,.061,.42,dt);o.b(0,1.33+.44,-.9,2.36-.39,.684,.07,yt,en,.19);for(let y of[-1,1]){o.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,f,0,!0),o.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,en),o.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,f),o.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,Zn),o.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,yt),o.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,dt),o.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,yt),o.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,ce),o.b(y*.26,1.33+.16,1.184,.63,.035,.045,yt,0,0,0,.22),o.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Ch,ce,xn/2),o.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,Zn),o.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,ce);for(let v of[-1,1]){let b=v*1.8399999999999999,M=(2.36/2-.104)*y,A=.494;o.b(M,A*1.8,b,.51,.24,A*2.37,f),o.c(M,A,b,A*2,.39,A*2,1053721,0,0,0,xn/2),o.c(M+.201*y,A,b,A*1.21,.026,A*1.21,dt,0,0,0,xn/2),o.ring(M+.22*y,A,b,A*1.22,A*1.22,.44,Zn,0,0,xn/2);for(let C=0;C<6;C++)o.b(M+.24*y,A+Math.cos(C*xn/3)*A*.34,b+Math.sin(C*xn/3)*A*.34,.035,.054,.054,yt)}}{o.b(0,1.68,-1.85,2.36,1.84,1.76,f),o.b(0,2.58,-1.85,2.36+.04,.09,1.89,Zn);for(let y of[-1,1])o.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*xn/2),o.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,Zn);o.b(0,2.398,.12,1.42,.152,.28,yt);for(let y=-2;y<=2;y++)o.b(y*.28,2.412,.23,.24,.12,.1,13458199)}o.b(0,1.33-.237,2.75+.04,1.23,.456,.12,yt);for(let y=-2;y<=2;y++)o.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,Zn);o.b(0,.47,2.75+.075,2.36+.072,.163,.23,dt),o.b(0,.48,-2.75-.06,2.36+.045,.14,.18,dt),o.label(0,.47,2.75+.196,.45,.174,t.plate),o.label(0,.68,-2.75-.08,.45,.174,t.plate,xn);{for(let y of[-.59,.59])o.b(y,.89,2.75+.25,.067,.86,.109,dt);o.b(0,1.28,2.75+.249,1.24,.067,.073,dt),o.b(0,.66,2.75+.249,1.24,.067,.073,dt)}}for(let{x:f,z:x,w:m,kind:d}of Ni){if(d==="divider"){o.b(f,.28,x,m,.56,.66,9209726,me),o.b(f,.66,x,m,.399,.38,8552310,me);for(let _ of[-1,1]){o.b(f,.687,x+_*.197,m,.26,.04,yt);for(let y=0;y<Math.floor(m/.38);y++)o.b(f-m/2+.21+y*.38,.687,x+_*.226,.169,.287,.021,vd,0,0,0,.49)}}else if(d==="bin"){o.b(f,.72,x,1.61,1.38,3.24,2510923),o.b(f,1.46,x,1.71,.16,3.37,yt);for(let _=-3;_<=3;_++)o.b(f,.76,x+_*.46,1.69,1.27,.057,4088920)}else{let _=d==="truck",y=d==="wreck",v=y?4471605:f>23?6255223:f>18?6567479:f>9?5398620:f>0?5466487:6960176;if(o.frame(f,Math.abs(f)>6.4?.14:0,x,_?0:y?-.056:xn+(Math.abs(f)<6?.065:.016),()=>{_?(p(f>0?14276797:5857362),f>0&&dd(o,t)):Fc(o,v,y,t.plate)}),_&&f>0)for(let b of[-1,1])a(f+b*.89,2.43,x+.79,1.68,16754232,.67);if(_)for(let b of[-1,1])a(f+.88*b,1.11,x+3.01,3.3,16760675,.77),a(f+.88*b,1.11,x+3.03,1.4,16773044,.95)}h()}return await n("Opening the side streets",68),yd(i,e,t,a),{glows:s,floor:l,syncItems:pd(i,e,t)}}function Sd(i,e,t,n=!1){let r=jt(451),s={value:0},a={value:1},o=[],h=[];function c(p,f,x,m,d,_,y,v){(p===2||p===4?h:o).push([f,x,m,d,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,p,r(),r()])}for(let{x:p,y:f,z:x,size:m,color:d,strength:_}of t)c(0,p,f,x,m,m,d,_),_>.72&&c(0,p,f,x,m*1.4,m*.097,d,_*.5);for(let{x:p,z:f,kind:x}of Ni)if(x==="wreck"){for(let m=0;m<(n?48:85);m++){let d=.38+r()*1.42;c(1,p+r()*1.63-.815,1.02,f+1.61+(r()-.5)*1.29,d,d*(1.2+r()),16736263,.88)}for(let m=0;m<(n?18:32);m++)c(2,p+r()-.5,2.02,f+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let m=0;m<(n?44:88);m++)c(3,p+r()*2-1,1,f+1.65,.024,.11,16757290,.98);c(0,p,2,f+2.49,9,9,16731402,.65),c(0,p,1.55,f+2.49,4,4,16736267,.8)}for(let p=0;p<(n?16:28);p++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let p of[h,o]){let f=new ro,x=new qn(1,1);f.index=x.index,f.attributes=x.attributes;let m=new oo(new Float32Array(p.flat()),12,1);f.setAttribute("origin",new Ki(m,3,0)),f.setAttribute("size",new Ki(m,2,3)),f.setAttribute("tint",new Ki(m,4,5)),f.setAttribute("param",new Ki(m,3,9)),f.instanceCount=p.length;let d=new Ut({transparent:!0,depthWrite:!1,blending:p===o?Ss:vi,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
      attribute vec3 origin,param;
      attribute vec2 size;
      attribute vec4 tint;
      varying vec4 colorFx;
      varying vec2 st;
      varying float type,age,seed;
      uniform float t;
      void main(){
        type=param.x;seed=param.y;
        vec3 p=origin;
        vec2 s=size;
        colorFx=tint;st=uv-.5;age=0.;
        if(type>0.5&&type<3.5){
          float speed=(type==2.?.18:type==1.?1.53:.56)*(.71+.41*param.z);
          age=fract(t*speed+seed);
          p.y+=age*(type==1.?1.3+param.z*2.1:type==2.?10.:6.5);
          p.x+=sin(age*5.+seed*8.)*age*.56+age*age*(type==2.?3.2:1.);
          if(type==1.)s*=1.-age*.81;
          if(type==2.)s*=.55+age*1.65;
          colorFx.a*=sin(3.14159*age);
        }
        if(type==4.)p.x+=sin(t*.37+seed*6.)*2.5;
        vec4 mv=viewMatrix*vec4(p,1.);
        mv.xy+=position.xy*s;
        colorFx.a*=smoothstep(.16,1.34,-mv.z)*(1.-smoothstep(16.,51.,-mv.z));
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec4 colorFx;
      varying vec2 st;
      varying float type,age,seed;
      uniform float t;
      uniform sampler2D noiseMap;
      void main(){
        float d=dot(st,st)*4.;
        float s=max(0.,1.-d);
        vec4 c=colorFx;
        if(type==0.)c.a*=pow(s,4.)*.27+exp(-d*26.)*.64+exp(-d*196.)*.56;
        else if(type==3.)c.a*=s;
        else{
          float a=texture2D(noiseMap,st*.56+vec2(seed*3.,-t*(type==1.?.74:.074))).r;
          if(type==1.){
            c.rgb=mix(vec3(1.,.91,.37),vec3(1.,.14,.008),smoothstep(.04,.6,age+d*.21));
            c.a*=s*s*smoothstep(.17,.48,a*s)*.87;
          }else{
            if(type==2.)c.rgb+=vec3(.84,.25,.016)*max(0.,1.-age*4.);
            c.a*=s*s*a;
          }
        }
        gl_FragColor=c;
      }`}),_=new Dt(f,d);_.frustumCulled=!1,_.renderOrder=p===o?4:3,i.add(_)}let l=[];for(let p=0;p<(n?1100:2600);p++){let f=r()*32-16,x=r()*17,m=r()*32-16;l.push(f,x,m,f,x,m)}let u=new Et;u.setAttribute("position",new Qe(l,3));let g=new bs(u,new Ut({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:a},vertexShader:`uniform float t,amount;
    varying float a;
    void main(){
      vec3 p=position;
      p.y=mod(p.y-t*12.,17.)+max(0.,cameraPosition.y-8.);
      p.xz=mod(p.xz-cameraPosition.xz+vec2(16.+t*1.48,16.),32.)-16.+cameraPosition.xz;
      float f=mod(float(gl_VertexID),2.);
      p+=vec3(-.041,.344,0.)*f;
      a=amount*(.14-.12*f)*smoothstep(.1,3.,distance(p,cameraPosition));
      bool shelter = (abs(p.x)>9.96 && abs(p.x)<18.5) || (p.x>=18.5 && p.z<=-10. && p.z>=-24.);
      bool canopy = abs(p.x)>7.5 && abs(p.x)<10.35;
      if((shelter && p.y<7.1)||(canopy && p.y<4.21))a=0.;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return g.frustumCulled=!1,g.renderOrder=7,i.add(g),{clock:s,rain:g,rainOn:a}}var kc=class{constructor(e,t,n){ee(this,"renderer");ee(this,"world",new vs);ee(this,"camera",new Pt(63,1,.045,150));ee(this,"mirrorCam",new Pt);ee(this,"target",new Dn(512,288,{depthBuffer:!0}));ee(this,"material");ee(this,"street");ee(this,"fx");ee(this,"quality",1);ee(this,"w",1);ee(this,"h",1);ee(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new Ec({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Bn.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await Kn("Painting street signs",26);let e=bd(this.compact);await Kn("Creating road textures",37);let t=id(this.compact?256:512);this.material=sd(e.map,t,this.target.texture),this.world.add(rd(t)),await Kn("Building Mercer Street",47),this.street=await Md(this.world,this.material,e.uv,Kn),await Kn("Adding weather",71),this.fx=Sd(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,a,o){let h=this.camera;h.position.set(e,t,n),h.rotation.set(s,-r,a,"YXZ"),h.fov!==o&&(h.fov=o,h.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:a}=this;this.fx.clock.value=a.uniforms.t.value=e,this.fx.rain.visible=t,a.uniforms.wet.value=+t,a.uniforms.reflectOn.value=+(this.quality>0),this.quality>0&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,a.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,a.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var Vc=class{constructor(){ee(this,"ctx");ee(this,"master");ee(this,"bed");ee(this,"drops");ee(this,"buffer");ee(this,"muted",!1);ee(this,"volume",.65)}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let a=e.createOscillator(),o=e.createGain();a.frequency.value=s,o.gain.value=s>90?.013:.036,a.connect(o).connect(this.bed),a.start()}for(let s of[310,2800]){let a=e.createBufferSource(),o=e.createBiquadFilter(),h=e.createGain();a.buffer=n,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=.43,h.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=h),a.connect(o).connect(h).connect(this.bed),a.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",a=0,o=0){let h=this.ctx;if(!h||!this.master||this.muted)return;let c=h.currentTime+a,l=h.createGain(),u=h.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,o)),l.connect(u).connect(this.master),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(r,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let g=h.createBufferSource(),p=h.createBiquadFilter();g.buffer=this.buffer,p.type="bandpass",p.frequency.setValueAtTime(e,c),p.frequency.exponentialRampToValueAtTime(t,c+n),g.connect(p).connect(l),g.start(c,Math.random()),g.stop(c+n+.01)}else{let g=h.createOscillator();g.type=s,g.frequency.setValueAtTime(e,c),g.frequency.exponentialRampToValueAtTime(t,c+n),g.connect(l),g.start(c),g.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,a=Math.hypot(r,s),o=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(a+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,o),this.note(1500,185,.145,.59,"noise",0,o),this.note(454,122,.122,.25,"triangle",.014,o),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,o);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let h=0;h<3;h++)this.note(520*2**(h/3),530*2**(h/3),.26,.136,"sine",h*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,o),this.note(360,114,.38,.2,"noise",.06,o);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,o),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,o);break;case"growl":{let h=.29/(1+a*.055);this.note(253,56,.85,h*2.6,"noise",0,o),this.note(91+Math.random()*46,44,.74,h*.41,"sawtooth",.02,o),this.note(288,59,.61,h*.67,"triangle",.07,o);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[h,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",h*.13);break}}};var Cn=i=>document.getElementById(i),Hc=class{constructor(e,t){ee(this,"keys",new Set);ee(this,"clicks",new Set);ee(this,"touch",Ar);ee(this,"stickX",0);ee(this,"stickY",0);ee(this,"jump",!1);ee(this,"reload",!1);ee(this,"single",!1);ee(this,"melee",!1);ee(this,"duck",!1);ee(this,"aim",!1);ee(this,"locked",!1);ee(this,"firstMotion",!1);ee(this,"hooks");ee(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let a=new Map;function o(_,y){a.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let h=_=>{if(!n()||this.locked)return;let y=a.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,b=_.clientY-y.y;y.moved+=Math.hypot(v,b),y.x=_.clientX,y.y=_.clientY,this.look(v,b,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||o(_,e))}),e.addEventListener("pointermove",h),e.addEventListener("pointerup",_=>{let y=a.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=Cn("stick"),l=c.querySelector("i"),u=-1,g=-1,p=-1,f=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,b=(_.clientX-y.x-y.width*.5)/v,M=(_.clientY-y.y-y.height*.5)/v,A=Math.max(1,Math.hypot(b,M));this.stickX=b/A,this.stickY=M/A,l.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,o(_,c),f(_))},c.onpointermove=f;let x=Cn("fire");x.onpointerdown=_=>{n()&&(g=_.pointerId,o(_,x),this.clicks.add(5),this.single=!0)},x.onpointermove=h;let m=Cn("meleeBtn");m.onpointerdown=_=>{n()&&(p=_.pointerId,o(_,m),this.melee=!0,this.clicks.add(6))},m.onpointermove=h;let d=_=>{_.pointerId===p&&(this.clicks.delete(6),p=-1),a.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,l.style.transform="",u=-1),_.pointerId===g&&(this.clicks.delete(5),g=-1)};m.addEventListener("lostpointercapture",d),window.addEventListener("pointercancel",d),window.addEventListener("pointerup",d),Cn("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,Cn("duckBtn").classList.remove("active")},Cn("reloadBtn").onpointerdown=()=>this.reload=!0,Cn("aimBtn").onpointerdown=()=>Cn("aimBtn").classList.toggle("active",this.aim=!this.aim),Cn("duckBtn").onpointerdown=()=>Cn("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=Zt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,Cn("duckBtn").classList.remove("active"),Cn("aimBtn").classList.remove("active"),Cn("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=ru();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var Gc=class{constructor(e){ee(this,"geometry",new Et);ee(this,"lines");ee(this,"points",new rn(new Float32Array(384),3).setUsage(Ql));ee(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new bs(this.geometry,new or({transparent:!0,depthWrite:!1,blending:Ss})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new D((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new D(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let a=0,o=c=>this.points.setXYZ(a++,c.x,c.y,c.z),h=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let l=r;for(let u=1;u<=13;u++){let g=r.clone().lerp(s,u/13);u!==13&&g.add(new D(h(.09),h(.09),h(.09))),o(l),o(g),l=g}}for(let c=0;c<22;c++)o(s),o(s.clone().add(new D(h(.7),h(.65),h(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ie=i=>document.getElementById(i),St=i=>document.querySelector(i),_n=(i,e)=>{Ie(i).textContent!==e&&(Ie(i).textContent=e)},bo=i=>String(i).padStart(2,"0"),Rh=(i,e,t)=>{Ie(i).title=t,Ie(i).setAttribute("aria-label",t),St("#"+i+" use").setAttribute("href","#"+e)},Wc=St("#view");async function yx(){await Kn("Starting the 3D view",14),Wc.addEventListener("webglcontextlost",$=>{$.preventDefault();let K=document.querySelector("dialog[open]");K&&K.close(),document.exitPointerLock?.(),Bn.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let i=Wc.getContext("webgl2",{alpha:!1,antialias:!hs,powerPreference:hs?"default":"high-performance"});if(!i){Bn.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}od(St("#title"),hs);let e=new kc(Wc,i,hs);await e.prepare(),await Kn("Preparing the infected",78);let t=new Uc(e.world,e.material),n=new Nc(e.material),r=new Gc(e.world),s=new Vc,a=new Vs(!0);for(let[$,K]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let De=a.add($,K);De.yaw=Math.atan2(-.7-$,14.6-K),De.walk=2*De.id}let o=new Vs,h="home",c=()=>h==="play",l=0,u=0,g=0,p=0,f=0,x=0,m=!0,d=St("#dialog"),_=St("#blockMap"),y=-1;function v(){return![0,3,7].includes(zn(o.p))}let b={quality:hs?0:1,sens:100,vol:65,rain:!0,bob:!0,meter:!1,muted:!1},M={...b},A=Ar?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(M,JSON.parse(localStorage.getItem(A)||"{}"))}catch{}il&&(M.quality=0,M.rain=!1);let C=new Hc(Wc,{active:c,game:()=>o,pause:()=>N(),summon:()=>z(),sens:()=>M.sens/100});function w(){M.quality=Number.isFinite(M.quality)?Zt(Math.round(M.quality),0,2):b.quality,e.quality!==M.quality&&(e.quality=M.quality,e.resize()),s.muted=M.muted,s.volume=M.vol/100,s.levels(c(),M.rain,v());let $=M.vol===0||M.muted;Rh("mute",$?"muted":"speaker",$?"Enable sound":"Mute sound");for(let K of["quality","sens","vol"])St("#"+K).value=String(M[K]);for(let K of["rain","bob","meter"])St("#"+K).checked=M[K];Ie("fps").hidden=!M.meter;try{localStorage.setItem(A,JSON.stringify(M))}catch{}m=!0}for(let $ of["quality","sens","vol"]){let K=St("#"+$);K.oninput=()=>{M[$]=Number(K.value),$==="vol"&&(M.muted=!1),w()},$==="vol"&&(K.onchange=()=>{s.start(),w(),s.click()})}for(let $ of["rain","bob","meter"]){let K=St("#"+$);K.onchange=()=>{M[$]=K.checked,w()}}Ie("defaults").onclick=()=>{Object.assign(M,b),w()},Ie("mute").onclick=()=>{s.start(),M.vol?M.muted=!M.muted:(M.vol=65,M.muted=!1),w(),s.click()},Ie("fullscreen").hidden=!document.fullscreenEnabled,Ie("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ie("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let $=!!document.fullscreenElement;Rh("fullscreen",$?"shrink":"expand",$?"Exit full screen":"Full screen")});for(let $ of document.querySelectorAll("[data-panel]"))$.onclick=()=>{Ie("options").hidden=$.dataset.panel!=="options",Ie("controls").hidden=$.dataset.panel!=="controls",d.showModal(),d.scrollTop=0};d.onclick=$=>{if($.target===d){let K=d.getBoundingClientRect();($.clientX<K.left||$.clientX>K.right||$.clientY<K.top||$.clientY>K.bottom)&&d.close()}},Ie("closeDialog").onclick=()=>d.close(),document.addEventListener("click",$=>{$.target.closest("button")&&!c()&&(s.start(),s.levels(!1,M.rain),s.click())});function T(){let $=h==="home",K=c();if(Ie("home").hidden=!$,Ie("intermission").hidden=$||K,Ie("overlay").hidden=K,Ie("hud").hidden=!K,Ie("pauseBtn").hidden=!K,Ie("mapBtn").hidden=!K,Ie("summon").hidden=o.mode!=="field",Ie("damage").style.opacity="0",K||C.release(),!K&&!$){let De=o.mode==="field",Y=o.state==="won",H=o.state==="lost";_n("runName",De?"Field Test":"The Blackout"),_n("endTitle",Y?"Survived":H?"Overrun":"Paused"),_n("results",(De?"":"Wave "+bo(o.wave)+"  /  ")+o.kills+" down  /  "+Math.floor(o.time/60)+":"+bo(Math.floor(o.time%60))),St("#continue span").textContent=Y?"Go endless":H?"Try again":"Resume",Ie("again").hidden=H,St("#again span").textContent=De?"Reset test":"Restart run"}s.levels(K,M.rain,v()),l=performance.now(),u=0,m=!0,document.activeElement?.blur()}function P($=!1){o=new Vs($),r.ttl=0,F()}function F(){h="play",s.start(),T(),s.click(),C.capture()}function N(){c()&&(h="paused",T())}function z(){c()&&o.mode==="field"&&o.summon()}let G=!1;function X(){_.open&&(_.close(),G&&h==="paused"&&!document.hidden&&F())}function ne(){if(d.open||_.open||!Ie("boot").hidden)return;G=c(),G&&N();let $=h==="home"?0:zn(o.p),K=o.mode==="field"&&h==="paused",De=K?he=>{o.relocate(he)&&(G=!0,r.ttl=0,X())}:void 0,Y=St("#floorPlan"),H=h==="home"?tn[0]:o.p,de=h==="home"?"search":o.task;lu(Y,H,$,De,de),Ie("routeCaption").hidden=de==="search",St("#routeCaption b").textContent=de==="open"?"Truck 04 open":"Truck 04 \xB7 rear",Y.style.cursor=K?"pointer":"default";let Ne=Ie("destinations");Ne.replaceChildren(),tn.forEach(({name:he,color:Ze},xt)=>{let I=document.createElement(K?"button":"div"),it=document.createElement("b");it.textContent=String(xt+1),it.style.backgroundColor=Ze,I.classList.toggle("here",xt===$),I.append(it,document.createTextNode(he)),De&&(I.setAttribute("aria-label","Travel to "+he),I.onclick=()=>De(xt)),Ne.append(I)}),_n("where",h==="home"?"Start on Mercer Street":Co(o.p)??tn[$].name),Ie("drills").hidden=!K,Ie("truckTest").hidden=de!=="carrying",Ie("truckTest").onclick=()=>{!K||!o.truckTest()||(G=!0,r.ttl=0,X())},Ie("mapHelp").hidden=K,Ie("practice").onclick=()=>{!K||!o.practice()||(G=!0,r.ttl=0,X())},_n("mapHelp",K?"Choose a location to travel and reset targets.":h==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),St("#mapReturn span").textContent=G?"Resume":"Back",_.showModal(),_.scrollTop=0}Ie("mapReturn").onclick=X,_.oncancel=$=>{$.preventDefault(),X()},Ie("mapBtn").onclick=Ie("mapLink").onclick=ne,window.addEventListener("keydown",$=>{$.code!=="KeyM"||$.repeat||$.metaKey||$.altKey||$.ctrlKey||($.preventDefault(),_.open?X():ne())}),Ie("pauseBtn").onclick=N,Ie("start").onclick=()=>P(),Ie("field").onclick=()=>P(!0),Ie("summon").onclick=z,Ie("again").onclick=()=>P(o.mode==="field"),Ie("continue").onclick=()=>{if(o.state==="lost")return P();o.state==="won"&&(o.endless=!0,o.nextWave()),F()},Ie("mainMenu").onclick=()=>{h="home",r.ttl=0,T()};let k=St("#direction").getContext("2d"),le="";function xe(){let $=o,K=$.p,De=$.mode==="field";_n("wave",De?"Field test":"Wave "+bo($.wave)),_n("left",$.remaining+" infected"),zn(K)!==y&&(y=zn(K),s.levels(!0,M.rain,v())),_n("area",Co(K)??tn[y].name),_n("capacity","/ "+$.capacity),Ie("job").hidden=$.task==="search";let Y=$.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";St("#job span").textContent!==Y&&(St("#job span").textContent=Y),Ie("job").classList.toggle("done",$.task==="open");let H=$.climbTarget(),de=$.standing(),Ne=Ie("actionCue"),he="",Ze=C.touch?"Tap":"Space";K.climb?.ride?he=K.climb.ride.up?"Going up":"Going down":K.climb?he="Climbing":H?.ride?he=(C.touch?"Ladder":Ze+" / Ladder")+(H.ride.up?" up":" down"):H?he=(C.touch?"\u2191":"Space")+"  /  Climb "+H.surface.label:$.notice>0?he=$.objective:$.atTruck&&$.task==="search"?he="Locked \xB7 Dispatch key required":$.task==="search"&&K.y>=Le&&$n(K)?.side===-1?he="Collect the key":De&&de&&!Co(K)&&(he=de.label),Ne.hidden=!he||!!K.reload||!!K.swing,he&&St("#actionCue span").textContent!==he&&(St("#actionCue span").textContent=he);let xt=H?.ride?H.ride.up?"Ladder up":"Ladder down":H?"Climb":"Jump";le!==xt&&(le=xt,Rh("jumpBtn",H?.ride?"ladder":H?"climb":"jump",xt),Ie("jumpBtn").classList.toggle("available",!!H),Ie("jumpBtn").classList.toggle("down",H?.ride?.up===!1));let I=H?.ride||K.climb?.ride?"ladder":H||K.climb||!$.notice&&!$.atTruck&&!$n(K)?"climb":"serviceKey",it=St("#actionCue use");it.getAttribute("href")!=="#"+I&&it.setAttribute("href","#"+I),Ie("meleeBtn").classList.toggle("striking",K.swing>.15),Ie("meleeBtn").classList.toggle("contact",K.impact>0),_n("hp",String(K.hp)),_n("charge",bo(K.charge)),St("#health div").style.width=K.hp+"%",St("#health div").style.background=K.hp<=40?"var(--ember)":"var(--paper)",Ie("charge").style.color=K.charge<6?"var(--ember)":"var(--paper)",Ie("damage").style.opacity=String(Math.max(K.hurt*1.74,K.hp<=20?.28:0)),Ie("reticle").style.opacity=String(1-K.aim),Ie("reticle").style.transform="translate(-50%,-50%) scale("+(1+K.kick*.6+.17*K.moving)+")",Ie("hitmark").style.opacity=String(K.hit*9),Ie("hitmark").style.color=K.impact>0?"#ffbd75":K.critical?"#ff7034":"white",Ie("loadingCell").hidden=K.reload===0||!!K.swing||!!K.climb,St("#loadingCell i").style.width=(1-K.reload/Ur)*100+"%",_n("callout",$.delay>0?($.wave===1?"Survive "+cl+" waves":"Wave "+bo($.wave-1)+" clear")+"  \xB7  "+Math.ceil($.delay):"");let Be="";$.time<7&&(C.touch?Be=$.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":C.locked?Be=De?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Be="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause"),Ie("help").hidden=!Be,_n("help",Be),k.clearRect(0,0,360,360);for(let Fe of $.mobs)if(Fe.hp>0){let be=Fe.x-K.x,lt=Fe.z-K.z,ye=Math.hypot(be,lt),Ge=Math.atan2(be,-lt)-K.yaw;if(Math.cos(Ge)>.76&&ye>2)continue;k.save(),k.translate(180,180),k.rotate(Ge),k.fillStyle=ye<3?"#ff4917":ye<9?"#ff8242":"#f4e7c8",k.globalAlpha=Zt(1.1-ye*.035,.42,.97),k.beginPath(),k.moveTo(0,-169),k.lineTo(-10,-150),k.lineTo(0,-155),k.lineTo(10,-150),k.closePath(),k.shadowColor="black",k.shadowBlur=5,k.fill(),k.restore()}}function Te($){let K=e.material.uniforms,De=e.w/e.h;if(e.street.syncItems(h==="home"?a:o),h==="home"){let Y=De<1?.216-De*.45:-.06;e.view(-.7,1.26,14.6,Y+.008*Math.sin(g*.23),De<1?.134:.078,0,De<1?72:60);for(let H of a.mobs)H.walk=H.id*2+Math.sin(g*1.84+H.id)*.24;t.update(a.mobs,g+1.5),K.flash.value=0,r.update(0),e.draw(g+.43,M.rain)}else{let Y=o,H=Y.p,de=M.bob?H.moving*(1-H.aim):0;t.update(Y.mobs,Y.time);let Ne=(De<1?77:65)-H.aim*20;e.view(H.x,H.y+H.eye+qt(H.x)+Math.sin(2*H.bob)*.021*de-(M.bob?H.land*.052:0),H.z,H.yaw,H.pitch,.008*de*Math.cos(H.bob)+(M.bob?H.impact*.096:0),Ne),K.pulse.value.set(H.x+Math.sin(H.yaw),H.y+H.eye+qt(H.x)-.1,H.z-Math.cos(H.yaw)),K.flash.value=H.flash/.075,r.update($);for(let he of Y.effects)s.play(he,Y),["hit","kill","impact"].includes(he.kind)&&r.fire(he,e.camera,H.aim);Y.effects.length=0,e.draw(Y.time,M.rain),n.draw(e.renderer,Y,De),c()&&xe()}}function qe($){if(Bn.stopped()||(requestAnimationFrame(qe),document.hidden)||!c()&&!m&&(h!=="home"||d.open||_.open||$-p<1e3/(hs?15:24)))return;let K=Zt(($-l)/1e3,0,.12);if(l=$,p=$,m=!1,c()){for(u+=K;u>=Dr;)o.tick(C.read(Dr)),u-=Dr;o.state!=="running"&&(h="end",T())}else h==="home"&&(g+=K);Te(K),x++,$-f>700&&(_n("fps",Math.round(x*1e3/($-f))+" FPS"),x=0,f=$)}if(window.addEventListener("resize",()=>{e.resize(),m=!0}),w(),T(),await Kn("Lighting Mercer Street",92),Te(0),i.isContextLost())throw new Error("Lost graphics context at startup");Bn.ready(),f=l=performance.now(),requestAnimationFrame(qe)}yx().catch(i=>{console.error(i),Bn.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
