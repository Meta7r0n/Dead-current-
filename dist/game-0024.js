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
"use strict";(()=>{var dd=Object.defineProperty;var pd=(i,e,t)=>e in i?dd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ee=(i,e,t)=>pd(i,typeof e!="symbol"?e+"":e,t);var lt={west:-27.5,east:27.5,north:-31,south:22},k={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},Vt=(k.north+k.south)/2,Ht=({x:i,z:e})=>i>=k.start&&i<k.end&&e>k.north&&e<k.south,Es=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],yh={x:Es[2].x,z:Es[2].z+.55,y:Es[2].h+.03},Mi=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],sn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5"},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98"},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff"},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Pn({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var es=[];function kt(i,e,t,n,r="brick",s=4.18){es.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}kt(-27.5,-10,-31,-19,"brick",10);kt(-27.5,-10,19,22,"brick",10);kt(10,27.5,-31,-24,"concrete",9);kt(10,27.5,18,22,"brick",9);for(let i of Mi){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,a=Math.max(i.z-7,n?-19:-24),o=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){kt(10,18.5,a,k.storeNorth,"shop"),kt(k.back,18.5,k.storeNorth,e,"rear");for(let[h,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])kt(h,c,k.storeSouth,e,"partition");kt(10,18.5,t,k.north,"partition"),kt(10,18.5,k.south,o,"shop"),kt(k.end,18.5,k.north,k.south,"rear",4.06)}else if(["auto","rialto"].includes(i.id))kt(r,s,a,e,"partition"),kt(r,s,t,o,"partition");else for(let h of[!0,!1]){if(!h&&i.id==="garage")continue;let c=n===h?s-.34:r;kt(c,c+.34,a,e,h?"shop":"rear"),kt(c,c+.34,t,o,h?"shop":"rear")}}kt(-18.5,-10,-5.04,-4.75,"partition");kt(-18.5,-10,8.75,9.05,"partition");kt(10,18.5,-10.16,-9.8,"partition");kt(10,18.5,3.75,4.08,"partition");var Si=[...Es,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},{kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.83},{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],vh=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],Yt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));var De=4.06,Th=3.28,Gt=7.51,Ti=10.35,md=9.14,wi=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],Is={x:-14.22,z:2,y:De},ln={x:4.35,z:-1.68};function Hn(i){if(i.x>Ti-.23&&i.x<=k.back&&i.z>=k.stockNorth&&(i.z<=k.north||i.z<=k.south&&i.x>=k.end))return wi[1];if(-i.x>Ti-.23&&-i.x<16.12&&Math.abs(i.z-wi[0].z)<4.14)return wi[0]}function fr(i,e,t,n,r,s,a){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:a}}var dr=[-1,1].map(i=>fr(i*(Gt+Ti)/2,-4.5,Ti-Gt,53,De,"awning","Awning")),Nc=[fr(-13.1,2,6,8.2,De,"office",wi[0].name),fr((10.1+k.back)/2,(k.stockNorth+k.south)/2,k.back-10.1,k.south-k.stockNorth,De,"office",wi[1].name)],Fc=[{x:(10+k.back)/2,z:(k.stockNorth+k.north)/2,w:k.back-10,d:k.north-k.stockNorth,h:De},{x:(k.end+k.back)/2,z:Vt,w:k.back-k.end,d:k.south-k.north,h:De}],bh=(k.end-k.start)/k.steps,mo=Array.from({length:k.steps},(i,e)=>({x:k.start+(e+.5)*bh,z:Vt,w:bh,d:k.south-k.north,h:De*(e+1)/k.steps})),pr=i=>Math.max(0,Math.min(De,(i-k.start)*De/(k.end-k.start))),gd=fr((k.start+k.end)/2,Vt,k.end-k.start,k.south-k.north,De,"stairs","Pharmacy stairs");function Eh(i){return{...gd,h:pr(i)}}var mr=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>fr(i.side*(Gt+Ti)/2,i.z,Ti-Gt,5.88,De+(t+1)*Th,"escape",i.name+" \xB7 L"+(t+2)))})),Ah=[...dr,...Nc,...mr.flatMap(i=>i.floors)],ts=mr.flatMap(i=>{let e=dr.find(t=>t.x*i.side>0);return i.floors.map((t,n)=>{let r=n%2===0?-1:1,s=i.side*md,a=i.z+r*1.86,o=n===0?e:i.floors[n-1],h={x:s,z:a,w:1.26,d:1.34,h:t.h},c=a+r*.55,l=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:a,plane:c,approach:l,low:o,high:t,side:i.side,hole:h}})}),As=new Map([[Nc[1],Fc]]);for(let i of ts){let{high:e,hole:t}=i,n=e.x-e.w/2,r=e.x+e.w/2,s=e.z-e.d/2,a=e.z+e.d/2,o=t.x-t.w/2,h=t.x+t.w/2,c=t.z-t.d/2,l=t.z+t.d/2,u=(f,g,d,x)=>({x:(f+g)/2,z:(d+x)/2,w:g-f,d:x-d,h:e.h});As.set(e,[u(n,r,s,c),u(n,r,l,a),u(n,o,c,l),u(h,r,c,l)])}var Ch=(i,e,t)=>Math.abs(i.x-e.x)<e.w/2+t-1e-6&&Math.abs(i.z-e.z)<e.d/2+t-1e-6;function Cs(i,e,t=i.y){if(Ht(i)||t<De-1e-5||Math.abs(i.x)<Gt-e)return;let n;for(let r of Ah)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!As.has(r)||As.get(r).some(s=>Ch(i,s,e)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function Mh(i){let e=i.x<0?-1:1;return mr.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function go(i){if(Ht(i))return"Pharmacy stairs";if(i.y<De&&i.x>10&&i.x<=k.back&&i.z>k.storeNorth&&i.z<k.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=De-.001)return Hn(i)?.name??Cs(i,.32)?.label}function Rh(i,e){return{x:i.x,z:i.approach,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function Oc(i,e){if(!i.grounded||i.climb||i.y<De-.001)return null;for(let t of ts){let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=(i.z-t.tower.z)*t.dir;if(!(-Math.cos(e)*t.dir<.56||Math.abs(i.x-t.x)>.64||r<.28||r>2.13))return Rh(t,n)}return null}var Dc=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function Ih(i){let e=i.climb,{ladder:t}=e.ride,n=e.progress,r=Dc(n/.2),s=Dc((n-.8)/.2);i.x=e.from.x+(t.x-e.from.x)*r,i.z=e.from.z+(t.z-e.from.z)*r+(e.z-t.z)*s;let a=Dc((n-.21)/.58);i.y=e.from.y+(e.surface.h-e.from.y)*a+.045*Math.sin(Math.PI*n)}function Ph(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=De||i.y<2.25)return null;let a=Gt-.32-Math.abs(i.x);if(a<-.03||a>n*e*r/s)return null;let o=i.z+Math.max(0,a+.27)*t/(e*r);return o<lt.north+.34||o>lt.south-.34?null:{x:r*(Gt+.52),z:o,surface:dr[r===1?1:0]}}var Rs=[],Bc=[];function cn(i,e,t,n,r,s=3.75,a=30){Rs.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:a,bottom:s})}for(let{side:i,z:e}of wi){if(cn(i,10,10.45,-31,e-1.28,3.75,De+2.8),cn(i,10,10.45,e+1.28,22,3.75,De+2.8),cn(i,10,18.5,-31,22,De+2.8),i===1){cn(1,10.38,18.5,-31,k.stockNorth),cn(1,10.38,18.5,k.south,22),cn(1,k.back,18.5,k.stockNorth,k.south),cn(1,10.38,k.end,k.rail,k.north,De,De+1.16),cn(1,10.38,k.front,k.north,k.south),cn(1,k.front,k.back,k.stockNorth,k.stockNorth+.76,De,De+2.46);continue}cn(i,10.38,18.5,-31,e-3.96),cn(i,10.38,18.5,e+3.96,22),cn(i,15.87,18.5,e-3.96,e+3.96),cn(i,14.76,15.9,e-2.31,e+2.31,De,De+1.05);for(let t of[-1,1])cn(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,De,De+2.53)}for(let i of Ah)for(let e of As.get(i)??[i])Bc.push({...e,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of ts){Rs.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let e of[-1,1])Rs.push({x:i.x+e*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var fo=[...Rs,...Bc];function Lh(i){if(i.climb?.ride)return 32;if(Ht(i))return De+2.72;if(i.y<De-.001)return 1/0;if(Hn(i))return De+2.72;for(let e of Bc)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function Dh(i,e,t,n){let r=i.x,s=i.z,a=Cs(i,n),o=a?.host.kind==="escape"&&i.y-a.h<.95?a:void 0,h=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,o&&Math.abs(i.x)<Gt+n&&(i.x=Math.sign(r)*(Gt+n)),fo.some(h)&&(i.x=r),i.z=Math.max(lt.north+n,Math.min(lt.south-n,i.z+t)),o&&Math.abs(i.z-o.z)>o.d/2-n&&(i.z=o.z+Math.sign(i.z-o.z)*(o.d/2-n)),fo.some(h)&&(i.z=s)}function Sh(i,e){return{x:i.x,z:i.approach,board:Rh(i,e),fromY:e?i.low.h:i.high.h}}function zc(i,e){let n=e.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function xd(i,e,t){let{x:n,z:r,roof:s}=zc(e,t),a=i.grounded&&t.find(o=>i.x*e.x>0&&Math.abs(o.h-i.y)<.02&&Ch(i,o,.27));if(a){let o=Math.sign(a.x);return{x:a.x+o*.51,z:a.z,fromY:a.h,board:{x:o*(Gt+.52),z:a.z,surface:dr[o>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function _d(i,e){let t=Hn(i),n=Hn(e),r=t??n;if(!r||t===n)return e;let s=!!t,a=r.side;return Math.abs(i.z-r.z)>.58?{x:a*(s?11.48:8.85),z:r.z}:{x:a*(s?8.85:11.48),z:r.z}}var Uh={x:k.start+1,z:Vt},Uc={x:(k.end+k.back)/2,z:Vt},po={x:Uc.x,z:11.7},wh=i=>i.x>=k.end&&i.z>k.rail-.42,kc=i=>Hn(i)===wi[1]||Ht(i)?Uh:null;function yd(i,e){return wh(i)&&e.x<k.end+.34||wh(e)&&i.x<k.end+.34?po:e}function uo(i,e){let t=_d(i,e);if(Hn(i)===wi[1])return yd(i,t);if(Hn(i))return t;let n=Math.sign(i.x)*8.03;return Math.abs(t.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:t.z}:t}function Nh(i,e,t){let n=e.climb??e,r=e.climb?.surface.h??e.y,s=r>=De-.001?Cs({x:n.x,z:n.z,y:r},.32):void 0,a=i.y>=De-.001?Cs(i,.27):void 0,o=Ht(n);if(Ht(i))return o?n:s&&s.x>0?Uc:{x:9.42,z:Vt};if(!a)return s?kc(n)??xd(i,n,t):null;if(a===Nc[1]&&(!s||s.x<0))return i.x<k.end+.34&&i.z<k.rail?po:i.z<k.north+.46?Uc:o?n:Uh;if(a===dr[1]&&o)return uo(i,po);let h=Mh(i),c=Math.round((a.h-De)/Th),l=s&&s.x*i.x>0,u=l&&s.host.kind==="escape"?Mh(s):null;if(c>0&&(!l||u!==h||s.h<a.h))return Sh(ts.find(f=>f.tower===h&&f.index===c),!1);if(!l)return uo(i,{x:Math.sign(i.x)*6.26,z:5.35});if(u&&s.h>a.h){let f=Sh(ts.find(g=>g.tower===u&&g.index===c+1),!0);return c?f:uo(i,f)}return c?n:uo(i,n)}var Ln=window.dcStartup,gr=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",Vc=new URLSearchParams(location.search).get("low")==="1",ns=gr||Vc;async function Gn(i,e){if(Ln.stopped())throw new Error("Startup interrupted");if(Ln.status(i,e),await new Promise(t=>setTimeout(t,20)),Ln.stopped())throw new Error("Startup interrupted")}var Wt=(i,e,t)=>Math.max(e,Math.min(t,i)),Ai=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.9,z:-13.81,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Ci=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],Wn=[...Ai,...Ci.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...es.map(i=>({...i,kind:"wall"})),...Si];function ri(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var vd={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},oi=Wn.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function a(o,h,c,l){return{host:i,x:e,z:t+(o+h)*.5,w:n,d:h-o,h:c,label:l}}return s==="car"?[a(-r/2,-.87,.925,"Hood"),a(-.87,1.14,1.51,"Car roof"),a(1.14,r/2,.978,"Trunk")]:s==="truck"?[a(-r/2,-.89,2.63,"Van roof"),a(-.89,1.23,2.31,"Cab roof"),a(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:vd[s]??""}]}),bd=oi.filter(i=>i.label),Ei=1e-6;function _o(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,a=(n.x+n.w/2+r-i.x)*e,o=(n.z-n.d/2-r-i.z)*t,h=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,a),Math.min(o,h));return c<=Math.min(Math.max(s,a),Math.max(o,h))?c:1/0}function Tn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if(n>=De){for(let a of Rs)if(a.bottom<=n+1.42&&a.h>n&&_o(i,r,s,a,t)<=1)return!1;return!0}for(let a of n>0?oi:Wn)if(a.h>n&&_o(i,r,s,a,t)<=1)return!1;return!0}function xr(i,e,t=1/0){if(Ht(i))return Eh(i.x);if(t>=De&&Number.isFinite(t)){let r=Cs({...i,y:t},e);if(r)return r}let n;for(let r of bd)r.h<=t+Ei&&r.h>(n?.h??0)&&ri(i.x,i.z,e-Ei,r)&&(n=r);return n}function yo(i,e){return!i.label||i.h>e+Ei}function _r(i,e,t,n){let r=Ht(i);if(r?(i.x+=e,i.z=Wt(i.z+t,k.north+n,k.south-n)):i.y>=De?Dh(i,e,t,n):Md(i,e,t,n),r||Ht(i)){let s=pr(i.x);(i.grounded||i.y<=s)&&(i.y=s,i.vy=0,i.grounded=!0)}}function Md(i,e,t,n){let{north:r,south:s,east:a,west:o}=lt;i.x=Wt(i.x+e,o+n,a-n),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>Gt-n&&(i.x=Math.sign(i.x)*(Gt-n));for(let h of oi)yo(h,i.y)&&ri(i.x,i.z,n-Ei,h)&&(i.x=h.x+(i.x>h.x?1:-1)*(h.w/2+n));i.z=Wt(i.z+t,r+n,s-n);for(let h of oi)yo(h,i.y)&&ri(i.x,i.z,n-Ei,h)&&(i.z=h.z+(i.z>h.z?1:-1)*(h.d/2+n))}function yr(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=De||Ht(i))return null;let a=Ph(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let o=Math.hypot(e,t);if(o<.001)return null;e/=o,t/=o;let h=1/(e||1e-9),c=1/(t||1e-9),l,u=r;for(let m of oi){if(!yo(m,i.y))continue;let p=_o(i,h,c,m,n-Ei);p<u&&(l=m,u=p)}if(!l?.label||l.h-i.y>s+Ei)return null;let f=l,g=(m,p,_)=>m+Wt(_-m,-Math.max(0,p/2-n-.055),Math.max(0,p/2-n-.055)),d=g(f.x,f.w,i.x+e*(u+n+.39)),x=g(f.z,f.d,i.z+t*(u+n+.39));if((d-i.x)*e+(x-i.z)*t<.48*Math.hypot(d-i.x,x-i.z)||d<lt.west+n||d>lt.east-n||x<lt.north+n||x>lt.south-n)return null;for(let m of oi)if(!(m===f||!yo(m,i.y))&&_o(i,1/(d-i.x||1e-9),1/(x-i.z||1e-9),m,n-Ei)<=1)return null;return{x:d,z:x,surface:f}}function vo(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var xo=i=>{let e=Wt(i,0,1);return e*e*(3-2*e)};function Hc(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.leap){let r=xo(n);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*xo(n/.79)+.34*Math.sin(n*Math.PI)}else if(t.ride)Ih(i);else{let r=xo((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*xo(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function Fh(i){let e=Lh(i);if(e!==1/0)return e+Yt(i.x);if(i.x>9.5&&i.x<10.58&&(i.z>=k.storeNorth&&i.z<=k.storeSouth||i.z>=k.north&&i.z<=k.south))return 2.6;let t=Pn(i);return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function Oh(i,e){return Math.max(.89,Math.min(e,Fh(i)-Yt(i.x)-i.y))}function bo(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=xr(i,t,n)?.h??0,a=Math.max(s,Fh(i)-1.58);i.y>a&&i.vy>0&&(i.y=Math.max(n,a),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var Mr=1/90,Bh=24,Sr=1.35,qc=3;function Zt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var vr=.51,br=.153,Hh=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Mo(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&Pn(i)===6?.16:0))}var Xn=(lt.east-lt.west)*2-1,Wc=(lt.south-lt.north)*2-1,Ps=Xn*Wc,Gh=lt.west+.5,Wh=lt.north+.5,Ri=Array.from({length:Ps},(i,e)=>({x:e%Xn*.5+Gh,z:Math.floor(e/Xn)*.5+Wh})),So=Ri.map(i=>!Wn.some(e=>ri(i.x,i.z,.31,e))),Xh=new Int16Array(Ps*4).fill(-1);for(let i=0;i<Ps;i++)if(So[i]){let e=i*4;for(let t of[i-1,i+1,i-Xn,i+Xn])So[t]&&Math.abs(Ri[t].x-Ri[i].x)<=.5&&Tn(Ri[i],Ri[t],.27)&&(Xh[e++]=t)}function Gc(i){let e=Wt(Math.round((i.x-Gh)*2),0,Xn-1),t=Wt(Math.round((i.z-Wh)*2),0,Wc-1);if(So[e+t*Xn])return e+t*Xn;let n=Wn.some(a=>ri(i.x,i.z,0,a)),r=1/0,s=-1;for(let a=Math.max(0,t-5);a<=Math.min(Wc-1,t+5);a++)for(let o=Math.max(0,e-5);o<=Math.min(Xn-1,e+5);o++){let h=a*Xn+o;if(!So[h])continue;let c=Ri[h],l=(i.x-c.x)**2+(i.z-c.z)**2;if(l<r){let u=l+(n||Tn(i,c,0)?0:12);u<r&&(r=u,s=h)}}if(s<0)throw new Error("Position outside walkable map");return s}var Xc=class{constructor(){ee(this,"next",new Int16Array(Ps));ee(this,"queue",new Int16Array(Ps));ee(this,"cost",new Int16Array(Ps));ee(this,"from",-1);ee(this,"lastX",1/0);ee(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z)return;this.lastX=e.x,this.lastZ=e.z;let t=Gc(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let a=s*4;a<s*4+4;a++){let o=Xh[a];if(o===-1)break;this.next[o]===-1&&(this.next[o]=s,this.cost[o]=this.cost[s]+1,this.queue[n++]=o)}}}distance(e,t){return this.update(t),this.cost[Gc(e)]*.5}target(e,t){if(Tn(e,t,.27))return t;this.update(t);let n=Gc(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!Tn(e,Ri[s],.26999))break;n=s}return Ri[n]}};function zh(i,e,t,n,r,s){let a=(s.x-s.w/2-i.x)/(t||1e-9),o=(s.x+s.w/2-i.x)/(t||1e-9),h=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),l=((s.bottom===void 0?0:s.bottom+Yt(s.x))-e)/(n||1e-9),u=(s.h+Yt(s.x)-e)/(n||1e-9),f=Math.max(.01,Math.min(a,o),Math.min(h,c),Math.min(l,u));return f<=Math.min(Math.max(a,o),Math.max(h,c),Math.max(l,u))?f:1/0}var kh=oi.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),Vh=[...oi,...fo,...mo],Ls=class{constructor(e=!1){ee(this,"task","search");ee(this,"notice",0);ee(this,"holdRail",0);ee(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:Bh,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});ee(this,"mobs",[]);ee(this,"flow",new Xc);ee(this,"rand",Zt(606));ee(this,"time",0);ee(this,"kills",0);ee(this,"wave",1);ee(this,"pending",5);ee(this,"delay",2.8);ee(this,"spawnIn",0);ee(this,"serial",0);ee(this,"stepAt",2);ee(this,"endless",!1);ee(this,"mode","survival");ee(this,"state","running");ee(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:Bh}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let e=this.p;return e.y<.7&&e.z<ln.z&&Math.abs(e.x-ln.x)<1.54&&ln.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-Is.y)<.08&&Math.hypot(t.x-Is.x,t.z-Is.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:ln.x-1.16,z:ln.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t){let n={x:e,z:t,y:0,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(n),n}spawn(){let e=this.p,t=vh.filter(l=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(l.x)<10).filter(l=>Math.hypot(l.x-e.x,l.z-e.z)>10&&!this.mobs.some(u=>Math.hypot(u.x-l.x,u.z-l.z)<.8));if(!t.length)return!1;let n=e.y>=De||e.climb?.ride?kc(e)??zc(e,kh):e,r=t.map(l=>({o:l,d:this.flow.distance(l,n)})).filter(l=>l.d>0).sort((l,u)=>l.d-u.d);if(!r.length)return!1;let s=r.filter(l=>l.d<Math.max(33,r[0].d+9)).map(l=>l.o),a=s.filter(l=>(l.x-e.x)*Math.sin(e.yaw)-(l.z-e.z)*Math.cos(e.yaw)>6),o=a.length&&(this.serial<3||this.rand()<.56)?a:s,h=o[Math.floor(this.rand()*o.length)],c=this.add(h.x,h.z);return this.effect("growl",c),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=De||Ht(e)||e.climb?.ride){this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(!Ht({x:n,z:r})&&Math.abs(n)<lt.east-.4&&r>-30.5&&r<21.5&&Tn(e,{x:n,z:r},.37,e.y)&&!Wn.some(s=>ri(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!sn[e])return!1;this.holdRail=0,this.notice=0;let{x:t,z:n,yaw:r}=sn[e].arrival??sn[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:sn[e].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+Yt(e.x),a=60,o,h=!1;for(let l of Vh)a=Math.min(a,zh(e,s,t,r,n,l));for(let l of this.mobs)if(l.hp>0){let u=Mo(l);for(let[f,g,d]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let x=g*l.scale/(d*u),m=l.x-e.x,p=(f*u+l.y+Yt(l.x)-s)*x,_=l.z-e.z,y=t*t+r*r*x*x+n*n,v=m*t+p*r*x+_*n,w=v*v-y*(m*m+p*p+_*_-(g*l.scale)**2);if(w<0)continue;let E=(v-Math.sqrt(w))/y;E>0&&E<a&&(a=E,o=l,h=f>1.4)}}let c={x:e.x+t*a,z:e.z+n*a};o?(o.hp-=h?100:34,o.pain=.15,e.hit=.16,e.critical=h,o.hp<=0?(this.kills++,this.effect("kill",c,s+r*a)):this.effect("hit",c,s+r*a)):this.effect("impact",c,s+r*a)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=Oc(e,e.yaw);return t||(e.pitch>.79?null:yr(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>.01?xr(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,vo(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,a=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),o=Math.cos(n.yaw),h=Math.sin(n.yaw),c=(e.side*o+e.forward*h)*a,l=(e.side*h-e.forward*o)*a;this.holdRail&&(e.forward<.2||-o*this.holdRail<.56||Math.abs(e.side)>.35?this.holdRail=0:(c=0,l=0));let u=Math.hypot(c,l)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let f=Oc(n,n.yaw);f?.ride&&Math.abs(n.x-f.ride.ladder.x)<.42&&(n.z-f.ride.ladder.tower.z)*f.ride.ladder.dir>.79&&this.beginClimb(f)}if(e.jump&&n.grounded&&r&&!n.climb){let f=e.forward>=-.1?this.climbTarget():null;f&&(f.ride||!u||f.surface.h-n.y>1.02||["car","truck"].includes(f.surface.host.kind))?this.beginClimb(f):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let f=yr(n,c,l,.32,n.altitude>=2.25?.64:.27);f&&f.surface.h-n.altitude>1.02&&f.surface.h-n.altitude<=(f.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(f)}else if(n.grounded&&n.y>.5){let f=this.standing();if(f?.host.kind==="car"||f?.host.kind==="truck"){let g=yr(n,c,l,.32,.06,.7);g&&g.surface.host===f.host&&this.beginClimb(g)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let f=n.climb,g=Math.floor(f.progress*6);Hc(n,t)?(this.holdRail=f.ride&&e.forward>.2?f.ride.ladder.dir:0,n.land=.72,this.effect("land")):f.ride&&Math.floor(f.progress*6)!==g&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let f=n.vy,g=n.x,d=n.z;bo(n,t,.32),n.grounded&&(n.grab=0,f<-3.1&&(n.land=Math.min(1,-f*.12),this.effect("land"))),_r(n,c,l,.32);let x=Math.hypot(n.x-g,n.z-d);n.bob+=x*3.5,n.moving+=((n.grounded?Math.min(1,x/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=Oh(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let h of this.mobs){if(h.hp<=0)continue;let c=h.x-e.x,l=h.z-e.z,u=Math.hypot(c,l),f=h.y+Yt(h.x)-e.y-Yt(e.x),g=(t*c-n*l)/Math.max(.001,u);if(u>1.83||g<.59||Math.abs(f)>1.65||Math.hypot(u,f*.72)>1.94)continue;let d=f+1.32*Mo(h)-e.eye;if(Math.abs(Math.atan2(d,u)-e.pitch)>1.16)continue;let x=u+(.98-g)*.86;if(x>=r)continue;let m=e.y+Yt(e.x)+e.eye;Vh.some(p=>zh(e,m,c,d,l,p)<.98)||(s=h,r=x)}if(!s)return;let a=s;a.hp-=50,a.wind=0,a.bite=Math.max(.67,a.bite),a.pain=.15,a.stagger=.35;let o=Math.max(.01,Math.hypot(a.x-e.x,a.z-e.z));a.shoveX=(a.x-e.x)/o*3.95,a.shoveZ=(a.z-e.z)/o*3.95,e.hit=.175,e.impact=.13,e.critical=!1,a.hp<=0&&this.kills++,this.effect(a.hp<=0?"finish":"strike",a,a.y+Yt(a.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=vr,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>vr-br&&n.swing<=vr-br&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=Sr,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=Mr){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>.15?xr(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let m=s.climb;s.y<m.surface.h&&(s.x=m.from.x,s.z=m.from.z),s.climb=null}s.grounded||bo(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&Hc(s,t)&&(s.bite=.34);continue}if(s.y>0&&bo(s,t,.27),s.stagger>0){_r(s,s.shoveX*t,s.shoveZ*t,.27);let m=Math.exp(-9*t);s.shoveX*=m,s.shoveZ*=m;continue}let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.y,s.y),h=Math.abs(s.y-n.y)<1.09,c=Ht(n)||Ht(s)||n.y>=De||s.y>=De||n.climb?.ride?Nh(s,n,kh):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-c.fromY)<.08){let m=c.board;s.yaw=m.ride?m.ride.ladder.dir>0?0:Math.PI:Math.atan2(m.x-s.x,m.z-s.z),vo(s,m,m.ride?1.95:m.leap?1.09:1.38),this.effect("scramble",s);continue}let l=!c&&r&&s.y>0&&xr(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(l||r.h>s.y+.03)&&ri(s.x,s.z,.95,r.host)){let m=yr(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(m&&m.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),vo(s,m,.58+.34*(m.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?Ht(s)||s.y>=De||s.y>0&&Tn(s,c,.26999,s.y)?c:this.flow.target(s,c):l||s.y>0&&Tn(s,n,.26999,s.y)?n:this.flow.target(s,n),f=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(f-s.yaw),Math.cos(f-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&a<1.6&&n.inv===0&&h&&Tn(s,n,0,o)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else a<1.28&&s.bite<=0&&h&&Tn(s,n,0,o)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let g=(s.pain>0?.18:s.wind?.35:1)*s.pace,d=0,x=0;(a>1.06||u!==n)&&(d=g*Math.sin(f),x=g*Math.cos(f),s.walk+=g*t*4.3);for(let m of this.mobs)if(m.hp>0&&m!==s&&Math.abs(m.y-s.y)<.8&&!c?.board){let p=s.x-m.x,_=s.z-m.z,y=Math.hypot(p,_);y<.75&&y>0&&(d+=p/y*(.75-y)*4,x+=_/y*(.75-y)*4)}if(_r(s,d*t,x*t,.27),a<.73&&h&&Tn(s,n,0,o)){let m=Math.atan2(n.x-s.x,n.z-s.z);_r(s,-Math.sin(m)*(.73-a),-Math.cos(m)*(.73-a),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===qc&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var Sd=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function qh(i,e,t,n,r="search"){let s=i.getContext("2d"),a=lt.east-lt.west,o=lt.south-lt.north;i.width=(a+4)*20,i.height=(o+4)*20,s.setTransform(20,0,0,20,i.width/2,(-lt.north+2)*20);function h(f,g,d,x,m,p){s.fillStyle=m,s.fillRect(f-d/2,g-x/2,d,x),p&&(s.lineWidth=.09,s.strokeStyle=p,s.strokeRect(f-d/2,g-x/2,d,x))}function c(f,g,d,x){s.beginPath(),s.arc(f,g,d,0,2*Math.PI),s.fillStyle=x,s.fill()}h(0,-4.5,a,o,"#34444a","#9eaeac"),h(0,-4.5,12.8,o,"#253136");for(let f=-29;f<22;f+=4)h(0,f,.126,1.93,"#869596");for(let f=-25;f<=25;f+=5)h(f,-4.5,.043,o,"#a0bec123");for(let f=-30;f<=20;f+=5)h(0,f,a,.043,"#a0bec123");for(let f of Mi){let{side:g,z:d,size:x}=f,m=Pn({x:g*14.25,z:d});h(g*14.25,d,8.5,["hotel","garage","diner"].includes(f.id)?13.83:x,sn[m].color+(m===t?"71":"2c"));for(let p of f.id==="garage"?[10]:[10,18.5])h(p*g,d,.32,x,sn[m].color)}let l=sn[8].color;for(let[f,g]of[[k.storeNorth,k.storeSouth],[k.north,k.south]])h(14.25,(f+g)/2,8.5,g-f,l+(t===8?"66":"2c")),h(10,(f+g)/2,.32,g-f,l);for(let f=0;f<8;f++)h(k.start+f*(k.end-k.start)/8,Vt,.2,2.82,"#adcbbe");for(let f of es)h(f.x,f.z,f.w,f.d,"#121c21","#627075");for(let f of[...Ai,...Si])h(f.x,f.z,f.w,f.d,"#152125","#8a9390");for(let[f,g]of Ci)c(f,g,.247,"#a6a28f");h(ln.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",ln.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif";let u=Sd.map(([f,g],d)=>{let x=sn[d].color;return Math.hypot(f-e.x,g-e.z)<3.09&&(d===0||d===3||d===7?g+=e.z>g?-4:4:f+=e.x>=f?-2.64:2.64),d===t&&c(f,g,2.02,"#fff9e3"),c(f,g,1.82,"#0a1015"),c(f,g,1.58,x),s.fillStyle="#11171a",s.fillText(String(d+1),f,g+.073),{x:f,z:g}});if(r==="carrying"){let f=ln.x,g=ln.z-1.55;c(f,g,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(f-.49,g-.45,.47,0,Math.PI*2),s.moveTo(f-.16,g-.12),s.lineTo(f+.71,g+.75),s.lineTo(f+.98,g+.49),s.stroke()}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),i.onclick=n?f=>{let g=i.getBoundingClientRect(),d=(f.clientX-g.left)/g.width*(a+4)-a/2-2,x=(f.clientY-g.top)/g.height*(o+4)+lt.north-2,m=u.findIndex(p=>Math.hypot(p.x-d,p.z-x)<2.51);m!==-1&&n(m)}:null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var pu=0,Ml=1,mu=2;var Sl=1,gu=2,Jn=3,di=0,Jt=1,$n=2,gi=0,pi=1,ms=2,wl=3,Tl=4,xu=5,zi=100,_u=101,yu=102,vu=103,bu=104,Mu=200,Su=201,wu=202,Tu=203,Xo=204,qo=205,Eu=206,Au=207,Cu=208,Ru=209,Iu=210,Pu=211,Lu=212,Du=213,Uu=214,va=0,ba=1,Ma=2,cs=3,Sa=4,wa=5,Ta=6,Ea=7,El=0,Nu=1,Fu=2,xi=0,Ou=1,Bu=2,zu=3,ku=4,Vu=5,Hu=6,Gu=7;var Al=300,gs=301,xs=302,Aa=303,Ca=304,$r=306,qs=1e3,Oi=1001,Yo=1002,hn=1003,Wu=1004;var Kr=1005;var _n=1006,Ra=1007;var Kn=1008;var jn=1009,Cl=1010,Rl=1011,Qs=1012,Ia=1013,qi=1014,Qn=1015,er=1016,Pa=1017,La=1018,tr=1020,Il=35902,Pl=35899,Ll=1021,Dl=1022,Rn=1023,Ys=1026,nr=1027,Ul=1028,Da=1029,Nl=1030,Ua=1031;var Na=1033,jr=33776,Qr=33777,eo=33778,to=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,ja=37817,Qa=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,cc=36285,lc=36286;var Rr=2300,Zo=2301,Wo=2302,xl=2400,_l=2401,yl=2402;var Xu=3200,qu=3201;var Yu=0,Zu=1,_i="",xn="srgb",ls="srgb-linear",Ir="linear",st="srgb";var as=7680;var vl=519,Ju=512,$u=513,Ku=514,Fl=515,ju=516,Qu=517,ef=518,tf=519,Jo=35044,Ol=35048;var Bl="300 es",Fn=2e3,Pr=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yc=Math.PI/180,$o=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function wd(i,e){return(i%e+e)%e}function Zc(i,e,t){return(1-t)*i+t*e}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let h=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a+0],g=s[a+1],d=s[a+2],x=s[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=g,e[t+2]=d,e[t+3]=x;return}if(u!==x||h!==f||c!==g||l!==d){let m=1-o,p=h*f+c*g+l*d+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,p*_);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}let v=o*_;if(h=h*m+f*v,c=c*m+g*v,l=l*m+d*v,u=u*m+x*v,m===1-o){let w=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=w,c*=w,l*=w,u*=w}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],h=n[r+1],c=n[r+2],l=n[r+3],u=s[a],f=s[a+1],g=s[a+2],d=s[a+3];return e[t]=o*d+l*u+h*g-c*f,e[t+1]=h*d+l*f+c*u-o*g,e[t+2]=c*d+l*g+o*f-h*u,e[t+3]=l*d-o*u-h*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(r/2),u=o(s/2),f=h(n/2),g=h(r/2),d=h(s/2);switch(a){case"XYZ":this._x=f*l*u+c*g*d,this._y=c*g*u-f*l*d,this._z=c*l*d+f*g*u,this._w=c*l*u-f*g*d;break;case"YXZ":this._x=f*l*u+c*g*d,this._y=c*g*u-f*l*d,this._z=c*l*d-f*g*u,this._w=c*l*u+f*g*d;break;case"ZXY":this._x=f*l*u-c*g*d,this._y=c*g*u+f*l*d,this._z=c*l*d+f*g*u,this._w=c*l*u-f*g*d;break;case"ZYX":this._x=f*l*u-c*g*d,this._y=c*g*u+f*l*d,this._z=c*l*d-f*g*u,this._w=c*l*u+f*g*d;break;case"YZX":this._x=f*l*u+c*g*d,this._y=c*g*u+f*l*d,this._z=c*l*d-f*g*u,this._w=c*l*u-f*g*d;break;case"XZY":this._x=f*l*u-c*g*d,this._y=c*g*u-f*l*d,this._z=c*l*d+f*g*u,this._w=c*l*u+f*g*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(l-h)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(n>o&&n>u){let g=2*Math.sqrt(1+n-o-u);this._w=(l-h)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-n-u);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(h+l)/g}else{let g=2*Math.sqrt(1+u-n-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(h+l)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-s*h,this._y=r*l+a*h+s*o-n*c,this._z=s*l+a*c+n*h-r*o,this._w=a*l-n*o-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*r-o*n),l=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-s*u,this.z=r+h*u+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*a-n*h,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new U,Yh=new On,Ve=class i{constructor(e,t,n,r,s,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c)}set(e,t,n,r,s,a,o,h,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],g=n[5],d=n[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],w=r[2],E=r[5],A=r[8];return s[0]=a*x+o*_+h*w,s[3]=a*m+o*y+h*E,s[6]=a*p+o*v+h*A,s[1]=c*x+l*_+u*w,s[4]=c*m+l*y+u*E,s[7]=c*p+l*v+u*A,s[2]=f*x+g*_+d*w,s[5]=f*m+g*y+d*E,s[8]=f*p+g*v+d*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*s*l+n*o*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,f=o*h-l*s,g=c*s-a*h,d=t*u+n*f+r*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=u*x,e[1]=(r*c-l*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(l*t-r*h)*x,e[5]=(r*s-o*t)*x,e[6]=g*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-r*c,r*h,-r*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$c=new Ve;function zl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Lr("canvas");return i.style.display="block",i}var Zh={};function Zs(i){i in Zh||(Zh[i]=!0,console.warn(i))}function sf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Jh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=fi(r.r),r.g=fi(r.g),r.b=fi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=Xs(r.r),r.g=Xs(r.g),r.b=Xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_i?Ir:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var $e=Td();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Lr("canvas")),Ds.width=e.width,Ds.height=e.height;let r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=fi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,Js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Kc(r[a].image)):s.push(Kc(r[a]))}else s=Kc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ad=0,jc=new U,on=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,r=Oi,s=_n,a=Kn,o=Rn,h=jn,c=i.DEFAULT_ANISOTROPY,l=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Bi(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Al;on.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],l=h[4],u=h[8],f=h[1],g=h[5],d=h[9],x=h[2],m=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(g+1)/2,w=(p+1)/2,E=(l+f)/4,A=(u+x)/4,R=(d+m)/4;return y>v&&y>w?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=E/n,s=A/n):v>w?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=R/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=A/s,r=R/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new on(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends jo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),To.subVectors(this.max,wr),Us.subVectors(e.a,wr),Ns.subVectors(e.b,wr),Fs.subVectors(e.c,wr),Ii.subVectors(Ns,Us),Pi.subVectors(Fs,Ns),is.subVectors(Us,Fs);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-is.z,is.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,is.z,0,-is.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-is.y,is.x,0];return!Qc(t,Us,Ns,Fs,To)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,Us,Ns,Fs,To))?!1:(Eo.crossVectors(Ii,Pi),t=[Eo.x,Eo.y,Eo.z],Qc(t,Us,Ns,Fs,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,wo=new ki,Us=new U,Ns=new U,Fs=new U,Ii=new U,Pi=new U,is=new U,wr=new U,To=new U,Eo=new U,ss=new U;function Qc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ss.fromArray(i,s);let o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),h=e.dot(ss),c=t.dot(ss),l=n.dot(ss);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var Cd=new ki,Tr=new U,el=new U,hs=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Tr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(el)),this.expandByPoint(Tr.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new U,tl=new U,Ao=new U,Li=new U,nl=new U,Co=new U,il=new U,Ur=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tl.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(tl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ao),o=Li.dot(this.direction),h=-Li.dot(Ao),c=Li.lengthSq(),l=Math.abs(1-a*a),u,f,g,d;if(l>0)if(u=a*h-o,f=a*o-h,d=s*l,u>=0)if(f>=-d)if(f<=d){let x=1/l;u*=x,f*=x,g=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=s,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*h)+c;else f=-s,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*h)+c;else f<=-d?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-h),s),g=-u*u+f*(f+2*h)+c):f<=d?(u=0,f=Math.min(Math.max(-s,-h),s),g=f*(f+2*h)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-h),s),g=-u*u+f*(f+2*h)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),g=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tl).addScaledVector(Ao,f),g}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),l>=0?(s=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||o>r)||((o>n||n!==n)&&(n=o),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){nl.subVectors(t,e),Co.subVectors(n,e),il.crossVectors(nl,Co);let a=this.direction.dot(il),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Li.subVectors(this.origin,e);let h=o*this.direction.dot(Co.crossVectors(Li,Co));if(h<0)return null;let c=o*this.direction.dot(nl.cross(Li));if(c<0||h+c>a)return null;let l=-o*Li.dot(il);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,r,s,a,o,h,c,l,u,f,g,d,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c,l,u,f,g,d,x,m)}set(e,t,n,r,s,a,o,h,c,l,u,f,g,d,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=f,p[3]=g,p[7]=d,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(r),c=Math.sin(r),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*l,g=a*u,d=o*l,x=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=g+d*c,t[5]=f-x*c,t[9]=-o*h,t[2]=x-f*c,t[6]=d+g*c,t[10]=a*h}else if(e.order==="YXZ"){let f=h*l,g=h*u,d=c*l,x=c*u;t[0]=f+x*o,t[4]=d*o-g,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=g*o-d,t[6]=x+f*o,t[10]=a*h}else if(e.order==="ZXY"){let f=h*l,g=h*u,d=c*l,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=d+g*o,t[1]=g+d*o,t[5]=a*l,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let f=a*l,g=a*u,d=o*l,x=o*u;t[0]=h*l,t[4]=d*c-g,t[8]=f*c+x,t[1]=h*u,t[5]=x*c+f,t[9]=g*c-d,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,g=a*c,d=o*h,x=o*c;t[0]=h*l,t[4]=x-f*u,t[8]=d*u+g,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=g*u+d,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*h,g=a*c,d=o*h,x=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=f*u+x,t[5]=a*l,t[9]=g*u-d,t[2]=d*u-g,t[6]=o*l,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rd,e,Id)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Di.crossVectors(n,mn),Di.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Di.crossVectors(n,mn)),Di.normalize(),Ro.crossVectors(mn,Di),r[0]=Di.x,r[4]=Ro.x,r[8]=mn.x,r[1]=Di.y,r[5]=Ro.y,r[9]=mn.y,r[2]=Di.z,r[6]=Ro.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],g=n[13],d=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],w=n[15],E=r[0],A=r[4],R=r[8],M=r[12],S=r[1],P=r[5],L=r[9],F=r[13],z=r[2],X=r[6],Y=r[10],te=r[14],H=r[3],ce=r[7],ge=r[11],Te=r[15];return s[0]=a*E+o*S+h*z+c*H,s[4]=a*A+o*P+h*X+c*ce,s[8]=a*R+o*L+h*Y+c*ge,s[12]=a*M+o*F+h*te+c*Te,s[1]=l*E+u*S+f*z+g*H,s[5]=l*A+u*P+f*X+g*ce,s[9]=l*R+u*L+f*Y+g*ge,s[13]=l*M+u*F+f*te+g*Te,s[2]=d*E+x*S+m*z+p*H,s[6]=d*A+x*P+m*X+p*ce,s[10]=d*R+x*L+m*Y+p*ge,s[14]=d*M+x*F+m*te+p*Te,s[3]=_*E+y*S+v*z+w*H,s[7]=_*A+y*P+v*X+w*ce,s[11]=_*R+y*L+v*Y+w*ge,s[15]=_*M+y*F+v*te+w*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],f=e[10],g=e[14],d=e[3],x=e[7],m=e[11],p=e[15];return d*(+s*h*u-r*c*u-s*o*f+n*c*f+r*o*g-n*h*g)+x*(+t*h*g-t*c*f+s*a*f-r*a*g+r*c*l-s*h*l)+m*(+t*c*u-t*o*g-s*a*u+n*a*g+s*o*l-n*c*l)+p*(-r*o*l-t*h*u+t*o*f+r*a*u-n*a*f+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],f=e[10],g=e[11],d=e[12],x=e[13],m=e[14],p=e[15],_=u*m*c-x*f*c+x*h*g-o*m*g-u*h*p+o*f*p,y=d*f*c-l*m*c-d*h*g+a*m*g+l*h*p-a*f*p,v=l*x*c-d*u*c+d*o*g-a*x*g-l*o*p+a*u*p,w=d*u*h-l*x*h-d*o*f+a*x*f+l*o*m-a*u*m,E=t*_+n*y+r*v+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(x*f*s-u*m*s-x*r*g+n*m*g+u*r*p-n*f*p)*A,e[2]=(o*m*s-x*h*s+x*r*c-n*m*c-o*r*p+n*h*p)*A,e[3]=(u*h*s-o*f*s-u*r*c+n*f*c+o*r*g-n*h*g)*A,e[4]=y*A,e[5]=(l*m*s-d*f*s+d*r*g-t*m*g-l*r*p+t*f*p)*A,e[6]=(d*h*s-a*m*s-d*r*c+t*m*c+a*r*p-t*h*p)*A,e[7]=(a*f*s-l*h*s+l*r*c-t*f*c-a*r*g+t*h*g)*A,e[8]=v*A,e[9]=(d*u*s-l*x*s-d*n*g+t*x*g+l*n*p-t*u*p)*A,e[10]=(a*x*s-d*o*s+d*n*c-t*x*c-a*n*p+t*o*p)*A,e[11]=(l*o*s-a*u*s-l*n*c+t*u*c+a*n*g-t*o*g)*A,e[12]=w*A,e[13]=(l*x*r-d*u*r+d*n*f-t*x*f-l*n*m+t*u*m)*A,e[14]=(d*o*r-a*x*r-d*n*h+t*x*h+a*n*m-t*o*m)*A,e[15]=(a*u*r-l*o*r+l*n*h-t*u*h-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,c=s*a,l=s*o;return this.set(c*a+n,c*o-r*h,c*h+r*o,0,c*o+r*h,l*o+n,l*h-r*a,0,c*h-r*o,l*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,c=s+s,l=a+a,u=o+o,f=s*c,g=s*l,d=s*u,x=a*l,m=a*u,p=o*u,_=h*c,y=h*l,v=h*u,w=n.x,E=n.y,A=n.z;return r[0]=(1-(x+p))*w,r[1]=(g+v)*w,r[2]=(d-y)*w,r[3]=0,r[4]=(g-v)*E,r[5]=(1-(f+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(d+y)*A,r[9]=(m-_)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),o=Os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let c=1/s,l=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=l,Un.elements[5]*=l,Un.elements[6]*=l,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Fn,h=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),g=(n+r)/(n-r),d,x;if(h)d=s/(a-s),x=a*s/(a-s);else if(o===Fn)d=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Pr)d=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Fn,h=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),g=-(n+r)/(n-r),d,x;if(h)d=1/(a-s),x=a/(a-s);else if(o===Fn)d=-2/(a-s),x=-(a+s)/(a-s);else if(o===Pr)d=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new U,Un=new xt,Rd=new U(0,0,0),Id=new U(1,1,1),Di=new U,Ro=new U,mn=new U,Kh=new xt,jh=new On,Cn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],h=r[1],c=r[5],l=r[9],u=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,Qh=new U,Bs=new On,li=new xt,Io=new U,Er=new U,Ld=new U,Dd=new On,eu=new U(1,0,0),tu=new U(0,1,0),nu=new U(0,0,1),iu={type:"added"},Ud={type:"removed"},zs={type:"childadded",child:null},sl={type:"childremoved",child:null},yn=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Cn,n=new On,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Er,Io,this.up):li.lookAt(Io,Er,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(li),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(e.materials,this.material[h]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),g=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yn.DEFAULT_UP=new U(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new U,hi=new U,rl=new U,ui=new U,ks=new U,Vs=new U,su=new U,ol=new U,al=new U,cl=new U,ll=new St,hl=new St,ul=new St,Fi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nn.subVectors(r,t),hi.subVectors(n,t),rl.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(hi),h=Nn.dot(rl),c=hi.dot(hi),l=hi.dot(rl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,g=(c*h-o*l)*f,d=(a*l-o*h)*f;return s.set(1-g-d,d,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,r,s,a,o,h){return this.getBarycoord(e,t,n,r,ui)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ui.x),h.addScaledVector(a,ui.y),h.addScaledVector(o,ui.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return ll.setScalar(0),hl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ll,s.x),a.addScaledVector(hl,s.y),a.addScaledVector(ul,s.z),a}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),hi.subVectors(e,t),Nn.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Nn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ks.subVectors(r,n),Vs.subVectors(s,n),ol.subVectors(e,n);let h=ks.dot(ol),c=Vs.dot(ol);if(h<=0&&c<=0)return t.copy(n);al.subVectors(e,r);let l=ks.dot(al),u=Vs.dot(al);if(l>=0&&u<=l)return t.copy(r);let f=h*u-l*c;if(f<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(ks,a);cl.subVectors(e,s);let g=ks.dot(cl),d=Vs.dot(cl);if(d>=0&&g<=d)return t.copy(s);let x=g*c-h*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(Vs,o);let m=l*d-g*u;if(m<=0&&u-l>=0&&g-d>=0)return su.subVectors(s,r),o=(u-l)/(u-l+(g-d)),t.copy(r).addScaledVector(su,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(ks,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Po={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=wd(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fl(a,s,e+1/3),this.g=fl(a,s,e),this.b=fl(a,s,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return $e.workingToColorSpace(Qt.copy(this),e),Math.round(Je(Qt.r*255,0,255))*65536+Math.round(Je(Qt.g*255,0,255))*256+Math.round(Je(Qt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,r=Qt.g,s=Qt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=xn){$e.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,r=Qt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Po);let n=Zc(Ui.h,Po.h,t),r=Zc(Ui.s,Po.s,t),s=Zc(Ui.l,Po.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new tt;tt.NAMES=rf;var Nd=0,Vi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=pi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=qo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},us=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new U,Lo=new Ke,Fd=0,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jo,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jo&&(e.usage=this.usage),e}};var Fr=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=0,En=new xt,dl=new yn,Hs=new U,gn=new ki,Ar=new ki,Xt=new U,wt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zl(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(gn.min,Ar.min),gn.expandByPoint(Xt),Xt.addVectors(gn.max,Ar.max),gn.expandByPoint(Xt)):(gn.expandByPoint(Ar.min),gn.expandByPoint(Ar.max))}gn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Xt.fromBufferAttribute(o,c),h&&(Hs.fromBufferAttribute(e,c),Xt.add(Hs)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let R=0;R<n.count;R++)o[R]=new U,h[R]=new U;let c=new U,l=new U,u=new U,f=new Ke,g=new Ke,d=new Ke,x=new U,m=new U;function p(R,M,S){c.fromBufferAttribute(n,R),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),g.fromBufferAttribute(s,M),d.fromBufferAttribute(s,S),l.sub(c),u.sub(c),g.sub(f),d.sub(f);let P=1/(g.x*d.y-d.x*g.y);isFinite(P)&&(x.copy(l).multiplyScalar(d.y).addScaledVector(u,-g.y).multiplyScalar(P),m.copy(u).multiplyScalar(g.x).addScaledVector(l,-d.x).multiplyScalar(P),o[R].add(x),o[M].add(x),o[S].add(x),h[R].add(m),h[M].add(m),h[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,M=_.length;R<M;++R){let S=_[R],P=S.start,L=S.count;for(let F=P,z=P+L;F<z;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new U,v=new U,w=new U,E=new U;function A(R){w.fromBufferAttribute(r,R),E.copy(w);let M=o[R];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(E,M);let P=v.dot(h[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,M=_.length;R<M;++R){let S=_[R],P=S.start,L=S.count;for(let F=P,z=P+L;F<z;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let r=new U,s=new U,a=new U,o=new U,h=new U,c=new U,l=new U,u=new U;if(e)for(let f=0,g=e.count;f<g;f+=3){let d=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),o.fromBufferAttribute(n,d),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(l),h.add(l),c.add(l),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,h){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l),g=0,d=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?g=h[x]*o.data.stride+o.offset:g=h[x]*l;for(let p=0;p<l;p++)f[d++]=c[g++]}return new en(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],c=e(h,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],g=e(f,n);h.push(g)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){let g=c[u];l.push(g.toJSON(e.data))}l.length>0&&(r[h]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let f=0,g=u.length;f<g;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ru=new xt,rs=new Ur,Do=new hs,ou=new U,Uo=new U,No=new U,Fo=new U,pl=new U,Oo=new U,au=new U,Bo=new U,Pt=class extends yn{constructor(e=new wt,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Oo.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=o[h],u=s[h];l!==0&&(pl.fromBufferAttribute(u,e),a?Oo.addScaledVector(pl,l):Oo.addScaledVector(pl.sub(t),l))}t.add(Oo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!(Do.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Do,ou)===null||rs.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(ru.copy(s).invert(),rs.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],p=a[m.materialIndex],_=Math.max(m.start,g.start),y=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let v=_,w=y;v<w;v+=3){let E=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);r=zo(this,p,e,n,c,l,u,E,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let m=d,p=x;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);r=zo(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let m=f[d],p=a[m.materialIndex],_=Math.max(m.start,g.start),y=Math.min(h.count,Math.min(m.start+m.count,g.start+g.count));for(let v=_,w=y;v<w;v+=3){let E=v,A=v+1,R=v+2;r=zo(this,p,e,n,c,l,u,E,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,g.start),x=Math.min(h.count,g.start+g.count);for(let m=d,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=zo(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Bd(i,e,t,n,r,s,a,o){let h;if(e.side===Jt?h=n.intersectTriangle(a,s,r,!0,o):h=n.intersectTriangle(r,s,a,e.side===di,o),h===null)return null;Bo.copy(o),Bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:i}}function zo(i,e,t,n,r,s,a,o,h,c){i.getVertexPosition(o,Uo),i.getVertexPosition(h,No),i.getVertexPosition(c,Fo);let l=Bd(i,e,t,n,Uo,No,Fo,au);if(l){let u=new U;Fi.getBarycoord(au,Uo,No,Fo,u),r&&(l.uv=Fi.getInterpolatedAttribute(r,o,h,c,u,new Ke)),s&&(l.uv1=Fi.getInterpolatedAttribute(s,o,h,c,u,new Ke)),a&&(l.normal=Fi.getInterpolatedAttribute(a,o,h,c,u,new U),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c,normal:new U,materialIndex:0};Fi.getNormal(Uo,No,Fo,f.normal),l.face=f,l.barycoord=u}return l}var Hi=class i extends wt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],u=[],f=0,g=0;d("z","y","x",-1,-1,n,t,e,a,s,0),d("z","y","x",1,-1,n,t,-e,a,s,1),d("x","z","y",1,1,e,n,t,r,a,2),d("x","z","y",1,-1,e,n,-t,r,a,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2));function d(x,m,p,_,y,v,w,E,A,R,M){let S=v/A,P=w/R,L=v/2,F=w/2,z=E/2,X=A+1,Y=R+1,te=0,H=0,ce=new U;for(let ge=0;ge<Y;ge++){let Te=ge*P-F;for(let Xe=0;Xe<X;Xe++){let $=Xe*S-L;ce[x]=$*_,ce[m]=Te*y,ce[p]=z,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[p]=E>0?1:-1,l.push(ce.x,ce.y,ce.z),u.push(Xe/A),u.push(1-ge/R),te+=1}}for(let ge=0;ge<R;ge++)for(let Te=0;Te<A;Te++){let Xe=f+Te+X*ge,$=f+Te+X*(ge+1),K=f+(Te+1)+X*(ge+1),Pe=f+(Te+1)+X*ge;h.push(Xe,$,Pe),h.push($,K,Pe),H+=6}o.addGroup(g,H,M),g+=H,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let r in n)e[r]=n[r]}return e}function zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var of={clone:_s,merge:tn},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new U,cu=new Ke,lu=new Ke,Rt=class extends Br{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,cu,lu),t.subVectors(lu,cu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Ws=1,ea=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rt(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let s=new Rt(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let a=new Rt(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new Rt(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let h=new Rt(Gs,Ws,e,t);h.layers=this.layers,this.add(h);let c=new Rt(Gs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,h]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,c,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,f,g),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},zr=class extends on{constructor(e=[],t=gs,n,r,s,a,o,h,c,l){super(e,t,n,r,s,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ta=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hi(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:gi});s.uniforms.tEquirect.value=t;let a=new Pt(r,s),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=_n),new ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},It=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hd={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),g=.02,d=.005;c.inputState.pinching&&f>g+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hd)))}return o!==null&&(o.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var fs=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new U,Gi=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var kr=class extends on{constructor(e=null,t=1,n=1,r,s,a,o,h,c=hn,l=hn,u,f){super(null,a,o,h,c,l,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ml=new U,Gd=new U,Wd=new Ve,qn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ml.subVectors(n,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ml),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),r=this.coplanarPoint(ml).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new hs,Xd=new Ke(.5,.5),ko=new U,Vr=class{constructor(e=new qn,t=new qn,n=new qn,r=new qn,s=new qn,a=new qn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],h=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],d=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],w=s[15];if(r[0].setComponents(c-a,g-l,p-d,w-_).normalize(),r[1].setComponents(c+a,g+l,p+d,w+_).normalize(),r[2].setComponents(c+o,g+u,p+x,w+y).normalize(),r[3].setComponents(c-o,g-u,p-x,w-y).normalize(),n)r[4].setComponents(h,f,m,v).normalize(),r[5].setComponents(c-h,g-f,p-m,w-v).normalize();else if(r[4].setComponents(c-h,g-f,p-m,w-v).normalize(),t===Fn)r[5].setComponents(c+h,g+f,p+m,w+v).normalize();else if(t===Pr)r[5].setComponents(h,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Xd.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ko.x=r.normal.x>0?e.max.x:e.min.x,ko.y=r.normal.y>0?e.max.y:e.min.y,ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new U,sa=new U,hu=new xt,Cr=new Ur,Vo=new hs,gl=new U,uu=new U,ra=class extends yn{constructor(e=new wt,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ia.fromBufferAttribute(t,r-1),sa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=s,e.ray.intersectsSphere(Vo)===!1)return;hu.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(hu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let g=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let x=g,m=d-1;x<m;x+=c){let p=l.getX(x),_=l.getX(x+1),y=Ho(this,e,Cr,h,p,_,x);y&&t.push(y)}if(this.isLineLoop){let x=l.getX(d-1),m=l.getX(g),p=Ho(this,e,Cr,h,x,m,d-1);p&&t.push(p)}}else{let g=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=g,m=d-1;x<m;x+=c){let p=Ho(this,e,Cr,h,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ho(this,e,Cr,h,d-1,g,d-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ho(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(ia.fromBufferAttribute(o,r),sa.fromBufferAttribute(o,s),t.distanceSqToSegment(ia,sa,gl,uu)>n)return;gl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gl);if(!(c<e.near||c>e.far))return{distance:c,point:uu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fu=new U,du=new U,ds=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)fu.fromBufferAttribute(t,r),du.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fu.distanceTo(du);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zn=class extends on{constructor(e,t,n,r,s,a,o,h,c){super(e,t,n,r,s,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends on{constructor(e,t,n=qi,r,s,a,o=hn,h=hn,c,l=Ys,u=1){if(l!==Ys&&l!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wr=class i extends wt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let l=[],u=[],f=[],g=[],d=0,x=[],m=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(g,2));function _(){let v=new U,w=new U,E=0,A=(t-e)/n;for(let R=0;R<=s;R++){let M=[],S=R/s,P=S*(t-e)+e;for(let L=0;L<=r;L++){let F=L/r,z=F*h+o,X=Math.sin(z),Y=Math.cos(z);w.x=P*X,w.y=-S*n+m,w.z=P*Y,u.push(w.x,w.y,w.z),v.set(X,A,Y).normalize(),f.push(v.x,v.y,v.z),g.push(F,1-S),M.push(d++)}x.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){let S=x[M][R],P=x[M+1][R],L=x[M+1][R+1],F=x[M][R+1];(e>0||M!==0)&&(l.push(S,P,F),E+=3),(t>0||M!==s-1)&&(l.push(P,L,F),E+=3)}c.addGroup(p,E,0),p+=E}function y(v){let w=d,E=new Ke,A=new U,R=0,M=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*S,0),f.push(0,S,0),g.push(.5,.5),d++;let P=d;for(let L=0;L<=r;L++){let z=L/r*h+o,X=Math.cos(z),Y=Math.sin(z);A.x=M*Y,A.y=m*S,A.z=M*X,u.push(A.x,A.y,A.z),f.push(0,S,0),E.x=X*.5+.5,E.y=Y*.5*S+.5,g.push(E.x,E.y),d++}for(let L=0;L<r;L++){let F=w+L,z=P+L;v===!0?l.push(z,z+1,F):l.push(z+1,z,F),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=class i extends wt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),l(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new U,v=new U,w=new U;for(let E=0;E<t.length;E+=3)g(t[E+0],y),g(t[E+1],v),g(t[E+2],w),h(y,v,w,_)}function h(_,y,v,w){let E=w+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let M=_.clone().lerp(v,R/E),S=y.clone().lerp(v,R/E),P=E-R;for(let L=0;L<=P;L++)L===0&&R===E?A[R][L]=M:A[R][L]=M.clone().lerp(S,L/P)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){let S=Math.floor(M/2);M%2===0?(f(A[R][S+1]),f(A[R+1][S]),f(A[R][S])):(f(A[R][S+1]),f(A[R+1][S+1]),f(A[R+1][S]))}}function c(_){let y=new U;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function l(){let _=new U;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;a.push(v,1-w)}d(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],w=a[_+4],E=Math.max(y,v,w),A=Math.min(y,v,w);E>.9&&A<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function g(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function d(){let _=new U,y=new U,v=new U,w=new U,E=new Ke,A=new Ke,R=new Ke;for(let M=0,S=0;M<s.length;M+=9,S+=6){_.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),E.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),w.copy(_).add(y).add(v).divideScalar(3);let P=m(w);x(E,S+0,_,P),x(A,S+2,y,P),x(R,S+4,v,P)}}function x(_,y,v,w){w<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Xr=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class i extends wt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(r),c=o+1,l=h+1,u=e/o,f=t/h,g=[],d=[],x=[],m=[];for(let p=0;p<l;p++){let _=p*f-a;for(let y=0;y<c;y++){let v=y*u-s;d.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let _=0;_<o;_++){let y=_+c*p,v=_+c*(p+1),w=_+1+c*(p+1),E=_+1+c*p;g.push(y,v,E),g.push(v,w,E)}this.setIndex(g),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class i extends wt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new U,f=new U,g=[],d=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&h===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+y*o),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-y),_.push(c++)}l.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=l[p][_+1],v=l[p][_],w=l[p+1][_],E=l[p+1][_+1];(p!==0||a>0)&&g.push(y,v,E),(p!==n-1||h<Math.PI)&&g.push(v,w,E)}this.setIndex(g),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qr=class i extends wt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],h=[],c=[],l=new U,u=new U,f=new U;for(let g=0;g<=n;g++)for(let d=0;d<=r;d++){let x=d/r*s,m=g/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),f.subVectors(u,l).normalize(),h.push(f.x,f.y,f.z),c.push(d/r),c.push(g/n)}for(let g=1;g<=n;g++)for(let d=1;d<=r;d++){let x=(r+1)*g+d-1,m=(r+1)*(g-1)+d-1,p=(r+1)*(g-1)+d,_=(r+1)*g+d;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var aa=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Go(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},la=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],h=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _l:s=e,o=2*t-n;break;case yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case _l:a=e,h=2*n-t;break;case yl:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,g=this._weightNext,d=(n-t)/(r-t),x=d*d,m=x*d,p=-f*m+2*f*x-f*d,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*d+1,y=(-1-g)*m+(1.5+g)*x+.5*d,v=g*m-g*x;for(let w=0;w!==o;++w)s[w]=p*a[l+w]+_*a[c+w]+y*a[h+w]+v*a[u+w];return s}},ha=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=(n-t)/(r-t),u=1-l;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[h+f]*l;return s}},ua=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Go(t,this.TimeBufferType),this.values=Go(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Go(e.times,Array),values:Go(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(r!==void 0&&qd(r))for(let o=0,h=r.length;o!==h;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wo,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)h=!0;else{let u=o*n,f=u-n,g=u+n;for(let d=0;d!==n;++d){let x=t[u+d];if(x!==t[f+d]||x!==t[g+d]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[u+g]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Zo;var Wi=class extends vn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Rr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="color";var da=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};da.prototype.ValueTypeName="number";var pa=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)On.slerpFlat(s,0,a,c-o,a,c,h);return s}},Yr=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends vn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Rr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends vn{constructor(e,t,n,r){super(e,t,n,r)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let g=c[u],d=c[u+1];if(g.global&&(g.lastIndex=0),g.test(l))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},af=new ga,xa=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends Br{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zr=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ya=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vl="\\[\\]\\.:\\/",Yd=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",Zd="[^"+Vl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Hl),$d=/(WCOD+)?/.source.replace("WCOD",Zd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Qd=new RegExp("^"+Jd+$d+Kd+jd+"$"),ep=["material","materials","bones","map"],bl=class{constructor(e,t,n){let r=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(e){let t=Qd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ep.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=bl;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mx=new Float32Array(1);var Jr=class extends na{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Gl(i,e,t,n){let r=tp(n);switch(t){case Ll:return i*e;case Ul:return i*e/r.components*r.byteLength;case Da:return i*e/r.components*r.byteLength;case Nl:return i*e*2/r.components*r.byteLength;case Ua:return i*e*2/r.components*r.byteLength;case Dl:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case Na:return i*e*4/r.components*r.byteLength;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(e,8)/2;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tp(i){switch(i){case jn:case Cl:return{byteLength:1,components:1};case Qs:case Rl:case er:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case qi:case Ia:case Qn:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ip(i){let e=new WeakMap;function t(o,h){let c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((g,d)=>g.start-d.start);let f=0;for(let g=1;g<u.length;g++){let d=u[f],x=u[g];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,u[f]=x)}u.length=f+1;for(let g=0,d=u.length;g<d;g++){let x=u[g];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:s,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,n0=`struct PhysicalMaterial {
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:cp,alphatest_pars_fragment:lp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:dp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:yp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ep,common:Ap,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Up,colorspace_pars_fragment:Np,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:$p,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:e0,lights_physical_fragment:t0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:l0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:f0,map_particle_pars_fragment:d0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:v0,normal_fragment_begin:b0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:w0,normal_vertex:T0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:U0,dithering_fragment:N0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:k0,shadowmap_vertex:V0,shadowmask_pars_fragment:H0,skinbase_vertex:G0,skinning_pars_vertex:W0,skinning_vertex:X0,skinnormal_vertex:q0,specularmap_fragment:Y0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:$0,transmission_fragment:K0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:cm,depth_vert:lm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:_m,meshlambert_vert:ym,meshlambert_frag:vm,meshmatcap_vert:bm,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Cm,meshtoon_vert:Rm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:Fm},he={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ei={basic:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:tn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:tn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:tn([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:tn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:tn([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:tn([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:tn([he.common,he.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:tn([he.lights,he.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ei.physical={uniforms:tn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var hc={r:0,b:0,g:0},ys=new Cn,Om=new xt;function Bm(i,e,t,n,r,s,a){let o=new tt(0),h=s===!0?0:1,c,l,u=null,f=0,g=null;function d(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,w=d(y);w===null?p(o,h):w&&w.isColor&&(p(w,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let w=d(v);w&&(w.isCubeTexture||w.mapping===$r)?(l===void 0&&(l=new Pt(new Hi(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:_s(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),ys.copy(v.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),l.material.uniforms.envMap.value=w,l.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(ys)),l.material.toneMapped=$e.getTransfer(w.colorSpace)!==st,(u!==w||f!==w.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,g=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Pt(new Bn(2,2),new Lt({name:"BackgroundMaterial",uniforms:_s(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$e.getTransfer(w.colorSpace)!==st,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,g=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(hc,kl(i)),n.buffers.color.setClear(hc.r,hc.g,hc.b,v,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),h=v,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,p(o,h)},render:x,addToRenderList:m,dispose:_}}function zm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(S,P,L,F,z){let X=!1,Y=u(F,L,P);s!==Y&&(s=Y,c(s.object)),X=g(S,F,L,z),X&&d(S,F,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(S,P,L,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function h(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function u(S,P,L){let F=L.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let X=z[P.id];X===void 0&&(X={},z[P.id]=X);let Y=X[F];return Y===void 0&&(Y=f(h()),X[F]=Y),Y}function f(S){let P=[],L=[],F=[];for(let z=0;z<t;z++)P[z]=0,L[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:S,attributes:{},index:null}}function g(S,P,L,F){let z=s.attributes,X=P.attributes,Y=0,te=L.getAttributes();for(let H in te)if(te[H].location>=0){let ge=z[H],Te=X[H];if(Te===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;Y++}return s.attributesNum!==Y||s.index!==F}function d(S,P,L,F){let z={},X=P.attributes,Y=0,te=L.getAttributes();for(let H in te)if(te[H].location>=0){let ge=X[H];ge===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),z[H]=Te,Y++}s.attributes=z,s.attributesNum=Y,s.index=F}function x(){let S=s.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let L=s.newAttributes,F=s.enabledAttributes,z=s.attributeDivisors;L[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),z[S]!==P&&(i.vertexAttribDivisor(S,P),z[S]=P)}function _(){let S=s.newAttributes,P=s.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==S[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function y(S,P,L,F,z,X,Y){Y===!0?i.vertexAttribIPointer(S,P,L,z,X):i.vertexAttribPointer(S,P,L,F,z,X)}function v(S,P,L,F){x();let z=F.attributes,X=L.getAttributes(),Y=P.defaultAttributeValues;for(let te in X){let H=X[te];if(H.location>=0){let ce=z[te];if(ce===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){let ge=ce.normalized,Te=ce.itemSize,Xe=e.get(ce);if(Xe===void 0)continue;let $=Xe.buffer,K=Xe.type,Pe=Xe.bytesPerElement,q=K===i.INT||K===i.UNSIGNED_INT||ce.gpuType===Ia;if(ce.isInterleavedBufferAttribute){let V=ce.data,de=V.stride,Ue=ce.offset;if(V.isInstancedInterleavedBuffer){for(let le=0;le<H.locationSize;le++)p(H.location+le,V.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,$);for(let le=0;le<H.locationSize;le++)y(H.location+le,Te/H.locationSize,K,ge,de*Pe,(Ue+Te/H.locationSize*le)*Pe,q)}else{if(ce.isInstancedBufferAttribute){for(let V=0;V<H.locationSize;V++)p(H.location+V,ce.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let V=0;V<H.locationSize;V++)m(H.location+V);i.bindBuffer(i.ARRAY_BUFFER,$);for(let V=0;V<H.locationSize;V++)y(H.location+V,Te/H.locationSize,K,ge,Te*Pe,Te/H.locationSize*V*Pe,q)}}else if(Y!==void 0){let ge=Y[te];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(H.location,ge);break;case 3:i.vertexAttrib3fv(H.location,ge);break;case 4:i.vertexAttrib4fv(H.location,ge);break;default:i.vertexAttrib1fv(H.location,ge)}}}}_()}function w(){R();for(let S in n){let P=n[S];for(let L in P){let F=P[L];for(let z in F)l(F[z].object),delete F[z];delete P[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let P=n[S.id];for(let L in P){let F=P[L];for(let z in F)l(F[z].object),delete F[z];delete P[L]}delete n[S.id]}function A(S){for(let P in n){let L=n[P];if(L[S.id]===void 0)continue;let F=L[S.id];for(let z in F)l(F[z].object),delete F[z];delete L[S.id]}}function R(){M(),a=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function km(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let g=0;for(let d=0;d<u;d++)g+=l[d];t.update(g,n,1)}function h(c,l,u,f){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<c.length;d++)a(c[d],l[d],f[d]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,u);let d=0;for(let x=0;x<u;x++)d+=l[x]*f[x];t.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function Vm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!R)}function h(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=d>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function Hm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new qn,o=new Ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let g=u.length!==0||f||n!==0||r;return r=f,n=u.length,g},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,g){let d=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||d===null||d.length===0||s&&!m)s?l(null):c();else{let _=s?0:n,y=_*4,v=p.clippingState||null;h.value=v,v=l(d,f,y,g);for(let w=0;w!==y;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,g,d){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=h.value,d!==!0||m===null){let p=g+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=g;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Gm(i){let e=new WeakMap;function t(a,o){return o===Aa?a.mapping=gs:o===Ca&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Aa||o===Ca)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new ta(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var sr=4,cf=[.125,.215,.35,.446,.526,.582],Ms=20,Wl=new _a,lf=new tt,Xl=null,ql=0,Yl=0,Zl=!1,bs=(1+Math.sqrt(5))/2,ir=1/bs,hf=[new U(-bs,ir,0),new U(bs,ir,0),new U(-ir,0,bs),new U(ir,0,bs),new U(0,bs,-ir),new U(0,bs,ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Wm=new U,dc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Wm}=s;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,uc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:er,format:Rn,colorSpace:ls,depthBuffer:!1},r=uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(s)),this._blurMaterial=qm(s,e,t)}return r}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,r,s){let h=new Rt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,g=u.toneMapping;u.getClearColor(lf),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new us({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new Pt(new Hi,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(lf),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+l[y],s.y,s.z)):v===1?(h.up.set(0,0,c[y]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+l[y],s.z)):(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+l[y]));let w=this._cubeSize;uc(r,v*w,y>2?w:0,w,w),u.setRenderTarget(r),p&&u.render(m,h),u.render(e,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=g,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gs||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let h=this._cubeSize;uc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hf[(r-s-1)%hf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Pt(this._lodPlanes[r],c),f=c.uniforms,g=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Ms-1),x=s/d,m=isFinite(s)?1+Math.floor(l*x):Ms;m>Ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let p=[],_=0;for(let A=0;A<Ms;++A){let R=A/x,M=Math.exp(-R*R/2);p.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=d,f.mipInt.value=y-n;let v=this._sizeLods[r],w=3*v*(r>y-sr?r-y+sr:0),E=4*(this._cubeSize-v);uc(t,w,E,3*v,2*v),h.setRenderTarget(t),h.render(u,Wl)}};function Xm(i){let e=[],t=[],n=[],r=i,s=i-sr+1+cf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let h=1/o;a>i-sr?h=cf[a-i+sr-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],g=6,d=6,x=3,m=2,p=1,_=new Float32Array(x*d*g),y=new Float32Array(m*d*g),v=new Float32Array(p*d*g);for(let E=0;E<g;E++){let A=E%3*2/3-1,R=E>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];_.set(M,x*d*E),y.set(f,m*d*E);let S=[E,E,E,E,E,E];v.set(S,p*d*E)}let w=new wt;w.setAttribute("position",new en(_,x)),w.setAttribute("uv",new en(y,m)),w.setAttribute("faceIndex",new en(v,p)),e.push(w),r>sr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uf(i,e,t){let n=new An(i,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qm(i,e,t){let n=new Float32Array(Ms),r=new U(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ff(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function df(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Ym(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===Aa||h===Ca,l=h===gs||h===xs;if(c||l){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new dc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let g=o.image;return c&&g&&g.height>0||l&&g&&r(g)?(t===null&&(t=new dc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let h=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function s(o){let h=o.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Jm(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let d in f.attributes)e.remove(f.attributes[d]);f.removeEventListener("dispose",a),delete r[f.id];let g=s.get(f);g&&(e.remove(g),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function h(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER)}function c(u){let f=[],g=u.index,d=u.attributes.position,x=0;if(g!==null){let _=g.array;x=g.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],E=_[y+1],A=_[y+2];f.push(w,E,E,A,A,w)}}else if(d!==void 0){let _=d.array;x=d.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,E=y+1,A=y+2;f.push(w,E,E,A,A,w)}}else return;let m=new(zl(f)?Or:Fr)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function l(u){let f=s.get(u);if(f){let g=u.index;g!==null&&f.version<g.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function $m(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function h(f,g){i.drawElements(n,g,s,f*a),t.update(g,n,1)}function c(f,g,d){d!==0&&(i.drawElementsInstanced(n,g,s,f*a,d),t.update(g,n,d))}function l(f,g,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,f,0,d);let m=0;for(let p=0;p<d;p++)m+=g[p];t.update(m,n,1)}function u(f,g,d,x){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,g[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,g,0,s,f,0,x,0,d);let p=0;for(let _=0;_<d;_++)p+=g[_]*x[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jm(i,e,t){let n=new WeakMap,r=new St;function s(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;g===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*w*4*u),A=new Dr(E,v,w,u);A.type=Qn,A.needsUpdate=!0;let R=y*4;for(let S=0;S<u;S++){let P=m[S],L=p[S],F=_[S],z=v*w*4*S;for(let X=0;X<P.count;X++){let Y=X*R;g===!0&&(r.fromBufferAttribute(P,X),E[z+Y+0]=r.x,E[z+Y+1]=r.y,E[z+Y+2]=r.z,E[z+Y+3]=0),d===!0&&(r.fromBufferAttribute(L,X),E[z+Y+4]=r.x,E[z+Y+5]=r.y,E[z+Y+6]=r.z,E[z+Y+7]=0),x===!0&&(r.fromBufferAttribute(F,X),E[z+Y+8]=r.x,E[z+Y+9]=r.y,E[z+Y+10]=r.z,E[z+Y+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new Ke(v,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let d=o.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",d),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Qm(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,l=h.geometry,u=e.get(h,l);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Lf=new on,pf=new Hr(1,1),Df=new Dr,Uf=new Qo,Nf=new zr,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),yf=new Float32Array(4);function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=mf[r];if(s===void 0&&(s=new Float32Array(r),mf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mc(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Ut(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),Ut(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),Ut(t,n)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function mg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(pf.compareFunction=Fl,s=pf):s=Lf,t.setTexture2D(e||s,r)}function gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Uf,r)}function xg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nf,r)}function _g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Df,r)}function yg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}function vg(i,e){i.uniform1fv(this.addr,e)}function bg(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function Sg(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Eg(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function Cg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Ig(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Lg(i,e){i.uniform2uiv(this.addr,e)}function Dg(i,e){i.uniform3uiv(this.addr,e)}function Ug(i,e){i.uniform4uiv(this.addr,e)}function Ng(i,e,t){let n=this.cache,r=e.length,s=mc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Lf,s[a])}function Fg(i,e,t){let n=this.cache,r=e.length,s=mc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Uf,s[a])}function Og(i,e,t){let n=this.cache,r=e.length,s=mc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Nf,s[a])}function Bg(i,e,t){let n=this.cache,r=e.length,s=mc(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Df,s[a])}function zg(i){switch(i){case 5126:return vg;case 35664:return bg;case 35665:return Mg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}var $l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function vf(i,e){i.seq.push(e),i.map[e.id]=e}function kg(i,e,t){let n=i.name,r=n.length;for(Jl.lastIndex=0;;){let s=Jl.exec(n),a=Jl.lastIndex,o=s[1],h=s[2]==="]",c=s[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===r){vf(t,c===void 0?new $l(o,i,e):new Kl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new jl(o),vf(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);kg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vg=37297,Hg=0;function Gg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mf=new Ve;function Wg(i){$e._getMatrix(Mf,$e.workingColorSpace,i);let e=`mat3( ${Mf.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(e),o)}else return s}function Xg(i,e){let t=Wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qg(i,e){let t;switch(e){case Ou:t="Linear";break;case Bu:t="Reinhard";break;case zu:t="Cineon";break;case ku:t="ACESFilmic";break;case Hu:t="AgX";break;case Gu:t="Neutral";break;case Vu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new U;function Yg(){$e.getLuminanceCoefficients(fc);let i=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function no(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(Kg,Qg)}var jg=new Map;function Qg(i,e){let t=qe[e];if(t===void 0){let n=jg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ef(i){return i.replace(e1,t1)}function t1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function n1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function i1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case $r:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function r1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:e="ENVMAP_BLENDING_MULTIPLY";break;case Nu:e="ENVMAP_BLENDING_MIX";break;case Fu:e="ENVMAP_BLENDING_ADD";break}return e}function o1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,h=n1(t),c=i1(t),l=s1(t),u=r1(t),f=o1(t),g=Zg(t),d=Jg(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),p.length>0&&(p+=`
`)):(m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?qe.tonemapping_pars_fragment:"",t.toneMapping!==xi?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),a=Ql(a),a=wf(a,t),a=Tf(a,t),o=Ql(o),o=wf(o,t),o=Tf(o,t),a=Ef(a),o=Ef(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+a,v=_+p+o,w=bf(r,r.VERTEX_SHADER,y),E=bf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,w),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(w)||"",z=r.getShaderInfoLog(E)||"",X=L.trim(),Y=F.trim(),te=z.trim(),H=!0,ce=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,E);else{let ge=Sf(r,w,"vertex"),Te=Sf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+ge+`
`+Te)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Y===""||te==="")&&(ce=!1);ce&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:Y,prefix:m},fragmentShader:{log:te,prefix:p}})}r.deleteShader(w),r.deleteShader(E),R=new rr(r,x),M=$g(r,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,Vg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var c1=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new th(e),t.set(e,n)),n}},th=class{constructor(e){this.id=c1++,this.code=e,this.usedTimes=0}};function l1(i,e,t,n,r,s,a){let o=new Nr,h=new eh,c=new Set,l=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,g=r.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,P,L,F){let z=L.fog,X=F.geometry,Y=M.isMeshStandardMaterial?L.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),H=te&&te.mapping===$r?te.image.height:null,ce=d[M.type];M.precision!==null&&(g=r.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=ge!==void 0?ge.length:0,Xe=0;X.morphAttributes.position!==void 0&&(Xe=1),X.morphAttributes.normal!==void 0&&(Xe=2),X.morphAttributes.color!==void 0&&(Xe=3);let $,K,Pe,q;if(ce){let it=ei[ce];$=it.vertexShader,K=it.fragmentShader}else $=M.vertexShader,K=M.fragmentShader,h.update(M),Pe=h.getVertexShaderID(M),q=h.getFragmentShaderID(M);let V=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,le=F.isBatchedMesh===!0,Ye=!!M.map,gt=!!M.matcap,I=!!te,nt=!!M.aoMap,Be=!!M.lightMap,Ne=!!M.bumpMap,ve=!!M.normalMap,at=!!M.displacementMap,_e=!!M.emissiveMap,He=!!M.metalnessMap,zt=!!M.roughnessMap,Tt=M.anisotropy>0,C=M.clearcoat>0,b=M.dispersion>0,B=M.iridescence>0,J=M.sheen>0,Q=M.transmission>0,Z=Tt&&!!M.anisotropyMap,Ce=C&&!!M.clearcoatMap,oe=C&&!!M.clearcoatNormalMap,we=C&&!!M.clearcoatRoughnessMap,Ee=B&&!!M.iridescenceMap,se=B&&!!M.iridescenceThicknessMap,me=J&&!!M.sheenColorMap,ze=J&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,fe=!!M.specularColorMap,We=!!M.specularIntensityMap,D=Q&&!!M.transmissionMap,re=Q&&!!M.thicknessMap,ae=!!M.gradientMap,ye=!!M.alphaMap,ne=M.alphaTest>0,j=!!M.alphaHash,Se=!!M.extensions,Ge=xi;M.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let ut={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:K,defines:M.defines,customVertexShaderID:Pe,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:le,batchingColor:le&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:Ye,matcap:gt,envMap:I,envMapMode:I&&te.mapping,envMapCubeUVHeight:H,aoMap:nt,lightMap:Be,bumpMap:Ne,normalMap:ve,displacementMap:f&&at,emissiveMap:_e,normalMapObjectSpace:ve&&M.normalMapType===Zu,normalMapTangentSpace:ve&&M.normalMapType===Yu,metalnessMap:He,roughnessMap:zt,anisotropy:Tt,anisotropyMap:Z,clearcoat:C,clearcoatMap:Ce,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:b,iridescence:B,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:J,sheenColorMap:me,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:fe,specularIntensityMap:We,transmission:Q,transmissionMap:D,thicknessMap:re,gradientMap:ae,opaque:M.transparent===!1&&M.blending===pi&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:ne,alphaHash:j,combine:M.combine,mapUv:Ye&&x(M.map.channel),aoMapUv:nt&&x(M.aoMap.channel),lightMapUv:Be&&x(M.lightMap.channel),bumpMapUv:Ne&&x(M.bumpMap.channel),normalMapUv:ve&&x(M.normalMap.channel),displacementMapUv:at&&x(M.displacementMap.channel),emissiveMapUv:_e&&x(M.emissiveMap.channel),metalnessMapUv:He&&x(M.metalnessMap.channel),roughnessMapUv:zt&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:Ce&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(M.sheenRoughnessMap.channel),specularMapUv:Ae&&x(M.specularMap.channel),specularColorMapUv:fe&&x(M.specularColorMap.channel),specularIntensityMapUv:We&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:re&&x(M.thicknessMap.channel),alphaMapUv:ye&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ve||Tt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Ye||ye),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ye&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:_e&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$n,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)S.push(P),S.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let S=d[M.type],P;if(S){let L=ei[S];P=of.clone(L.uniforms)}else P=M.uniforms;return P}function w(M,S){let P;for(let L=0,F=l.length;L<F;L++){let z=l[L];if(z.cacheKey===S){P=z,++P.usedTimes;break}}return P===void 0&&(P=new a1(i,S,M,s),l.push(P)),P}function E(M){if(--M.usedTimes===0){let S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function A(M){h.remove(M)}function R(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:l,dispose:R}}function h1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,h){i.get(a)[o]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function u1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,g,d,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:g,groupOrder:d,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=g,p.groupOrder=d,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,g,d,x,m){let p=a(u,f,g,d,x,m);g.transmission>0?n.push(p):g.transparent===!0?r.push(p):t.push(p)}function h(u,f,g,d,x,m){let p=a(u,f,g,d,x,m);g.transmission>0?n.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||u1),n.length>1&&n.sort(f||Cf),r.length>1&&r.sort(f||Cf)}function l(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:l,sort:c}}function f1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Rf,i.set(n,[a])):r>=s.length?(a=new Rf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m1=0;function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x1(i){let e=new d1,t=p1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new xt,a=new xt;function o(c){let l=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let g=0,d=0,x=0,m=0,p=0,_=0,y=0,v=0,w=0,E=0,A=0;c.sort(g1);for(let M=0,S=c.length;M<S;M++){let P=c[M],L=P.color,F=P.intensity,z=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=L.r*F,u+=L.g*F,f+=L.b*F;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],F);A++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,H=t.get(P);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=P.shadow.matrix,_++}n.directional[g]=Y,g++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(L).multiplyScalar(F),Y.distance=z,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;let te=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,te.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=te.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,v++}x++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(L).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=Y,m++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let te=P.shadow,H=t.get(P);H.shadowIntensity=te.intensity,H.shadowBias=te.bias,H.shadowNormalBias=te.normalBias,H.shadowRadius=te.radius,H.shadowMapSize=te.mapSize,H.shadowCameraNear=te.camera.near,H.shadowCameraFar=te.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=P.shadow.matrix,y++}n.point[d]=Y,d++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==g||R.pointLength!==d||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=m,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=g,R.pointLength=d,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=A,n.version=m1++)}function h(c,l){let u=0,f=0,g=0,d=0,x=0,m=l.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:n}}function If(i){let e=new x1(i),t=[],n=[];function r(l){c.camera=l,t.length=0,n.length=0}function s(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function _1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new If(i),e.set(r,[o])):s>=a.length?(o=new If(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function b1(i,e,t){let n=new Vr,r=new Ke,s=new Ke,a=new St,o=new aa({depthPacking:qu}),h=new ca,c={},l=t.maxTextureSize,u={[di]:Jt,[Jt]:di,[$n]:$n},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:y1,fragmentShader:v1}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let d=new wt;d.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let p=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==Jn&&this.type===Jn,z=p===Jn&&this.type!==Jn;for(let X=0,Y=E.length;X<Y;X++){let te=E[X],H=te.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ce=H.getFrameExtents();if(r.multiply(ce),s.copy(H.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ce.x),r.x=s.x*ce.x,H.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ce.y),r.y=s.y*ce.y,H.mapSize.y=s.y)),H.map===null||F===!0||z===!0){let Te=this.type!==Jn?{minFilter:hn,magFilter:hn}:{};H.map!==null&&H.map.dispose(),H.map=new An(r.x,r.y,Te),H.map.texture.name=te.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ge=H.getViewportCount();for(let Te=0;Te<ge;Te++){let Xe=H.getViewport(Te);a.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),L.viewport(a),H.updateMatrices(te,Te),n=H.getFrustum(),v(A,R,H.camera,te,this.type)}H.isPointLightShadow!==!0&&this.type===Jn&&_(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,P)};function _(E,A){let R=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new An(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,g,x,null)}function y(E,A,R,M){let S=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=R.isPointLight===!0?h:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=S.uuid,F=A.uuid,z=c[L];z===void 0&&(z={},c[L]=z);let X=z[F];X===void 0&&(X=S.clone(),z[F]=X,A.addEventListener("dispose",w)),S=X}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=R}return S}function v(E,A,R,M,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Jn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let F=e.update(E),z=E.material;if(Array.isArray(z)){let X=F.groups;for(let Y=0,te=X.length;Y<te;Y++){let H=X[Y],ce=z[H.materialIndex];if(ce&&ce.visible){let ge=y(E,ce,M,S);E.onBeforeShadow(i,E,A,R,F,ge,H),i.renderBufferDirect(R,null,F,ge,E,H),E.onAfterShadow(i,E,A,R,F,ge,H)}}}else if(z.visible){let X=y(E,z,M,S);E.onBeforeShadow(i,E,A,R,F,X,null),i.renderBufferDirect(R,null,F,X,E,null),E.onAfterShadow(i,E,A,R,F,X,null)}}let L=E.children;for(let F=0,z=L.length;F<z;F++)v(L[F],A,R,M,S)}function w(E){E.target.removeEventListener("dispose",w);for(let R in c){let M=c[R],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var M1={[va]:ba,[Ma]:Ta,[Sa]:Ea,[cs]:wa,[ba]:va,[Ta]:Ma,[Ea]:Sa,[wa]:cs};function S1(i,e){function t(){let D=!1,re=new St,ae=null,ye=new St(0,0,0,0);return{setMask:function(ne){ae!==ne&&!D&&(i.colorMask(ne,ne,ne,ne),ae=ne)},setLocked:function(ne){D=ne},setClear:function(ne,j,Se,Ge,ut){ut===!0&&(ne*=Ge,j*=Ge,Se*=Ge),re.set(ne,j,Se,Ge),ye.equals(re)===!1&&(i.clearColor(ne,j,Se,Ge),ye.copy(re))},reset:function(){D=!1,ae=null,ye.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,ae=null,ye=null,ne=null;return{setReversed:function(j){if(re!==j){let Se=e.get("EXT_clip_control");j?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),re=j;let Ge=ne;ne=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function(j){j?V(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(j){ae!==j&&!D&&(i.depthMask(j),ae=j)},setFunc:function(j){if(re&&(j=M1[j]),ye!==j){switch(j){case va:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=j}},setLocked:function(j){D=j},setClear:function(j){ne!==j&&(re&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){D=!1,ae=null,ye=null,ne=null,re=!1}}}function r(){let D=!1,re=null,ae=null,ye=null,ne=null,j=null,Se=null,Ge=null,ut=null;return{setTest:function(it){D||(it?V(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(it){re!==it&&!D&&(i.stencilMask(it),re=it)},setFunc:function(it,si,Vn){(ae!==it||ye!==si||ne!==Vn)&&(i.stencilFunc(it,si,Vn),ae=it,ye=si,ne=Vn)},setOp:function(it,si,Vn){(j!==it||Se!==si||Ge!==Vn)&&(i.stencilOp(it,si,Vn),j=it,Se=si,Ge=Vn)},setLocked:function(it){D=it},setClear:function(it){ut!==it&&(i.clearStencil(it),ut=it)},reset:function(){D=!1,re=null,ae=null,ye=null,ne=null,j=null,Se=null,Ge=null,ut=null}}}let s=new t,a=new n,o=new r,h=new WeakMap,c=new WeakMap,l={},u={},f=new WeakMap,g=[],d=null,x=!1,m=null,p=null,_=null,y=null,v=null,w=null,E=null,A=new tt(0,0,0),R=0,M=!1,S=null,P=null,L=null,F=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,te=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=te>=2);let ce=null,ge={},Te=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),$=new St().fromArray(Te),K=new St().fromArray(Xe);function Pe(D,re,ae,ye){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(D,j),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ae;Se++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(re+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let q={};q[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(cs),Ne(!1),ve(Ml),V(i.CULL_FACE),nt(gi);function V(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function de(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function Ue(D,re){return u[D]!==re?(i.bindFramebuffer(D,re),u[D]=re,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function le(D,re){let ae=g,ye=!1;if(D){ae=f.get(re),ae===void 0&&(ae=[],f.set(re,ae));let ne=D.textures;if(ae.length!==ne.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Se=ne.length;j<Se;j++)ae[j]=i.COLOR_ATTACHMENT0+j;ae.length=ne.length,ye=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ye=!0);ye&&i.drawBuffers(ae)}function Ye(D){return d!==D?(i.useProgram(D),d=D,!0):!1}let gt={[zi]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[yu]:i.FUNC_REVERSE_SUBTRACT};gt[vu]=i.MIN,gt[bu]=i.MAX;let I={[Mu]:i.ZERO,[Su]:i.ONE,[wu]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[Ru]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(D,re,ae,ye,ne,j,Se,Ge,ut,it){if(D===gi){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),D!==xu){if(D!==m||it!==M){if((p!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,v=zi),it)switch(D){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,w=null,E=null,A.set(0,0,0),R=0,m=D,M=it}return}ne=ne||re,j=j||ae,Se=Se||ye,(re!==p||ne!==v)&&(i.blendEquationSeparate(gt[re],gt[ne]),p=re,v=ne),(ae!==_||ye!==y||j!==w||Se!==E)&&(i.blendFuncSeparate(I[ae],I[ye],I[j],I[Se]),_=ae,y=ye,w=j,E=Se),(Ge.equals(A)===!1||ut!==R)&&(i.blendColor(Ge.r,Ge.g,Ge.b,ut),A.copy(Ge),R=ut),m=D,M=!1}function Be(D,re){D.side===$n?de(i.CULL_FACE):V(i.CULL_FACE);let ae=D.side===Jt;re&&(ae=!ae),Ne(ae),D.blending===pi&&D.transparent===!1?nt(gi):nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let ye=D.stencilWrite;o.setTest(ye),ye&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function ve(D){D!==pu?(V(i.CULL_FACE),D!==P&&(D===Ml?i.cullFace(i.BACK):D===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),P=D}function at(D){D!==L&&(Y&&i.lineWidth(D),L=D)}function _e(D,re,ae){D?(V(i.POLYGON_OFFSET_FILL),(F!==re||z!==ae)&&(i.polygonOffset(re,ae),F=re,z=ae)):de(i.POLYGON_OFFSET_FILL)}function He(D){D?V(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function zt(D){D===void 0&&(D=i.TEXTURE0+X-1),ce!==D&&(i.activeTexture(D),ce=D)}function Tt(D,re,ae){ae===void 0&&(ce===null?ae=i.TEXTURE0+X-1:ae=ce);let ye=ge[ae];ye===void 0&&(ye={type:void 0,texture:void 0},ge[ae]=ye),(ye.type!==D||ye.texture!==re)&&(ce!==ae&&(i.activeTexture(ae),ce=ae),i.bindTexture(D,re||q[D]),ye.type=D,ye.texture=re)}function C(){let D=ge[ce];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function ze(D){K.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function Ae(D,re){let ae=c.get(re);ae===void 0&&(ae=new WeakMap,c.set(re,ae));let ye=ae.get(D);ye===void 0&&(ye=i.getUniformBlockIndex(re,D.name),ae.set(D,ye))}function fe(D,re){let ye=c.get(re).get(D);h.get(re)!==ye&&(i.uniformBlockBinding(re,ye,D.__bindingPointIndex),h.set(re,ye))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ce=null,ge={},u={},f=new WeakMap,g=[],d=null,x=!1,m=null,p=null,_=null,y=null,v=null,w=null,E=null,A=new tt(0,0,0),R=0,M=!1,S=null,P=null,L=null,F=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:V,disable:de,bindFramebuffer:Ue,drawBuffers:le,useProgram:Ye,setBlending:nt,setMaterial:Be,setFlipSided:Ne,setCullFace:ve,setLineWidth:at,setPolygonOffset:_e,setScissorTest:He,activeTexture:zt,bindTexture:Tt,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Ee,texImage3D:se,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:we,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ce,scissor:me,viewport:ze,reset:We}}function w1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,l=new WeakMap,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,b){return g?new OffscreenCanvas(C,b):Lr("canvas")}function x(C,b,B){let J=1,Q=Tt(C);if((Q.width>B||Q.height>B)&&(J=B/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(J*Q.width),Ce=Math.floor(J*Q.height);u===void 0&&(u=d(Z,Ce));let oe=b?d(Z,Ce):u;return oe.width=Z,oe.height=Ce,oe.getContext("2d").drawImage(C,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ce+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,b,B,J,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let Ce=Q?Ir:$e.getTransfer(J);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Ce===st?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,b){let B;return C?b===null||b===qi||b===tr?B=i.DEPTH24_STENCIL8:b===Qn?B=i.DEPTH32F_STENCIL8:b===Qs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===tr?B=i.DEPTH_COMPONENT24:b===Qn?B=i.DEPTH_COMPONENT32F:b===Qs&&(B=i.DEPTH_COMPONENT16),B}function w(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){let b=C.target;b.removeEventListener("dispose",E),R(b),b.isVideoTexture&&l.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),S(b)}function R(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,J=f.get(B);if(J){let Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys(J).length===0&&f.delete(B)}n.remove(C)}function M(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let B=C.source,J=f.get(B);delete J[b.__cacheKey],a.memory.textures--}function S(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=C.textures;for(let J=0,Q=B.length;J<Q;J++){let Z=n.get(B[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(C)}let P=0;function L(){P=0}function F(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function X(C,b){let B=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Y(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){q(B,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function te(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){q(B,C,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function H(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){V(B,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let ce={[qs]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},ge={[hn]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Te={[Ju]:i.NEVER,[tf]:i.ALWAYS,[$u]:i.LESS,[Fl]:i.LEQUAL,[Ku]:i.EQUAL,[ef]:i.GEQUAL,[ju]:i.GREATER,[Qu]:i.NOTEQUAL};function Xe(C,b){if(b.type===Qn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Ra||b.magFilter===Kr||b.magFilter===Kn||b.minFilter===_n||b.minFilter===Ra||b.minFilter===Kr||b.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ce[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ce[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ce[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ge[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ge[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Kr&&b.minFilter!==Kn||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",E));let J=b.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let Z=z(b);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;let Ce=Q[C.__cacheKey];Ce!==void 0&&(Q[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(b)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return B}function K(C,b,B){return Math.floor(Math.floor(C/B)/b)}function Pe(C,b,B,J){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,J,b.data);else{Z.sort((se,me)=>se.start-me.start);let Ce=0;for(let se=1;se<Z.length;se++){let me=Z[Ce],ze=Z[se],Ae=me.start+me.count,fe=K(ze.start,b.width,4),We=K(me.start,b.width,4);ze.start<=Ae+1&&fe===We&&K(ze.start+ze.count-1,b.width,4)===fe?me.count=Math.max(me.count,ze.start+ze.count-me.start):(++Ce,Z[Ce]=ze)}Z.length=Ce+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let se=0,me=Z.length;se<me;se++){let ze=Z[se],Ae=Math.floor(ze.start/4),fe=Math.ceil(ze.count/4),We=Ae%b.width,D=Math.floor(Ae/b.width),re=fe,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,We,D,re,ae,B,J,b.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function q(C,b,B){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let Q=$(C,b),Z=b.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+B);let Ce=n.get(Z);if(Z.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let oe=$e.getPrimaries($e.workingColorSpace),we=b.colorSpace===_i?null:$e.getPrimaries(b.colorSpace),Ee=b.colorSpace===_i||oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=x(b.image,!1,r.maxTextureSize);se=zt(b,se);let me=s.convert(b.format,b.colorSpace),ze=s.convert(b.type),Ae=y(b.internalFormat,me,ze,b.colorSpace,b.isVideoTexture);Xe(J,b);let fe,We=b.mipmaps,D=b.isVideoTexture!==!0,re=Ce.__version===void 0||Q===!0,ae=Z.dataReady,ye=w(b,se);if(b.isDepthTexture)Ae=v(b.format===nr,b.type),re&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,me,ze,null));else if(b.isDataTexture)if(We.length>0){D&&re&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,We[0].width,We[0].height);for(let ne=0,j=We.length;ne<j;ne++)fe=We[ne],D?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,me,ze,fe.data);b.generateMipmaps=!1}else D?(re&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,se.width,se.height),ae&&Pe(b,se,me,ze)):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,me,ze,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ae,We[0].width,We[0].height,se.depth);for(let ne=0,j=We.length;ne<j;ne++)if(fe=We[ne],b.format!==Rn)if(me!==null)if(D){if(ae)if(b.layerUpdates.size>0){let Se=Gl(fe.width,fe.height,b.format,b.type);for(let Ge of b.layerUpdates){let ut=fe.data.subarray(Ge*Se/fe.data.BYTES_PER_ELEMENT,(Ge+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ge,fe.width,fe.height,1,me,ut)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ae,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,se.depth,me,ze,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ae,fe.width,fe.height,se.depth,0,me,ze,fe.data)}else{D&&re&&t.texStorage2D(i.TEXTURE_2D,ye,Ae,We[0].width,We[0].height);for(let ne=0,j=We.length;ne<j;ne++)fe=We[ne],b.format!==Rn?me!==null?D?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,me,ze,fe.data):t.texImage2D(i.TEXTURE_2D,ne,Ae,fe.width,fe.height,0,me,ze,fe.data)}else if(b.isDataArrayTexture)if(D){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ae,se.width,se.height,se.depth),ae)if(b.layerUpdates.size>0){let ne=Gl(se.width,se.height,b.format,b.type);for(let j of b.layerUpdates){let Se=se.data.subarray(j*ne/se.data.BYTES_PER_ELEMENT,(j+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,me,ze,Se)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,ze,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,se.width,se.height,se.depth,0,me,ze,se.data);else if(b.isData3DTexture)D?(re&&t.texStorage3D(i.TEXTURE_3D,ye,Ae,se.width,se.height,se.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,ze,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,se.width,se.height,se.depth,0,me,ze,se.data);else if(b.isFramebufferTexture){if(re)if(D)t.texStorage2D(i.TEXTURE_2D,ye,Ae,se.width,se.height);else{let ne=se.width,j=se.height;for(let Se=0;Se<ye;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,ne,j,0,me,ze,null),ne>>=1,j>>=1}}else if(We.length>0){if(D&&re){let ne=Tt(We[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ae,ne.width,ne.height)}for(let ne=0,j=We.length;ne<j;ne++)fe=We[ne],D?ae&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me,ze,fe):t.texImage2D(i.TEXTURE_2D,ne,Ae,me,ze,fe);b.generateMipmaps=!1}else if(D){if(re){let ne=Tt(se);t.texStorage2D(i.TEXTURE_2D,ye,Ae,ne.width,ne.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ze,se)}else t.texImage2D(i.TEXTURE_2D,0,Ae,me,ze,se);m(b)&&p(J),Ce.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function V(C,b,B){if(b.image.length!==6)return;let J=$(C,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let Ce=$e.getPrimaries($e.workingColorSpace),oe=b.colorSpace===_i?null:$e.getPrimaries(b.colorSpace),we=b.colorSpace===_i||Ce===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,me=[];for(let j=0;j<6;j++)!Ee&&!se?me[j]=x(b.image[j],!0,r.maxCubemapSize):me[j]=se?b.image[j].image:b.image[j],me[j]=zt(b,me[j]);let ze=me[0],Ae=s.convert(b.format,b.colorSpace),fe=s.convert(b.type),We=y(b.internalFormat,Ae,fe,b.colorSpace),D=b.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,ae=Q.dataReady,ye=w(b,ze);Xe(i.TEXTURE_CUBE_MAP,b);let ne;if(Ee){D&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,We,ze.width,ze.height);for(let j=0;j<6;j++){ne=me[j].mipmaps;for(let Se=0;Se<ne.length;Se++){let Ge=ne[Se];b.format!==Rn?Ae!==null?D?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,Ge.width,Ge.height,Ae,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,Ge.width,Ge.height,Ae,fe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,We,Ge.width,Ge.height,0,Ae,fe,Ge.data)}}}else{if(ne=b.mipmaps,D&&re){ne.length>0&&ye++;let j=Tt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,We,j.width,j.height)}for(let j=0;j<6;j++)if(se){D?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,me[j].width,me[j].height,Ae,fe,me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,me[j].width,me[j].height,0,Ae,fe,me[j].data);for(let Se=0;Se<ne.length;Se++){let ut=ne[Se].image[j].image;D?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,ut.width,ut.height,Ae,fe,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,We,ut.width,ut.height,0,Ae,fe,ut.data)}}else{D?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,fe,me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,We,Ae,fe,me[j]);for(let Se=0;Se<ne.length;Se++){let Ge=ne[Se];D?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ae,fe,Ge.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,We,Ae,fe,Ge.image[j])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function de(C,b,B,J,Q,Z){let Ce=s.convert(B.format,B.colorSpace),oe=s.convert(B.type),we=y(B.internalFormat,Ce,oe,B.colorSpace),Ee=n.get(b),se=n.get(B);if(se.__renderTarget=b,!Ee.__hasExternalTextures){let me=Math.max(1,b.width>>Z),ze=Math.max(1,b.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,we,me,ze,b.depth,0,Ce,oe,null):t.texImage2D(Q,Z,we,me,ze,0,Ce,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,se.__webglTexture,0,at(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(b.stencilBuffer,Q),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=at(b);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Z,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{let J=b.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Ce=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),we=y(Z.internalFormat,Ce,oe,Z.colorSpace),Ee=at(b);B&&_e(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,b.width,b.height):_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,we,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let Q=J.__webglTexture,Z=at(b);if(b.depthTexture.format===Ys)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===nr)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ye(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?le(b.__webglFramebuffer[0],C):le(b.__webglFramebuffer,C)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),Ue(b.__webglDepthbuffer[J],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ue(b.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,b,B){let J=n.get(C);b!==void 0&&de(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ye(C)}function I(C){let b=C.texture,B=n.get(C),J=n.get(b);C.addEventListener("dispose",A);let Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let we=0;we<b.mipmaps.length;we++)B.__webglFramebuffer[oe][we]=i.createFramebuffer()}else B.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)B.__webglFramebuffer[oe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let oe=0,we=Q.length;oe<we;oe++){let Ee=n.get(Q[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let we=Q[oe];B.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Ee=s.convert(we.format,we.colorSpace),se=s.convert(we.type),me=y(we.internalFormat,Ee,se,we.colorSpace,C.isXRRenderTarget===!0),ze=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)de(B.__webglFramebuffer[oe][we],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else de(B.__webglFramebuffer[oe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let oe=0,we=Q.length;oe<we;oe++){let Ee=Q[oe],se=n.get(Ee),me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,se.__webglTexture),Xe(me,Ee),de(B.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+oe,me,0),m(Ee)&&p(me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),Xe(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let we=0;we<b.mipmaps.length;we++)de(B.__webglFramebuffer[we],C,b,i.COLOR_ATTACHMENT0,oe,we);else de(B.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,oe,0);m(b)&&p(oe),t.unbindTexture()}C.depthBuffer&&Ye(C)}function nt(C){let b=C.textures;for(let B=0,J=b.length;B<J;B++){let Q=b[B];if(m(Q)){let Z=_(C),Ce=n.get(Q).__webglTexture;t.bindTexture(Z,Ce),p(Z),t.unbindTexture()}}}let Be=[],Ne=[];function ve(C){if(C.samples>0){if(_e(C)===!1){let b=C.textures,B=C.width,J=C.height,Q=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),oe=b.length>1;if(oe)for(let Ee=0;Ee<b.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<b.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let se=n.get(b[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,Q,i.NEAREST),h===!0&&(Be.length=0,Ne.length=0,Be.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(Z),Ne.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<b.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);let se=n.get(b[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(C){return Math.min(r.maxSamples,C.samples)}function _e(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function He(C){let b=a.render.frame;l.get(C)!==b&&(l.set(C,b),C.update())}function zt(C,b){let B=C.colorSpace,J=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==ls&&B!==_i&&($e.getTransfer(B)===st?(J!==Rn||Q!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=Y,this.setTexture3D=te,this.setTextureCube=H,this.rebindTextures=gt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e}function T1(i,e){function t(n,r=_i){let s,a=$e.getTransfer(r);if(n===jn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Nl)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===jr||n===Qr||n===eo||n===to)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Va||n===Ha)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ka||n===Va)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ha)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===ec||n===tc||n===nc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ga)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ic)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===cc||n===lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:E1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends mi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,g=null,d=null,x=typeof XRWebGLBinding<"u",m=new nh,p={},_=t.getContextAttributes(),y=null,v=null,w=[],E=[],A=new Ke,R=null,M=new Rt;M.viewport=new St;let S=new Rt;S.viewport=new St;let P=[M,S],L=new ya,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let V=w[q];return V===void 0&&(V=new $s,w[q]=V),V.getTargetRaySpace()},this.getControllerGrip=function(q){let V=w[q];return V===void 0&&(V=new $s,w[q]=V),V.getGripSpace()},this.getHand=function(q){let V=w[q];return V===void 0&&(V=new $s,w[q]=V),V.getHandSpace()};function X(q){let V=E.indexOf(q.inputSource);if(V===-1)return;let de=w[V];de!==void 0&&(de.update(q.inputSource,q.frame,c||a),de.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",te);for(let q=0;q<w.length;q++){let V=E[q];V!==null&&(E[q]=null,w[q].disconnect(V))}F=null,z=null,m.reset();for(let q in p)delete p[q];e.setRenderTarget(y),g=null,f=null,u=null,r=null,v=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ue=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?nr:Ys,Ue=_.stencil?tr:qi);let Ye={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new An(f.textureWidth,f.textureHeight,{format:Rn,type:jn,depthTexture:new Hr(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new An(g.framebufferWidth,g.framebufferHeight,{format:Rn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(q){for(let V=0;V<q.removed.length;V++){let de=q.removed[V],Ue=E.indexOf(de);Ue>=0&&(E[Ue]=null,w[Ue].disconnect(de))}for(let V=0;V<q.added.length;V++){let de=q.added[V],Ue=E.indexOf(de);if(Ue===-1){for(let Ye=0;Ye<w.length;Ye++)if(Ye>=E.length){E.push(de),Ue=Ye;break}else if(E[Ye]===null){E[Ye]=de,Ue=Ye;break}if(Ue===-1)break}let le=w[Ue];le&&le.connect(de)}}let H=new U,ce=new U;function ge(q,V,de){H.setFromMatrixPosition(V.matrixWorld),ce.setFromMatrixPosition(de.matrixWorld);let Ue=H.distanceTo(ce),le=V.projectionMatrix.elements,Ye=de.projectionMatrix.elements,gt=le[14]/(le[10]-1),I=le[14]/(le[10]+1),nt=(le[9]+1)/le[5],Be=(le[9]-1)/le[5],Ne=(le[8]-1)/le[0],ve=(Ye[8]+1)/Ye[0],at=gt*Ne,_e=gt*ve,He=Ue/(-Ne+ve),zt=He*-Ne;if(V.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(zt),q.translateZ(He),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),le[10]===-1)q.projectionMatrix.copy(V.projectionMatrix),q.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Tt=gt+He,C=I+He,b=at-zt,B=_e+(Ue-zt),J=nt*I/C*Tt,Q=Be*I/C*Tt;q.projectionMatrix.makePerspective(b,B,J,Q,Tt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Te(q,V){V===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(V.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let V=q.near,de=q.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(de=m.depthFar)),L.near=S.near=M.near=V,L.far=S.far=M.far=de,(F!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,z=L.far),L.layers.mask=q.layers.mask|6,M.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Ue=q.parent,le=L.cameras;Te(L,Ue);for(let Ye=0;Ye<le.length;Ye++)Te(le[Ye],Ue);le.length===2?ge(L,M,S):L.projectionMatrix.copy(M.projectionMatrix),Xe(q,L,Ue)};function Xe(q,V,de){de===null?q.matrix.copy(V.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(V.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(V.projectionMatrix),q.projectionMatrixInverse.copy(V.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&g===null))return h},this.setFoveation=function(q){h=q,f!==null&&(f.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return p[q]};let $=null;function K(q,V){if(l=V.getViewerPose(c||a),d=V,l!==null){let de=l.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let Ue=!1;de.length!==L.cameras.length&&(L.cameras.length=0,Ue=!0);for(let I=0;I<de.length;I++){let nt=de[I],Be=null;if(g!==null)Be=g.getViewport(nt);else{let ve=u.getViewSubImage(f,nt);Be=ve.viewport,I===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let Ne=P[I];Ne===void 0&&(Ne=new Rt,Ne.layers.enable(I),Ne.viewport=new St,P[I]=Ne),Ne.matrix.fromArray(nt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(nt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),I===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ue===!0&&L.cameras.push(Ne)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(de[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<de.length;I++){let nt=de[I].camera;if(nt){let Be=p[nt];Be||(Be=new Gr,p[nt]=Be);let Ne=u.getCameraImage(nt);Be.sourceTexture=Ne}}}}for(let de=0;de<w.length;de++){let Ue=E[de],le=w[de];Ue!==null&&le!==void 0&&le.update(Ue,V,c||a)}$&&$(q,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}let Pe=new Pf;Pe.setAnimationLoop(K),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},vs=new Cn,C1=new xt;function R1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&g(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),d(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function I1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(d(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let E=e.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function l(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],v=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,S=R.length;M<S;M++){let P=R[M];if(g(P,E,M,w)===!0){let L=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],z=0;for(let X=0;X<F.length;X++){let Y=F[X],te=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,L+z,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,z),z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(_,y,v,w){let E=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let R=w[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function d(_){let y=_.uniforms,v=0,w=16;for(let A=0,R=y.length;A<R;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=M.length;S<P;S++){let L=M[S],F=Array.isArray(L.value)?L.value:[L.value];for(let z=0,X=F.length;z<X;z++){let Y=F[z],te=x(Y),H=v%w,ce=H%te.boundary,ge=H+ce;v+=ce,ge!==0&&w-ge<te.storage&&(v+=w-ge),L.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=te.storage}}}let E=v%w;return E>0&&(v+=w-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:h,update:c,dispose:p}}var pc=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let d=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=xn;let E=0,A=0,R=null,M=-1,S=null,P=new St,L=new St,F=null,z=new tt(0),X=0,Y=t.width,te=t.height,H=1,ce=null,ge=null,Te=new St(0,0,Y,te),Xe=new St(0,0,Y,te),$=!1,K=new Vr,Pe=!1,q=!1,V=new xt,de=new U,Ue=new St,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function gt(){return R===null?H:1}let I=n;function nt(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ne,!1),I===null){let N="webgl2";if(I=nt(N,T),I===null)throw nt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Be,Ne,ve,at,_e,He,zt,Tt,C,b,B,J,Q,Z,Ce,oe,we,Ee,se,me,ze,Ae,fe,We;function D(){Be=new Zm(I),Be.init(),Ae=new T1(I,Be),Ne=new Vm(I,Be,e,Ae),ve=new S1(I,Be),Ne.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),at=new Km(I),_e=new h1,He=new w1(I,Be,ve,_e,Ne,Ae,at),zt=new Gm(v),Tt=new Ym(v),C=new ip(I),fe=new zm(I,C),b=new Jm(I,C,at,fe),B=new Qm(I,b,C,at),se=new jm(I,Ne,He),oe=new Hm(_e),J=new l1(v,zt,Tt,Be,Ne,fe,oe),Q=new R1(v,_e),Z=new f1,Ce=new _1(Be),Ee=new Bm(v,zt,Tt,ve,B,g,h),we=new b1(v,B,Ne),We=new I1(I,at,Ne,ve),me=new km(I,Be,at),ze=new $m(I,Be,at),at.programs=J.programs,v.capabilities=Ne,v.extensions=Be,v.properties=_e,v.renderLists=Z,v.shadowMap=we,v.state=ve,v.info=at}D();let re=new ih(v,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=Be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(Y,te,!1))},this.getSize=function(T){return T.set(Y,te)},this.setSize=function(T,N,G=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,te=N,t.width=Math.floor(T*H),t.height=Math.floor(N*H),G===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Y*H,te*H).floor()},this.setDrawingBufferSize=function(T,N,G){Y=T,te=N,H=G,t.width=Math.floor(T*G),t.height=Math.floor(N*G),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(Te)},this.setViewport=function(T,N,G,W){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,N,G,W),ve.viewport(P.copy(Te).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,N,G,W){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,N,G,W),ve.scissor(L.copy(Xe).multiplyScalar(H).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){ve.setScissorTest($=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,G=!0){let W=0;if(T){let O=!1;if(R!==null){let ie=R.texture.format;O=ie===Na||ie===Ua||ie===Da}if(O){let ie=R.texture.type,pe=ie===jn||ie===qi||ie===Qs||ie===tr||ie===Pa||ie===La,be=Ee.getClearColor(),xe=Ee.getClearAlpha(),Oe=be.r,ke=be.g,Le=be.b;pe?(d[0]=Oe,d[1]=ke,d[2]=Le,d[3]=xe,I.clearBufferuiv(I.COLOR,0,d)):(x[0]=Oe,x[1]=ke,x[2]=Le,x[3]=xe,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Ee.dispose(),Z.dispose(),Ce.dispose(),_e.dispose(),zt.dispose(),Tt.dispose(),B.dispose(),fe.dispose(),We.dispose(),J.dispose(),re.dispose(),re.removeEventListener("sessionstart",Vn),re.removeEventListener("sessionend",dh),ji.stop()};function ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=at.autoReset,N=we.enabled,G=we.autoUpdate,W=we.needsUpdate,O=we.type;D(),at.autoReset=T,we.enabled=N,we.autoUpdate=G,we.needsUpdate=W,we.type=O}function ne(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let N=T.target;N.removeEventListener("dispose",j),Se(N)}function Se(T){Ge(T),_e.remove(T)}function Ge(T){let N=_e.get(T).programs;N!==void 0&&(N.forEach(function(G){J.releaseProgram(G)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,W,O,ie){N===null&&(N=le);let pe=O.isMesh&&O.matrixWorld.determinant()<0,be=ad(T,N,G,W,O);ve.setMaterial(W,pe);let xe=G.index,Oe=1;if(W.wireframe===!0){if(xe=b.getWireframeAttribute(G),xe===void 0)return;Oe=2}let ke=G.drawRange,Le=G.attributes.position,Ze=ke.start*Oe,rt=(ke.start+ke.count)*Oe;ie!==null&&(Ze=Math.max(Ze,ie.start*Oe),rt=Math.min(rt,(ie.start+ie.count)*Oe)),xe!==null?(Ze=Math.max(Ze,0),rt=Math.min(rt,xe.count)):Le!=null&&(Ze=Math.max(Ze,0),rt=Math.min(rt,Le.count));let Mt=rt-Ze;if(Mt<0||Mt===1/0)return;fe.setup(O,W,be,G,xe);let ft,ct=me;if(xe!==null&&(ft=C.get(xe),ct=ze,ct.setIndex(ft)),O.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*gt()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(O.isLine){let Fe=W.linewidth;Fe===void 0&&(Fe=1),ve.setLineWidth(Fe*gt()),O.isLineSegments?ct.setMode(I.LINES):O.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else O.isPoints?ct.setMode(I.POINTS):O.isSprite&&ct.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Fe=O._multiDrawStarts,yt=O._multiDrawCounts,et=O._multiDrawCount,dn=xe?C.get(xe).bytesPerElement:1,Ts=_e.get(W).currentProgram.getUniforms();for(let pn=0;pn<et;pn++)Ts.setValue(I,"_gl_DrawID",pn),ct.render(Fe[pn]/dn,yt[pn])}else if(O.isInstancedMesh)ct.renderInstances(Ze,Mt,O.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,yt=Math.min(G.instanceCount,Fe);ct.renderInstances(Ze,Mt,yt)}else ct.render(Ze,Mt)};function ut(T,N,G){T.transparent===!0&&T.side===$n&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,ho(T,N,G),T.side=di,T.needsUpdate=!0,ho(T,N,G),T.side=$n):ho(T,N,G)}this.compile=function(T,N,G=null){G===null&&(G=T),p=Ce.get(G),p.init(N),y.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==G&&T.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let be=ie[pe];ut(be,G,O),W.add(be)}else ut(ie,G,O),W.add(ie)}),p=y.pop(),W},this.compileAsync=function(T,N,G=null){let W=this.compile(T,N,G);return new Promise(O=>{function ie(){if(W.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){O(T);return}setTimeout(ie,10)}Be.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let it=null;function si(T){it&&it(T)}function Vn(){ji.stop()}function dh(){ji.start()}let ji=new Pf;ji.setAnimationLoop(si),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){it=T,re.setAnimationLoop(T),T===null?ji.stop():ji.start()},re.addEventListener("sessionstart",Vn),re.addEventListener("sessionend",dh),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,R),p=Ce.get(T,y.length),p.init(N),y.push(p),V.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(V,Fn,N.reversedDepth),q=this.localClippingEnabled,Pe=oe.init(this.clippingPlanes,q),m=Z.get(T,_.length),m.init(),_.push(m),re.enabled===!0&&re.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&Pc(ie,N,-1/0,v.sortObjects)}Pc(T,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ce,ge),Ye=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ye&&Ee.addToRenderList(m,T),this.info.render.frame++,Pe===!0&&oe.beginShadows();let G=p.state.shadowsArray;we.render(G,T,N),Pe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ie=N.cameras;if(O.length>0)for(let pe=0,be=ie.length;pe<be;pe++){let xe=ie[pe];mh(W,O,T,xe)}Ye&&Ee.render(T);for(let pe=0,be=ie.length;pe<be;pe++){let xe=ie[pe];ph(m,T,xe,xe.viewport)}}else O.length>0&&mh(W,O,T,N),Ye&&Ee.render(T),ph(m,T,N);R!==null&&A===0&&(He.updateMultisampleRenderTarget(R),He.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,N),fe.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Pe===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Pc(T,N,G,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){W&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(V);let pe=B.update(T),be=T.material;be.visible&&m.push(T,pe,be,G,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let pe=B.update(T),be=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ue.copy(pe.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(V)),Array.isArray(be)){let xe=pe.groups;for(let Oe=0,ke=xe.length;Oe<ke;Oe++){let Le=xe[Oe],Ze=be[Le.materialIndex];Ze&&Ze.visible&&m.push(T,pe,Ze,G,Ue.z,Le)}}else be.visible&&m.push(T,pe,be,G,Ue.z,null)}}let ie=T.children;for(let pe=0,be=ie.length;pe<be;pe++)Pc(ie[pe],N,G,W)}function ph(T,N,G,W){let O=T.opaque,ie=T.transmissive,pe=T.transparent;p.setupLightsView(G),Pe===!0&&oe.setGlobalState(v.clippingPlanes,G),W&&ve.viewport(P.copy(W)),O.length>0&&lo(O,N,G),ie.length>0&&lo(ie,N,G),pe.length>0&&lo(pe,N,G),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function mh(T,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new An(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?er:jn,minFilter:Kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let ie=p.state.transmissionRenderTarget[W.id],pe=W.viewport||P;ie.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);let be=v.getRenderTarget(),xe=v.getActiveCubeFace(),Oe=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(z),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ye&&Ee.render(G);let ke=v.toneMapping;v.toneMapping=xi;let Le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Pe===!0&&oe.setGlobalState(v.clippingPlanes,W),lo(T,G,W),He.updateMultisampleRenderTarget(ie),He.updateRenderTargetMipmap(ie),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let rt=0,Mt=N.length;rt<Mt;rt++){let ft=N[rt],ct=ft.object,Fe=ft.geometry,yt=ft.material,et=ft.group;if(yt.side===$n&&ct.layers.test(W.layers)){let dn=yt.side;yt.side=Jt,yt.needsUpdate=!0,gh(ct,G,W,Fe,yt,et),yt.side=dn,yt.needsUpdate=!0,Ze=!0}}Ze===!0&&(He.updateMultisampleRenderTarget(ie),He.updateRenderTargetMipmap(ie))}v.setRenderTarget(be,xe,Oe),v.setClearColor(z,X),Le!==void 0&&(W.viewport=Le),v.toneMapping=ke}function lo(T,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ie=T.length;O<ie;O++){let pe=T[O],be=pe.object,xe=pe.geometry,Oe=pe.group,ke=pe.material;ke.allowOverride===!0&&W!==null&&(ke=W),be.layers.test(G.layers)&&gh(be,N,G,xe,ke,Oe)}}function gh(T,N,G,W,O,ie){T.onBeforeRender(v,N,G,W,O,ie),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(v,N,G,W,T,ie),O.transparent===!0&&O.side===$n&&O.forceSinglePass===!1?(O.side=Jt,O.needsUpdate=!0,v.renderBufferDirect(G,N,W,O,T,ie),O.side=di,O.needsUpdate=!0,v.renderBufferDirect(G,N,W,O,T,ie),O.side=$n):v.renderBufferDirect(G,N,W,O,T,ie),T.onAfterRender(v,N,G,W,O,ie)}function ho(T,N,G){N.isScene!==!0&&(N=le);let W=_e.get(T),O=p.state.lights,ie=p.state.shadowsArray,pe=O.state.version,be=J.getParameters(T,O.state,ie,N,G),xe=J.getProgramCacheKey(be),Oe=W.programs;W.environment=T.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(T.isMeshStandardMaterial?Tt:zt).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",j),Oe=new Map,W.programs=Oe);let ke=Oe.get(xe);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===pe)return _h(T,be),ke}else be.uniforms=J.getUniforms(T),T.onBeforeCompile(be,v),ke=J.acquireProgram(be,xe),Oe.set(xe,ke),W.uniforms=be.uniforms;let Le=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=oe.uniform),_h(T,be),W.needsLights=ld(T),W.lightsStateVersion=pe,W.needsLights&&(Le.ambientLightColor.value=O.state.ambient,Le.lightProbe.value=O.state.probe,Le.directionalLights.value=O.state.directional,Le.directionalLightShadows.value=O.state.directionalShadow,Le.spotLights.value=O.state.spot,Le.spotLightShadows.value=O.state.spotShadow,Le.rectAreaLights.value=O.state.rectArea,Le.ltc_1.value=O.state.rectAreaLTC1,Le.ltc_2.value=O.state.rectAreaLTC2,Le.pointLights.value=O.state.point,Le.pointLightShadows.value=O.state.pointShadow,Le.hemisphereLights.value=O.state.hemi,Le.directionalShadowMap.value=O.state.directionalShadowMap,Le.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Le.spotShadowMap.value=O.state.spotShadowMap,Le.spotLightMatrix.value=O.state.spotLightMatrix,Le.spotLightMap.value=O.state.spotLightMap,Le.pointShadowMap.value=O.state.pointShadowMap,Le.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function xh(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function _h(T,N){let G=_e.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function ad(T,N,G,W,O){N.isScene!==!0&&(N=le),He.resetTextureUnits();let ie=N.fog,pe=W.isMeshStandardMaterial?N.environment:null,be=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ls,xe=(W.isMeshStandardMaterial?Tt:zt).get(W.envMap||pe),Oe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,rt=!!G.morphAttributes.color,Mt=xi;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ct=ft!==void 0?ft.length:0,Fe=_e.get(W),yt=p.state.lights;if(Pe===!0&&(q===!0||T!==S)){let nn=T===S&&W.id===M;oe.setState(W,T,nn)}let et=!1;W.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==yt.state.version||Fe.outputColorSpace!==be||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==xe||W.fog===!0&&Fe.fog!==ie||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==ke||Fe.morphTargets!==Le||Fe.morphNormals!==Ze||Fe.morphColors!==rt||Fe.toneMapping!==Mt||Fe.morphTargetsCount!==ct)&&(et=!0):(et=!0,Fe.__version=W.version);let dn=Fe.currentProgram;et===!0&&(dn=ho(W,N,O));let Ts=!1,pn=!1,ur=!1,vt=dn.getUniforms(),Sn=Fe.uniforms;if(ve.useProgram(dn.program)&&(Ts=!0,pn=!0,ur=!0),W.id!==M&&(M=W.id,pn=!0),Ts||S!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",T.projectionMatrix),vt.setValue(I,"viewMatrix",T.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(I,de.setFromMatrixPosition(T.matrixWorld)),Ne.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&vt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,pn=!0,ur=!0)}if(O.isSkinnedMesh){vt.setOptional(I,O,"bindMatrix"),vt.setOptional(I,O,"bindMatrixInverse");let nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),vt.setValue(I,"boneTexture",nn.boneTexture,He))}O.isBatchedMesh&&(vt.setOptional(I,O,"batchingTexture"),vt.setValue(I,"batchingTexture",O._matricesTexture,He),vt.setOptional(I,O,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",O._indirectTexture,He),vt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",O._colorsTexture,He));let wn=G.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&se.update(O,G,dn),(pn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,vt.setValue(I,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Sn.envMap.value=xe,Sn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),pn&&(vt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&cd(Sn,ur),ie&&W.fog===!0&&Q.refreshFogUniforms(Sn,ie),Q.refreshMaterialUniforms(Sn,W,H,te,p.state.transmissionRenderTarget[T.id]),rr.upload(I,xh(Fe),Sn,He)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(I,xh(Fe),Sn,He),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&vt.setValue(I,"center",O.center),vt.setValue(I,"modelViewMatrix",O.modelViewMatrix),vt.setValue(I,"normalMatrix",O.normalMatrix),vt.setValue(I,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let nn=W.uniformsGroups;for(let an=0,Lc=nn.length;an<Lc;an++){let Qi=nn[an];We.update(Qi,dn),We.bind(Qi,dn)}}return dn}function cd(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function ld(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,N,G){let W=_e.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),_e.get(T.texture).__webglTexture=N,_e.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let G=_e.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let hd=I.createFramebuffer();this.setRenderTarget=function(T,N=0,G=0){R=T,E=N,A=G;let W=!0,O=null,ie=!1,pe=!1;if(T){let xe=_e.get(T);if(xe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(xe.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(xe.__hasExternalTextures)He.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(xe.__boundDepthTexture!==Le){if(Le!==null&&_e.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(pe=!0);let ke=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?O=ke[N][G]:O=ke[N],ie=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?O=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[G]:O=ke,P.copy(T.viewport),L.copy(T.scissor),F=T.scissorTest}else P.copy(Te).multiplyScalar(H).floor(),L.copy(Xe).multiplyScalar(H).floor(),F=$;if(G!==0&&(O=hd),ve.bindFramebuffer(I.FRAMEBUFFER,O)&&W&&ve.drawBuffers(T,O),ve.viewport(P),ve.scissor(L),ve.setScissorTest(F),ie){let xe=_e.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,G)}else if(pe){let xe=N;for(let Oe=0;Oe<T.textures.length;Oe++){let ke=_e.get(T.textures[Oe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,G,xe)}}else if(T!==null&&G!==0){let xe=_e.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xe.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(T,N,G,W,O,ie,pe,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){ve.bindFramebuffer(I.FRAMEBUFFER,xe);try{let Oe=T.textures[be],ke=Oe.format,Le=Oe.type;if(!Ne.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&G>=0&&G<=T.height-O&&(T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(N,G,W,O,Ae.convert(ke),Ae.convert(Le),ie))}finally{let Oe=R!==null?_e.get(R).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,W,O,ie,pe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe)if(N>=0&&N<=T.width-W&&G>=0&&G<=T.height-O){ve.bindFramebuffer(I.FRAMEBUFFER,xe);let Oe=T.textures[be],ke=Oe.format,Le=Oe.type;if(!Ne.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,ie.byteLength,I.STREAM_READ),T.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+be),I.readPixels(N,G,W,O,Ae.convert(ke),Ae.convert(Le),0);let rt=R!==null?_e.get(R).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,rt);let Mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sf(I,Mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ie),I.deleteBuffer(Ze),I.deleteSync(Mt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,G=0){let W=Math.pow(2,-G),O=Math.floor(T.image.width*W),ie=Math.floor(T.image.height*W),pe=N!==null?N.x:0,be=N!==null?N.y:0;He.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,pe,be,O,ie),ve.unbindTexture()};let ud=I.createFramebuffer(),fd=I.createFramebuffer();this.copyTextureToTexture=function(T,N,G=null,W=null,O=0,ie=null){ie===null&&(O!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let pe,be,xe,Oe,ke,Le,Ze,rt,Mt,ft=T.isCompressedTexture?T.mipmaps[ie]:T.image;if(G!==null)pe=G.max.x-G.min.x,be=G.max.y-G.min.y,xe=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,ke=G.min.y,Le=G.isBox3?G.min.z:0;else{let wn=Math.pow(2,-O);pe=Math.floor(ft.width*wn),be=Math.floor(ft.height*wn),T.isDataArrayTexture?xe=ft.depth:T.isData3DTexture?xe=Math.floor(ft.depth*wn):xe=1,Oe=0,ke=0,Le=0}W!==null?(Ze=W.x,rt=W.y,Mt=W.z):(Ze=0,rt=0,Mt=0);let ct=Ae.convert(N.format),Fe=Ae.convert(N.type),yt;N.isData3DTexture?(He.setTexture3D(N,0),yt=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),yt=I.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),yt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let et=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ts=I.getParameter(I.UNPACK_SKIP_PIXELS),pn=I.getParameter(I.UNPACK_SKIP_ROWS),ur=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Oe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Le);let vt=T.isDataArrayTexture||T.isData3DTexture,Sn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let wn=_e.get(T),nn=_e.get(N),an=_e.get(wn.__renderTarget),Lc=_e.get(nn.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,an.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let Qi=0;Qi<xe;Qi++)vt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,O,Le+Qi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(N).__webglTexture,ie,Mt+Qi)),I.blitFramebuffer(Oe,ke,pe,be,Ze,rt,pe,be,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||_e.has(T)){let wn=_e.get(T),nn=_e.get(N);ve.bindFramebuffer(I.READ_FRAMEBUFFER,ud),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,fd);for(let an=0;an<xe;an++)vt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wn.__webglTexture,O,Le+an):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,wn.__webglTexture,O),Sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,ie,Mt+an):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,ie),O!==0?I.blitFramebuffer(Oe,ke,pe,be,Ze,rt,pe,be,I.COLOR_BUFFER_BIT,I.NEAREST):Sn?I.copyTexSubImage3D(yt,ie,Ze,rt,Mt+an,Oe,ke,pe,be):I.copyTexSubImage2D(yt,ie,Ze,rt,Oe,ke,pe,be);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Sn?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(yt,ie,Ze,rt,Mt,pe,be,xe,ct,Fe,ft.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(yt,ie,Ze,rt,Mt,pe,be,xe,ct,ft.data):I.texSubImage3D(yt,ie,Ze,rt,Mt,pe,be,xe,ct,Fe,ft):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ie,Ze,rt,pe,be,ct,Fe,ft.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ie,Ze,rt,ft.width,ft.height,ct,ft.data):I.texSubImage2D(I.TEXTURE_2D,ie,Ze,rt,pe,be,ct,Fe,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,et),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ts),I.pixelStorei(I.UNPACK_SKIP_ROWS,pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ur),ie===0&&N.generateMipmaps&&I.generateMipmap(yt),ve.unbindTexture()},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};function Yi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var $t=1,Kt=2,Me=3,zf=4,ue=5,P1=6,Re=7,mt=8,ar=9,Ff=new Hi,L1=new js(.5,10,7),D1=new Xr(.55,0),Of=new Wr(.5,.5,1,12),U1=new Bn,N1=new qr(.38,.12,7,20),F1=new U(0,1,0),yi=new U,Bf=new Ve,rh=new On,O1=new Cn,B1=new U,z1=new U,oh=new xt,pt=class{constructor(){ee(this,"positions",[]);ee(this,"normals",[]);ee(this,"color",[]);ee(this,"indices",[]);ee(this,"uvs",[]);ee(this,"root",new xt)}frame(e,t,n,r,s){let a=this.root;this.root=a.clone().multiply(new xt().makeRotationY(r).setPosition(e,t,n)),s(),this.root=a}shape(e,t,n,r,s,a,o,h,c=0,l=0,u=0,f=0,g){Number.isNaN(l)||rh.setFromEuler(O1.set(l,u,f,"YXZ")),oh.compose(B1.set(t,n,r),rh,z1.set(s,a,o)).premultiply(this.root),Bf.getNormalMatrix(oh);let{position:d,normal:x,uv:m}=e.attributes,p=this.positions.length/3,_=(h>>16)/255,y=(h>>8&255)/255,v=(h&255)/255;for(let w=0;w<d.count;w++)yi.fromBufferAttribute(d,w).applyMatrix4(oh),this.positions.push(yi.x,yi.y,yi.z),yi.fromBufferAttribute(x,w).applyNormalMatrix(Bf),this.normals.push(yi.x,yi.y,yi.z),this.color.push(_,y,v,c),g?this.uvs.push(g[0]+m.getX(w)*g[2],g[1]+m.getY(w)*g[3]):this.uvs.push(0,0);if(e.index)for(let w=0;w<e.index.count;w++)this.indices.push(e.index.getX(w)+p);else for(let w=0;w<d.count;w++)this.indices.push(w+p)}b(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(Ff,e,t,n,r,s,a,o,h,c,l,u)}s(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(L1,e,t,n,r,s,a,o,h,c,l,u)}r(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(D1,e,t,n,r,s,a,o,h,c,l,u)}c(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(Of,e,t,n,r,s,a,o,h,c,l,u)}ring(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(N1,e,t,n,r,s,a,o,h,c,l,u)}label(e,t,n,r,s,a,o=0,h=0){this.shape(U1,e,t,n,r,s,1,16777215,P1,h,o,0,a)}line(e,t,n,r,s=0,a=!1){let o=yi.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),h=o.length();rh.setFromUnitVectors(F1,o.normalize()),this.shape(a?Ff:Of,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,h,n,r,s,NaN)}panel(e,t,n,r,s,a,o=0){let h=[e,t,n,r].map(u=>new U(...u).applyMatrix4(this.root)),c=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();c.dot(new U(...s).transformDirection(this.root))<0&&(c.negate(),h.reverse());let l=this.positions.length/3;for(let u of h)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((a>>16)/255,(a>>8&255)/255,(a&255)/255,o),this.uvs.push(0,0);this.indices.push(l,l+1,l+2,l,l+2,l+3)}mesh(e){let t=new wt;return t.setAttribute("position",new je(this.positions,3)),t.setAttribute("normal",new je(this.normals,3)),t.setAttribute("coat",new je(this.color,4)),t.setAttribute("uv",new je(this.uvs,2)),t.setIndex(this.indices),new Pt(t,e)}};function kf(i=512){let e=Zt(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let a=Float32Array.from({length:s*s},()=>e()-.5);for(let o=0;o<i*i;o++){let h=o%i*s/i,c=Math.floor(o/i)*s/i,l=Math.floor(h),u=Math.floor(c),f=h-l,g=c-u,d=(l+1)%s,x=(u+1)%s;n[o]+=((a[l+u*s]*(1-f)+a[d+u*s]*f)*(1-g)+(a[l+x*s]*(1-f)+a[d+x*s]*f)*g)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new kr(t,i,i);return r.wrapS=r.wrapT=qs,r.generateMipmaps=!0,r.minFilter=Kn,r.magFilter=_n,r.needsUpdate=!0,r}function k1(){let i=Yi(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of Wn)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of Wn)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new Zn(i.canvas);return e.flipY=!1,e}function V1(){let i=Yi(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,a){let o=i.createRadialGradient(n,r,0,n,r,s);o.addColorStop(0,a),o.addColorStop(.43,a+"95"),o.addColorStop(1,a+"00"),i.fillStyle=o,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])e(n,6.62,4.56,"#83c5b1"),e(n,15.37,4.21,"#bd813e");e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new Zn(i.canvas);return t.flipY=!1,t}var H1=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],G1=`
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
}`,W1=`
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
    ${H1.map(([i,e,t,n,r,s,a,o])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${a})${o?"*flick":""},n,v,shine);`).join(`
`)}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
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
}`;function Vf(i,e,t){return new Lt({vertexShader:G1,fragmentShader:W1,uniforms:{noiseMap:{value:e},ao:{value:k1()},spill:{value:V1()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new U}}})}function Hf(i){let e=new Lt({side:Jt,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Pt(new js(104,32,18),e);return t.renderOrder=-1,t}var X1={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function Gf(i,e=!1){let t=i.getContext("2d"),n=Zt(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(o,h,c){t.save(),t.translate(1,h),t.scale(c,1),t.fillStyle="#eae8d9";for(let l of o)t.fill(new Path2D(X1[l]),"evenodd"),t.translate(l==="E"?66:l==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let o=0;o<(e?6500:35e3);o++){let h=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let l=n()**7+.15;if(t.fillRect(h,c,l,l*n()*2),o%97===0){t.fillRect(h,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(h+n()*11,c+n()*2,.9,.56)}}for(let o=0;o<26;o++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let h=n()*510,c=n()*247;t.beginPath(),t.moveTo(h,c);for(let l=0;l<6;l++)h+=n()*3-2.5,c+=n()*3,t.lineTo(h,c);t.stroke()}let s=Yi(160,160),a=s.createImageData(160,160);for(let o=0;o<a.data.length;o+=4){let h=n()*255;a.data[o]=a.data[o+1]=a.data[o+2]=h,a.data[o+3]=255}s.putImageData(a,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var cr=2369332,gc=4674141,q1=7565927,Wf=3161666,xc=1119771,Y1=new U(0,1,0),ti=i=>{let e=Wt(i,0,1);return e*e*(3-2*e)},_c=class{constructor(e,t){ee(this,"root",new It);ee(this,"bent");ee(this,"open");ee(this,"sleeve");ee(this,"anchor",new U);ee(this,"axis",new U);ee(this,"side");this.side=t;let n=s=>{let a=new pt;a.s(0,0,-.023,.139,.098,.144,cr,Re),a.s(0,.029,-.026,.13,.072,.121,gc,Re),a.b(0,.061,-.023,.062,.008,.05,cr,Re,.04),a.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let o=0;o<4;o++){let h=(o-1.5)*.031*t,c=[.88,1,.96,.81][o];if(a.s(h,.04,-.076,.036,.057,.061,xc,Re),a.s(h,.054,-.071,.029,.032,.043,5200225,0,-.24),s)a.s(h,.009,-.091,.036,.091*c,.051,cr,Re,-.13),a.s(h,-.035,-.074,.035,.038,.067,gc,Re,.45),a.b(h,.025,-.115,.026,.007,.005,q1,Re);else{let l=.092*c;a.s(h,.031,-.052-l*.62,.034,.042,l,gc,Re,-.12),a.s(h,.002,-.061-l,.032,.059,.037,cr,Re,.48),a.s(h,.043,-.059-l*.79,.029,.017,.024,xc,Re)}}return a.s(-.057*t,-.017,-.038,.052,.069,.094,gc,Re,.34,.19*t),a.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,cr,Re,.22,(s?-.81:.34)*t),a.c(0,0,.027,.126,.057,.126,xc,Re,Math.PI/2),a.c(0,0,.01,.13,.012,.13,5792102,Re,Math.PI/2),a.b(0,.062,.029,.079,.012,.035,2436144,Re),a.b(.013*t,.071,.029,.029,.006,.014,15302976,ue),a.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new pt;r.c(0,.5,0,.158,1,.158,Wf,Re);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,Wf,Re,.12*t);r.c(0,.899,0,.151,.155,.151,xc,Re),r.c(0,.856,0,.154,.03,.154,8409913,Re),r.c(0,.99,0,.128,.05,.128,cr,Re),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,a,o){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,a,o,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(Y1,this.axis.normalize())}},yc=class{constructor(e,t){ee(this,"arms");this.arms=[new _c(t,-1),new _c(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=ti(r/.14)*(1-ti((r-.8)/.2));for(let a of this.arms){let o=(e.climb.ride.up?1:-1)*r*6*Math.PI+a.side*Math.PI/2;a.pose(a.side*.215*n,-.44+(.425+.152*Math.sin(o))*s,-.37-(.14+.07*Math.cos(o))*s,!1,1.18-.25*Math.cos(o),a.side*.23,a.side*.07)}return s}for(let[s,a]of this.arms.entries()){let o=Wt((r-.077*s)/.923,0,1),h=ti(o/.33),c=ti((o-.35)/.65);a.pose(a.side*(.25-.066*h+.06*c)*n,-.412+.29*h-.286*c,-.298-.285*h+.35*c,!1,.24-.52*c,a.side*.16,a.side*.15)}return ti(r/.21)*(1-ti((r-.72)/.28))}if(e.swing>0){let r=vr-e.swing,s=ti((r-.016)/(br-.016)),a=ti((r-br-.017)/.284),o=s-a,h=Math.sin(Math.PI*o);return this.arms[0].pose((-.295+.268*o-.037*h)*n,-.366+.314*o+.11*h,-.223-.398*o+.025*h,!0,.14+.18*o,-.33+.09*o,-.52+.45*o),ti(r/.105)*(1-ti((r-.241)/.253))}return 0}};var lr=Math.PI,ah=11183243,vc=7413526,ch=2169114,bc=1250331;function Z1(){let i=Yi(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Pt(new Bn(1.58,1.31),new us({map:new Zn(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-lr/2,t}function J1(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new wt,n=[],r=[],s=Zt(i*742);for(let a=0;a<e.length;a++){let[o,h,c]=e[a];for(let l=0;l<20;l++){let u=l*lr/10,f=a*20+l,g=a*20+(l+1)%20;n.push(Math.sin(u)*(h+s()*.022),o-s()*(a===0?.186:.033),Math.cos(u)*(c+s()*.021)+(o-1)*.12),a>0&&r.push(f-20,g-20,g,g,f,f-20)}}return t.setAttribute("position",new je(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function $1(i,e){let t=new It,n=new It,r=new It;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],a=[6182216,6308416,3888475][e],o=[3750979,4472635,3749175][e],h=new pt,c=u=>{u.add(h.mesh(i)),h=new pt},l=Zt(e*465+952);h.shape(J1(e),0,0,0,1,1,1,a,Re),h.c(0,1.45,.119,.137,.21,.16,s,mt,.43),h.r(0,1.259,.203,.207,.334,.068,3550761,Re,.17);for(let u of[-1,1]){h.r(.111*u,1.294,.198,.09,.287,.083,8746858,Re,.18,0,-u*.44),h.b(.157*u,1.173,.137,.121,.13,.047,a,Re,.17,.58*u,.14*u),h.b(.157*u,1.221,.153,.135,.04,.042,7563099,Re,.17,.58*u,.14*u);for(let f=0;f<5;f++)h.r(u*(.09+l()*.12),.833+l()*.36,.12,.072,l()*.16,.052,5058857,Re,.16,.6*u,l());h.s(.19*u,1.35,.084,.204,.124,.216,a,Re)}for(let u=0;u<19;u++)h.r((l()-.5)*.2,1.33-l()*.26,.224,.01+l()*.024,.03+l()*.104,.019,l()>.35?5250074:vc,Re,.21,.14,l()-.5);h.b(0,1,.167,.031,.379,.013,3550500,Re,.11);for(let u=0;u<5;u++)h.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,ah);if(e===2)for(let u of[-1,1])h.b(.141*u,1.26,.194,.052,.261,.02,13865273,Re,.18,.38*u,-.06*u);c(n),h.s(0,.15,.029,.241,.288,.258,s,mt,.12),h.r(0,.069,.069,.202,.141,.195,8416857,mt),h.r(0,.011,.112,.143,.093,.135,5974821,mt,.45),h.s(0,.051,.152,.153,.105,.058,ch,Re),h.r(0,-.004,.138,.149,.065,.091,s,mt,.07);for(let u=-3;u<=3;u++)h.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+l()*.016,.012,ah,mt,.14,0,l()*.26),u!==1&&h.b(u*.014,.023,.179-.001*u*u,.012,.008+l()*.015,.011,ah,mt,.24,0,-l()*.31);h.r(0,.133,.16,.047,.09,.063,s,mt,-.29),h.r(0,.104,.183,.042,.025,.022,ch,mt);for(let u of[-1,1]){h.r(.114*u,.13,.022,.044,.084,.047,s,mt),h.r(.073*u,.112,.121,.073,.06,.079,s,mt,-.11,0,u*.36),h.s(.052*u,.158,.143,.092,.07,.046,2958369,Re,0,.23*u,.1*u),h.s(.05*u,.159,.166,.041,.028,.019,16742676,ue,0,.17*u,.18*u),h.s(.05*u,.159,.176,.016,.016,.008,16777133,ue),h.r(.055*u,.19,.137,.118,.049,.067,s,mt,.27,.31*u,.3*u),h.r(.085*u,.058,.111,.042,.106,.051,7419690,mt,.4,0,-.21*u);for(let f=0;f<5;f++)h.r(u*(.035+l()*.043),l()*.065,.163,.012,.047,.022,vc,mt,.16,0,.13)}if(h.r(-.053,.238,.123,.051,.06,.028,6760224,mt,.6),e!==1){h.s(0,.219,-.024,.253,.182,.235,3223080,Re,-.14);for(let u=0;u<23;u++)h.r(l()*.158-.079,.284+l()*.023,.032+l()*.03,.035,l()*.078+.018,.067,ch,Re,-l(),l(),l())}else h.r(.044,.243,.09,.13,.086,.091,vc,mt);c(r);for(let u of[-1,1]){let f=new It,g=new It;n.add(f),f.position.set(.245*u,1.305,.041),f.add(g),g.position.set(.029*u,-.321,0),h.s(.006*u,-.093,0,.18,.356,.199,a,Re),h.c(.021*u,-.209,0,.154,.199,.15,a,Re,0,0,u*.064);for(let m=0;m<7;m++)h.r(.02*u+.05*Math.sin(m),-.31+l()*.036,.047*Math.cos(m),.07,l()*.117,.071,a,Re,.13);h.r(.026*u,-.31,0,.125,.102,.112,s,mt),c(f),h.s(0,-.112,0,.115,.28,.116,s,mt),h.c(0,-.24,0,.077,.147,.086,s,mt),h.r(u*.019,-.143,.029,.063,.135,.042,vc,mt,.19),h.s(0,-.334,0,.104,.143,.069,s,mt);for(let m=0;m<4;m++){let p=(m-1.5)*.025;h.c(p*1.2,-.41,.01,.021,.084,.023,s,mt,-.2,0,p*4),h.c(p*1.37,-.454+l()*.024,.038,.02,.054,.022,8672072,mt,-.89)}h.s(-u*.055,-.347,.028,.037,.099,.044,s,mt,-.52,0,-.54*u),c(g);let d=new It,x=new It;t.add(d),d.position.set(u*.126,.852,0),d.add(x),x.position.set(0,-.42,0),h.s(0,-.159,0,.22,.556,.249,o,Re),h.c(0,-.335,0,.176,.195,.19,o,Re),h.r(0,-.383,.052,.16,.137,.111,e===1?6570292:o,Re),c(d),h.c(0,-.175,0,.15,.374,.159,o,Re),h.s(0,-.118,-.021,.17,.308,.188,o,Re),h.b(0,-.36,.046,.177,.126,.295,2433314,Re),h.s(0,-.357,.147,.175,.117,.19,2433314,Re),h.b(0,-.415,.063,.18,.034,.34,bc,Re),c(x)}return t}var Mc=class{constructor(e,t){ee(this,"world");ee(this,"models");ee(this,"shade",Z1());ee(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>$1(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new It,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,a]=r.children,[o,h,c]=s.children,[l,,u,f]=o.children,g=Math.min(1,n.dead*2.1),d=n.walk,x=n.pain/.15,m=Math.sin(n.wind/.34*lr),p=Yt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;a.visible=!n.climb&&n.grounded,r.position.set(n.x,p,n.z),r.rotation.y=n.yaw,a.position.y=.024,a.scale.y=1+g,s.scale.set(n.scale,Mo(n),n.scale),s.position.y=(.025*Math.sin(2*d)+.012*Math.sin(4*t+n.id))*(1-g)+g*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-g*1.61+_*.29-y*.165,o.rotation.set(.105+m*.27-x*.32+.041*Math.sin(d),.15*Math.cos(d),.064*Math.cos(d)+.026),l.rotation.set(-.123+x*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(d+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,w]of[h,c].entries()){let E=d+v*lr,A=v===0?u:f;w.rotation.x=-Math.sin(E)*.535-.055-_*(v?.33:1.07),w.children[0].rotation.x=Math.max(0,Math.cos(E))*.71+.08,A.rotation.set(-.58-.51*v+.35*Math.sin(E)-m*.6+x*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(E))*(v*2-1)),A.children[0].rotation.x=-.45+.23*Math.sin(E+1)}}}},Sc=class{constructor(e){ee(this,"camera",new Rt(58,1,.01,4));ee(this,"stage",new fs);ee(this,"rig",new It);ee(this,"hands");ee(this,"cell");ee(this,"flash");ee(this,"mat");this.mat=new Lt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new yc(this.stage,this.mat);let t=new pt,n=1777962,r=4278868,s=9016732,a=13075789,o=16752424,h=6813695,c=(l,u,f,g,d=0,x=0,m=0)=>t.c(x,m,l,u,f,u,g,d,lr/2);c(-.16,.129,.67,n),c(-.34,.109,.31,h,ue);for(let l=0;l<10;l++)c(-.45+l*.022,.134,.013,l%3===0?a:r);for(let l of[-1,1]){t.b(.062*l,.016,-.405,.018,.04,.341,s),t.b(.078*l,-.005,-.456,.013,.018,.205,h,ue),t.b(.07*l,.029,-.501,.014,.032,.068,a),t.b(.069*l,-.021,-.029,.024,.128,.285,r),t.b(.082*l,-.004,-.035,.006,.027,.257,a),t.b(.054*l,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*l,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,bc);for(let l=0;l<11;l++)t.b(0,.086,.154-l*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,a),t.b(0,.146,-.044,.004,.004,.004,16731164,ue);for(let l=0;l<5;l++)t.b(-.054,.086,.023+l*.021,.011,.005,.012,h,ue);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,bc);for(let l=0;l<4;l++)t.b(-.031+l*.02,.022,.204,.013,.022,.004,l===3?o:h,ue);for(let l of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,l,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let l of[-1,1]){let u=.061*l,f=l<0?-.197:.112;t.s(u,-.116,f,.154,.166,.207,2631466,Re,-.32);for(let g=0;g<4;g++)t.s(u*1.26,-.064,f-.075+g*.041,.054,.117,.044,3355191,Re,.16,0,-.26),t.b(u*1.58,-.056,f-.068+g*.041,.021,.047,.03,2434342,Re,.09,0,.21);t.s(u*1.31,-.048,f+.041,.069,.111,.063,2369067,Re,-.84),t.line([u,-.144,f+.032],[u*3.5,-.37,f+.316],.19,3291968,Re),t.line([u*1.39,-.176,f+.073],[u*1.68,-.205,f+.107],.182,1514015,Re)}this.rig.add(t.mesh(this.mat)),t=new pt,c(.009,.075,.251,n,0,-.102,.024);for(let l=0;l<7;l++)c(-.086+l*.029,.078,.016,a,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,h,ue,-.102,.024),c(.157,.036,.014,bc,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new pt;for(let l=0;l<7;l++)t.r(0,0,-.62,.053,.073,.28,l%2===0?12845055:3592191,ue,Math.sin(l*2)*.41,Math.cos(l*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,a=r.moving*(1-.84*s),o=Math.sin(r.reload/Sr*lr);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let h=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(h*.109+c*(1-s)+Math.sin(r.bob)*a*.014-o*.07,-h*.49-.146-(1-s)*(n<1?.171:.084)+.007*a*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+o*.024+r.kick*.015,-.51+r.kick*.052-.018*o),this.rig.rotation.set(-h*.26+(1-s)*.066+r.kick*.09+o*.53,(1-s)*.154+o*.54,(1-s)*(-.054+a*.045*Math.sin(r.bob))-o*.54,"YXZ"),this.cell.position.set(-.062*o,0,.21*o),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var hr=Math.PI,In=4739418,Nt=1317667,K1=14000963,Zi=16757818,qf=16379592,Xf=1722706,j1=8912877,Yf=12074532,lh=.15;function Zf(i,e){for(let s of mr){let a=new pt,o=s.side;for(let h of ts.filter(c=>c.tower===s)){let{high:c,low:l,hole:u,plane:f,dir:g}=h,d=c.h+lh,x=l.h+lh;for(let A of As.get(c)){let{x:R,z:M,w:S,d:P}=A;a.b(R,d-.092,M,S,.127,P,2304304);let L=Math.ceil(P/.145);for(let F=0;F<L;F++)a.b(R,d-.016,M+(F+.5-L/2)*P/L,S,.032,.039,In)}let{x:m,z:p,w:_,d:y}=c,v=o*(Gt+.035);a.b(v,d-.077,p,.1,.17,y,Nt),a.b(v,d+.988,p,.076,.071,y,In),a.b(v,d+.394,p,.047,.044,y,3554370);for(let A=-12;A<=12;A++){let R=A%6===0;a.b(v,d+.48,p+A*.239,R?.065:.033,.984,R?.062:.033,R?In:3554370),R&&a.b(v,d+.084,p+A*.239,.094,.16,.084,Nt)}for(let A of[-1,1]){let R=p+A*(y/2-.042);a.b(m,d-.089,R,_,.19,.093,Nt),a.b(m,d+.987,R,_,.066,.071,In),a.b(m,d+.396,R,_,.04,.04,3554370);for(let M=1;M<11;M++)a.b(o*(Gt+M*.236),d+.477,R,.042,1,.047,3554370);a.line([v,d-.138,R],[o*10.31,d-.958,R],.079,3554370,0,!0),a.b(o*10.26,d-.9,R,.129,.33,.18,Nt)}let w=d-x;for(let A of[-1,1]){let R=h.x+A*.465;a.b(R,x+w*.5+.404,f,.061,w+.808,.09,In),a.b(R,x+w*.5,f-g*.051,.049,w,.012,6844537);for(let S of[x+.13,d-.123,d+.765])a.b(R,S,f,.096,.11,.127,Nt);a.b(R,d+.62,f,.071,.22,.097,9929315);let M=u.x+A*u.w*.5;a.b(M,d-.066,u.z,.054,.152,u.d,3554370),a.b(M,d+.861,u.z,.056,.059,u.d,6844537),a.b(M,d+.431,u.z,.042,.037,u.d,3554370);for(let S of[-1,1])a.b(M,d+.435,u.z+S*(u.d-.05)/2,.062,.872,.057,In);a.line([R,d+.78,f],[M,d+.858,f],.053,In,0,!0),a.b(M,d+.705,u.z-g*(u.d-.05)/2,.065,.122,.063,9929315)}let E=Math.round(w/.3);for(let A=1;A<=E;A++){let R=x+A*w/E;a.b(h.x,R,f,.914,.054,.073,6844537),a.b(h.x,R+.029,f,.754,.009,.07,10656905)}a.b(h.x,d-.062,u.z-g*u.d/2,u.w,.135,.055,9929315)}i.add(a.mesh(e))}}function Jf(i,e,t,n,r){let s=De+lh,a=s+2.8,o=Zi,h=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,$t),i.b(0,(a+t)/2,-4.08,14,t-a,8.16,r,$t);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,$t),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,$t),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,Nt),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,o,ue),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,Me),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,Nt);for(let l=-4;l<=4;l++)i.b(c*2.64,s+1.5+l*.16,-.23,1.38,.11,.055,In,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,Me),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,Me),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,Me),i.b(0,s+2.6,.108,2.62,.41,.207,Nt),i.label(0,s+2.61,.226,2.39,.338,e.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,Nt),i.label(0,s+2.48,-.21,1.06,.279,e.exit,hr);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,Nt);for(let u=0;u<5;u++){let f=-1.41-.775*u;i.b(c*3.48,s+1.18,f,.75,2.28,.737,u===1?3428948:5138021);for(let g of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+g,f,.036,.036,.43,Nt);i.b(c*3.07,s+1.16,f+.25,.065,.25,.061,K1),i.b(c*3.088,s+1.646,f,.028,.1,.217,13354670)}let l=c===1?-4.1:-1.44;i.b(0,s+2.66,l,2.41,.096,.35,Nt);for(let u of[-1,1])i.b(0,s+2.6,l+u*.083,2.21,.05,.046,qf,ue)}i.b(0,s+.5,-4.998,4.55,1,.99,h,Me),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,Me),i.b(0,s+1.93,-5.452,3.15,1.11,.11,Nt),i.label(0,s+2.08,-5.389,2.71,.56,e.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,In),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,Nt),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,h);for(let l=-2;l<=2;l++)i.b(1.45*c+l*.11,s+1.31,-4.54,.061,l%2?.11:.19,.035,o,ue)}i.b(0,s+1.059,-4.76,.721,.034,.51,Nt)}function $f(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,Xf),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*hr/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,Zi,ue),i.b(t*1.194,.99,-.52,.079,.414,4.13,Xf);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,Nt)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*hr/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?Yf:Zi,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,Zi,ue),i.b(.63*t,2.42,1.02,.177,.062,.063,qf,ue)}i.b(0,2.345,.883,2.04,.08,.468,Nt),i.b(0,2.462,.95,1.42,.138,.16,Zi,ue),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,In);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,Nt),i.label(0,2.275,-2.88,1.279,.222,e.power,hr);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,In);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,j1,ue)}}function Kf(i,e,t){let n=new pt;n.ring(0,.126,0,.303,.303,.47,Zi,ue),n.b(0,-.123,0,.056,.311,.039,Zi,ue);for(let a of[-.234,-.146])n.b(.047,a,0,.103,.044,.038,Zi,ue);n.b(-.139,-.088,0,.161,.223,.043,Yf,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,Is.z),i.add(r),n=new pt,n.b(0,0,0,1.428,.981,.061,In);for(let a=-5;a<=5;a++)n.b(0,.083*a,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,Nt),n.label(0,.04,-.11,.684,.309,t.live,hr),n.b(0,-.179,-.112,.612,.033,.036,16737070,ue);let s=n.mesh(e);return s.position.set(ln.x,1.668,ln.z-.172),i.add(s),a=>{r.visible=a.task==="search",r.position.y=5.725+.062*Math.sin(a.time*2.83),r.rotation.y=hr*.5+.7*Math.sin(a.time*1.83);let o=a.task==="open"?Math.max(0,Math.min(1,(a.notice-2.76)/.64)):1;s.scale.y=o,s.position.y=1.668+.49*(1-o),s.visible=o>.005}}var vi=Math.PI,qt=2106666,Q1=8489614,ex=1185563;function jf(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:Q1,a=t?Me:0,o=[0,0,1],h=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let l=1;l<c.length;l++){let[u,f,g]=c[l-1],[d,x,m]=c[l];i.panel([-.79,f,u],[.79,f,u],[.79,x,d],[-.79,x,d],h,e,a);for(let p of[-1,1]){let _=[p,.5,0];i.panel([.79*p,f,u],[p*g,f-.079,u],[p*m,x-.079,d],[.79*p,x,d],_,e,a),i.panel([p*g,f-.079,u],[p*g,.642,u],[p*m,.642,d],[p*m,x-.079,d],_,e,a),i.panel([p*g,.642,u],[p*g*.955,.305,u],[p*m*.955,.305,d],[p*m,.642,d],_,e,a),i.line([p*g,.648,u],[p*m,.648,d],.024,qt,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,qt),i.b(0,.547,-2.231,1.803,.494,.081,e,a),i.b(0,.507,2.234,1.696,.34,.084,e,a),i.b(0,.333,0,1.99,.116,2.071,e,a),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,Kt),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,Kt),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],h,e,a);for(let l of[-1,1]){let u=[l,0,0];i.panel([l*.946,.981,-1.552],[l*.938,.925,1.209],[l*.782,1.498,.411],[l*.787,1.512,-.807],u,r,Kt),i.panel([l*.964,.951,-1.578],[l*.967,.937,-1.236],[l*.796,1.515,-.634],[l*.785,1.517,-.811],u,e,a),i.line([l*.954,.918,1.232],[l*.78,1.498,.41],.068,e,0,!0),i.line([l*.958,.949,-1.57],[l*.786,1.51,-.796],.079,e,0,!0),i.line([l*.787,1.505,-.814],[l*.782,1.498,.401],.047,e,0,!0),i.line([l*.956,.945,-.345],[l*.789,1.507,-.255],.093,qt,0,!0),i.line([l*.955,.986,-1.53],[l*.955,.915,1.23],.035,s,0,!0),i.line([l*.969,.929,1.24],[l*.969,.78,2.07],.021,qt,0,!0),i.line([l*.56,.958,1.16],[l*.72,.852,1.958],.016,s,0,!0),i.line([l*.177,1.003,1.143],[l*.74,.964,1.123],.024,qt,0,!0),i.b(1.024*l,.993,.88,.188,.062,.115,qt),i.b(1.13*l,1.042,.903,.166,.115,.165,e,0,0,l*.14),i.b(1.13*l,1.046,.833,.154,.092,.032,s,Kt,0,l*.14);for(let f of[-.962,-.32,.935])i.line([1.025*l,.869,f],[1.024*l,.673,f],.016,qt,0,!0),i.line([1.024*l,.673,f],[.984*l,.364,f+.031],.014,qt,0,!0);for(let f of[-.765,-.15])i.b(1.028*l,.797,f,.035,.044,.191,s);for(let f of[-1.471,1.388]){i.c(1.016*l,.4,f,.858,.044,.858,790547,0,0,0,vi/2);let g=d=>[1.046*l,.394+Math.sin(d)*.437,f+Math.cos(d)*.437];for(let d=0;d<10;d++)i.line(g(d*vi/10),g((d+1)*vi/10),.044,e,0,!0);i.c(.982*l,.377,f,.753,.201,.753,ex,0,0,0,vi/2),i.c(1.088*l,.377,f,.47,.024,.47,qt,0,0,0,vi/2),i.ring(1.104*l,.377,f,.491,.491,.178,s,0,0,vi/2),i.c(1.127*l,.377,f,.146,.047,.146,s,0,0,0,vi/2);for(let d=0;d<7;d++){let x=2*vi*d/7;i.b(1.116*l,.377+.125*Math.sin(x),f+.125*Math.cos(x),.034,.042,.164,s,0,-x)}}i.b(l*.696,.675,2.193,.539,.197,.128,qt,0,0,l*.256),i.b(l*.693,.679,2.21,.525,.154,.131,t?qt:11059146,Kt,0,l*.256),i.b(l*.912,.68,2.145,.066,.135,.151,t?qt:12608293,0,0,l*.256),i.b(l*.731,.789,-2.222,.434,.18,.11,qt,0,0,-l*.124),i.b(l*.731,.797,-2.237,.391,.14,.127,t?qt:9381659,t?0:ue,0,-l*.124),i.b(l*.714,.818,-2.304,.242,.031,.021,t?qt:14834233,0,0,-l*.124)}i.b(0,.601,2.253,.862,.327,.091,qt);for(let l=0;l<5;l++)i.b(0,.518+l*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,a),i.b(0,.413,-2.268,1.884,.171,.146,e,a),i.b(0,.29,2.297,1.708,.073,.091,qt),i.b(0,.281,-2.248,1.645,.086,.101,qt),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],o,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,vi))}var Ct=.15,Qe=De+Ct,ed=-Math.PI/2,tx=-ed,Ft=2635065,Ji=8950930,hh=12373709,Qf=12831933,io=14147020,zn=1659468,wc=1130040,ni=10354653,so=15771720,ro=16763256,oo=1120800;function td(i,e,t,n){let r=Zt(244),s=new pt;function a(){i.add(s.mesh(e)),s=new pt}function o(d,x,m,p,_){s.b(d,x+.061,m,p+.18,.13,.37,Ft);for(let y of[-1,1])s.b(d,x-.02,m+y*.083,p,.062,.062,_,ue);n(d,x-.08,m,2.6,_,.31)}function h(d,x,m,p,_,y,v=ed){s.b(d,x,m,.098,_+.1,p+.1,oo),s.label(d+Math.sign(v)*.056,x,m,p,_,t[y],v)}function c(d,x,m,p){for(let[_,y]of[[p,.29*p],[.29*p,p]])s.b(d,x,m,.058,_,y,ni,ue)}for(let[d,x,m,p]of[[k.storeNorth,k.storeSouth,"prescriptions",ni],[k.north,k.south,"stairs",ro]]){let _=(d+x)/2,y=x-d;for(let v of[-1,1]){let w=_+v*(y/2+.025);s.b(10.07,1.65,w,.4,3.17,.164,Ft),s.b(9.85,1.62,w,.053,3.06,.086,Ji),s.b(9.835,1.57,w-v*.049,.062,2.86,.017,p,ue);for(let E=0;E<5;E++)s.b(9.807,.39+E*.56,w,.025,.042,.04,hh)}s.b(10.22,3.195,_,.59,.686,y+.21,Ft),s.c(10.25,3.09,_,.438,y-.056,.438,Ji,0,Math.PI/2);for(let v=0;v<4;v++)s.b(9.96,2.786+v*.087,_,.127,.078,y-.08,v===0?Ji:5792612);s.b(9.951,2.724,_,.22,.052,y-.05,oo),s.b(10.21,2.742,_,.063,.042,y-.23,p,ue);for(let v of[-1,1])s.b(9.874,2.795,_+v*y*.36,.08,.105,.18,Ft);h(9.816,2.952,_,m==="stairs"?1.67:1.87,.334,m),s.b(10.058,.156,_,.21,.023,y-.05,Ji),s.b(10.039,.17,_,.048,.012,y-.22,m==="stairs"?so:zn)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,Me);for(let d of[-1,1])s.b(14.21,.159,11+d*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+d*1.86,8.37,.21,.104,zn);for(let d of[11.93,16.58])o(d,3.225,11,1.48,ni);for(let[d,x]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(d,1.77,9.105,x,3.2,.071,5598567,Me),s.b(d,1.18,9.155,x,.166,.041,zn),s.b(d,.279,9.16,x,.22,.061,Ft);s.b(13.48,1.996,9.18,1.13,1.13,.083,wc),s.b(13.48,1.996,9.232,.82,.247,.044,ni,ue),s.b(13.48,1.996,9.234,.247,.82,.044,ni,ue),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,Me);for(let d of[.27,1.22,2.91])s.b(14.25,d,12.815,8.45,.13,.098,d===.27?Ft:zn);s.b(14.02,2,12.79,2.88,.63,.076,Ft),s.label(14.02,2,12.74,2.71,.49,t.pharm,Math.PI),a(),s.b(14.14,.148,6.73,8.17,.015,4.69,Qf,ar);for(let d of[5.48,8.41])s.b(14,.159,d,7.95,.014,.096,zn);for(let d of[11.36,15.53])o(d,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,Me),s.b(14.25,2.829,4.65,8.42,.45,.077,zn),s.label(13.64,2.825,4.698,1.58,.415,t.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,Me),h(17.819,2.86,6.71,2.12,.476,"prescriptions");let l=[4621452,14846281,13392194,8882346,4228957,6397117];function u(d,x,m,p,_,y){let v=p/_,w=.31,E=l[0];for(let A=0;A<_;A++){if(A%3===0&&(w=.182+r()*.14,E=l[Math.floor(r()*l.length)]),r()<.22)continue;let R=d+(A-(_-1)/2)*v,M=r()>.21?io:E;A%9===3?(s.c(R,x+w*.4,m,.134,w*.8,.134,10908231),s.c(R,x+w*.85,m,.132,w*.161,.132,hh),s.c(R,x+w*.425,m,.137,w*.345,.137,Qf)):(s.b(R,x+w/2,m,v*.89,w,.183,M,Me),s.b(R,x+w*.57,m+y*.094,v*.877,w*.28,.012,M===io?E:io))}}for(let d of Es){let{kind:x,x:m,z:p,w:_,d:y,h:v}=d;if(x==="rxShelves"||x==="rxIsland"){let w=x==="rxShelves",E=w?5:3;s.b(m,Ct+.117,p,_,.233,y,Ft),s.b(m,Ct+v*.5,w?p-.237:p,_,v,.091,zn);for(let A of[-1,1])s.b(m+A*(_/2-.032),Ct+v/2,p,.066,v,y,5862512);for(let A=0;A<E;A++){let R=Ct+.248+A*(w?.403:.341);s.b(m,R,p,_,.047,y,13488584);for(let M of w?[1]:[-1,1])s.b(m,R,p+M*y*.5,_,.055,.022,3626582),u(m,R+.028,p+M*(y/2-.144),_-.103,w?30:10,M)}if(s.b(m,Ct+v,p,_+.01,.076,y+.012,zn),w){s.b(m,Ct+v-.058,p+.256,_,.021,.044,ni,ue);for(let A=-1;A<=1;A++)s.b(m+A*_/4,Ct+v/2,p,.042,v,y,6720647)}else c(m-_*.5-.024,.846,p,.489)}else if(x==="rxDrawers"){s.b(m,Ct+v/2,p,_-.06,v,y,Ft);for(let w=0;w<6;w++)for(let E=0;E<6;E++){let A=.454+w*.371,R=p+(E-2.5)*.639;s.b(m-.22,A,R,.061,.345,.607,E===3&&w===2?5399907:10596775),s.b(m-.27,A+.076,R,.054,.048,.224,Ft)}}else{s.b(m,Ct+(v-.06)*.5,p,_-.075,v-.06,y-.07,wc,Me);for(let E of[-1,0,1])s.b(m-_*.5+.021,.673,p+E*.77,.04,.773,.714,zn);s.b(m,Ct+v-.04,p,_,.08,y,14801341,Me),s.b(m-_*.5,Ct+v-.104,p,.03,.035,y-.09,ni,ue),c(m-_*.5-.022,.659,p,.51),s.b(m,1.228,p-.54,.429,.103,.632,oo),s.c(m,1.424,p-.54,.083,.36,.083,Ft),s.b(m,1.577,p-.54,.089,.456,.678,oo,0,0,0,-.15),s.b(m-.053,1.577,p-.54,.02,.399,.591,2117714,ue,0,0,-.15);for(let E=0;E<4;E++)s.b(m-.099,1.692-E*.066,p-.54,.023,.018,.469-E*.047,10213833,ue);let w=yh;s.b(w.x,Ct+w.y-.018,w.z,.498,.032,.63,Ft);for(let E of[-1,1])s.b(w.x+E*.24,Ct+w.y+.021,w.z,.027,.062,.64,so),s.b(w.x,Ct+w.y+.021,w.z+E*.305,.485,.062,.027,so)}}for(let d=0;d<10;d++)s.b(14.79+r()*.7,.17+d*.001,7.02+r()*1.56,.12,.003,.198,io,Me,0,r()*3);a();let f=k.end-k.start;s.b(14.12,.149,Vt,8.26,.02,k.south-k.north,6648429,Me),s.b(14.17,2.097,k.south+.025,8.3,4.18,.096,9016976,Me),s.b(18.292,5.615,Vt,.224,2.828,k.south-k.north,10266017,Me),s.b((k.end+10.38)/2,Qe+.468,(k.rail+k.north)/2,k.end-10.38,.987,k.north-k.rail,4419427,Me),s.b((k.end+10.38)/2,Qe+.995,(k.rail+k.north)/2,k.end-10.38,.105,.302,Ft),s.b((k.end+10.38)/2,Qe+1.05,(k.rail+k.north)/2,k.end-10.38,.032,.25,so),s.b((k.end+10.38)/2,2.188,k.north+.023,k.end-10.38,4.08,.047,7438971,Me);for(let[d,x]of mo.entries()){let m=x.h+Ct,p=x.x-x.w*.5;s.b(x.x,Ct+x.h*.5,x.z,x.w,x.h,x.d,8094076,Me),s.b(x.x,m-.027,x.z,x.w+.018,.054,x.d,3489604,Me),s.b(p+.019,m+.004,x.z,.046,.014,x.d-.18,14726260),s.b(p-.006,m-.026,x.z,.018,.049,x.d-.18,12554330),s.b(p-.005,m-.151,x.z,.014,.042,x.d-.18,3621953);for(let _ of[-1,1]){let y=Vt+_*(x.d*.5-.087);s.b(x.x,m+.058,y,x.w+.006,.214,.116,wc),d%4===1&&(s.b(p-.005,m-.104,y-_*.293,.036,.082,.252,Ft),s.b(p-.029,m-.104,y-_*.293,.022,.045,.185,ro,ue))}}for(let d of[-1,1]){let x=Vt+d*((k.south-k.north)/2-.185);for(let m of[k.start+.09,k.start+f*.33,k.start+f*.66,k.end-.064]){let p=Ct+pr(m);s.c(m,p+.55,x,.051,.943,.051,Ji),s.c(m,p+.156,x,.112,.076,.112,Ft)}s.line([k.start,Ct+1.041,x],[k.end,Qe+1.041,x],.081,13338433),s.line([k.start,Ct+.586,x],[k.end,Qe+.586,x],.035,Ji)}s.b(18.14,Qe+.667,Vt,.091,1.316,k.south-k.north,zn),s.b(18.07,Qe+1.32,Vt,.061,.081,k.south-k.north,so),h(18.079,Qe+1.976,Vt-.05,1.132,.96,"floorTwo"),o(16.58,6.716,15.28,1.72,ro),o(12.33,6.72,15.28,1.24,ro);for(let d of[-1,1]){let x=Vt+d*1.68;s.b(10.76,3.66,x,.46,.2,.2,Ft),s.b(10.76,3.623,x,.34,.08,.234,ro,ue)}for(let d of Fc)s.b(d.x,Qe-.26,d.z,d.w,.48,d.d,7831160,Me),s.b(d.x,Qe-.009,d.z,d.w,.026,d.d,9742755,ar);s.b(14.25,Qe+2.767,10.985,8.46,.096,12.03,11186855,Me),s.b(14.25,Qe+1.39,4.73,8.46,2.8,1.46,7885381,$t),s.b(14.25,Qe+1.39,17.64,8.46,2.8,.72,7885381,$t),s.b(18.309,Qe+1.39,9.49,.258,2.8,8.06,11450025,Me);for(let[d,x]of[[k.stockNorth,9.72],[12.28,k.south]])s.b(10.39,Qe+1.39,(d+x)/2,.159,2.8,x-d,8413528,$t),s.b(10.489,Qe+1.39,(d+x)/2,.051,2.77,x-d,7902347,Me);for(let d of[-1,1]){let x=11+d*1.288;s.b(10.278,Qe+1.365,x,.378,2.78,.124,Ft),s.b(10.074,Qe+1.365,x,.036,2.72,.043,ni,ue),s.b(10.432,Qe+1.365,x,.131,2.72,.043,ni,ue)}for(let d of[8.2,13.8,16.6]){s.b(10.525,Qe+1.407,d,.038,1.766,1.432,oo);for(let x=0;x<9;x++)s.b(10.56,Qe+.687+x*.174,d,.064,.131,1.324,Ji,0,0,0,.214)}h(10.097,Qe+2.569,11,2.49,.356,"stockroom"),h(10.494,Qe+2.569,11,1.044,.369,"exit",tx),s.b(18.127,Qe+.662,9.44,.113,1.303,8.06,zn),s.b(18.042,Qe+1.313,9.47,.064,.083,8.022,hh),h(18.041,Qe+1.991,10.93,2.822,.557,"pharm"),c(17.972,Qe+.864,10.93,.652);let g=k.stockNorth+.38;s.b(14.32,Qe+1.17,g,7.59,2.34,.69,wc);for(let d=0;d<6;d++){let x=11.206+1.25*d;for(let m=0;m<4;m++){let p=Qe+.334+m*.563,_=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(x,p,g+.144,1.165,.481,.463,_,Me),s.b(x+.119,p,g+.383,.126,.485,.012,13219205),s.b(x-.267,p+.048,g+.386,.282,.149,.015,io),s.b(x-.267,p+.076,g+.4,.212,.025,.017,Ft),s.b(x,p-.26,g+.275,1.239,.041,.233,Ji)}s.b(x-.615,Qe+1.22,g+.37,.062,2.43,.073,Ft)}s.label(12.14,Qe+2.482,g+.41,1.036,.328,t.supply);for(let d of[12.29,16.16])o(d,Qe+2.554,8.21,2.12,14479335),o(d,Qe+2.554,11.763,2.12,ni);a()}var Et=Math.PI,Ot=3158326,bn=1251358,ii=11320256,Bt=13145933,$i=16760177,ws=9175027,Ki=6305578,bi=14010280,ao=9976622,Tc=11197183;function nd(i,e,t,n){let r=Zt(122),s=new pt,a=()=>{i.add(s.mesh(e)),s=new pt};function o(h,c,l,u,f=1.6){s.b(h,c+.071,l,f+.22,.1,.37,Ot);for(let g of[-.086,.086])s.b(h,c,l+g,f,.057,.054,u,ue);n(h,c-.055,l,2.3,u,.42)}for(let{x:h,z:c,w:l,d:u,h:f,finish:g}of es){let d=g==="concrete"||g==="shop";s.b(h,f/2,c,l,f,u,d?6315613:g==="rear"?7557440:7426122,d?Me:$t)}for(let h of[-1,1]){if(s.b(18.93*h,.052,-4.5,17.23,.173,53,6315611,Me),h<0)s.b(14.25*h,3.62,-4.5,8.5,.36,53,4736837,Me);else for(let[c,l]of[[-31,k.north],[k.south,22]])s.b(14.25,3.62,(c+l)/2,8.5,.36,l-c,4736837,Me);s.b(18.49*h,8.9,-4.5,.18,10,53,6769475,$t);for(let c of[-16,-9,-2,5,12,17])for(let l of[5.9,9.2,12.5])s.b(18.61*h,l,c,.13,1.82,1.32,bn),s.b(18.69*h,l,c,.05,1.61,1.14,r()<.13?12227427:2502713,Kt),s.b(18.76*h,l-.96,c,.52,.12,1.63,Ot),s.b(18.74*h,l,c,.055,.056,1.21,Ot);a()}for(let{id:h,side:c,z:l,size:u}of Mi){let f=h==="garage",g=h==="diner",d=h==="hotel",x=g?ws:h==="pharm"?10483116:f?Tc:$i,m=d||h==="rialto";for(let _ of f?[10]:[10,18.5]){s.b(c*_,3.31,l,.42,.62,u+.28,m?Ki:Ot),s.b(c*_,2.984,l,.43,.042,u+.12,x,ue);for(let y of[-1,1]){let v=l+y*(u/2+.056);s.b(_*c,1.58,v,.44,2.94,.16,m?Bt:ii),s.b(_*c,1.64,v-y*.062,.46,2.78,.028,x,ue)}_===18.5?(s.label(c*(_+.224),3.31,l,2.67,.49,t[h==="pharm"?"pharm":d?"laurel":g?"diner":h==="auto"?"shop":"theater"],c*Et/2),s.label(c*(_-.224),3.31,l,2.08,.4,t[c>0?"yard":"alley"],-c*Et/2)):s.label(c*10.23,3.29,l,1.21,.42,t.st,c*Et/2),n(_*c,2.9,l,3,x,.35)}if(h==="pharm"){td(i,e,t,n);continue}if(f||d||g)continue;let p=h==="rialto";for(let _ of[-1,1]){let y=l+_*(u/2-.034);for(let v of[.4,1.26,2.92])s.b(c*14.25,v,y,8.19,.095,.09,p?Bt:ii);for(let v of[11.2,13.3,15.32,17.31])if(s.b(c*v,1.65,y,.13,3.19,.14,p?Bt:Ot),p){s.b(c*v,1.86,y-_*.081,.66,1.81,.11,8006952);for(let w of[1.12,2.61])s.b(c*v,w,y-_*.141,.67,.04,.036,Bt);for(let w of[-1,1])s.b(c*v+w*.105,1.87,y-_*.149,.07,.96,.026,$i,ue,0,0,w*.24)}if(!p){s.b(c*14.25,1.58,y-_*.016,5.61,2.84,.042,4541003);for(let v=0;v<18;v++)s.b(c*14.25,.25+v*.151,y-_*.055,5.61,.024,.036,7698551);s.label(c*14.25,1.65,y-_*.083,1.72,.42,t.shop,_===1?Et:0)}for(let v of[11.97,14.25,16.53])s.b(c*v,3.26,y-_*.29,.12,.18,.15,Ot),s.b(c*v,3.1,y-_*.29,.095,.16,.1,x,ue)}if(p){s.b(-14.25,.148,l,8.46,.013,2.51,7481377,Re);for(let _ of[-1,1])s.b(-14.25,.158,l+_*1.12,8.46,.013,.052,Bt);for(let _=0;_<14;_++)for(let y of[-1,1])s.s(-10.51-_*.57,3.18,l+y*1.14,.1,.1,.1,16768674,ue)}for(let _ of[12,16.5])o(c*_,3.23,l+.87,x,1.22);a()}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,ar),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let h of[-4.706,8.7]){s.b(-14.25,1.68,h,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,h,7.99,.06,.095,c>2?ws:ii,c>2?ue:0)}for(let h of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(h,1.28,c,.082,2.28,4.78,3564646);let l=h<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(h+l,u,c,.06,.046,4.78,ii);for(let u=-2;u<=2;u++)s.b(h+l,1.87,c+u*.922,.054,.85,.85,1056547,Kt),s.b(h+l,3.01,c+u*.94,.068,.048,.87,ws,ue)}for(let{kind:h,x:c,z:l,w:u,d:f}of Si)if(h==="booth"){for(let g of[-1,1]){s.b(c,.42,l+g*1.17,u,.51,.81,Ot),s.b(c,.705,l+g*1.17,u,.16,.82,ao),s.b(c,1.03,l+g*1.467,u,.73,.22,ao,0,.085*g),s.b(c,1.4,l+g*1.492,u+.01,.047,.21,bi);for(let d=-3;d<=3;d++)s.b(c+d*.27,1.05,l+g*1.354,.021,.59,.023,7545887,0,.085*g)}s.c(c,.51,l,.135,.72,.135,ii),s.b(c,.893,l,u*.85,.089,.97,ii),s.b(c,.95,l,u*.84,.027,.95,bi),s.c(c-.38,1.034,l,.143,.16,.143,bi),s.c(c-.38,1.119,l,.117,.009,.117,Ki),s.c(c+.26,1.11,l-.245,.089,.29,.089,ao),s.c(c,2.96,l,.034,.91,.034,Ot),s.s(c,2.555,l,.61,.33,.61,ao),s.c(c,2.49,l,.53,.1,.53,16770739,ue),n(c,2.41,l,1.54,$i,.53)}else if(h==="counter"){s.b(c,.714,l,u-.105,1.14,f-.12,2389624);for(let g of[.276,.38,1.01,1.105])s.b(c,g,l,u-.05,.038,f-.08,ii);s.b(c,1.25,l,u,.132,f,bi);for(let g of[-1,1])s.b(c+.17,1.49,l+g*1.27,.33,.36,.34,ii);s.b(c+.14,1.58,l,.49,.49,.57,bn),s.b(c+.39,1.68,l,.02,.123,.45,ws,ue)}else if(h==="shelf"){s.b(c,1.33,l,u,2.36,f,Ot);for(let g of[.6,1.2,1.8,2.4])s.b(c,g,l+.32,u,.067,.22,ii);for(let g=0;g<25;g++){let d=.16+r()*.29;s.c(c-3.14+g*.258,1.23+d*.5,l+.31,.121,d,.121,[ao,bi,4358777,Bt][g%4])}s.label(c,2.13,l+.332,2.8,.49,t.coffee)}else if(h==="jukebox"){s.b(c,.83,l,u,1.37,f,Ki),s.c(c,1.52,l,u,f,u,Bt,0,Et/2),s.c(c,1.52,l-.422,.94,.03,.94,bn,0,Et/2),s.ring(c,1.52,l-.452,.84,.84,.29,ws,ue),s.b(c,1.125,l-.464,.82,.241,.12,$i,ue);for(let g=-3;g<=3;g++)s.b(c+g*.12,.63,l-.45,.035,.57,.049,Bt);n(c,1.51,l-.5,1.68,ws,.6)}for(let h of[-15.93,-12.58])o(h,3.21,2,ws,2.62);a(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,ar),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Re);for(let h of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+h*c,8.46,.012,.047,Bt);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+h*.91,.174,.014,.174,Bt,0,0,Et/4)}for(let h of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(h,1.782,c,.082,3.28,4.86,Ki);let l=h<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(h+l,u,c,.08,.065,4.86,Bt);for(let u=-2;u<=2;u++)s.b(h+l,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(h+l*2.33,2.19,c+u*.92,.11,.59,.15,$i,ue)}for(let{kind:h,x:c,z:l,w:u,d:f}of Si)if(h==="column"){s.b(c,1.75,l,.63,3.28,.63,7760474,Me);for(let g of[.36,3.16])s.b(c,g,l,u,.41,f,Ki);for(let g of[.58,.69,2.95,2.83])s.b(c,g,l,.739,.052,.739,Bt);for(let g of[-1,1])s.b(c+g*.316,1.762,l,.035,1.85,.056,$i,ue)}else if(h==="desk"){s.b(c,.705,l,u-.15,1.16,f-.096,Ki);for(let g=-2;g<=2;g++)s.b(c+g*.88,.748,l,.747,.72,f-.069,8671287);for(let g of[.255,1.16])s.b(c,g,l,u-.13,.052,f-.028,Bt);s.b(c,1.308,l,u,.152,f,11574136,Me),s.s(c-.826,1.43,l-.329,.212,.16,.212,Bt),s.b(c+.79,1.63,l,.724,.46,.1,bn,0,-.15),s.b(c+.79,1.45,l,.12,.2,.14,bn);for(let g=0;g<5;g++)s.b(c+r()-.62,1.397+g*.007,l+.153,.34,.007,.25,bi,0,r()*.47)}else if(h==="mail"){s.b(c,1.54,l,u,2.77,f,Ki),s.label(c,2.6,l-.288,3.23,.48,t.reception,Et);for(let g=-6;g<=6;g++)for(let d=0;d<4;d++)s.b(c+g*.39,1.139+d*.31,l-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+g*.39,1.09+d*.31,l-.301,.22,.105,.05,bi,0,0,r()*.2),s.b(c+g*.39,1.265+d*.31,l-.305,.103,.042,.023,Bt)}else if(h==="sofa"){s.b(c,.46,l,u,.55,f,2242608),s.b(c,.948,l-.39,u,.74,.32,3165252);for(let g of[-1,1])s.b(c+g*1.63,.76,l,.27,.51,f,3426617);for(let g=-1;g<=1;g++)s.b(c+g,.72,l+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,Bt,0,Et/2),s.c(c,2.397,-9.63,1.064,.033,1.064,bi,0,Et/2);for(let g=0;g<12;g++)s.b(c+.46*Math.sin(g*Et/6),2.397+.46*Math.cos(g*Et/6),-9.603,.036,.09,.02,bn,0,0,-g*Et/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,bn),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,bn)}else h==="table"&&(s.b(c,.443,l,u-.42,.57,f-.43,Ki),s.b(c,.739,l,u,.132,f,8741195),s.b(c,.826,l,.44,.064,.31,bi,0,.3));for(let h of[-6.65,-2.96,.73]){s.c(14.24,3.227,h,.075,.39,.075,Bt);for(let[c,l]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,h,l,.129,l,16768938,ue),s.c(14.24,c-.063,h,l+.04,.039,l+.04,Bt);n(14.24,2.653,h,3.19,$i,.64)}a(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,Me),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,Me),s.b(22.99,4.759,-10.126,9.23,.078,.29,Bt),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.16,1.85,-23.843,2.13,1.15,t.p1);for(let h of[12.26,15.75,19.49,23.17,26.71])s.b(h,.15,-21.22,.072,.018,5.51,12691295),h<23&&s.b(h,.151,-12.36,.072,.017,4.52,12691295);for(let h of[12.5,17.7,24.55]){s.b(h,3.234,-17,.63,.34,13.89,7632505,Me);for(let c of[-21.25,-16.88,-12.65])o(h,2.93,c,Tc,2.7)}for(let h of[-20.31,-19.82,-14.54])s.b(18.86,3.011,h,16.52,.127,.14,7946548);for(let{kind:h,x:c,z:l,w:u,d:f,h:g}of Si)if(h==="pillar"){s.b(c,1.82,l,u,3.62,f,8618108,Me),s.b(c,.91,l,u+.044,1.53,f+.044,3158582);for(let d=0;d<4;d++)s.b(c,.42+d*.321,l,u+.058,.128,f+.058,13867828);s.b(c,1.776,l,u+.011,.158,f+.011,3306134);for(let d of[-1,1])s.label(c,2.27,l+d*.482,.718,.42,t.p1,d>0?0:Et)}else if(h==="island"){s.b(c,.355,l,u,.44,f,7698297,Me);for(let d of[-1,1]){s.b(c,1.55,l+d*1.43,2.54,1.95,2.11,3757650);for(let x of[-1,1]){for(let m=-4;m<=4;m++)s.b(c+x*1.29,1.49,l+d*1.43+m*.189,.213,1.36,.052,5862250);s.c(c+x*.72,2.81,l+d*1.43,.19,.58,.19,bn);for(let m=0;m<4;m++)s.c(c+x*.72,2.62+m*.121,l+d*1.43,.332,.054,.332,7440262);s.c(c+x*1.67,1.76,l+d*3.29,.12,3.26,.12,ii),s.c(c+x*1.67,3.412,l+d*3.29,.117,.153,.117,16734234,ue)}for(let x of[.63,1.19,2.78])s.b(c+1.65*d,x,l,.058,.056,f-.23,Ot),s.b(c,x,l+3.3*d,u-.11,.056,.058,Ot);for(let x=0;x<29;x++)s.b(c+1.65*d,1.68,l-3.212+x*.23,.034,2.22,.034,Ot);for(let x=0;x<15;x++)s.b(c-1.61+x*.23,1.68,l+3.3*d,.036,2.22,.036,Ot);s.label(c,1.751,l+3.35*d,1.43,.764,t.live,d>0?0:Et),s.label(c+d*1.716,1.637,l,1.58,.43,t.danger,d*Et/2),n(c,3.164,l+d*1.38,3.82,4635391,.54)}}else if(h==="crate"){s.b(c,g/2+.134,l,u,g,f,7163959,Me);for(let d of[-1,1])s.b(c,.923,l+d*(f/2-.096),u+.031,g,.119,11239767),s.b(c+d*(u/2-.096),.923,l,.137,g,f+.03,10449228),s.b(c,.921+.669*d,l,u+.041,.113,f+.067,9660747),s.line([c+d*(u/2+.03),.25,l-f/2+.1],[c+d*(u/2+.03),1.563,l+f/2-.1],.113,9597526,0,!0),s.label(c,1.027,l+d*(f/2+.022),u*.47,.32,t.electric,d>0?0:Et)}a();for(let h of[-1,1]){s.frame(h*27.5,0,0,-h*Et/2,()=>{s.b(0,7.306,-.43,61,14.8,.86,5589061,$t);for(let c of[.59,3.83,4.14,10.31,14.61])s.b(0,c,.048,59,.151,.222,Ot);for(let c=-5;c<=5;c++){let l=c*4.03;if(c%2===0){s.b(l,1.719,.04,3.53,3.23,.103,bn),s.b(l,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(l,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(l,3.43,.27,3.83,.119,.73,Ot)}else{for(let u of[-1,1])s.c(l+u*.91,7.26,.116,.108,14.5,.108,Ot);s.b(l,1.61,.127,1.39,1.657,.21,4412753),s.label(l,1.72,.24,.857,.441,t.live)}for(let u of[5.46,8.47,11.97]){s.b(l,u,.045,2.49,1.687,.203,bn),s.b(l,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,Kt);for(let f of[-.58,.009,.58])s.b(l+f,u,.199,.077,1.52,.072,Ot);s.b(l,u,.201,2.39,.073,.077,Ot),s.b(l,u-.841,.156,2.59,.104,.41,7432544,Me)}}for(let c of[-14,-7,1,9,15])s.b(c,3.846,.691,.217,.15,1.49,bn),s.b(c,3.756,1.369,.737,.23,.479,Ot),s.b(c,3.616,1.369,.635,.087,.387,h*c>0?$i:Tc,ue),n(26.129*h,3.49,h*c,3.81,h*c>0?16753998:Tc,.69)});for(let c of h===1?[-6,6,14]:[-14,-5,7,13])for(let l of[0,.23])for(let u=0;u<9;u++){let f=g=>[h*(18.43+g*1.02),6.73+l-Math.sin(g*Et/9)*1.36,c+g*.246+l];s.line(f(u),f(u+1),.036,bn,0,!0)}for(let c=0;c<68;c++){let l=h*(18.8+r()*8.32),u=r()*35-17.42;s.b(l,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,Me,0,r()*Et)}for(let c of[-1,1]){let l=h===1?c===1?18:-24:c*19;s.label(h*22.81,2.52,l-c*.024,4.3,.79,t[h===1?"yard":"alley"],c===1?Et:0)}a()}}var un=Math.PI,_t=1448219,ht=4276549,kn=9537657;var id=15244081,uh=16774082;function sd(i=!1){let e=i?1024:2048,t=Yi(e,e),n=Zt(753);i&&t.scale(.5,.5);let r={};function s(o,h,c,l,u,f,g,d,x=!0,m=!1){if(r[o]=[(h+2)/2048,1-(c+u-2)/2048,(l-4)/2048,(u-4)/2048],t.save(),t.translate(h,c),t.fillStyle=d,t.fillRect(0,0,l,u),t.beginPath(),t.rect(0,0,l,u),t.clip(),t.strokeStyle=g,t.shadowColor=g,t.shadowBlur=x?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,l-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=g,m)for(let p=0;p<f.length;p++){t.font="bold 177px sans-serif",t.fillStyle=p===2?"#ffa359":g,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(f[p],l/2,(p+.53)*u/f.length,l*.76)}else t.font=(o==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(f,l/2,u*.542,l*.92),x&&t.fillText(f,l/2,u*.542,l*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let p=0;p<l*u/220;p++)t.fillRect(n()*l,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1);let a=new Zn(t.canvas);return a.anisotropy=i?1:4,{map:a,uv:r}}async function rd(i,e,t,n){let r=Zt(72),s=[],a=(d,x,m,p,_,y=.6)=>s.push({x:d,y:x,z:m,size:p,color:_,strength:y}),o=new pt,h=()=>{i.add(o.mesh(e)),o=new pt},c=new pt;c.b(0,-.031,-4,27,.06,85,4540496,zf);let l=c.mesh(e);i.add(l);function u(d,x,m,p){let _=d;for(let y=1;y<=12;y++){let v=y/12,w=[d[0]+v*(x[0]-d[0]),d[1]+v*(x[1]-d[1])-m*v*(1-v)*4,d[2]+v*(x[2]-d[2])];o.line(_,w,p,1381660,0,!0),_=w}}for(let d of[-1,1]){for(let x=-19;x<15;x++)if(o.b(8.46*d,.014,x*2,3.87,.253,1.979,7827818,Me),o.b(6.51*d,.036,x*2,.24,.27,1.988,9736330,Me),x%4===0){o.b(6.15*d,.006,x*2,.43,.02,.79,_t);for(let m=-4;m<=4;m++)o.b(6.15*d,.022,x*2+m*.08,.42,.016,.034,kn)}for(let x=0;x<270;x++){let m=(r()**.42*8.5+1)*d,p=r()*54-31,_=Math.abs(m)>6.41?.164:.018;if(x%4===0)o.b(m,_,p,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,Me,0,r()*6);else{let y=.026+r()**4*.19;o.r(m,_,p,y*1.8,y,y*1.25,r()>.4?6710886:3682092,Me,0,r()*6,r())}}for(let x of[-28,-12,10,19])if(!Mi.some(m=>m.side===d&&Math.abs(x+.75-m.z)<m.size/2+1.5))for(let m=0;m<6;m++){let p=d*(8.45+r()),_=x+1.55*r(),y=.45+r()*.46;o.r(p,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),o.c(p,.19+y,_,.18,.14,.18,1776672)}}for(let[d,x]of[[1,7],[-3,-16],[3,-28]]){o.c(d,.002,x,.95,.022,.95,ht),o.ring(d,.012,x,.86,.86,.089,_t,0,un/2);for(let m=-3;m<=3;m++)o.b(d+m*.086,.018,x,.03,.01,.54,_t)}h(),await n("Raising the storefronts",55);function f(d,x,m,p,_,y){let v=m*3.28+4.6,w=d==="hotel"?9732461:7170661,E=y?3.45:0,A=_&&d==="pharm";if(A){let L=De+.15+2.8;o.b(0,(v+L)/2,-4.08,x,v-L,8.16,p,$t)}else _?Jf(o,t,v,E,p):o.b(0,(v+E)/2,-4.08,x,v-E,8.16,p,$t);o.b(0,y?3.59:2,.05,x,y?.84:4.01,.21,ht,Me);for(let L of[3.97,4.25,v-.68,v-.24,v])_&&L===4.25||(o.b(0,L,.13,x+.05,.18,.53,w,Me),o.b(0,L-.135,.22,x+.07,.07,.48,_t));let R=Math.max(2,Math.round(x/2.76)),M=x/R;for(let L=0;L<R;L++){let F=(L+.5)*M-x/2;if(!A&&(!y||Math.abs(F)-M/2>=y/2-.05)){o.b(F-M/2,2,.25,.34,4.08,.58,w,Me),o.b(F,1.74,.175,M-.38,2.84,.094,1053981,Kt);for(let z=-1;z<=1;z++)o.b(F+z*(M-.45)/2,1.72,.239,.065,2.91,.08,kn);if(o.b(F,2.61,.245,M-.41,.1,.08,ht),d==="garage"||d==="shop"){o.b(F,1.73,.3,M-.31,2.93,.11,4407878);for(let z=0;z<14;z++)o.b(F,.41+z*.198,.37,M-.34,.047,.044,7630967)}else if(r()>.27)for(let z=0;z<3;z++)o.b(F,.73+.61*z,.31+z*.025,M-.1,.22,.072,z===0?7819834:5849908,Me,0,0,(r()-.5)*.44)}for(let z=0;z<m;z++){if(_&&z===0&&Math.abs(F)<1.3)continue;let X=5.86+z*3.28,Y=r()<.09;o.b(F,X,.065,1.68,2.41,.17,_t),o.b(F,X,.173,1.39,2.12,.065,Y?11961688:1054500,Y?ue:Kt);for(let te of[-1,1])o.b(F+.79*te,X,.174,.12,2.27,.19,w,Me),o.b(F,X+te*1.173,.21,1.88,.145,.42,w,Me);if(o.b(F,X+.11,.23,1.51,.079,.102,ht),o.b(F,X,.23,.055,2.27,.08,ht),r()<.19&&z>0&&!_&&Math.abs(F)>3.3){o.b(F,X-.83,.47,1.02,.59,.69,8617589);for(let te=-2;te<=2;te++)o.b(F,X-.83+te*.084,.821,.89,.027,.015,ht)}}L%2===0&&o.b(F,v+.68,-1.5,1.9,1.26,1.5,ht)}let S=Ti-Gt,P=De+.15;o.b(0,P-.051,S/2,x,.102,S,5263705,Me);for(let L of[-6.89,-3.44,0,3.44,6.89])o.b(L,P+.012,S/2,.052,.029,S,kn);if(o.b(0,P+.008,S-.057,x,.023,.096,14791793),d==="hotel"||d==="theater"){o.b(0,3.56,1.49,x-.58,.88,2.75,5841956);for(let L of[3.08,3.23,3.95,4.08])o.b(0,L,1.59,x-.44,.058,2.74,16749384,ue);o.label(0,3.605,2.88,x*.62,.64,t[d==="hotel"?"laurel":"theater"]);for(let L=0;L<30;L++)o.s((L-14.5)*(x-.64)/30,3.13,2.89,.08,.08,.08,uh,ue);if(d==="hotel"){for(let L of[7.7,12.79])o.b(0,L,1.25,.3,.17,2.42,ht);o.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let L of[-1,1])o.label(L*.247,10.45,2.27,1.38,6.39,t.hotel,L*un/2),o.b(L*.23,10.45,3,.054,6.45,.054,16738116,ue);o.b(0,10.45,3,.092,6.41,.052,16729381,ue)}}else{for(let F=0;F<22;F++){let z=(F+.5-11)*x/22,X=F%3===0?10326660:d==="diner"?2114634:3291461;o.b(z,3.534,1.413,x/22,1.115,2.674,X),o.b(z,3.137,2.763,x/22,.316,.147,X)}if(o.b(0,3.67,2.768,x-.41,.793,.105,2106412),_&&d==="pharm")for(let F of[-1,1])o.b(F*5.58,3.66,2.839,.53,.15,.072,7929816,ue),o.b(F*5.58,3.66,2.837,.15,.53,.068,7929816,ue);if(o.label(0,3.656,2.836,Math.min(x-.6,d==="diner"?5.6:7.9),.706,t[d]),d==="diner"){for(let F of[3.21,4.09])o.b(0,F,2.837,x-.28,.049,.061,5373951,ue);o.b(-4.95,7.96,1.53,.28,.95,2.8,_t);for(let F of[-1,1])o.label(-4.95+F*.15,7.96,1.53,2.75,.83,t.cafe,F*un/2)}}o.c(x/2-.46,v/2,.32,.128,v,.128,_t);for(let L=0;L<5;L++)o.b(x/2-.46,L*3.19+.64,.32,.187,.12,.187,ht)}for(let d of[-1,1]){let x=d>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],m=[6637378,6448235,8411467,7628901,5457992];for(let p=0;p<5;p++){let _=-32+p*14+(d>0?1:6);o.frame(d*10.35,0,_,-d*un/2,()=>f(x[p],14,[6,4,6,4,6][p],m[p],d===-1&&_===2||d===1&&_===11,Mi.find(y=>y.side===d&&y.z===_)?.size??0)),h()}}Zf(i,e),a(-13.62,6.19,2,3.4,16759648,.56),a(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let d of[-1,1]){for(let m=-3;m<=3;m++){let p=m*9,_=d*(39+r()*12),y=12+r()*27;o.b(p,y/2,_,9,y,9,4275776,$t);for(let v=0;v<Math.floor(y/3.5);v++)for(let w=-1;w<=1;w++){let E=r()<.09;o.b(p+w*2.5,v*3.5+1.5,_-4.52*d,1.53,2.25,.12,E?13080418:_t,E?ue:Kt)}o.b(p,y+.8,_,4,1.6,4,ht),o.c(p-2,y+2,_,.13,6,.13,_t)}let x=d<0?-31.2:22.2;o.frame(0,0,x,d<0?0:un,()=>{for(let m=-3;m<=3;m++){o.b(m*3,.59,0,2.98,1.18,.65,7762282,Me),o.b(m*3,1.15,0,3,.18,.76,12558425),o.c(m*3,1.69,0,.09,3.5,.09,_t);for(let p=0;p<12;p++)o.line([m*3-1.5+p*.25,1.23,0],[m*3+p*.25,3.28,0],.018,ht,0,!0),o.line([m*3+1.5-p*.25,1.23,0],[m*3-p*.25,3.28,0],.018,ht,0,!0)}o.b(0,3.28,0,21,.054,.054,ht),o.label(0,1.92,.13,3.5,1.1,t.warning);for(let m of[-6,6])o.label(m,.68,.34,2.36,.5,t.danger),o.c(m,3.5,0,.2,.32,.2,16723474,ue),a(m,3.5,x,1.9,16720905)})}h();for(let[d,[x,m]]of Ci.entries()){let p=Math.sign(x),_=x-p*1.02;o.c(x,3.5,m,.22,7,.22,5062711),o.c(x,.62,m,.38,1.3,.38,ht),o.b(x,6.78,m,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(o.c(x+y,6.94,m,.1,.33,.1,_t),d+2<Ci.length){let[v,w]=Ci[d+2];u([x+y,7,m],[v+y,7,w],.9+y*.22,.033)}d%2===0&&(u([x,6.5,m],[-x,6.65,m-7],1.28,.038),u([x,6.58,m],[-x,6.71,m-7],1.54,.018)),o.line([x,5.08,m],[_,5.96,m],.079,ht),o.b(_,5.97,m,.75,.17,.48,ht),o.b(_,5.846,m,.63,.084,.39,d===0||d===5?13627647:uh,ue),a(_,5.74,m,4.8,d===0||d===5?9293567:16757583,.74),a(_,5.79,m,1.6,16769442,.99),d%2&&(o.b(x,3.3,m,1.55,.42,.12,ht),o.label(x,3.3,m+.063,1.48,.39,t.st),o.b(x,2.26,m,.78,.78,.13,_t),o.label(x,2.26,m+.067,.75,.75,t.stop)),o.b(x,1.3,m,.25,.31,.25,id)}for(let d of[5.6,7.9,10.2])a(7.6,d,-2.56,5,16722702,.4);a(8,3.1,-3,8,16734742,.41),a(-8.7,3.32,2,7,1697528,.44),h();function g(d){o.b(0,.5,0,2.36-.25,.32,5.5,_t),o.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,d),o.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,d,0,.064),o.b(0,1.33+.41,.06,2.36-.15,.91,1.84,d),o.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,Kt,-.34),o.b(0,1.33+.46,1.11,.04,.782,.058,_t,0,-.34),o.b(0,1.33+.895,.087,2.36+.025,.136,1.95,d),o.b(0,1.33+.865,1.098,2.36-.12,.063,.224,_t,0,.12);for(let y of[-1,1])o.b(y*1.14,1.071,.02,.068,.094,2.78,kn),o.b(y*1.191,1.798,-1.25,.041,1.45,.035,ht),o.b(y*1.195,2.41,-1.86,.048,.039,1.629,kn),o.b(y*1.198,1.28,-1.86,.054,.094,1.627,ht),o.b(y*.987,1.363,1.385,.079,.061,.42,ht);o.b(0,1.33+.44,-.9,2.36-.39,.684,.07,_t,Kt,.19);for(let y of[-1,1]){o.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,d,0,!0),o.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,Kt),o.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,d),o.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,kn),o.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,_t),o.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,ht),o.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,_t),o.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,ue),o.b(y*.26,1.33+.16,1.184,.63,.035,.045,_t,0,0,0,.22),o.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,uh,ue,un/2),o.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,kn),o.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,ue);for(let v of[-1,1]){let w=v*1.8399999999999999,E=(2.36/2-.104)*y,A=.494;o.b(E,A*1.8,w,.51,.24,A*2.37,d),o.c(E,A,w,A*2,.39,A*2,1053721,0,0,0,un/2),o.c(E+.201*y,A,w,A*1.21,.026,A*1.21,ht,0,0,0,un/2),o.ring(E+.22*y,A,w,A*1.22,A*1.22,.44,kn,0,0,un/2);for(let R=0;R<6;R++)o.b(E+.24*y,A+Math.cos(R*un/3)*A*.34,w+Math.sin(R*un/3)*A*.34,.035,.054,.054,_t)}}{o.b(0,1.68,-1.85,2.36,1.84,1.76,d),o.b(0,2.58,-1.85,2.36+.04,.09,1.89,kn);for(let y of[-1,1])o.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*un/2),o.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,kn);o.b(0,2.398,.12,1.42,.152,.28,_t);for(let y=-2;y<=2;y++)o.b(y*.28,2.412,.23,.24,.12,.1,13458199)}o.b(0,1.33-.237,2.75+.04,1.23,.456,.12,_t);for(let y=-2;y<=2;y++)o.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,kn);o.b(0,.47,2.75+.075,2.36+.072,.163,.23,ht),o.b(0,.48,-2.75-.06,2.36+.045,.14,.18,ht),o.label(0,.47,2.75+.196,.45,.174,t.plate),o.label(0,.68,-2.75-.08,.45,.174,t.plate,un);{for(let y of[-.59,.59])o.b(y,.89,2.75+.25,.067,.86,.109,ht);o.b(0,1.28,2.75+.249,1.24,.067,.073,ht),o.b(0,.66,2.75+.249,1.24,.067,.073,ht)}}for(let{x:d,z:x,w:m,kind:p}of Ai){if(p==="divider"){o.b(d,.28,x,m,.56,.66,9209726,Me),o.b(d,.66,x,m,.399,.38,8552310,Me);for(let _ of[-1,1]){o.b(d,.687,x+_*.197,m,.26,.04,_t);for(let y=0;y<Math.floor(m/.38);y++)o.b(d-m/2+.21+y*.38,.687,x+_*.226,.169,.287,.021,id,0,0,0,.49)}}else if(p==="bin"){o.b(d,.72,x,1.61,1.38,3.24,2510923),o.b(d,1.46,x,1.71,.16,3.37,_t);for(let _=-3;_<=3;_++)o.b(d,.76,x+_*.46,1.69,1.27,.057,4088920)}else{let _=p==="truck",y=p==="wreck",v=y?4471605:d>23?6255223:d>18?6567479:d>9?5398620:d>0?5466487:6960176;if(o.frame(d,Math.abs(d)>6.4?.14:0,x,_?0:y?-.056:un+(Math.abs(d)<6?.065:.016),()=>{_?(g(d>0?14276797:5857362),d>0&&$f(o,t)):jf(o,v,y,t.plate)}),_&&d>0)for(let w of[-1,1])a(d+w*.89,2.43,x+.79,1.68,16754232,.67);if(_)for(let w of[-1,1])a(d+.88*w,1.11,x+3.01,3.3,16760675,.77),a(d+.88*w,1.11,x+3.03,1.4,16773044,.95)}h()}return await n("Opening the side streets",68),nd(i,e,t,a),{glows:s,floor:l,syncItems:Kf(i,e,t)}}function od(i,e,t,n=!1){let r=Zt(451),s={value:0},a={value:1},o=[],h=[];function c(g,d,x,m,p,_,y,v){(g===2||g===4?h:o).push([d,x,m,p,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,g,r(),r()])}for(let{x:g,y:d,z:x,size:m,color:p,strength:_}of t)c(0,g,d,x,m,m,p,_),_>.72&&c(0,g,d,x,m*1.4,m*.097,p,_*.5);for(let{x:g,z:d,kind:x}of Ai)if(x==="wreck"){for(let m=0;m<(n?48:85);m++){let p=.38+r()*1.42;c(1,g+r()*1.63-.815,1.02,d+1.61+(r()-.5)*1.29,p,p*(1.2+r()),16736263,.88)}for(let m=0;m<(n?18:32);m++)c(2,g+r()-.5,2.02,d+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let m=0;m<(n?44:88);m++)c(3,g+r()*2-1,1,d+1.65,.024,.11,16757290,.98);c(0,g,2,d+2.49,9,9,16731402,.65),c(0,g,1.55,d+2.49,4,4,16736267,.8)}for(let g=0;g<(n?16:28);g++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let g of[h,o]){let d=new Zr,x=new Bn(1,1);d.index=x.index,d.attributes=x.attributes;let m=new Jr(new Float32Array(g.flat()),12,1);d.setAttribute("origin",new Gi(m,3,0)),d.setAttribute("size",new Gi(m,2,3)),d.setAttribute("tint",new Gi(m,4,5)),d.setAttribute("param",new Gi(m,3,9)),d.instanceCount=g.length;let p=new Lt({transparent:!0,depthWrite:!1,blending:g===o?ms:pi,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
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
      }`}),_=new Pt(d,p);_.frustumCulled=!1,_.renderOrder=g===o?4:3,i.add(_)}let l=[];for(let g=0;g<(n?1100:2600);g++){let d=r()*32-16,x=r()*17,m=r()*32-16;l.push(d,x,m,d,x,m)}let u=new wt;u.setAttribute("position",new je(l,3));let f=new ds(u,new Lt({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:a},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return f.frustumCulled=!1,f.renderOrder=7,i.add(f),{clock:s,rain:f,rainOn:a}}var Ec=class{constructor(e,t,n){ee(this,"renderer");ee(this,"world",new fs);ee(this,"camera",new Rt(63,1,.045,150));ee(this,"mirrorCam",new Rt);ee(this,"target",new An(512,288,{depthBuffer:!0}));ee(this,"material");ee(this,"street");ee(this,"fx");ee(this,"quality",1);ee(this,"w",1);ee(this,"h",1);ee(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new pc({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Ln.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await Gn("Painting street signs",26);let e=sd(this.compact);await Gn("Creating road textures",37);let t=kf(this.compact?256:512);this.material=Vf(e.map,t,this.target.texture),this.world.add(Hf(t)),await Gn("Building Mercer Street",47),this.street=await rd(this.world,this.material,e.uv,Gn),await Gn("Adding weather",71),this.fx=od(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,a,o){let h=this.camera;h.position.set(e,t,n),h.rotation.set(s,-r,a,"YXZ"),h.fov!==o&&(h.fov=o,h.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:a}=this;this.fx.clock.value=a.uniforms.t.value=e,this.fx.rain.visible=t,a.uniforms.wet.value=+t,a.uniforms.reflectOn.value=+(this.quality>0),this.quality>0&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,a.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,a.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var Ac=class{constructor(){ee(this,"ctx");ee(this,"master");ee(this,"bed");ee(this,"drops");ee(this,"buffer");ee(this,"muted",!1);ee(this,"volume",.65)}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let a=e.createOscillator(),o=e.createGain();a.frequency.value=s,o.gain.value=s>90?.013:.036,a.connect(o).connect(this.bed),a.start()}for(let s of[310,2800]){let a=e.createBufferSource(),o=e.createBiquadFilter(),h=e.createGain();a.buffer=n,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=.43,h.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=h),a.connect(o).connect(h).connect(this.bed),a.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",a=0,o=0){let h=this.ctx;if(!h||!this.master||this.muted)return;let c=h.currentTime+a,l=h.createGain(),u=h.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,o)),l.connect(u).connect(this.master),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(r,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let f=h.createBufferSource(),g=h.createBiquadFilter();f.buffer=this.buffer,g.type="bandpass",g.frequency.setValueAtTime(e,c),g.frequency.exponentialRampToValueAtTime(t,c+n),f.connect(g).connect(l),f.start(c,Math.random()),f.stop(c+n+.01)}else{let f=h.createOscillator();f.type=s,f.frequency.setValueAtTime(e,c),f.frequency.exponentialRampToValueAtTime(t,c+n),f.connect(l),f.start(c),f.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,a=Math.hypot(r,s),o=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(a+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,o),this.note(1500,185,.145,.59,"noise",0,o),this.note(454,122,.122,.25,"triangle",.014,o),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,o);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let h=0;h<3;h++)this.note(520*2**(h/3),530*2**(h/3),.26,.136,"sine",h*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,o),this.note(360,114,.38,.2,"noise",.06,o);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,o),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,o);break;case"growl":{let h=.29/(1+a*.055);this.note(253,56,.85,h*2.6,"noise",0,o),this.note(91+Math.random()*46,44,.74,h*.41,"sawtooth",.02,o),this.note(288,59,.61,h*.67,"triangle",.07,o);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[h,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",h*.13);break}}};var Mn=i=>document.getElementById(i),Cc=class{constructor(e,t){ee(this,"keys",new Set);ee(this,"clicks",new Set);ee(this,"touch",gr);ee(this,"stickX",0);ee(this,"stickY",0);ee(this,"jump",!1);ee(this,"reload",!1);ee(this,"single",!1);ee(this,"melee",!1);ee(this,"duck",!1);ee(this,"aim",!1);ee(this,"locked",!1);ee(this,"firstMotion",!1);ee(this,"hooks");ee(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let a=new Map;function o(_,y){a.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let h=_=>{if(!n()||this.locked)return;let y=a.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,w=_.clientY-y.y;y.moved+=Math.hypot(v,w),y.x=_.clientX,y.y=_.clientY,this.look(v,w,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||o(_,e))}),e.addEventListener("pointermove",h),e.addEventListener("pointerup",_=>{let y=a.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=Mn("stick"),l=c.querySelector("i"),u=-1,f=-1,g=-1,d=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,w=(_.clientX-y.x-y.width*.5)/v,E=(_.clientY-y.y-y.height*.5)/v,A=Math.max(1,Math.hypot(w,E));this.stickX=w/A,this.stickY=E/A,l.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,o(_,c),d(_))},c.onpointermove=d;let x=Mn("fire");x.onpointerdown=_=>{n()&&(f=_.pointerId,o(_,x),this.clicks.add(5),this.single=!0)},x.onpointermove=h;let m=Mn("meleeBtn");m.onpointerdown=_=>{n()&&(g=_.pointerId,o(_,m),this.melee=!0,this.clicks.add(6))},m.onpointermove=h;let p=_=>{_.pointerId===g&&(this.clicks.delete(6),g=-1),a.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,l.style.transform="",u=-1),_.pointerId===f&&(this.clicks.delete(5),f=-1)};m.addEventListener("lostpointercapture",p),window.addEventListener("pointercancel",p),window.addEventListener("pointerup",p),Mn("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,Mn("duckBtn").classList.remove("active")},Mn("reloadBtn").onpointerdown=()=>this.reload=!0,Mn("aimBtn").onpointerdown=()=>Mn("aimBtn").classList.toggle("active",this.aim=!this.aim),Mn("duckBtn").onpointerdown=()=>Mn("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=Wt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,Mn("duckBtn").classList.remove("active"),Mn("aimBtn").classList.remove("active"),Mn("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=Hh();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var Rc=class{constructor(e){ee(this,"geometry",new wt);ee(this,"lines");ee(this,"points",new en(new Float32Array(384),3).setUsage(Ol));ee(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new ds(this.geometry,new Ks({transparent:!0,depthWrite:!1,blending:ms})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new U((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new U(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let a=0,o=c=>this.points.setXYZ(a++,c.x,c.y,c.z),h=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let l=r;for(let u=1;u<=13;u++){let f=r.clone().lerp(s,u/13);u!==13&&f.add(new U(h(.09),h(.09),h(.09))),o(l),o(f),l=f}}for(let c=0;c<22;c++)o(s),o(s.clone().add(new U(h(.7),h(.65),h(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ie=i=>document.getElementById(i),bt=i=>document.querySelector(i),fn=(i,e)=>{Ie(i).textContent!==e&&(Ie(i).textContent=e)},co=i=>String(i).padStart(2,"0"),fh=(i,e,t)=>{Ie(i).title=t,Ie(i).setAttribute("aria-label",t),bt("#"+i+" use").setAttribute("href","#"+e)},Ic=bt("#view");async function nx(){await Gn("Starting the 3D view",14),Ic.addEventListener("webglcontextlost",$=>{$.preventDefault();let K=document.querySelector("dialog[open]");K&&K.close(),document.exitPointerLock?.(),Ln.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let i=Ic.getContext("webgl2",{alpha:!1,antialias:!ns,powerPreference:ns?"default":"high-performance"});if(!i){Ln.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}Gf(bt("#title"),ns);let e=new Ec(Ic,i,ns);await e.prepare(),await Gn("Preparing the infected",78);let t=new Mc(e.world,e.material),n=new Sc(e.material),r=new Rc(e.world),s=new Ac,a=new Ls(!0);for(let[$,K]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let Pe=a.add($,K);Pe.yaw=Math.atan2(-.7-$,14.6-K),Pe.walk=2*Pe.id}let o=new Ls,h="home",c=()=>h==="play",l=0,u=0,f=0,g=0,d=0,x=0,m=!0,p=bt("#dialog"),_=bt("#blockMap"),y=-1;function v(){return![0,3,7].includes(Pn(o.p))}let w={quality:ns?0:1,sens:100,vol:65,rain:!0,bob:!0,meter:!1,muted:!1},E={...w},A=gr?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(E,JSON.parse(localStorage.getItem(A)||"{}"))}catch{}Vc&&(E.quality=0,E.rain=!1);let R=new Cc(Ic,{active:c,game:()=>o,pause:()=>F(),summon:()=>z(),sens:()=>E.sens/100});function M(){E.quality=Number.isFinite(E.quality)?Wt(Math.round(E.quality),0,2):w.quality,e.quality!==E.quality&&(e.quality=E.quality,e.resize()),s.muted=E.muted,s.volume=E.vol/100,s.levels(c(),E.rain,v());let $=E.vol===0||E.muted;fh("mute",$?"muted":"speaker",$?"Enable sound":"Mute sound");for(let K of["quality","sens","vol"])bt("#"+K).value=String(E[K]);for(let K of["rain","bob","meter"])bt("#"+K).checked=E[K];Ie("fps").hidden=!E.meter;try{localStorage.setItem(A,JSON.stringify(E))}catch{}m=!0}for(let $ of["quality","sens","vol"]){let K=bt("#"+$);K.oninput=()=>{E[$]=Number(K.value),$==="vol"&&(E.muted=!1),M()},$==="vol"&&(K.onchange=()=>{s.start(),M(),s.click()})}for(let $ of["rain","bob","meter"]){let K=bt("#"+$);K.onchange=()=>{E[$]=K.checked,M()}}Ie("defaults").onclick=()=>{Object.assign(E,w),M()},Ie("mute").onclick=()=>{s.start(),E.vol?E.muted=!E.muted:(E.vol=65,E.muted=!1),M(),s.click()},Ie("fullscreen").hidden=!document.fullscreenEnabled,Ie("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ie("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let $=!!document.fullscreenElement;fh("fullscreen",$?"shrink":"expand",$?"Exit full screen":"Full screen")});for(let $ of document.querySelectorAll("[data-panel]"))$.onclick=()=>{Ie("options").hidden=$.dataset.panel!=="options",Ie("controls").hidden=$.dataset.panel!=="controls",p.showModal(),p.scrollTop=0};p.onclick=$=>{if($.target===p){let K=p.getBoundingClientRect();($.clientX<K.left||$.clientX>K.right||$.clientY<K.top||$.clientY>K.bottom)&&p.close()}},Ie("closeDialog").onclick=()=>p.close(),document.addEventListener("click",$=>{$.target.closest("button")&&!c()&&(s.start(),s.levels(!1,E.rain),s.click())});function S(){let $=h==="home",K=c();if(Ie("home").hidden=!$,Ie("intermission").hidden=$||K,Ie("overlay").hidden=K,Ie("hud").hidden=!K,Ie("pauseBtn").hidden=!K,Ie("mapBtn").hidden=!K,Ie("summon").hidden=o.mode!=="field",Ie("damage").style.opacity="0",K||R.release(),!K&&!$){let Pe=o.mode==="field",q=o.state==="won",V=o.state==="lost";fn("runName",Pe?"Field Test":"The Blackout"),fn("endTitle",q?"Survived":V?"Overrun":"Paused"),fn("results",(Pe?"":"Wave "+co(o.wave)+"  /  ")+o.kills+" down  /  "+Math.floor(o.time/60)+":"+co(Math.floor(o.time%60))),bt("#continue span").textContent=q?"Go endless":V?"Try again":"Resume",Ie("again").hidden=V,bt("#again span").textContent=Pe?"Reset test":"Restart run"}s.levels(K,E.rain,v()),l=performance.now(),u=0,m=!0,document.activeElement?.blur()}function P($=!1){o=new Ls($),r.ttl=0,L()}function L(){h="play",s.start(),S(),s.click(),R.capture()}function F(){c()&&(h="paused",S())}function z(){c()&&o.mode==="field"&&o.summon()}let X=!1;function Y(){_.open&&(_.close(),X&&h==="paused"&&!document.hidden&&L())}function te(){if(p.open||_.open||!Ie("boot").hidden)return;X=c(),X&&F();let $=h==="home"?0:Pn(o.p),K=o.mode==="field"&&h==="paused",Pe=K?le=>{o.relocate(le)&&(X=!0,r.ttl=0,Y())}:void 0,q=bt("#floorPlan"),V=h==="home"?sn[0]:o.p,de=h==="home"?"search":o.task;qh(q,V,$,Pe,de),Ie("routeCaption").hidden=de==="search",bt("#routeCaption b").textContent=de==="open"?"Truck 04 open":"Truck 04 \xB7 rear",q.style.cursor=K?"pointer":"default";let Ue=Ie("destinations");Ue.replaceChildren(),sn.forEach(({name:le,color:Ye},gt)=>{let I=document.createElement(K?"button":"div"),nt=document.createElement("b");nt.textContent=String(gt+1),nt.style.backgroundColor=Ye,I.classList.toggle("here",gt===$),I.append(nt,document.createTextNode(le)),Pe&&(I.setAttribute("aria-label","Travel to "+le),I.onclick=()=>Pe(gt)),Ue.append(I)}),fn("where",h==="home"?"Start on Mercer Street":go(o.p)??sn[$].name),Ie("drills").hidden=!K,Ie("truckTest").hidden=de!=="carrying",Ie("truckTest").onclick=()=>{!K||!o.truckTest()||(X=!0,r.ttl=0,Y())},Ie("mapHelp").hidden=K,Ie("practice").onclick=()=>{!K||!o.practice()||(X=!0,r.ttl=0,Y())},fn("mapHelp",K?"Choose a location to travel and reset targets.":h==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),bt("#mapReturn span").textContent=X?"Resume":"Back",_.showModal(),_.scrollTop=0}Ie("mapReturn").onclick=Y,_.oncancel=$=>{$.preventDefault(),Y()},Ie("mapBtn").onclick=Ie("mapLink").onclick=te,window.addEventListener("keydown",$=>{$.code!=="KeyM"||$.repeat||$.metaKey||$.altKey||$.ctrlKey||($.preventDefault(),_.open?Y():te())}),Ie("pauseBtn").onclick=F,Ie("start").onclick=()=>P(),Ie("field").onclick=()=>P(!0),Ie("summon").onclick=z,Ie("again").onclick=()=>P(o.mode==="field"),Ie("continue").onclick=()=>{if(o.state==="lost")return P();o.state==="won"&&(o.endless=!0,o.nextWave()),L()},Ie("mainMenu").onclick=()=>{h="home",r.ttl=0,S()};let H=bt("#direction").getContext("2d"),ce="";function ge(){let $=o,K=$.p,Pe=$.mode==="field";fn("wave",Pe?"Field test":"Wave "+co($.wave)),fn("left",$.remaining+" infected"),Pn(K)!==y&&(y=Pn(K),s.levels(!0,E.rain,v())),fn("area",go(K)??sn[y].name),fn("capacity","/ "+$.capacity),Ie("job").hidden=$.task==="search";let q=$.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";bt("#job span").textContent!==q&&(bt("#job span").textContent=q),Ie("job").classList.toggle("done",$.task==="open");let V=$.climbTarget(),de=$.standing(),Ue=Ie("actionCue"),le="",Ye=R.touch?"Tap":"Space";K.climb?.ride?le=K.climb.ride.up?"Going up":"Going down":K.climb?le="Climbing":V?.ride?le=(R.touch?"Ladder":Ye+" / Ladder")+(V.ride.up?" up":" down"):V?le=(R.touch?"\u2191":"Space")+"  /  Climb "+V.surface.label:$.notice>0?le=$.objective:$.atTruck&&$.task==="search"?le="Locked \xB7 Dispatch key required":$.task==="search"&&K.y>=De&&Hn(K)?.side===-1?le="Collect the key":Pe&&de&&!go(K)&&(le=de.label),Ue.hidden=!le||!!K.reload||!!K.swing,le&&bt("#actionCue span").textContent!==le&&(bt("#actionCue span").textContent=le);let gt=V?.ride?V.ride.up?"Ladder up":"Ladder down":V?"Climb":"Jump";ce!==gt&&(ce=gt,fh("jumpBtn",V?.ride?"ladder":V?"climb":"jump",gt),Ie("jumpBtn").classList.toggle("available",!!V),Ie("jumpBtn").classList.toggle("down",V?.ride?.up===!1));let I=V?.ride||K.climb?.ride?"ladder":V||K.climb||!$.notice&&!$.atTruck&&!Hn(K)?"climb":"serviceKey",nt=bt("#actionCue use");nt.getAttribute("href")!=="#"+I&&nt.setAttribute("href","#"+I),Ie("meleeBtn").classList.toggle("striking",K.swing>.15),Ie("meleeBtn").classList.toggle("contact",K.impact>0),fn("hp",String(K.hp)),fn("charge",co(K.charge)),bt("#health div").style.width=K.hp+"%",bt("#health div").style.background=K.hp<=40?"var(--ember)":"var(--paper)",Ie("charge").style.color=K.charge<6?"var(--ember)":"var(--paper)",Ie("damage").style.opacity=String(Math.max(K.hurt*1.74,K.hp<=20?.28:0)),Ie("reticle").style.opacity=String(1-K.aim),Ie("reticle").style.transform="translate(-50%,-50%) scale("+(1+K.kick*.6+.17*K.moving)+")",Ie("hitmark").style.opacity=String(K.hit*9),Ie("hitmark").style.color=K.impact>0?"#ffbd75":K.critical?"#ff7034":"white",Ie("loadingCell").hidden=K.reload===0||!!K.swing||!!K.climb,bt("#loadingCell i").style.width=(1-K.reload/Sr)*100+"%",fn("callout",$.delay>0?($.wave===1?"Survive "+qc+" waves":"Wave "+co($.wave-1)+" clear")+"  \xB7  "+Math.ceil($.delay):"");let Be="";$.time<7&&(R.touch?Be=$.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":R.locked?Be=Pe?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Be="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause"),Ie("help").hidden=!Be,fn("help",Be),H.clearRect(0,0,360,360);for(let Ne of $.mobs)if(Ne.hp>0){let ve=Ne.x-K.x,at=Ne.z-K.z,_e=Math.hypot(ve,at),He=Math.atan2(ve,-at)-K.yaw;if(Math.cos(He)>.76&&_e>2)continue;H.save(),H.translate(180,180),H.rotate(He),H.fillStyle=_e<3?"#ff4917":_e<9?"#ff8242":"#f4e7c8",H.globalAlpha=Wt(1.1-_e*.035,.42,.97),H.beginPath(),H.moveTo(0,-169),H.lineTo(-10,-150),H.lineTo(0,-155),H.lineTo(10,-150),H.closePath(),H.shadowColor="black",H.shadowBlur=5,H.fill(),H.restore()}}function Te($){let K=e.material.uniforms,Pe=e.w/e.h;if(e.street.syncItems(h==="home"?a:o),h==="home"){let q=Pe<1?.216-Pe*.45:-.06;e.view(-.7,1.26,14.6,q+.008*Math.sin(f*.23),Pe<1?.134:.078,0,Pe<1?72:60);for(let V of a.mobs)V.walk=V.id*2+Math.sin(f*1.84+V.id)*.24;t.update(a.mobs,f+1.5),K.flash.value=0,r.update(0),e.draw(f+.43,E.rain)}else{let q=o,V=q.p,de=E.bob?V.moving*(1-V.aim):0;t.update(q.mobs,q.time);let Ue=(Pe<1?77:65)-V.aim*20;e.view(V.x,V.y+V.eye+Yt(V.x)+Math.sin(2*V.bob)*.021*de-(E.bob?V.land*.052:0),V.z,V.yaw,V.pitch,.008*de*Math.cos(V.bob)+(E.bob?V.impact*.096:0),Ue),K.pulse.value.set(V.x+Math.sin(V.yaw),V.y+V.eye+Yt(V.x)-.1,V.z-Math.cos(V.yaw)),K.flash.value=V.flash/.075,r.update($);for(let le of q.effects)s.play(le,q),["hit","kill","impact"].includes(le.kind)&&r.fire(le,e.camera,V.aim);q.effects.length=0,e.draw(q.time,E.rain),n.draw(e.renderer,q,Pe),c()&&ge()}}function Xe($){if(Ln.stopped()||(requestAnimationFrame(Xe),document.hidden)||!c()&&!m&&(h!=="home"||p.open||_.open||$-g<1e3/(ns?15:24)))return;let K=Wt(($-l)/1e3,0,.12);if(l=$,g=$,m=!1,c()){for(u+=K;u>=Mr;)o.tick(R.read(Mr)),u-=Mr;o.state!=="running"&&(h="end",S())}else h==="home"&&(f+=K);Te(K),x++,$-d>700&&(fn("fps",Math.round(x*1e3/($-d))+" FPS"),x=0,d=$)}if(window.addEventListener("resize",()=>{e.resize(),m=!0}),M(),S(),await Gn("Lighting Mercer Street",92),Te(0),i.isContextLost())throw new Error("Lost graphics context at startup");Ln.ready(),d=l=performance.now(),requestAnimationFrame(Xe)}nx().catch(i=>{console.error(i),Ln.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
