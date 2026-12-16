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
"use strict";(()=>{var Ff=Object.defineProperty;var Of=(i,e,t)=>e in i?Ff(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Q=(i,e,t)=>Of(i,typeof e!="symbol"?e+"":e,t);var at={west:-27.5,east:27.5,north:-31,south:22},di=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],_n=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5"},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98"},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff"},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae"}];function Tn({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var Gi=[];function xn(i,e,t,n,r="brick",s=4.18){Gi.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}xn(-27.5,-10,-31,-19,"brick",10);xn(-27.5,-10,19,22,"brick",10);xn(10,27.5,-31,-24,"concrete",9);xn(10,27.5,18,22,"brick",9);for(let i of di){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,a=Math.max(i.z-7,n?-19:-24),o=Math.min(i.z+7,n?19:18);if(["auto","rialto","pharm"].includes(i.id))xn(r,s,a,e,"partition"),xn(r,s,t,o,"partition");else for(let h of[!0,!1]){if(!h&&i.id==="garage")continue;let c=n===h?s-.34:r;xn(c,c+.34,a,e,h?"shop":"rear"),xn(c,c+.34,t,o,h?"shop":"rear")}}xn(-18.5,-10,-5.04,-4.75,"partition");xn(-18.5,-10,8.75,9.05,"partition");xn(10,18.5,-10.16,-9.8,"partition");xn(10,18.5,3.75,4.08,"partition");var pi=[{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},{kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.83},{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],$l=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],zt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));var qe=4.06,Kl=3.28,pt=7.51,Wi=10.35,jl=8.49,er=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],_s={x:-14.22,z:2,y:qe},Qt={x:4.35,z:-1.68};function Xi(i){return er.find(e=>i.x*e.side>Wi-.23&&i.x*e.side<16.12&&Math.abs(i.z-e.z)<4.14)}function $r(i,e,t,n,r,s,a){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:a}}var _c=[-1,1].map(i=>$r(i*(pt+Wi)/2,-4.5,Wi-pt,53,qe,"awning","Awning")),Bf=er.map(i=>$r(i.side*13.1,i.z,6,8.2,qe,"office",i.name)),tr=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>$r(i.side*(pt+Wi)/2,i.z,Wi-pt,5.88,qe+(t+1)*Kl,"escape",i.name+" \xB7 L"+(t+2)))})),yc=[..._c,...Bf,...tr.flatMap(i=>i.floors)],$n=tr.flatMap(i=>{let e=_c.find(t=>t.x*i.side>0);return Array.from({length:i.count+1},(t,n)=>{let r=i.z+(n%2?-1.72:1.72),s=n===0?$r(i.side*6.77,r,.7,.7,0,"ground","Street"):n===1?e:i.floors[n-2],a=n===0?e:i.floors[n-1];return{tower:i,index:n,z:r,low:s,high:a,side:i.side}})});function gs(i,e,t=i.y){if(t<qe-1e-5||Math.abs(i.x)<pt-e)return;let n;for(let r of yc)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function Qs(i){let e=i.x<0?-1:1;return tr.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function Kr(i){if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=qe-.001)return Xi(i)?.name??gs(i,.32)?.label}function Ql(i){return{x:i.side*6.77,z:i.z+1.72}}function eh(i,e){return{x:i.side*(e||i.index?jl:6.77),z:i.z,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function vc(i,e){if(!i.grounded||i.climb||Math.abs(i.x)<5.52||Math.abs(i.x)>9.24)return null;for(let t of $n){if(i.x*t.side<0||Math.abs(i.z-t.z)>.84)continue;let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=n&&!t.index;if(!(r&&(Math.abs(i.x)>7.62||Math.abs(i.x)<5.6))&&!(!r&&Math.abs(i.x)<pt-.28)&&!(Math.sin(e)*t.side*(r?1:-1)<.41))return eh(t,n)}return null}var Zr=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function th(i){let e=i.climb,{ladder:t,up:n}=e.ride,r=e.progress,s=Zr(r/.21),a=Zr((r-.74)/.26),o=t.side*6.99;i.x=e.from.x+(o-e.from.x)*s+(e.x-o)*a,i.z=e.from.z+(e.z-e.from.z)*s;let h=Zr(n?(r-.105)/.71:(r-.19)/.72);i.y=e.from.y+(e.surface.h-e.from.y)*h+.055*Math.sin(r*Math.PI)}function nh(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=qe||i.y<2.25)return null;let a=pt-.32-Math.abs(i.x);if(a<-.03||a>n*e*r/s)return null;let o=i.z+Math.max(0,a+.27)*t/(e*r);return o<at.north+.34||o>at.south-.34?null:{x:r*(pt+.52),z:o,surface:_c[r===1?1:0]}}var xs=[],ih=[];function mi(i,e,t,n,r,s=3.75,a=30){xs.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:a,bottom:s})}for(let{side:i,z:e}of er){mi(i,10,10.45,-31,e-1.28,3.75,qe+2.8),mi(i,10,10.45,e+1.28,22,3.75,qe+2.8),mi(i,10,18.5,-31,22,qe+2.8),mi(i,10.38,18.5,-31,e-3.96),mi(i,10.38,18.5,e+3.96,22),mi(i,15.87,18.5,e-3.96,e+3.96),mi(i,14.76,15.9,e-2.31,e+2.31,qe,qe+1.05);for(let t of[-1,1])mi(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,qe,qe+2.53)}for(let i of yc)ih.push({...i,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});var sh=[...xs,...ih];function rh(i){if(i.climb?.ride)return 32;if(i.y<qe-.001)return 1/0;if(Xi(i))return qe+2.72;for(let e of yc)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function oh(i,e,t,n){let r=i.x,s=i.z,a=gs(i,n),o=a?.host.kind==="escape"&&i.y-a.h<.95?a:void 0,h=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,o&&Math.abs(i.x)<pt+n&&(i.x=Math.sign(r)*(pt+n)),xs.some(h)&&(i.x=r),i.z=Math.max(at.north+n,Math.min(at.south-n,i.z+t)),o&&Math.abs(i.z-o.z)>o.d/2-n&&(i.z=o.z+Math.sign(i.z-o.z)*(o.d/2-n)),xs.some(h)&&(i.z=s)}function Jr(i,e){return{x:i.side*(e&&!i.index?6.77:jl),z:i.z,board:eh(i,e)}}function xc(i,e){let t=Xi(i),n=Xi(e),r=t??n;if(!r||t===n)return e;let s=!!t,a=r.side;return Math.abs(i.z-r.z)>.58?{x:a*(s?11.48:8.85),z:r.z}:{x:a*(s?8.85:11.48),z:r.z}}function ah(i,e){let t=e.climb??e,n=e.climb?.surface.h??e.y,r=n>=qe-.001?gs({x:t.x,z:t.z,y:n},.32):void 0,s=i.y>=qe-.001?gs(i,.27):void 0;if(!r&&!s)return null;if(!s&&r){let l=Qs(r.host.kind==="awning"?t:r);return Jr($n.find(u=>u.tower===l&&!u.index),!0)}if(!s)return null;let a=Qs(i),o=Math.round((s.h-qe)/Kl),h=r&&r.x*i.x>0,c=h&&r.host.kind==="escape"?Qs(r):null;return o>0&&(!h||c!==a||r.h<s.h)?Jr($n.find(l=>l.tower===a&&l.index===o),!1):h?c&&r.h>s.h?xc(i,Jr($n.find(l=>l.tower===c&&l.index===o+1),!0)):xc(i,t):xc(i,Jr($n.find(l=>l.tower===a&&!l.index),!1))}var En=window.dcStartup,nr=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",bc=new URLSearchParams(location.search).get("low")==="1",qi=nr||bc;async function Nn(i,e){if(En.stopped())throw new Error("Startup interrupted");if(En.status(i,e),await new Promise(t=>setTimeout(t,20)),En.stopped())throw new Error("Startup interrupted")}var kt=(i,e,t)=>Math.max(e,Math.min(t,i)),_i=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.9,z:-13.81,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],yi=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],Fn=[..._i,...yi.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...Gi.map(i=>({...i,kind:"wall"})),...pi];function Kn(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var zf={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},xi=Fn.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function a(o,h,c,l){return{host:i,x:e,z:t+(o+h)*.5,w:n,d:h-o,h:c,label:l}}return s==="car"?[a(-r/2,-.87,.925,"Hood"),a(-.87,1.14,1.51,"Car roof"),a(1.14,r/2,.978,"Trunk")]:s==="truck"?[a(-r/2,-.89,2.63,"Van roof"),a(-.89,1.23,2.31,"Cab roof"),a(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:zf[s]??""}]}),kf=xi.filter(i=>i.label),gi=1e-6;function jr(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,a=(n.x+n.w/2+r-i.x)*e,o=(n.z-n.d/2-r-i.z)*t,h=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,a),Math.min(o,h));return c<=Math.min(Math.max(s,a),Math.max(o,h))?c:1/0}function yn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if(n>=qe){for(let a of xs)if(a.bottom<=n+1.42&&a.h>n&&jr(i,r,s,a,t)<=1)return!1;return!0}for(let a of n>0?xi:Fn)if(a.h>n&&jr(i,r,s,a,t)<=1)return!1;return!0}function ir(i,e,t=1/0){if(t>=qe&&Number.isFinite(t)){let r=gs({...i,y:t},e);if(r)return r}let n;for(let r of kf)r.h<=t+gi&&r.h>(n?.h??0)&&Kn(i.x,i.z,e-gi,r)&&(n=r);return n}function Qr(i,e){return!i.label||i.h>e+gi}function sr(i,e,t,n){if(i.y>=qe)return oh(i,e,t,n);let{north:r,south:s,east:a,west:o}=at;i.x=kt(i.x+e,o+n,a-n),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>pt-n&&(i.x=Math.sign(i.x)*(pt-n));for(let h of xi)Qr(h,i.y)&&Kn(i.x,i.z,n-gi,h)&&(i.x=h.x+(i.x>h.x?1:-1)*(h.w/2+n));i.z=kt(i.z+t,r+n,s-n);for(let h of xi)Qr(h,i.y)&&Kn(i.x,i.z,n-gi,h)&&(i.z=h.z+(i.z>h.z?1:-1)*(h.d/2+n))}function rr(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=qe)return null;let a=nh(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let o=Math.hypot(e,t);if(o<.001)return null;e/=o,t/=o;let h=1/(e||1e-9),c=1/(t||1e-9),l,u=r;for(let m of xi){if(!Qr(m,i.y))continue;let p=jr(i,h,c,m,n-gi);p<u&&(l=m,u=p)}if(!l?.label||l.h-i.y>s+gi)return null;let f=l,d=(m,p,_)=>m+kt(_-m,-Math.max(0,p/2-n-.055),Math.max(0,p/2-n-.055)),g=d(f.x,f.w,i.x+e*(u+n+.39)),x=d(f.z,f.d,i.z+t*(u+n+.39));if((g-i.x)*e+(x-i.z)*t<.48*Math.hypot(g-i.x,x-i.z)||g<at.west+n||g>at.east-n||x<at.north+n||x>at.south-n)return null;for(let m of xi)if(!(m===f||!Qr(m,i.y))&&jr(i,1/(g-i.x||1e-9),1/(x-i.z||1e-9),m,n-gi)<=1)return null;return{x:g,z:x,surface:f}}function eo(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var ch=i=>{let e=kt(i,0,1);return e*e*(3-2*e)};function Mc(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.ride)th(i);else{let r=ch((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*ch(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function lh(i){let e=rh(i);if(e!==1/0)return e+zt(i.x);let t=Tn(i);return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function hh(i,e){return Math.max(.89,Math.min(e,lh(i)-zt(i.x)-i.y))}function to(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=ir(i,t,n)?.h??0,a=Math.max(s,lh(i)-1.58);i.y>a&&i.vy>0&&(i.y=Math.max(n,a),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var cr=1/90,uh=24,lr=1.35,Ec=3;function Zt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var or=.51,ar=.153,ph=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function no(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&Tn(i)===6?.16:0))}var On=(at.east-at.west)*2-1,wc=(at.south-at.north)*2-1,ys=On*wc,mh=at.west+.5,gh=at.north+.5,vi=Array.from({length:ys},(i,e)=>({x:e%On*.5+mh,z:Math.floor(e/On)*.5+gh})),io=vi.map(i=>!Fn.some(e=>Kn(i.x,i.z,.31,e))),xh=new Int16Array(ys*4).fill(-1);for(let i=0;i<ys;i++)if(io[i]){let e=i*4;for(let t of[i-1,i+1,i-On,i+On])io[t]&&Math.abs(vi[t].x-vi[i].x)<=.5&&yn(vi[i],vi[t],.27)&&(xh[e++]=t)}function Sc(i){let e=kt(Math.round((i.x-mh)*2),0,On-1),t=kt(Math.round((i.z-gh)*2),0,wc-1);if(io[e+t*On])return e+t*On;let n=Fn.some(a=>Kn(i.x,i.z,0,a)),r=1/0,s=-1;for(let a=Math.max(0,t-5);a<=Math.min(wc-1,t+5);a++)for(let o=Math.max(0,e-5);o<=Math.min(On-1,e+5);o++){let h=a*On+o;if(!io[h])continue;let c=vi[h],l=(i.x-c.x)**2+(i.z-c.z)**2;if(l<r){let u=l+(n||yn(i,c,0)?0:12);u<r&&(r=u,s=h)}}if(s<0)throw new Error("Position outside walkable map");return s}var Tc=class{constructor(){Q(this,"next",new Int16Array(ys));Q(this,"queue",new Int16Array(ys));Q(this,"cost",new Int16Array(ys));Q(this,"from",-1);Q(this,"lastX",1/0);Q(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z)return;this.lastX=e.x,this.lastZ=e.z;let t=Sc(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let a=s*4;a<s*4+4;a++){let o=xh[a];if(o===-1)break;this.next[o]===-1&&(this.next[o]=s,this.cost[o]=this.cost[s]+1,this.queue[n++]=o)}}}distance(e,t){return this.update(t),this.cost[Sc(e)]*.5}target(e,t){if(yn(e,t,.27))return t;this.update(t);let n=Sc(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!yn(e,vi[s],.26999))break;n=s}return vi[n]}};function fh(i,e,t,n,r,s){let a=(s.x-s.w/2-i.x)/(t||1e-9),o=(s.x+s.w/2-i.x)/(t||1e-9),h=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),l=((s.bottom===void 0?0:s.bottom+zt(s.x))-e)/(n||1e-9),u=(s.h+zt(s.x)-e)/(n||1e-9),f=Math.max(.01,Math.min(a,o),Math.min(h,c),Math.min(l,u));return f<=Math.min(Math.max(a,o),Math.max(h,c),Math.max(l,u))?f:1/0}var dh=[...xi,...sh],vs=class{constructor(e=!1){Q(this,"task","search");Q(this,"notice",0);Q(this,"holdRail",!1);Q(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:uh,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});Q(this,"mobs",[]);Q(this,"flow",new Tc);Q(this,"rand",Zt(606));Q(this,"time",0);Q(this,"kills",0);Q(this,"wave",1);Q(this,"pending",5);Q(this,"delay",2.8);Q(this,"spawnIn",0);Q(this,"serial",0);Q(this,"stepAt",2);Q(this,"endless",!1);Q(this,"mode","survival");Q(this,"state","running");Q(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:uh}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck key \xB7 Above Night Owl"}get atTruck(){let e=this.p;return e.y<.7&&e.z<Qt.z&&Math.abs(e.x-Qt.x)<1.54&&Qt.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-_s.y)<.08&&Math.hypot(t.x-_s.x,t.z-_s.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:Qt.x-1.16,z:Qt.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}ladderTest(){return this.relocate(0)?(Object.assign(this.p,{x:-6.2,z:3.72,yaw:-1.3,pitch:.057}),!0):!1}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t){let n={x:e,z:t,y:0,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(n),n}spawn(){let e=this.p,t=$l.filter(l=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(l.x)<10).filter(l=>Math.hypot(l.x-e.x,l.z-e.z)>10&&!this.mobs.some(u=>Math.hypot(u.x-l.x,u.z-l.z)<.8));if(!t.length)return!1;let n=e.y>=qe||e.climb?.ride?Ql(Qs(e)):e,r=t.map(l=>({o:l,d:this.flow.distance(l,n)})).filter(l=>l.d>0).sort((l,u)=>l.d-u.d);if(!r.length)return!1;let s=r.filter(l=>l.d<Math.max(33,r[0].d+9)).map(l=>l.o),a=s.filter(l=>(l.x-e.x)*Math.sin(e.yaw)-(l.z-e.z)*Math.cos(e.yaw)>6),o=a.length&&(this.serial<3||this.rand()<.56)?a:s,h=o[Math.floor(this.rand()*o.length)],c=this.add(h.x,h.z);return this.effect("growl",c),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=qe||e.climb?.ride){this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(Math.abs(n)<at.east-.4&&r>-30.5&&r<21.5&&yn(e,{x:n,z:r},.37,e.y)&&!Fn.some(s=>Kn(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!_n[e])return!1;this.holdRail=!1,this.notice=0;let{x:t,z:n,yaw:r}=_n[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+zt(e.x),a=60,o,h=!1;for(let l of dh)a=Math.min(a,fh(e,s,t,r,n,l));for(let l of this.mobs)if(l.hp>0){let u=no(l);for(let[f,d,g]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let x=d*l.scale/(g*u),m=l.x-e.x,p=(f*u+l.y+zt(l.x)-s)*x,_=l.z-e.z,y=t*t+r*r*x*x+n*n,v=m*t+p*r*x+_*n,E=v*v-y*(m*m+p*p+_*_-(d*l.scale)**2);if(E<0)continue;let T=(v-Math.sqrt(E))/y;T>0&&T<a&&(a=T,o=l,h=f>1.4)}}let c={x:e.x+t*a,z:e.z+n*a};o?(o.hp-=h?100:34,o.pain=.15,e.hit=.16,e.critical=h,o.hp<=0?(this.kills++,this.effect("kill",c,s+r*a)):this.effect("hit",c,s+r*a)):this.effect("impact",c,s+r*a)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=vc(e,e.yaw);return t||(e.pitch>.79?null:rr(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>.01?ir(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,eo(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,a=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),o=Math.cos(n.yaw),h=Math.sin(n.yaw),c=(e.side*o+e.forward*h)*a,l=(e.side*h-e.forward*o)*a;this.holdRail&&(e.forward<.2||Math.sin(n.yaw)*Math.sign(n.x)>-.41||Math.abs(e.side)>.35?this.holdRail=!1:(c=0,l=0));let u=Math.hypot(c,l)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let f=vc(n,n.yaw);f&&Math.abs(Math.abs(n.x)-7.51)<.94&&this.beginClimb(f)}if(e.jump&&n.grounded&&r&&!n.climb){let f=e.forward>=-.1?this.climbTarget():null;f&&(f.ride||!u||f.surface.h-n.y>1.02||["car","truck"].includes(f.surface.host.kind))?this.beginClimb(f):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let f=rr(n,c,l,.32,n.altitude>=2.25?.64:.27);f&&f.surface.h-n.altitude>1.02&&f.surface.h-n.altitude<=(f.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(f)}else if(n.grounded&&n.y>.5){let f=this.standing();if(f?.host.kind==="car"||f?.host.kind==="truck"){let d=rr(n,c,l,.32,.06,.7);d&&d.surface.host===f.host&&this.beginClimb(d)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let f=n.climb,d=Math.floor(f.progress*6);Mc(n,t)?(this.holdRail=!!f.ride&&n.y>=qe&&e.forward>.2,n.land=.72,this.effect("land")):f.ride&&Math.floor(f.progress*6)!==d&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let f=n.vy,d=n.x,g=n.z;to(n,t,.32),n.grounded&&(n.grab=0,f<-3.1&&(n.land=Math.min(1,-f*.12),this.effect("land"))),sr(n,c,l,.32);let x=Math.hypot(n.x-d,n.z-g);n.bob+=x*3.5,n.moving+=((n.grounded?Math.min(1,x/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=hh(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let h of this.mobs){if(h.hp<=0)continue;let c=h.x-e.x,l=h.z-e.z,u=Math.hypot(c,l),f=h.y+zt(h.x)-e.y-zt(e.x),d=(t*c-n*l)/Math.max(.001,u);if(u>1.83||d<.59||Math.abs(f)>1.65||Math.hypot(u,f*.72)>1.94)continue;let g=f+1.32*no(h)-e.eye;if(Math.abs(Math.atan2(g,u)-e.pitch)>1.16)continue;let x=u+(.98-d)*.86;if(x>=r)continue;let m=e.y+zt(e.x)+e.eye;dh.some(p=>fh(e,m,c,g,l,p)<.98)||(s=h,r=x)}if(!s)return;let a=s;a.hp-=50,a.wind=0,a.bite=Math.max(.67,a.bite),a.pain=.15,a.stagger=.35;let o=Math.max(.01,Math.hypot(a.x-e.x,a.z-e.z));a.shoveX=(a.x-e.x)/o*3.95,a.shoveZ=(a.z-e.z)/o*3.95,e.hit=.175,e.impact=.13,e.critical=!1,a.hp<=0&&this.kills++,this.effect(a.hp<=0?"finish":"strike",a,a.y+zt(a.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=or,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>or-ar&&n.swing<=or-ar&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=lr,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=cr){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>.15?ir(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let m=s.climb;s.y<m.surface.h&&(s.x=m.from.x,s.z=m.from.z),s.climb=null}s.grounded||to(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&Mc(s,t)&&(s.bite=.34);continue}if(s.y>0&&to(s,t,.27),s.stagger>0){sr(s,s.shoveX*t,s.shoveZ*t,.27);let m=Math.exp(-9*t);s.shoveX*=m,s.shoveZ*=m;continue}let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.y,s.y),h=Math.abs(s.y-n.y)<1.09,c=n.y>=qe||s.y>=qe||n.climb?.ride?ah(s,n):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-(c.board.ride.up?c.board.ride.ladder.low.h:c.board.ride.ladder.high.h))<.08){s.yaw=c.board.ride.ladder.side*Math.PI/2,eo(s,c.board,1.95),this.effect("scramble",s);continue}let l=!c&&r&&s.y>0&&ir(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(l||r.h>s.y+.03)&&Kn(s.x,s.z,.95,r.host)){let m=rr(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(m&&m.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),eo(s,m,.58+.34*(m.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?s.y>=qe||s.y>0&&yn(s,c,.26999,s.y)?c:this.flow.target(s,c):l||s.y>0&&yn(s,n,.26999,s.y)?n:this.flow.target(s,n),f=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(f-s.yaw),Math.cos(f-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&a<1.6&&n.inv===0&&h&&yn(s,n,0,o)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else a<1.28&&s.bite<=0&&h&&yn(s,n,0,o)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let d=(s.pain>0?.18:s.wind?.35:1)*s.pace,g=0,x=0;(a>1.06||u!==n)&&(g=d*Math.sin(f),x=d*Math.cos(f),s.walk+=d*t*4.3);for(let m of this.mobs)if(m.hp>0&&m!==s&&Math.abs(m.y-s.y)<.8&&!c?.board){let p=s.x-m.x,_=s.z-m.z,y=Math.hypot(p,_);y<.75&&y>0&&(g+=p/y*(.75-y)*4,x+=_/y*(.75-y)*4)}if(sr(s,g*t,x*t,.27),a<.73&&h&&yn(s,n,0,o)){let m=Math.atan2(n.x-s.x,n.z-s.z);sr(s,-Math.sin(m)*(.73-a),-Math.cos(m)*(.73-a),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===Ec&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var Vf=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function _h(i,e,t,n,r="search"){let s=i.getContext("2d"),a=at.east-at.west,o=at.south-at.north;i.width=(a+4)*20,i.height=(o+4)*20,s.setTransform(20,0,0,20,i.width/2,(-at.north+2)*20);function h(u,f,d,g,x,m){s.fillStyle=x,s.fillRect(u-d/2,f-g/2,d,g),m&&(s.lineWidth=.09,s.strokeStyle=m,s.strokeRect(u-d/2,f-g/2,d,g))}function c(u,f,d,g){s.beginPath(),s.arc(u,f,d,0,2*Math.PI),s.fillStyle=g,s.fill()}h(0,-4.5,a,o,"#34444a","#9eaeac"),h(0,-4.5,12.8,o,"#253136");for(let u=-29;u<22;u+=4)h(0,u,.126,1.93,"#869596");for(let u=-25;u<=25;u+=5)h(u,-4.5,.043,o,"#a0bec123");for(let u=-30;u<=20;u+=5)h(0,u,a,.043,"#a0bec123");for(let u of di){let{side:f,z:d,size:g}=u,x=Tn({x:f*14.25,z:d});h(f*14.25,d,8.5,["hotel","garage","diner"].includes(u.id)?13.83:g,_n[x].color+(x===t?"71":"2c"));for(let m of u.id==="garage"?[10]:[10,18.5])h(m*f,d,.32,g,_n[x].color)}for(let u of Gi)h(u.x,u.z,u.w,u.d,"#121c21","#627075");for(let u of[..._i,...pi])h(u.x,u.z,u.w,u.d,"#152125","#8a9390");for(let[u,f]of yi)c(u,f,.247,"#a6a28f");for(let u of[-1,1])h(u*8.86,-4.5,2.77,52.78,"#e6a64328","#dfaf6977");for(let u of $n)if(!u.index){let f=u.side*7.52;h(f,u.z,2.2,3.26,"#14191d","#ffe29f");for(let d of[-1,1])h(f+d*.57,u.z,.205,2.44,"#ffcb66");for(let d of[-1,0,1])h(f,u.z+d*.74,1.14,.19,"#ffcb66")}for(let u of er)h(u.side*10.2,u.z,1.52,2.36,"#c3f8ff");h(Qt.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",Qt.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif";let l=Vf.map(([u,f],d)=>{let g=_n[d].color;return Math.hypot(u-e.x,f-e.z)<3.09&&(d===0||d===3||d===7?f+=e.z>f?-4:4:u+=e.x>=u?-2.64:2.64),d===t&&c(u,f,2.02,"#fff9e3"),c(u,f,1.82,"#0a1015"),c(u,f,1.58,g),s.fillStyle="#11171a",s.fillText(String(d+1),u,f+.073),{x:u,z:f}});if(r!=="open"){let u=r==="search"?-12.65:Qt.x,f=r==="search"?-.94:Qt.z-1.55;c(u,f,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(u-.49,f-.45,.47,0,Math.PI*2),s.moveTo(u-.16,f-.12),s.lineTo(u+.71,f+.75),s.lineTo(u+.98,f+.49),s.stroke()}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),i.onclick=n?u=>{let f=i.getBoundingClientRect(),d=(u.clientX-f.left)/f.width*(a+4)-a/2-2,g=(u.clientY-f.top)/f.height*(o+4)+at.north-2,x=l.findIndex(m=>Math.hypot(m.x-d,m.z-g)<2.51);x!==-1&&n(x)}:null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kh=0,nl=1,Vh=2;var il=1,Hh=2,Vn=3,si=0,Vt=1,Hn=2,ai=0,ri=1,rs=2,sl=3,rl=4,Gh=5,Ii=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,Eo=204,Ao=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,ou=214,ta=0,na=1,ia=2,ji=3,sa=4,ra=5,oa=6,aa=7,ol=0,au=1,cu=2,ci=0,lu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7;var al=300,os=301,as=302,ca=303,la=304,Fr=306,Us=1e3,Ci=1001,Co=1002,en=1003,gu=1004;var Or=1005;var ln=1006,ha=1007;var Gn=1008;var Wn=1009,cl=1010,ll=1011,Vs=1012,ua=1013,Oi=1014,Xn=1015,Hs=1016,fa=1017,da=1018,Gs=1020,hl=35902,ul=35899,fl=1021,dl=1022,Sn=1023,Ns=1026,Ws=1027,pl=1028,pa=1029,ml=1030,ma=1031;var ga=1033,Br=33776,zr=33777,kr=33778,Vr=33779,xa=35840,_a=35841,ya=35842,va=35843,ba=36196,Ma=37492,Sa=37496,wa=37808,Ta=37809,Ea=37810,Aa=37811,Ca=37812,Ra=37813,Ia=37814,Pa=37815,La=37816,Da=37817,Ua=37818,Na=37819,Fa=37820,Oa=37821,Ba=36492,za=36494,ka=36495,Va=36283,Ha=36284,Ga=36285,Wa=36286;var mr=2300,Ro=2301,To=2302,Kc=2400,jc=2401,Qc=2402;var xu=3200,_u=3201;var yu=0,vu=1,li="",cn="srgb",Qi="srgb-linear",gr="linear",nt="srgb";var Ki=7680;var el=519,bu=512,Mu=513,Su=514,gl=515,wu=516,Tu=517,Eu=518,Au=519,Io=35044,xl=35048;var _l="300 es",In=2e3,xr=2001;var oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,Po=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Hf(i,e){return(i%e+e)%e}function Cc(i,e,t){return(1-t)*i+t*e}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let h=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||h!==f||c!==d||l!==g){let m=1-o,p=h*f+c*d+l*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),T=Math.atan2(E,p*_);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}let v=o*_;if(h=h*m+f*v,c=c*m+d*v,l=l*m+g*v,u=u*m+x*v,m===1-o){let E=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=E,c*=E,l*=E,u*=E}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],h=n[r+1],c=n[r+2],l=n[r+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return e[t]=o*g+l*u+h*d-c*f,e[t+1]=h*g+l*f+c*u-o*d,e[t+2]=c*g+l*d+o*f-h*u,e[t+3]=l*g-o*u-h*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(r/2),u=o(s/2),f=h(n/2),d=h(r/2),g=h(s/2);switch(a){case"XYZ":this._x=f*l*u+c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u+f*d*g;break;case"YZX":this._x=f*l*u+c*d*g,this._y=c*d*u+f*l*g,this._z=c*l*g-f*d*u,this._w=c*l*u-f*d*g;break;case"XZY":this._x=f*l*u-c*d*g,this._y=c*d*u-f*l*g,this._z=c*l*g+f*d*u,this._w=c*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-s*h,this._y=r*l+a*h+s*o-n*c,this._z=s*l+a*c+n*h-r*o,this._w=a*l-n*o-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*r-o*n),l=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-s*u,this.z=r+h*u+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*a-n*h,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new U,yh=new Pn,Be=class i{constructor(e,t,n,r,s,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c)}set(e,t,n,r,s,a,o,h,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],E=r[2],T=r[5],C=r[8];return s[0]=a*x+o*_+h*E,s[3]=a*m+o*y+h*T,s[6]=a*p+o*v+h*C,s[1]=c*x+l*_+u*E,s[4]=c*m+l*y+u*T,s[7]=c*p+l*v+u*C,s[2]=f*x+d*_+g*E,s[5]=f*m+d*y+g*T,s[8]=f*p+d*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*s*l+n*o*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,f=o*h-l*s,d=c*s-a*h,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-l*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(l*t-r*h)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-r*c,r*h,-r*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ic.makeScale(e,t)),this}rotate(e){return this.premultiply(Ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Be;function yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cu(){let i=_r("canvas");return i.style.display="block",i}var vh={};function Fs(i){i in vh||(vh[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var bh=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===nt&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?gr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var Je=Gf();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=_r("canvas")),bs.width=e.width,bs.height=e.height;let r=bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ii(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wf=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pc(r[a].image)):s.push(Pc(r[a]))}else s=Pc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xf=0,Lc=new U,$t=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,r=Ci,s=ln,a=Gn,o=Sn,h=Wn,c=i.DEFAULT_ANISOTROPY,l=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ri(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=al;$t.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],g=h[9],x=h[2],m=h[6],p=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,E=(p+1)/2,T=(l+f)/4,C=(u+x)/4,P=(g+m)/4;return y>v&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=C/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=P/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=P/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Do=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new $t(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Do{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends $t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(s,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),ro.subVectors(this.max,hr),Ms.subVectors(e.a,hr),Ss.subVectors(e.b,hr),ws.subVectors(e.c,hr),bi.subVectors(Ss,Ms),Mi.subVectors(ws,Ss),Yi.subVectors(Ms,ws);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-Yi.z,Yi.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,Yi.z,0,-Yi.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-Yi.y,Yi.x,0];return!Dc(t,Ms,Ss,ws,ro)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,Ms,Ss,ws,ro))?!1:(oo.crossVectors(bi,Mi),t=[oo.x,oo.y,oo.z],Dc(t,Ms,Ss,ws,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,so=new Pi,Ms=new U,Ss=new U,ws=new U,bi=new U,Mi=new U,Yi=new U,hr=new U,ro=new U,oo=new U,Zi=new U;function Dc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zi.fromArray(i,s);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),h=e.dot(Zi),c=t.dot(Zi),l=n.dot(Zi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var qf=new Pi,ur=new U,Uc=new U,es=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ur,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Uc)),this.expandByPoint(ur.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qn=new U,Nc=new U,ao=new U,Si=new U,Fc=new U,co=new U,Oc=new U,vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nc.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Nc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=Si.dot(this.direction),h=-Si.dot(ao),c=Si.lengthSq(),l=Math.abs(1-a*a),u,f,d,g;if(l>0)if(u=a*h-o,f=a*o-h,g=s*l,u>=0)if(f>=-g)if(f<=g){let x=1/l;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-h),s),d=-u*u+f*(f+2*h)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-h),s),d=f*(f+2*h)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-h),s),d=-u*u+f*(f+2*h)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Nc).addScaledVector(ao,f),d}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),l>=0?(s=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,h=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,h=(e.min.z-f.z)*u),n>h||o>r)||((o>n||n!==n)&&(n=o),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,r,s){Fc.subVectors(t,e),co.subVectors(n,e),Oc.crossVectors(Fc,co);let a=this.direction.dot(Oc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let h=o*this.direction.dot(co.crossVectors(Si,co));if(h<0)return null;let c=o*this.direction.dot(Fc.cross(Si));if(c<0||h+c>a)return null;let l=-o*Si.dot(Oc);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,r,s,a,o,h,c,l,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c,l,u,f,d,g,x,m)}set(e,t,n,r,s,a,o,h,c,l,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(r),c=Math.sin(r),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*l,d=a*u,g=o*l,x=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-o*h,t[2]=x-f*c,t[6]=g+d*c,t[10]=a*h}else if(e.order==="YXZ"){let f=h*l,d=h*u,g=c*l,x=c*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*h}else if(e.order==="ZXY"){let f=h*l,d=h*u,g=c*l,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*l,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let f=a*l,d=a*u,g=o*l,x=o*u;t[0]=h*l,t[4]=g*c-d,t[8]=f*c+x,t[1]=h*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,d=a*c,g=o*h,x=o*c;t[0]=h*l,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*h,d=a*c,g=o*h,x=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=f*u+x,t[5]=a*l,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*l,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yf,e,Zf)}lookAt(e,t,n){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),wi.crossVectors(n,on),wi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),wi.crossVectors(n,on)),wi.normalize(),lo.crossVectors(on,wi),r[0]=wi.x,r[4]=lo.x,r[8]=on.x,r[1]=wi.y,r[5]=lo.y,r[9]=on.y,r[2]=wi.z,r[6]=lo.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],E=n[15],T=r[0],C=r[4],P=r[8],w=r[12],S=r[1],R=r[5],L=r[9],O=r[13],G=r[2],Y=r[6],W=r[10],se=r[14],k=r[3],ae=r[7],pe=r[11],Se=r[15];return s[0]=a*T+o*S+h*G+c*k,s[4]=a*C+o*R+h*Y+c*ae,s[8]=a*P+o*L+h*W+c*pe,s[12]=a*w+o*O+h*se+c*Se,s[1]=l*T+u*S+f*G+d*k,s[5]=l*C+u*R+f*Y+d*ae,s[9]=l*P+u*L+f*W+d*pe,s[13]=l*w+u*O+f*se+d*Se,s[2]=g*T+x*S+m*G+p*k,s[6]=g*C+x*R+m*Y+p*ae,s[10]=g*P+x*L+m*W+p*pe,s[14]=g*w+x*O+m*se+p*Se,s[3]=_*T+y*S+v*G+E*k,s[7]=_*C+y*R+v*Y+E*ae,s[11]=_*P+y*L+v*W+E*pe,s[15]=_*w+y*O+v*se+E*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*h*u-r*c*u-s*o*f+n*c*f+r*o*d-n*h*d)+x*(+t*h*d-t*c*f+s*a*f-r*a*d+r*c*l-s*h*l)+m*(+t*c*u-t*o*d-s*a*u+n*a*d+s*o*l-n*c*l)+p*(-r*o*l-t*h*u+t*o*f+r*a*u-n*a*f+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*c-x*f*c+x*h*d-o*m*d-u*h*p+o*f*p,y=g*f*c-l*m*c-g*h*d+a*m*d+l*h*p-a*f*p,v=l*x*c-g*u*c+g*o*d-a*x*d-l*o*p+a*u*p,E=g*u*h-l*x*h-g*o*f+a*x*f+l*o*m-a*u*m,T=t*_+n*y+r*v+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=_*C,e[1]=(x*f*s-u*m*s-x*r*d+n*m*d+u*r*p-n*f*p)*C,e[2]=(o*m*s-x*h*s+x*r*c-n*m*c-o*r*p+n*h*p)*C,e[3]=(u*h*s-o*f*s-u*r*c+n*f*c+o*r*d-n*h*d)*C,e[4]=y*C,e[5]=(l*m*s-g*f*s+g*r*d-t*m*d-l*r*p+t*f*p)*C,e[6]=(g*h*s-a*m*s-g*r*c+t*m*c+a*r*p-t*h*p)*C,e[7]=(a*f*s-l*h*s+l*r*c-t*f*c-a*r*d+t*h*d)*C,e[8]=v*C,e[9]=(g*u*s-l*x*s-g*n*d+t*x*d+l*n*p-t*u*p)*C,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*C,e[11]=(l*o*s-a*u*s-l*n*c+t*u*c+a*n*d-t*o*d)*C,e[12]=E*C,e[13]=(l*x*r-g*u*r+g*n*f-t*x*f-l*n*m+t*u*m)*C,e[14]=(g*o*r-a*x*r-g*n*h+t*x*h+a*n*m-t*o*m)*C,e[15]=(a*u*r-l*o*r+l*n*h-t*u*h-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,c=s*a,l=s*o;return this.set(c*a+n,c*o-r*h,c*h+r*o,0,c*o+r*h,l*o+n,l*h-r*a,0,c*h-r*o,l*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,c=s+s,l=a+a,u=o+o,f=s*c,d=s*l,g=s*u,x=a*l,m=a*u,p=o*u,_=h*c,y=h*l,v=h*u,E=n.x,T=n.y,C=n.z;return r[0]=(1-(x+p))*E,r[1]=(d+v)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(d-v)*T,r[5]=(1-(f+p))*T,r[6]=(m+_)*T,r[7]=0,r[8]=(g+y)*C,r[9]=(m-_)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ts.set(r[0],r[1],r[2]).length(),a=Ts.set(r[4],r[5],r[6]).length(),o=Ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);let c=1/s,l=1/a,u=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=l,Cn.elements[5]*=l,Cn.elements[6]*=l,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=In,h=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(h)g=s/(a-s),x=a*s/(a-s);else if(o===In)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===xr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In,h=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(h)g=1/(a-s),x=a/(a-s);else if(o===In)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===xr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new U,Cn=new mt,Yf=new U(0,0,0),Zf=new U(1,1,1),wi=new U,lo=new U,on=new U,Sh=new mt,wh=new Pn,Mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],h=r[1],c=r[5],l=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jf=0,Th=new U,Es=new Pn,ei=new mt,ho=new U,fr=new U,$f=new U,Kf=new Pn,Eh=new U(1,0,0),Ah=new U(0,1,0),Ch=new U(0,0,1),Rh={type:"added"},jf={type:"removed"},As={type:"childadded",child:null},Bc={type:"childremoved",child:null},hn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Mn,n=new Pn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Be}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Eh,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eh,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ho.copy(e):ho.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(fr,ho,this.up):ei.lookAt(ho,fr,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(ei),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jf),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(e.materials,this.material[h]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new U,ti=new U,zc=new U,ni=new U,Cs=new U,Rs=new U,Ih=new U,kc=new U,Vc=new U,Hc=new U,Gc=new bt,Wc=new bt,Xc=new bt,Ai=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),ti.subVectors(n,t),zc.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ti),h=Rn.dot(zc),c=ti.dot(ti),l=ti.dot(zc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*h-o*l)*f,g=(a*l-o*h)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,r,s,a,o,h){return this.getBarycoord(e,t,n,r,ni)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ni.x),h.addScaledVector(a,ni.y),h.addScaledVector(o,ni.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gc,s.x),a.addScaledVector(Wc,s.y),a.addScaledVector(Xc,s.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),ti.subVectors(e,t),Rn.cross(ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Rn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Cs.subVectors(r,n),Rs.subVectors(s,n),kc.subVectors(e,n);let h=Cs.dot(kc),c=Rs.dot(kc);if(h<=0&&c<=0)return t.copy(n);Vc.subVectors(e,r);let l=Cs.dot(Vc),u=Rs.dot(Vc);if(l>=0&&u<=l)return t.copy(r);let f=h*u-l*c;if(f<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(Cs,a);Hc.subVectors(e,s);let d=Cs.dot(Hc),g=Rs.dot(Hc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-h*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Rs,o);let m=l*g-d*u;if(m<=0&&u-l>=0&&d-g>=0)return Ih.subVectors(s,r),o=(u-l)/(u-l+(d-g)),t.copy(r).addScaledVector(Ih,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},uo={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Hf(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=qc(a,s,e+1/3),this.g=qc(a,s,e),this.b=qc(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Je.workingToColorSpace(Wt.copy(this),e),Math.round(Ze(Wt.r*255,0,255))*65536+Math.round(Ze(Wt.g*255,0,255))*256+Math.round(Ze(Wt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,r=Wt.g,s=Wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=cn){Je.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,r=Wt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(uo);let n=Cc(Ti.h,uo.h,t),r=Cc(Ti.s,uo.s,t),s=Cc(Ti.l,uo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Qe;Qe.NAMES=Iu;var Qf=0,Li=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ri,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=Ao,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ao&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new U,fo=new $e,ed=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Io&&(e.usage=this.usage),e}};var Mr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},td=0,vn=new mt,Yc=new hn,Is=new U,an=new Pi,dr=new Pi,Ft=new U,Mt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yl(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];an.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(an.min,dr.min),an.expandByPoint(Ft),Ft.addVectors(an.max,dr.max),an.expandByPoint(Ft)):(an.expandByPoint(dr.min),an.expandByPoint(dr.max))}an.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Ft.fromBufferAttribute(o,c),h&&(Is.fromBufferAttribute(e,c),Ft.add(Is)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let P=0;P<n.count;P++)o[P]=new U,h[P]=new U;let c=new U,l=new U,u=new U,f=new $e,d=new $e,g=new $e,x=new U,m=new U;function p(P,w,S){c.fromBufferAttribute(n,P),l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),l.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(R),o[P].add(x),o[w].add(x),o[S].add(x),h[P].add(m),h[w].add(m),h[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){let S=_[P],R=S.start,L=S.count;for(let O=R,G=R+L;O<G;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new U,v=new U,E=new U,T=new U;function C(P){E.fromBufferAttribute(r,P),T.copy(E);let w=o[P];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(T,w);let R=v.dot(h[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,w=_.length;P<w;++P){let S=_[P],R=S.start,L=S.count;for(let O=R,G=R+L;O<G;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new U,s=new U,a=new U,o=new U,h=new U,c=new U,l=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(l),h.add(l),c.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,h){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l),d=0,g=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?d=h[x]*o.data.stride+o.offset:d=h[x]*l;for(let p=0;p<l;p++)f[g++]=c[d++]}return new Xt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],c=e(h,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],d=e(f,n);h.push(d)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];l.push(d.toJSON(e.data))}l.length>0&&(r[h]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new mt,Ji=new vr,po=new es,Lh=new U,mo=new U,go=new U,xo=new U,Zc=new U,_o=new U,Dh=new U,yo=new U,Rt=class extends hn{constructor(e=new Mt,t=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=o[h],u=s[h];l!==0&&(Zc.fromBufferAttribute(u,e),a?_o.addScaledVector(Zc,l):_o.addScaledVector(Zc.sub(t),l))}t.add(_o)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(po.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(po,Lh)===null||Ji.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ph.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let T=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);r=vo(this,p,e,n,c,l,u,T,C,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);r=vo(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=y;v<E;v+=3){let T=v,C=v+1,P=v+2;r=vo(this,p,e,n,c,l,u,T,C,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=vo(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function nd(i,e,t,n,r,s,a,o){let h;if(e.side===Vt?h=n.intersectTriangle(a,s,r,!0,o):h=n.intersectTriangle(r,s,a,e.side===si,o),h===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function vo(i,e,t,n,r,s,a,o,h,c){i.getVertexPosition(o,mo),i.getVertexPosition(h,go),i.getVertexPosition(c,xo);let l=nd(i,e,t,n,mo,go,xo,Dh);if(l){let u=new U;Ai.getBarycoord(Dh,mo,go,xo,u),r&&(l.uv=Ai.getInterpolatedAttribute(r,o,h,c,u,new $e)),s&&(l.uv1=Ai.getInterpolatedAttribute(s,o,h,c,u,new $e)),a&&(l.normal=Ai.getInterpolatedAttribute(a,o,h,c,u,new U),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c,normal:new U,materialIndex:0};Ai.getNormal(mo,go,xo,f.normal),l.face=f,l.barycoord=u}return l}var Di=class i extends Mt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(u,2));function g(x,m,p,_,y,v,E,T,C,P,w){let S=v/C,R=E/P,L=v/2,O=E/2,G=T/2,Y=C+1,W=P+1,se=0,k=0,ae=new U;for(let pe=0;pe<W;pe++){let Se=pe*R-O;for(let He=0;He<Y;He++){let J=He*S-L;ae[x]=J*_,ae[m]=Se*y,ae[p]=G,c.push(ae.x,ae.y,ae.z),ae[x]=0,ae[m]=0,ae[p]=T>0?1:-1,l.push(ae.x,ae.y,ae.z),u.push(He/C),u.push(1-pe/P),se+=1}}for(let pe=0;pe<P;pe++)for(let Se=0;Se<C;Se++){let He=f+Se+Y*pe,J=f+Se+Y*(pe+1),$=f+(Se+1)+Y*(pe+1),Ie=f+(Se+1)+Y*pe;h.push(He,J,Ie),h.push(J,$,Ie),k+=6}o.addGroup(d,k,w),d+=k,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let r in n)e[r]=n[r]}return e}function id(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Pu={clone:cs,merge:qt},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new U,Uh=new $e,Nh=new $e,At=class extends wr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,Nh),t.subVectors(Nh,Uh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ac*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Ls=1,No=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Ps,Ls,e,t);r.layers=this.layers,this.add(r);let s=new At(Ps,Ls,e,t);s.layers=this.layers,this.add(s);let a=new At(Ps,Ls,e,t);a.layers=this.layers,this.add(a);let o=new At(Ps,Ls,e,t);o.layers=this.layers,this.add(o);let h=new At(Ps,Ls,e,t);h.layers=this.layers,this.add(h);let c=new At(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,h]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,c,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tr=class extends $t{constructor(e=[],t=os,n,r,s,a,o,h,c,l){super(e,t,n,r,s,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Di(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:ai});s.uniforms.tEquirect.value=t;let a=new Rt(r,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=ln),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ct=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ns=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new U,Ui=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Er=class extends $t{constructor(e=null,t=1,n=1,r,s,a,o,h,c=en,l=en,u,f){super(null,a,o,h,c,l,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jc=new U,ad=new U,cd=new Be,Bn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jc.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cd.getNormalMatrix(e),r=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new es,ld=new $e(.5,.5),bo=new U,Ar=class{constructor(e=new Bn,t=new Bn,n=new Bn,r=new Bn,s=new Bn,a=new Bn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],h=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,d-l,p-g,E-_).normalize(),r[1].setComponents(c+a,d+l,p+g,E+_).normalize(),r[2].setComponents(c+o,d+u,p+x,E+y).normalize(),r[3].setComponents(c-o,d-u,p-x,E-y).normalize(),n)r[4].setComponents(h,f,m,v).normalize(),r[5].setComponents(c-h,d-f,p-m,E-v).normalize();else if(r[4].setComponents(c-h,d-f,p-m,E-v).normalize(),t===In)r[5].setComponents(c+h,d+f,p+m,E+v).normalize();else if(t===xr)r[5].setComponents(h,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=ld.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new U,zo=new U,Fh=new mt,pr=new vr,Mo=new es,$c=new U,Oh=new U,ko=class extends hn{constructor(e=new Mt,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Bo.fromBufferAttribute(t,r-1),zo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Bo.distanceTo(zo);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;Fh.copy(r).invert(),pr.copy(e.ray).applyMatrix4(Fh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=l.getX(x),_=l.getX(x+1),y=So(this,e,pr,h,p,_,x);y&&t.push(y)}if(this.isLineLoop){let x=l.getX(g-1),m=l.getX(d),p=So(this,e,pr,h,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=So(this,e,pr,h,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=So(this,e,pr,h,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function So(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Bo.fromBufferAttribute(o,r),zo.fromBufferAttribute(o,s),t.distanceSqToSegment(Bo,zo,$c,Oh)>n)return;$c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($c);if(!(c<e.near||c>e.far))return{distance:c,point:Oh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bh=new U,zh=new U,is=class extends ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Bh.fromBufferAttribute(t,r),zh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Bh.distanceTo(zh);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kn=class extends $t{constructor(e,t,n,r,s,a,o,h,c){super(e,t,n,r,s,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cr=class extends $t{constructor(e,t,n=Oi,r,s,a,o=en,h=en,c,l=Ns,u=1){if(l!==Ns&&l!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rr=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ir=class i extends Mt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let l=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){let v=new U,E=new U,T=0,C=(t-e)/n;for(let P=0;P<=s;P++){let w=[],S=P/s,R=S*(t-e)+e;for(let L=0;L<=r;L++){let O=L/r,G=O*h+o,Y=Math.sin(G),W=Math.cos(G);E.x=R*Y,E.y=-S*n+m,E.z=R*W,u.push(E.x,E.y,E.z),v.set(Y,C,W).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-S),w.push(g++)}x.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){let S=x[w][P],R=x[w+1][P],L=x[w+1][P+1],O=x[w][P+1];(e>0||w!==0)&&(l.push(S,R,O),T+=3),(t>0||w!==s-1)&&(l.push(R,L,O),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){let E=g,T=new $e,C=new U,P=0,w=v===!0?e:t,S=v===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let R=g;for(let L=0;L<=r;L++){let G=L/r*h+o,Y=Math.cos(G),W=Math.sin(G);C.x=w*W,C.y=m*S,C.z=w*Y,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=Y*.5+.5,T.y=W*.5*S+.5,d.push(T.x,T.y),g++}for(let L=0;L<r;L++){let O=E+L,G=R+L;v===!0?l.push(G,G+1,O):l.push(G+1,G,O),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vo=class i extends Mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),l(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new U,v=new U,E=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],v),d(t[T+2],E),h(y,v,E,_)}function h(_,y,v,E){let T=E+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let w=_.clone().lerp(v,P/T),S=y.clone().lerp(v,P/T),R=T-P;for(let L=0;L<=R;L++)L===0&&P===T?C[P][L]=w:C[P][L]=w.clone().lerp(S,L/R)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let S=Math.floor(w/2);w%2===0?(f(C[P][S+1]),f(C[P+1][S]),f(C[P][S])):(f(C[P][S+1]),f(C[P+1][S+1]),f(C[P+1][S]))}}function c(_){let y=new U;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function l(){let _=new U;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(v,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],E=a[_+4],T=Math.max(y,v,E),C=Math.min(y,v,E);T>.9&&C<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new U,y=new U,v=new U,E=new U,T=new $e,C=new $e,P=new $e;for(let w=0,S=0;w<s.length;w+=9,S+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),E.copy(_).add(y).add(v).divideScalar(3);let R=m(E);x(T,S+0,_,R),x(C,S+2,y,R),x(P,S+4,v,R)}}function x(_,y,v,E){E<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Pr=class i extends Vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ln=class i extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(r),c=o+1,l=h+1,u=e/o,f=t/h,d=[],g=[],x=[],m=[];for(let p=0;p<l;p++){let _=p*f-a;for(let y=0;y<c;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let _=0;_<o;_++){let y=_+c*p,v=_+c*(p+1),E=_+1+c*(p+1),T=_+1+c*p;d.push(y,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ks=class i extends Mt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&h===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-y),_.push(c++)}l.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=l[p][_+1],v=l[p][_],E=l[p+1][_],T=l[p+1][_+1];(p!==0||a>0)&&d.push(y,v,T),(p!==n-1||h<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lr=class i extends Mt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],h=[],c=[],l=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),f.subVectors(u,l).normalize(),h.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,_=(r+1)*d+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ho=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Go=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wo=class extends ss{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],h=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:s=e,o=2*t-n;break;case Qc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case jc:a=e,h=2*n-t;break;case Qc:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let E=0;E!==o;++E)s[E]=p*a[l+E]+_*a[c+E]+y*a[h+E]+v*a[u+E];return s}},Xo=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=(n-t)/(r-t),u=1-l;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[h+f]*l;return s}},qo=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(r!==void 0&&hd(r))for(let o=0,h=r.length;o!==h;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===To,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)h=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Ro;var Ni=class extends un{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=mr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName="color";var Zo=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName="number";var Jo=class extends ss{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)Pn.slerpFlat(s,0,a,c-o,a,c,h);return s}},Dr=class extends un{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends un{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=mr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lu=new Ko,jo=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qo=class extends wr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ur=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ea=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bl="\\[\\]\\.:\\/",ud=new RegExp("["+bl+"]","g"),Ml="[^"+bl+"]",fd="[^"+bl.replace("\\.","")+"]",dd=/((?:WC+[\/:])*)/.source.replace("WC",Ml),pd=/(WCOD+)?/.source.replace("WCOD",fd),md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),xd=new RegExp("^"+dd+pd+md+gd+"$"),_d=["material","materials","bones","map"],tl=class{constructor(e,t,n){let r=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ud,"")}static parseTrackName(e){let t=xd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);_d.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=tl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O1=new Float32Array(1);var Nr=class extends Oo{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function Sl(i,e,t,n){let r=yd(n);switch(t){case fl:return i*e;case pl:return i*e/r.components*r.byteLength;case pa:return i*e/r.components*r.byteLength;case ml:return i*e*2/r.components*r.byteLength;case ma:return i*e*2/r.components*r.byteLength;case dl:return i*e*3/r.components*r.byteLength;case Sn:return i*e*4/r.components*r.byteLength;case ga:return i*e*4/r.components*r.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:case va:return Math.max(i,16)*Math.max(e,8)/4;case xa:case ya:return Math.max(i,8)*Math.max(e,8)/2;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case za:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yd(i){switch(i){case Wn:case cl:return{byteLength:1,components:1};case Vs:case ll:case Hs:return{byteLength:2,components:1};case fa:case da:return{byteLength:2,components:4};case Oi:case ua:case Xn:return{byteLength:4,components:1};case hl:case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function bd(i){let e=new WeakMap;function t(o,h){let c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:s,update:a}}var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ed=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,bp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:wd,alphamap_pars_fragment:Td,alphatest_fragment:Ed,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:kd,color_fragment:Vd,color_pars_fragment:Hd,color_pars_vertex:Gd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Kd,colorspace_fragment:jd,colorspace_pars_fragment:Qd,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:op,fog_fragment:ap,fog_pars_fragment:cp,gradientmap_pars_fragment:lp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:yp,lights_physical_pars_fragment:vp,lights_fragment_begin:bp,lights_fragment_maps:Mp,lights_fragment_end:Sp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:Ap,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Vp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Zp,opaque_fragment:Jp,packing:$p,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:Qp,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:c0,skinning_vertex:l0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:v0,background_vert:b0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:J0,points_frag:$0,shadow_vert:K0,shadow_frag:j0,sprite_vert:Q0,sprite_frag:em},le={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},qn={basic:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:qt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:qt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:qt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:qt([le.points,le.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:qt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:qt([le.common,le.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:qt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:qt([le.sprite,le.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:qt([le.common,le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:qt([le.lights,le.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};qn.physical={uniforms:qt([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Xa={r:0,b:0,g:0},ls=new Mn,tm=new mt;function nm(i,e,t,n,r,s,a){let o=new Qe(0),h=s===!0?0:1,c,l,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,E=g(y);E===null?p(o,h):E&&E.isColor&&(p(E,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Fr)?(l===void 0&&(l=new Rt(new Di(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:cs(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),ls.copy(v.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(ls)),l.material.toneMapped=Je.getTransfer(E.colorSpace)!==nt,(u!==E||f!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Rt(new Ln(2,2),new It({name:"BackgroundMaterial",uniforms:cs(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(E.colorSpace)!==nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Xa,vl(i)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,v,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),h=v,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,p(o,h)},render:x,addToRenderList:m,dispose:_}}function im(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(S,R,L,O,G){let Y=!1,W=u(O,L,R);s!==W&&(s=W,c(s.object)),Y=d(S,O,L,G),Y&&g(S,O,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(S,R,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function h(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function l(S){return i.deleteVertexArray(S)}function u(S,R,L){let O=L.wireframe===!0,G=n[S.id];G===void 0&&(G={},n[S.id]=G);let Y=G[R.id];Y===void 0&&(Y={},G[R.id]=Y);let W=Y[O];return W===void 0&&(W=f(h()),Y[O]=W),W}function f(S){let R=[],L=[],O=[];for(let G=0;G<t;G++)R[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,R,L,O){let G=s.attributes,Y=R.attributes,W=0,se=L.getAttributes();for(let k in se)if(se[k].location>=0){let pe=G[k],Se=Y[k];if(Se===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Se=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Se=S.instanceColor)),pe===void 0||pe.attribute!==Se||Se&&pe.data!==Se.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(S,R,L,O){let G={},Y=R.attributes,W=0,se=L.getAttributes();for(let k in se)if(se[k].location>=0){let pe=Y[k];pe===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));let Se={};Se.attribute=pe,pe&&pe.data&&(Se.data=pe.data),G[k]=Se,W++}s.attributes=G,s.attributesNum=W,s.index=O}function x(){let S=s.newAttributes;for(let R=0,L=S.length;R<L;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let L=s.newAttributes,O=s.enabledAttributes,G=s.attributeDivisors;L[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),G[S]!==R&&(i.vertexAttribDivisor(S,R),G[S]=R)}function _(){let S=s.newAttributes,R=s.enabledAttributes;for(let L=0,O=R.length;L<O;L++)R[L]!==S[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function y(S,R,L,O,G,Y,W){W===!0?i.vertexAttribIPointer(S,R,L,G,Y):i.vertexAttribPointer(S,R,L,O,G,Y)}function v(S,R,L,O){x();let G=O.attributes,Y=L.getAttributes(),W=R.defaultAttributeValues;for(let se in Y){let k=Y[se];if(k.location>=0){let ae=G[se];if(ae===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){let pe=ae.normalized,Se=ae.itemSize,He=e.get(ae);if(He===void 0)continue;let J=He.buffer,$=He.type,Ie=He.bytesPerElement,X=$===i.INT||$===i.UNSIGNED_INT||ae.gpuType===ua;if(ae.isInterleavedBufferAttribute){let z=ae.data,ue=z.stride,Le=ae.offset;if(z.isInstancedInterleavedBuffer){for(let ce=0;ce<k.locationSize;ce++)p(k.location+ce,z.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<k.locationSize;ce++)m(k.location+ce);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ce=0;ce<k.locationSize;ce++)y(k.location+ce,Se/k.locationSize,$,pe,ue*Ie,(Le+Se/k.locationSize*ce)*Ie,X)}else{if(ae.isInstancedBufferAttribute){for(let z=0;z<k.locationSize;z++)p(k.location+z,ae.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let z=0;z<k.locationSize;z++)m(k.location+z);i.bindBuffer(i.ARRAY_BUFFER,J);for(let z=0;z<k.locationSize;z++)y(k.location+z,Se/k.locationSize,$,pe,Se*Ie,Se/k.locationSize*z*Ie,X)}}else if(W!==void 0){let pe=W[se];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(k.location,pe);break;case 3:i.vertexAttrib3fv(k.location,pe);break;case 4:i.vertexAttrib4fv(k.location,pe);break;default:i.vertexAttrib1fv(k.location,pe)}}}}_()}function E(){P();for(let S in n){let R=n[S];for(let L in R){let O=R[L];for(let G in O)l(O[G].object),delete O[G];delete R[L]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let L in R){let O=R[L];for(let G in O)l(O[G].object),delete O[G];delete R[L]}delete n[S.id]}function C(S){for(let R in n){let L=n[R];if(L[S.id]===void 0)continue;let O=L[S.id];for(let G in O)l(O[G].object),delete O[G];delete L[S.id]}}function P(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function sm(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];t.update(d,n,1)}function h(c,l,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],l[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=l[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function rm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===Hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xn&&!P)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function om(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Bn,o=new Be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?l(null):c();else{let _=s?0:n,y=_*4,v=p.clippingState||null;h.value=v,v=l(g,f,y,d);for(let E=0;E!==y;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=h.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function am(i){let e=new WeakMap;function t(a,o){return o===ca?a.mapping=os:o===la&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ca||o===la)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new Fo(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qs=4,Du=[.125,.215,.35,.446,.526,.582],fs=20,wl=new Qo,Uu=new Qe,Tl=null,El=0,Al=0,Cl=!1,us=(1+Math.sqrt(5))/2,Xs=1/us,Nu=[new U(-us,Xs,0),new U(us,Xs,0),new U(-Xs,0,us),new U(Xs,0,us),new U(0,us,-Xs),new U(0,us,Xs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],cm=new U,Za=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=cm}=s;Tl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,El,Al),this._renderer.xr.enabled=Cl,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===as?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Hs,format:Sn,colorSpace:Qi,depthBuffer:!1},r=Fu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(s)),this._blurMaterial=hm(s,e,t)}return r}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,r,s){let h=new At(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Uu),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ts({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),m=new Rt(new Di,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(Uu),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+l[y],s.y,s.z)):v===1?(h.up.set(0,0,c[y]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+l[y],s.z)):(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+l[y]));let E=this._cubeSize;qa(r,v*E,y>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,h),u.render(e,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===os||e.mapping===as;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let h=this._cubeSize;qa(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nu[(r-s-1)%Nu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Rt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*fs-1),x=s/g,m=isFinite(s)?1+Math.floor(l*x):fs;m>fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],_=0;for(let C=0;C<fs;++C){let P=C/x,w=Math.exp(-P*P/2);p.push(w),C===0?_+=w:C<m&&(_+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[r],E=3*v*(r>y-qs?r-y+qs:0),T=4*(this._cubeSize-v);qa(t,E,T,3*v,2*v),h.setRenderTarget(t),h.render(u,wl)}};function lm(i){let e=[],t=[],n=[],r=i,s=i-qs+1+Du.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let h=1/o;a>i-qs?h=Du[a-i+qs-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,P=T>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(w,x*g*T),y.set(f,m*g*T);let S=[T,T,T,T,T,T];v.set(S,p*g*T)}let E=new Mt;E.setAttribute("position",new Xt(_,x)),E.setAttribute("uv",new Xt(y,m)),E.setAttribute("faceIndex",new Xt(v,p)),e.push(E),r>qs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fu(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function hm(i,e,t){let n=new Float32Array(fs),r=new U(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ou(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Bu(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function um(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===ca||h===la,l=h===os||h===as;if(c||l){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Za(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||l&&d&&r(d)?(t===null&&(t=new Za(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let h=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function s(o){let h=o.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function dm(i,e,t,n){let r={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function h(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let E=_[y+0],T=_[y+1],C=_[y+2];f.push(E,T,T,C,C,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let E=y+0,T=y+1,C=y+2;f.push(E,T,T,C,C,E)}}else return;let m=new(yl(f)?Sr:Mr)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function l(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function pm(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function h(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*a,g),t.update(d,n,g))}function l(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function mm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function gm(i,e,t){let n=new WeakMap,r=new bt;function s(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*u),C=new yr(T,v,E,u);C.type=Xn,C.needsUpdate=!0;let P=y*4;for(let S=0;S<u;S++){let R=m[S],L=p[S],O=_[S],G=v*E*4*S;for(let Y=0;Y<R.count;Y++){let W=Y*P;d===!0&&(r.fromBufferAttribute(R,Y),T[G+W+0]=r.x,T[G+W+1]=r.y,T[G+W+2]=r.z,T[G+W+3]=0),g===!0&&(r.fromBufferAttribute(L,Y),T[G+W+4]=r.x,T[G+W+5]=r.y,T[G+W+6]=r.z,T[G+W+7]=0),x===!0&&(r.fromBufferAttribute(O,Y),T[G+W+8]=r.x,T[G+W+9]=r.y,T[G+W+10]=r.z,T[G+W+11]=O.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new $e(v,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function xm(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,l=h.geometry,u=e.get(h,l);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var sf=new $t,zu=new Cr(1,1),rf=new yr,of=new Uo,af=new Tr,ku=[],Vu=[],Hu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ku[r];if(s===void 0&&(s=new Float32Array(r),ku[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Lt(t,n)}}function Sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Lt(t,n)}}function wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Lt(t,n)}}function Tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Dm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(zu.compareFunction=gl,s=zu):s=sf,t.setTexture2D(e||s,r)}function Um(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||of,r)}function Nm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||af,r)}function Fm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||rf,r)}function Om(i){switch(i){case 5126:return _m;case 35664:return ym;case 35665:return vm;case 35666:return bm;case 35674:return Mm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}function Bm(i,e){i.uniform1fv(this.addr,e)}function zm(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function km(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Vm(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Hm(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gm(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wm(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xm(i,e){i.uniform1iv(this.addr,e)}function qm(i,e){i.uniform2iv(this.addr,e)}function Ym(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function Jm(i,e){i.uniform1uiv(this.addr,e)}function $m(i,e){i.uniform2uiv(this.addr,e)}function Km(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function Qm(i,e,t){let n=this.cache,r=e.length,s=$a(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||sf,s[a])}function eg(i,e,t){let n=this.cache,r=e.length,s=$a(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||of,s[a])}function tg(i,e,t){let n=this.cache,r=e.length,s=$a(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||af,s[a])}function ng(i,e,t){let n=this.cache,r=e.length,s=$a(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||rf,s[a])}function ig(i){switch(i){case 5126:return Bm;case 35664:return zm;case 35665:return km;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return Km;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Xu(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,r=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),a=Rl.lastIndex,o=s[1],h=s[2]==="]",c=s[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===r){Xu(t,c===void 0?new Il(o,i,e):new Pl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ll(o),Xu(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);sg(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rg=37297,og=0;function ag(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yu=new Be;function cg(i){Je._getMatrix(Yu,Je.workingColorSpace,i);let e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(e),o)}else return s}function lg(i,e){let t=cg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hg(i,e){let t;switch(e){case lu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case fu:t="ACESFilmic";break;case pu:t="AgX";break;case mu:t="Neutral";break;case du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ya=new U;function ug(){Je.getLuminanceCoefficients(Ya);let i=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function dg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hr(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(mg,xg)}var gg=new Map;function xg(i,e){let t=Ge[e];if(t===void 0){let n=gg.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(_g,yg)}function yg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function vg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function bg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case as:e="ENVMAP_MODE_REFRACTION";break}return e}function Sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case cu:e="ENVMAP_BLENDING_ADD";break}return e}function wg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,h=vg(t),c=bg(t),l=Mg(t),u=Sg(t),f=wg(t),d=fg(t),g=dg(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(m=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ci?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Dl(a),a=Ju(a,t),a=$u(a,t),o=Dl(o),o=Ju(o,t),o=$u(o,t),a=Ku(a),o=Ku(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+a,v=_+p+o,E=qu(r,r.VERTEX_SHADER,y),T=qu(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(E)||"",G=r.getShaderInfoLog(T)||"",Y=L.trim(),W=O.trim(),se=G.trim(),k=!0,ae=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,T);else{let pe=Zu(r,E,"vertex"),Se=Zu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+pe+`
`+Se)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||se==="")&&(ae=!1);ae&&(R.diagnostics={runnable:k,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:se,prefix:p}})}r.deleteShader(E),r.deleteShader(T),P=new Ys(r,x),w=pg(r,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,rg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var Eg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};function Ag(i,e,t,n,r,s,a){let o=new br,h=new Ul,c=new Set,l=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,R,L,O){let G=L.fog,Y=O.geometry,W=w.isMeshStandardMaterial?L.environment:null,se=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),k=se&&se.mapping===Fr?se.image.height:null,ae=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Se=pe!==void 0?pe.length:0,He=0;Y.morphAttributes.position!==void 0&&(He=1),Y.morphAttributes.normal!==void 0&&(He=2),Y.morphAttributes.color!==void 0&&(He=3);let J,$,Ie,X;if(ae){let tt=qn[ae];J=tt.vertexShader,$=tt.fragmentShader}else J=w.vertexShader,$=w.fragmentShader,h.update(w),Ie=h.getVertexShaderID(w),X=h.getFragmentShaderID(w);let z=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,ce=O.isBatchedMesh===!0,We=!!w.map,ht=!!w.matcap,I=!!se,et=!!w.aoMap,Re=!!w.lightMap,Ce=!!w.bumpMap,ye=!!w.normalMap,rt=!!w.displacementMap,xe=!!w.emissiveMap,ze=!!w.metalnessMap,Nt=!!w.roughnessMap,wt=w.anisotropy>0,A=w.clearcoat>0,b=w.dispersion>0,B=w.iridescence>0,Z=w.sheen>0,j=w.transmission>0,q=wt&&!!w.anisotropyMap,Ee=A&&!!w.clearcoatMap,re=A&&!!w.clearcoatNormalMap,Me=A&&!!w.clearcoatRoughnessMap,we=B&&!!w.iridescenceMap,ne=B&&!!w.iridescenceThicknessMap,de=Z&&!!w.sheenColorMap,Fe=Z&&!!w.sheenRoughnessMap,Te=!!w.specularMap,he=!!w.specularColorMap,Ve=!!w.specularIntensityMap,D=j&&!!w.transmissionMap,ie=j&&!!w.thicknessMap,oe=!!w.gradientMap,_e=!!w.alphaMap,ee=w.alphaTest>0,K=!!w.alphaHash,be=!!w.extensions,ke=ci;w.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ke=i.toneMapping);let lt={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:J,fragmentShader:$,defines:w.defines,customVertexShaderID:Ie,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ce,batchingColor:ce&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:We,matcap:ht,envMap:I,envMapMode:I&&se.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:Re,bumpMap:Ce,normalMap:ye,displacementMap:f&&rt,emissiveMap:xe,normalMapObjectSpace:ye&&w.normalMapType===vu,normalMapTangentSpace:ye&&w.normalMapType===yu,metalnessMap:ze,roughnessMap:Nt,anisotropy:wt,anisotropyMap:q,clearcoat:A,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:Me,dispersion:b,iridescence:B,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:de,sheenRoughnessMap:Fe,specularMap:Te,specularColorMap:he,specularIntensityMap:Ve,transmission:j,transmissionMap:D,thicknessMap:ie,gradientMap:oe,opaque:w.transparent===!1&&w.blending===ri&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:ee,alphaHash:K,combine:w.combine,mapUv:We&&x(w.map.channel),aoMapUv:et&&x(w.aoMap.channel),lightMapUv:Re&&x(w.lightMap.channel),bumpMapUv:Ce&&x(w.bumpMap.channel),normalMapUv:ye&&x(w.normalMap.channel),displacementMapUv:rt&&x(w.displacementMap.channel),emissiveMapUv:xe&&x(w.emissiveMap.channel),metalnessMapUv:ze&&x(w.metalnessMap.channel),roughnessMapUv:Nt&&x(w.roughnessMap.channel),anisotropyMapUv:q&&x(w.anisotropyMap.channel),clearcoatMapUv:Ee&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&x(w.sheenRoughnessMap.channel),specularMapUv:Te&&x(w.specularMap.channel),specularColorMapUv:he&&x(w.specularColorMap.channel),specularIntensityMapUv:Ve&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:ie&&x(w.thicknessMap.channel),alphaMapUv:_e&&x(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ye||wt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(We||_e),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:We&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===nt,decodeVideoTextureEmissive:xe&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===nt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Hn,flipSided:w.side===Vt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:be&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&w.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(S,w),y(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function _(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function y(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let S=g[w.type],R;if(S){let L=qn[S];R=Pu.clone(L.uniforms)}else R=w.uniforms;return R}function E(w,S){let R;for(let L=0,O=l.length;L<O;L++){let G=l[L];if(G.cacheKey===S){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Tg(i,S,w,s),l.push(R)),R}function T(w){if(--w.usedTimes===0){let S=l.indexOf(w);l[S]=l[l.length-1],l.pop(),w.destroy()}}function C(w){h.remove(w)}function P(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:P}}function Cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,h){i.get(a)[o]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function h(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Rg),n.length>1&&n.sort(f||Qu),r.length>1&&r.sort(f||Qu)}function l(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:l,sort:c}}function Ig(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ef,i.set(n,[a])):r>=s.length?(a=new ef,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Qe};break;case"SpotLight":t={position:new U,direction:new U,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dg=0;function Ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ng(i){let e=new Pg,t=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new mt,a=new mt;function o(c){let l=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,E=0,T=0,C=0;c.sort(Ug);for(let w=0,S=c.length;w<S;w++){let R=c[w],L=R.color,O=R.intensity,G=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=L.r*O,u+=L.g*O,f+=L.b*O;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],O);C++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let se=R.shadow,k=t.get(R);k.shadowIntensity=se.intensity,k.shadowBias=se.bias,k.shadowNormalBias=se.normalBias,k.shadowRadius=se.radius,k.shadowMapSize=se.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=W,d++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[x]=W;let se=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,se.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=se.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=se.intensity,k.shadowBias=se.bias,k.shadowNormalBias=se.normalBias,k.shadowRadius=se.radius,k.shadowMapSize=se.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Y,v++}x++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(L).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let se=R.shadow,k=t.get(R);k.shadowIntensity=se.intensity,k.shadowBias=se.bias,k.shadowNormalBias=se.normalBias,k.shadowRadius=se.radius,k.shadowMapSize=se.mapSize,k.shadowCameraNear=se.camera.near,k.shadowCameraFar=se.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=C,n.version=Dg++)}function h(c,l){let u=0,f=0,d=0,g=0,x=0,m=l.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:n}}function tf(i){let e=new Ng(i),t=[],n=[];function r(l){c.camera=l,t.length=0,n.length=0}function s(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function Fg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new tf(i),e.set(r,[o])):s>=a.length?(o=new tf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,e,t){let n=new Ar,r=new $e,s=new $e,a=new bt,o=new Ho({depthPacking:_u}),h=new Go,c={},l=t.maxTextureSize,u={[si]:Vt,[Vt]:si,[Hn]:Hn},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let p=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ai),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let Y=0,W=T.length;Y<W;Y++){let se=T[Y],k=se.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let ae=k.getFrameExtents();if(r.multiply(ae),s.copy(k.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ae.x),r.x=s.x*ae.x,k.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ae.y),r.y=s.y*ae.y,k.mapSize.y=s.y)),k.map===null||O===!0||G===!0){let Se=this.type!==Vn?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new bn(r.x,r.y,Se),k.map.texture.name=se.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let pe=k.getViewportCount();for(let Se=0;Se<pe;Se++){let He=k.getViewport(Se);a.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),L.viewport(a),k.updateMatrices(se,Se),n=k.getFrustum(),v(C,P,k.camera,se,this.type)}k.isPointLightShadow!==!0&&this.type===Vn&&_(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,R)};function _(T,C){let P=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,d,x,null)}function y(T,C,P,w){let S=null,R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?h:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=S.uuid,O=C.uuid,G=c[L];G===void 0&&(G={},c[L]=G);let Y=G[O];Y===void 0&&(Y=S.clone(),G[O]=Y,C.addEventListener("dispose",E)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Vn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=P}return S}function v(T,C,P,w,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let O=e.update(T),G=T.material;if(Array.isArray(G)){let Y=O.groups;for(let W=0,se=Y.length;W<se;W++){let k=Y[W],ae=G[k.materialIndex];if(ae&&ae.visible){let pe=y(T,ae,w,S);T.onBeforeShadow(i,T,C,P,O,pe,k),i.renderBufferDirect(P,null,O,pe,T,k),T.onAfterShadow(i,T,C,P,O,pe,k)}}}else if(G.visible){let Y=y(T,G,w,S);T.onBeforeShadow(i,T,C,P,O,Y,null),i.renderBufferDirect(P,null,O,Y,T,null),T.onAfterShadow(i,T,C,P,O,Y,null)}}let L=T.children;for(let O=0,G=L.length;O<G;O++)v(L[O],C,P,w,S)}function E(T){T.target.removeEventListener("dispose",E);for(let P in c){let w=c[P],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var kg={[ta]:na,[ia]:oa,[sa]:aa,[ji]:ra,[na]:ta,[oa]:ia,[aa]:sa,[ra]:ji};function Vg(i,e){function t(){let D=!1,ie=new bt,oe=null,_e=new bt(0,0,0,0);return{setMask:function(ee){oe!==ee&&!D&&(i.colorMask(ee,ee,ee,ee),oe=ee)},setLocked:function(ee){D=ee},setClear:function(ee,K,be,ke,lt){lt===!0&&(ee*=ke,K*=ke,be*=ke),ie.set(ee,K,be,ke),_e.equals(ie)===!1&&(i.clearColor(ee,K,be,ke),_e.copy(ie))},reset:function(){D=!1,oe=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,oe=null,_e=null,ee=null;return{setReversed:function(K){if(ie!==K){let be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ie=K;let ke=ee;ee=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function(K){K?z(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(K){oe!==K&&!D&&(i.depthMask(K),oe=K)},setFunc:function(K){if(ie&&(K=kg[K]),_e!==K){switch(K){case ta:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case ra:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=K}},setLocked:function(K){D=K},setClear:function(K){ee!==K&&(ie&&(K=1-K),i.clearDepth(K),ee=K)},reset:function(){D=!1,oe=null,_e=null,ee=null,ie=!1}}}function r(){let D=!1,ie=null,oe=null,_e=null,ee=null,K=null,be=null,ke=null,lt=null;return{setTest:function(tt){D||(tt?z(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(tt){ie!==tt&&!D&&(i.stencilMask(tt),ie=tt)},setFunc:function(tt,Jn,Un){(oe!==tt||_e!==Jn||ee!==Un)&&(i.stencilFunc(tt,Jn,Un),oe=tt,_e=Jn,ee=Un)},setOp:function(tt,Jn,Un){(K!==tt||be!==Jn||ke!==Un)&&(i.stencilOp(tt,Jn,Un),K=tt,be=Jn,ke=Un)},setLocked:function(tt){D=tt},setClear:function(tt){lt!==tt&&(i.clearStencil(tt),lt=tt)},reset:function(){D=!1,ie=null,oe=null,_e=null,ee=null,K=null,be=null,ke=null,lt=null}}}let s=new t,a=new n,o=new r,h=new WeakMap,c=new WeakMap,l={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,T=null,C=new Qe(0,0,0),P=0,w=!1,S=null,R=null,L=null,O=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=se>=1):k.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=se>=2);let ae=null,pe={},Se=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),J=new bt().fromArray(Se),$=new bt().fromArray(He);function Ie(D,ie,oe,_e){let ee=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<oe;be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(ie+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return K}let X={};X[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(ji),Ce(!1),ye(nl),z(i.CULL_FACE),et(ai);function z(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function ue(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function Le(D,ie){return u[D]!==ie?(i.bindFramebuffer(D,ie),u[D]=ie,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function ce(D,ie){let oe=d,_e=!1;if(D){oe=f.get(ie),oe===void 0&&(oe=[],f.set(ie,oe));let ee=D.textures;if(oe.length!==ee.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let K=0,be=ee.length;K<be;K++)oe[K]=i.COLOR_ATTACHMENT0+K;oe.length=ee.length,_e=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(oe)}function We(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let ht={[Ii]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};ht[qh]=i.MIN,ht[Yh]=i.MAX;let I={[Zh]:i.ZERO,[Jh]:i.ONE,[$h]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[Ao]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[ou]:i.ONE_MINUS_CONSTANT_ALPHA};function et(D,ie,oe,_e,ee,K,be,ke,lt,tt){if(D===ai){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),D!==Gh){if(D!==m||tt!==w){if((p!==Ii||v!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,v=Ii),tt)switch(D){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,E=null,T=null,C.set(0,0,0),P=0,m=D,w=tt}return}ee=ee||ie,K=K||oe,be=be||_e,(ie!==p||ee!==v)&&(i.blendEquationSeparate(ht[ie],ht[ee]),p=ie,v=ee),(oe!==_||_e!==y||K!==E||be!==T)&&(i.blendFuncSeparate(I[oe],I[_e],I[K],I[be]),_=oe,y=_e,E=K,T=be),(ke.equals(C)===!1||lt!==P)&&(i.blendColor(ke.r,ke.g,ke.b,lt),C.copy(ke),P=lt),m=D,w=!1}function Re(D,ie){D.side===Hn?ue(i.CULL_FACE):z(i.CULL_FACE);let oe=D.side===Vt;ie&&(oe=!oe),Ce(oe),D.blending===ri&&D.transparent===!1?et(ai):et(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function ye(D){D!==kh?(z(i.CULL_FACE),D!==R&&(D===nl?i.cullFace(i.BACK):D===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),R=D}function rt(D){D!==L&&(W&&i.lineWidth(D),L=D)}function xe(D,ie,oe){D?(z(i.POLYGON_OFFSET_FILL),(O!==ie||G!==oe)&&(i.polygonOffset(ie,oe),O=ie,G=oe)):ue(i.POLYGON_OFFSET_FILL)}function ze(D){D?z(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Nt(D){D===void 0&&(D=i.TEXTURE0+Y-1),ae!==D&&(i.activeTexture(D),ae=D)}function wt(D,ie,oe){oe===void 0&&(ae===null?oe=i.TEXTURE0+Y-1:oe=ae);let _e=pe[oe];_e===void 0&&(_e={type:void 0,texture:void 0},pe[oe]=_e),(_e.type!==D||_e.texture!==ie)&&(ae!==oe&&(i.activeTexture(oe),ae=oe),i.bindTexture(D,ie||X[D]),_e.type=D,_e.texture=ie)}function A(){let D=pe[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Fe(D){$.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function Te(D,ie){let oe=c.get(ie);oe===void 0&&(oe=new WeakMap,c.set(ie,oe));let _e=oe.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(ie,D.name),oe.set(D,_e))}function he(D,ie){let _e=c.get(ie).get(D);h.get(ie)!==_e&&(i.uniformBlockBinding(ie,_e,D.__bindingPointIndex),h.set(ie,_e))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ae=null,pe={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,E=null,T=null,C=new Qe(0,0,0),P=0,w=!1,S=null,R=null,L=null,O=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:ue,bindFramebuffer:Le,drawBuffers:ce,useProgram:We,setBlending:et,setMaterial:Re,setFlipSided:Ce,setCullFace:ye,setLineWidth:rt,setPolygonOffset:xe,setScissorTest:ze,activeTexture:Nt,bindTexture:wt,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:we,texImage3D:ne,updateUBOMapping:Te,uniformBlockBinding:he,texStorage2D:re,texStorage3D:Me,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:Ee,scissor:de,viewport:Fe,reset:Ve}}function Hg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return d?new OffscreenCanvas(A,b):_r("canvas")}function x(A,b,B){let Z=1,j=wt(A);if((j.width>B||j.height>B)&&(Z=B/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(Z*j.width),Ee=Math.floor(Z*j.height);u===void 0&&(u=g(q,Ee));let re=b?g(q,Ee):u;return re.width=q,re.height=Ee,re.getContext("2d").drawImage(A,0,0,q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Ee+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,b,B,Z,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=b;if(b===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),b===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),b===i.RGBA){let Ee=j?gr:Je.getTransfer(Z);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=Ee===nt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(A,b){let B;return A?b===null||b===Oi||b===Gs?B=i.DEPTH24_STENCIL8:b===Xn?B=i.DEPTH32F_STENCIL8:b===Vs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===Gs?B=i.DEPTH_COMPONENT24:b===Xn?B=i.DEPTH_COMPONENT32F:b===Vs&&(B=i.DEPTH_COMPONENT16),B}function E(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){let b=A.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&l.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),S(b)}function P(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,Z=f.get(B);if(Z){let j=Z[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(A),Object.keys(Z).length===0&&f.delete(B)}n.remove(A)}function w(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let B=A.source,Z=f.get(B);delete Z[b.__cacheKey],a.memory.textures--}function S(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let j=0;j<b.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=A.textures;for(let Z=0,j=B.length;Z<j;Z++){let q=n.get(B[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(A)}let R=0;function L(){R=0}function O(){let A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Y(A,b){let B=n.get(A);if(A.isVideoTexture&&ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function W(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){X(B,A,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function se(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){X(B,A,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function k(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){z(B,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let ae={[Us]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},pe={[en]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Se={[bu]:i.NEVER,[Au]:i.ALWAYS,[Mu]:i.LESS,[gl]:i.LEQUAL,[Su]:i.EQUAL,[Eu]:i.GEQUAL,[wu]:i.GREATER,[Tu]:i.NOTEQUAL};function He(A,b){if(b.type===Xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===ha||b.magFilter===Or||b.magFilter===Gn||b.minFilter===ln||b.minFilter===ha||b.minFilter===Or||b.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pe[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==Or&&b.minFilter!==Gn||b.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function J(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",T));let Z=b.source,j=f.get(Z);j===void 0&&(j={},f.set(Z,j));let q=G(b);if(q!==A.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[q].usedTimes++;let Ee=j[A.__cacheKey];Ee!==void 0&&(j[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(b)),A.__cacheKey=q,A.__webglTexture=j[q].texture}return B}function $(A,b,B){return Math.floor(Math.floor(A/B)/b)}function Ie(A,b,B,Z){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,Z,b.data);else{q.sort((ne,de)=>ne.start-de.start);let Ee=0;for(let ne=1;ne<q.length;ne++){let de=q[Ee],Fe=q[ne],Te=de.start+de.count,he=$(Fe.start,b.width,4),Ve=$(de.start,b.width,4);Fe.start<=Te+1&&he===Ve&&$(Fe.start+Fe.count-1,b.width,4)===he?de.count=Math.max(de.count,Fe.start+Fe.count-de.start):(++Ee,q[Ee]=Fe)}q.length=Ee+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ne=0,de=q.length;ne<de;ne++){let Fe=q[ne],Te=Math.floor(Fe.start/4),he=Math.ceil(Fe.count/4),Ve=Te%b.width,D=Math.floor(Te/b.width),ie=he,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ve,D,ie,oe,B,Z,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function X(A,b,B){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);let j=J(A,b),q=b.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+B);let Ee=n.get(q);if(q.version!==Ee.__version||j===!0){t.activeTexture(i.TEXTURE0+B);let re=Je.getPrimaries(Je.workingColorSpace),Me=b.colorSpace===li?null:Je.getPrimaries(b.colorSpace),we=b.colorSpace===li||re===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=x(b.image,!1,r.maxTextureSize);ne=Nt(b,ne);let de=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),Te=y(b.internalFormat,de,Fe,b.colorSpace,b.isVideoTexture);He(Z,b);let he,Ve=b.mipmaps,D=b.isVideoTexture!==!0,ie=Ee.__version===void 0||j===!0,oe=q.dataReady,_e=E(b,ne);if(b.isDepthTexture)Te=v(b.format===Ws,b.type),ie&&(D?t.texStorage2D(i.TEXTURE_2D,1,Te,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Te,ne.width,ne.height,0,de,Fe,null));else if(b.isDataTexture)if(Ve.length>0){D&&ie&&t.texStorage2D(i.TEXTURE_2D,_e,Te,Ve[0].width,Ve[0].height);for(let ee=0,K=Ve.length;ee<K;ee++)he=Ve[ee],D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(i.TEXTURE_2D,ee,Te,he.width,he.height,0,de,Fe,he.data);b.generateMipmaps=!1}else D?(ie&&t.texStorage2D(i.TEXTURE_2D,_e,Te,ne.width,ne.height),oe&&Ie(b,ne,de,Fe)):t.texImage2D(i.TEXTURE_2D,0,Te,ne.width,ne.height,0,de,Fe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Te,Ve[0].width,Ve[0].height,ne.depth);for(let ee=0,K=Ve.length;ee<K;ee++)if(he=Ve[ee],b.format!==Sn)if(de!==null)if(D){if(oe)if(b.layerUpdates.size>0){let be=Sl(he.width,he.height,b.format,b.type);for(let ke of b.layerUpdates){let lt=he.data.subarray(ke*be/he.data.BYTES_PER_ELEMENT,(ke+1)*be/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ke,he.width,he.height,1,de,lt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Te,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,Fe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Te,he.width,he.height,ne.depth,0,de,Fe,he.data)}else{D&&ie&&t.texStorage2D(i.TEXTURE_2D,_e,Te,Ve[0].width,Ve[0].height);for(let ee=0,K=Ve.length;ee<K;ee++)he=Ve[ee],b.format!==Sn?de!==null?D?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Te,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(i.TEXTURE_2D,ee,Te,he.width,he.height,0,de,Fe,he.data)}else if(b.isDataArrayTexture)if(D){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Te,ne.width,ne.height,ne.depth),oe)if(b.layerUpdates.size>0){let ee=Sl(ne.width,ne.height,b.format,b.type);for(let K of b.layerUpdates){let be=ne.data.subarray(K*ee/ne.data.BYTES_PER_ELEMENT,(K+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,de,Fe,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,Fe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,ne.width,ne.height,ne.depth,0,de,Fe,ne.data);else if(b.isData3DTexture)D?(ie&&t.texStorage3D(i.TEXTURE_3D,_e,Te,ne.width,ne.height,ne.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,Fe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Te,ne.width,ne.height,ne.depth,0,de,Fe,ne.data);else if(b.isFramebufferTexture){if(ie)if(D)t.texStorage2D(i.TEXTURE_2D,_e,Te,ne.width,ne.height);else{let ee=ne.width,K=ne.height;for(let be=0;be<_e;be++)t.texImage2D(i.TEXTURE_2D,be,Te,ee,K,0,de,Fe,null),ee>>=1,K>>=1}}else if(Ve.length>0){if(D&&ie){let ee=wt(Ve[0]);t.texStorage2D(i.TEXTURE_2D,_e,Te,ee.width,ee.height)}for(let ee=0,K=Ve.length;ee<K;ee++)he=Ve[ee],D?oe&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,de,Fe,he):t.texImage2D(i.TEXTURE_2D,ee,Te,de,Fe,he);b.generateMipmaps=!1}else if(D){if(ie){let ee=wt(ne);t.texStorage2D(i.TEXTURE_2D,_e,Te,ee.width,ee.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Fe,ne)}else t.texImage2D(i.TEXTURE_2D,0,Te,de,Fe,ne);m(b)&&p(Z),Ee.__version=q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function z(A,b,B){if(b.image.length!==6)return;let Z=J(A,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let q=n.get(j);if(j.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+B);let Ee=Je.getPrimaries(Je.workingColorSpace),re=b.colorSpace===li?null:Je.getPrimaries(b.colorSpace),Me=b.colorSpace===li||Ee===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,de=[];for(let K=0;K<6;K++)!we&&!ne?de[K]=x(b.image[K],!0,r.maxCubemapSize):de[K]=ne?b.image[K].image:b.image[K],de[K]=Nt(b,de[K]);let Fe=de[0],Te=s.convert(b.format,b.colorSpace),he=s.convert(b.type),Ve=y(b.internalFormat,Te,he,b.colorSpace),D=b.isVideoTexture!==!0,ie=q.__version===void 0||Z===!0,oe=j.dataReady,_e=E(b,Fe);He(i.TEXTURE_CUBE_MAP,b);let ee;if(we){D&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,Fe.width,Fe.height);for(let K=0;K<6;K++){ee=de[K].mipmaps;for(let be=0;be<ee.length;be++){let ke=ee[be];b.format!==Sn?Te!==null?D?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Te,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ve,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,ke.width,ke.height,Te,he,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,Ve,ke.width,ke.height,0,Te,he,ke.data)}}}else{if(ee=b.mipmaps,D&&ie){ee.length>0&&_e++;let K=wt(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ve,K.width,K.height)}for(let K=0;K<6;K++)if(ne){D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,de[K].width,de[K].height,Te,he,de[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,de[K].width,de[K].height,0,Te,he,de[K].data);for(let be=0;be<ee.length;be++){let lt=ee[be].image[K].image;D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,lt.width,lt.height,Te,he,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ve,lt.width,lt.height,0,Te,he,lt.data)}}else{D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,he,de[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ve,Te,he,de[K]);for(let be=0;be<ee.length;be++){let ke=ee[be];D?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,Te,he,ke.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,Ve,Te,he,ke.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),q.__version=j.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ue(A,b,B,Z,j,q){let Ee=s.convert(B.format,B.colorSpace),re=s.convert(B.type),Me=y(B.internalFormat,Ee,re,B.colorSpace),we=n.get(b),ne=n.get(B);if(ne.__renderTarget=b,!we.__hasExternalTextures){let de=Math.max(1,b.width>>q),Fe=Math.max(1,b.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,q,Me,de,Fe,b.depth,0,Ee,re,null):t.texImage2D(j,q,Me,de,Fe,0,Ee,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),xe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,ne.__webglTexture,0,rt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,ne.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(A,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let Z=b.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=v(b.stencilBuffer,j),Ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=rt(b);xe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,q,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,A)}else{let Z=b.textures;for(let j=0;j<Z.length;j++){let q=Z[j],Ee=s.convert(q.format,q.colorSpace),re=s.convert(q.type),Me=y(q.internalFormat,Ee,re,q.colorSpace),we=rt(b);B&&xe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Me,b.width,b.height):xe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let j=Z.__webglTexture,q=rt(b);if(b.depthTexture.format===Ns)xe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===Ws)xe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function We(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=Z}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=A.texture.mipmaps;Z&&Z.length>0?ce(b.__webglFramebuffer[0],A):ce(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),Le(b.__webglDepthbuffer[Z],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Le(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,b,B){let Z=n.get(A);b!==void 0&&ue(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&We(A)}function I(A){let b=A.texture,B=n.get(A),Z=n.get(b);A.addEventListener("dispose",C);let j=A.textures,q=A.isWebGLCubeRenderTarget===!0,Ee=j.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[re]=[];for(let Me=0;Me<b.mipmaps.length;Me++)B.__webglFramebuffer[re][Me]=i.createFramebuffer()}else B.__webglFramebuffer[re]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let re=0;re<b.mipmaps.length;re++)B.__webglFramebuffer[re]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let re=0,Me=j.length;re<Me;re++){let we=n.get(j[re]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){let Me=j[re];B.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[re]);let we=s.convert(Me.format,Me.colorSpace),ne=s.convert(Me.type),de=y(Me.internalFormat,we,ne,Me.colorSpace,A.isXRRenderTarget===!0),Fe=rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,de,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,B.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),He(i.TEXTURE_CUBE_MAP,b);for(let re=0;re<6;re++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ue(B.__webglFramebuffer[re][Me],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me);else ue(B.__webglFramebuffer[re],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let re=0,Me=j.length;re<Me;re++){let we=j[re],ne=n.get(we),de=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),He(de,we),ue(B.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+re,de,0),m(we)&&p(de)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),He(re,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ue(B.__webglFramebuffer[Me],A,b,i.COLOR_ATTACHMENT0,re,Me);else ue(B.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,re,0);m(b)&&p(re),t.unbindTexture()}A.depthBuffer&&We(A)}function et(A){let b=A.textures;for(let B=0,Z=b.length;B<Z;B++){let j=b[B];if(m(j)){let q=_(A),Ee=n.get(j).__webglTexture;t.bindTexture(q,Ee),p(q),t.unbindTexture()}}}let Re=[],Ce=[];function ye(A){if(A.samples>0){if(xe(A)===!1){let b=A.textures,B=A.width,Z=A.height,j=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(A),re=b.length>1;if(re)for(let we=0;we<b.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Me=A.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<b.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let ne=n.get(b[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,j,i.NEAREST),h===!0&&(Re.length=0,Ce.length=0,Re.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Re.push(q),Ce.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<b.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);let ne=n.get(b[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&h){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function rt(A){return Math.min(r.maxSamples,A.samples)}function xe(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(A){let b=a.render.frame;l.get(A)!==b&&(l.set(A,b),A.update())}function Nt(A,b){let B=A.colorSpace,Z=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Qi&&B!==li&&(Je.getTransfer(B)===nt?(Z!==Sn||j!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=k,this.rebindTextures=ht,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=xe}function Gg(i,e){function t(n,r=li){let s,a=Je.getTransfer(r);if(n===Wn)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===ua)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===dl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===Br||n===zr||n===kr||n===Vr)if(a===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===_a||n===ya||n===va)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Ma||n===Sa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ba||n===Ma)return a===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Sa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Aa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===La)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Na)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===za||n===ka)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ba)return a===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Ha||n===Ga||n===Wa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Va)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends oi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Fl,p={},_=t.getContextAttributes(),y=null,v=null,E=[],T=[],C=new $e,P=null,w=new At;w.viewport=new bt;let S=new At;S.viewport=new bt;let R=[w,S],L=new ea,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let z=E[X];return z===void 0&&(z=new Bs,E[X]=z),z.getTargetRaySpace()},this.getControllerGrip=function(X){let z=E[X];return z===void 0&&(z=new Bs,E[X]=z),z.getGripSpace()},this.getHand=function(X){let z=E[X];return z===void 0&&(z=new Bs,E[X]=z),z.getHandSpace()};function Y(X){let z=T.indexOf(X.inputSource);if(z===-1)return;let ue=E[z];ue!==void 0&&(ue.update(X.inputSource,X.frame,c||a),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",se);for(let X=0;X<E.length;X++){let z=T[X];z!==null&&(T[X]=null,E[X].disconnect(z))}O=null,G=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(y),d=null,f=null,u=null,r=null,v=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",W),r.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Le=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Ws:Ns,Le=_.stencil?Gs:Oi);let We={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(We),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:Sn,type:Wn,depthTexture:new Cr(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(X){for(let z=0;z<X.removed.length;z++){let ue=X.removed[z],Le=T.indexOf(ue);Le>=0&&(T[Le]=null,E[Le].disconnect(ue))}for(let z=0;z<X.added.length;z++){let ue=X.added[z],Le=T.indexOf(ue);if(Le===-1){for(let We=0;We<E.length;We++)if(We>=T.length){T.push(ue),Le=We;break}else if(T[We]===null){T[We]=ue,Le=We;break}if(Le===-1)break}let ce=E[Le];ce&&ce.connect(ue)}}let k=new U,ae=new U;function pe(X,z,ue){k.setFromMatrixPosition(z.matrixWorld),ae.setFromMatrixPosition(ue.matrixWorld);let Le=k.distanceTo(ae),ce=z.projectionMatrix.elements,We=ue.projectionMatrix.elements,ht=ce[14]/(ce[10]-1),I=ce[14]/(ce[10]+1),et=(ce[9]+1)/ce[5],Re=(ce[9]-1)/ce[5],Ce=(ce[8]-1)/ce[0],ye=(We[8]+1)/We[0],rt=ht*Ce,xe=ht*ye,ze=Le/(-Ce+ye),Nt=ze*-Ce;if(z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Nt),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ce[10]===-1)X.projectionMatrix.copy(z.projectionMatrix),X.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let wt=ht+ze,A=I+ze,b=rt-Nt,B=xe+(Le-Nt),Z=et*I/A*wt,j=Re*I/A*wt;X.projectionMatrix.makePerspective(b,B,Z,j,wt,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Se(X,z){z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let z=X.near,ue=X.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),L.near=S.near=w.near=z,L.far=S.far=w.far=ue,(O!==L.near||G!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=X.layers.mask|6,w.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Le=X.parent,ce=L.cameras;Se(L,Le);for(let We=0;We<ce.length;We++)Se(ce[We],Le);ce.length===2?pe(L,w,S):L.projectionMatrix.copy(w.projectionMatrix),He(X,L,Le)};function He(X,z,ue){ue===null?X.matrix.copy(z.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(z.projectionMatrix),X.projectionMatrixInverse.copy(z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Po*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(X){h=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return p[X]};let J=null;function $(X,z){if(l=z.getViewerPose(c||a),g=z,l!==null){let ue=l.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Le=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let I=0;I<ue.length;I++){let et=ue[I],Re=null;if(d!==null)Re=d.getViewport(et);else{let ye=u.getViewSubImage(f,et);Re=ye.viewport,I===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let Ce=R[I];Ce===void 0&&(Ce=new At,Ce.layers.enable(I),Ce.viewport=new bt,R[I]=Ce),Ce.matrix.fromArray(et.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(et.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Re.x,Re.y,Re.width,Re.height),I===0&&(L.matrix.copy(Ce.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(Ce)}let ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(ue[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ue.length;I++){let et=ue[I].camera;if(et){let Re=p[et];Re||(Re=new Rr,p[et]=Re);let Ce=u.getCameraImage(et);Re.sourceTexture=Ce}}}}for(let ue=0;ue<E.length;ue++){let Le=T[ue],ce=E[ue];Le!==null&&ce!==void 0&&ce.update(Le,z,c||a)}J&&J(X,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let Ie=new nf;Ie.setAnimationLoop($),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},hs=new Mn,qg=new mt;function Yg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,hs.copy(v),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(hs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Zg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(g(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(_,E);let T=e.render.frame;s[_.id]!==T&&(f(_),s[_.id]=T)}function l(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),E=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){let P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,S=P.length;w<S;w++){let R=P[w];if(d(R,T,w,E)===!0){let L=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Y=0;Y<O.length;Y++){let W=O[Y],se=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,L+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,v,E){let T=_.value,C=y+"_"+v;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{let P=E[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(_){let y=_.uniforms,v=0,E=16;for(let C=0,P=y.length;C<P;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,R=w.length;S<R;S++){let L=w[S],O=Array.isArray(L.value)?L.value:[L.value];for(let G=0,Y=O.length;G<Y;G++){let W=O[G],se=x(W),k=v%E,ae=k%se.boundary,pe=k+ae;v+=ae,pe!==0&&E-pe<se.storage&&(v+=E-pe),L.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=se.storage}}}let T=v%E;return T>0&&(v+=E-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:h,update:c,dispose:p}}var Ja=class{constructor(e={}){let{canvas:t=Cu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=cn;let T=0,C=0,P=null,w=-1,S=null,R=new bt,L=new bt,O=null,G=new Qe(0),Y=0,W=t.width,se=t.height,k=1,ae=null,pe=null,Se=new bt(0,0,W,se),He=new bt(0,0,W,se),J=!1,$=new Ar,Ie=!1,X=!1,z=new mt,ue=new U,Le=new bt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function ht(){return P===null?k:1}let I=n;function et(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ee,!1),I===null){let N="webgl2";if(I=et(N,M),I===null)throw et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Re,Ce,ye,rt,xe,ze,Nt,wt,A,b,B,Z,j,q,Ee,re,Me,we,ne,de,Fe,Te,he,Ve;function D(){Re=new fm(I),Re.init(),Te=new Gg(I,Re),Ce=new rm(I,Re,e,Te),ye=new Vg(I,Re),Ce.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),rt=new mm(I),xe=new Cg,ze=new Hg(I,Re,ye,xe,Ce,Te,rt),Nt=new am(v),wt=new um(v),A=new bd(I),he=new im(I,A),b=new dm(I,A,rt,he),B=new xm(I,b,A,rt),ne=new gm(I,Ce,ze),re=new om(xe),Z=new Ag(v,Nt,wt,Re,Ce,he,re),j=new Yg(v,xe),q=new Ig,Ee=new Fg(Re),we=new nm(v,Nt,wt,ye,B,d,h),Me=new zg(v,B,Ce),Ve=new Zg(I,rt,Ce,ye),de=new sm(I,Re,rt),Fe=new pm(I,Re,rt),rt.programs=Z.programs,v.capabilities=Ce,v.extensions=Re,v.properties=xe,v.renderLists=q,v.shadowMap=Me,v.state=ye,v.info=rt}D();let ie=new Ol(v,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(W,se,!1))},this.getSize=function(M){return M.set(W,se)},this.setSize=function(M,N,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,se=N,t.width=Math.floor(M*k),t.height=Math.floor(N*k),V===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(W*k,se*k).floor()},this.setDrawingBufferSize=function(M,N,V){W=M,se=N,k=V,t.width=Math.floor(M*V),t.height=Math.floor(N*V),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,N,V,H){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,N,V,H),ye.viewport(R.copy(Se).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(He)},this.setScissor=function(M,N,V,H){M.isVector4?He.set(M.x,M.y,M.z,M.w):He.set(M,N,V,H),ye.scissor(L.copy(He).multiplyScalar(k).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(M){ye.setScissorTest(J=M)},this.setOpaqueSort=function(M){ae=M},this.setTransparentSort=function(M){pe=M},this.getClearColor=function(M){return M.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,V=!0){let H=0;if(M){let F=!1;if(P!==null){let te=P.texture.format;F=te===ga||te===ma||te===pa}if(F){let te=P.texture.type,fe=te===Wn||te===Oi||te===Vs||te===Gs||te===fa||te===da,ve=we.getClearColor(),me=we.getClearAlpha(),Ne=ve.r,Oe=ve.g,Pe=ve.b;fe?(g[0]=Ne,g[1]=Oe,g[2]=Pe,g[3]=me,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ne,x[1]=Oe,x[2]=Pe,x[3]=me,I.clearBufferiv(I.COLOR,0,x))}else H|=I.COLOR_BUFFER_BIT}N&&(H|=I.DEPTH_BUFFER_BIT),V&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),q.dispose(),Ee.dispose(),xe.dispose(),Nt.dispose(),wt.dispose(),B.dispose(),he.dispose(),Ve.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Un),ie.removeEventListener("sessionend",Wl),Vi.stop()};function oe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=rt.autoReset,N=Me.enabled,V=Me.autoUpdate,H=Me.needsUpdate,F=Me.type;D(),rt.autoReset=M,Me.enabled=N,Me.autoUpdate=V,Me.needsUpdate=H,Me.type=F}function ee(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function K(M){let N=M.target;N.removeEventListener("dispose",K),be(N)}function be(M){ke(M),xe.remove(M)}function ke(M){let N=xe.get(M).programs;N!==void 0&&(N.forEach(function(V){Z.releaseProgram(V)}),M.isShaderMaterial&&Z.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,V,H,F,te){N===null&&(N=ce);let fe=F.isMesh&&F.matrixWorld.determinant()<0,ve=If(M,N,V,H,F);ye.setMaterial(H,fe);let me=V.index,Ne=1;if(H.wireframe===!0){if(me=b.getWireframeAttribute(V),me===void 0)return;Ne=2}let Oe=V.drawRange,Pe=V.attributes.position,Ye=Oe.start*Ne,it=(Oe.start+Oe.count)*Ne;te!==null&&(Ye=Math.max(Ye,te.start*Ne),it=Math.min(it,(te.start+te.count)*Ne)),me!==null?(Ye=Math.max(Ye,0),it=Math.min(it,me.count)):Pe!=null&&(Ye=Math.max(Ye,0),it=Math.min(it,Pe.count));let vt=it-Ye;if(vt<0||vt===1/0)return;he.setup(F,H,ve,V,me);let ut,ot=de;if(me!==null&&(ut=A.get(me),ot=Fe,ot.setIndex(ut)),F.isMesh)H.wireframe===!0?(ye.setLineWidth(H.wireframeLinewidth*ht()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(F.isLine){let Ue=H.linewidth;Ue===void 0&&(Ue=1),ye.setLineWidth(Ue*ht()),F.isLineSegments?ot.setMode(I.LINES):F.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else F.isPoints?ot.setMode(I.POINTS):F.isSprite&&ot.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,_t=F._multiDrawCounts,je=F._multiDrawCount,sn=me?A.get(me).bytesPerElement:1,ms=xe.get(H).currentProgram.getUniforms();for(let rn=0;rn<je;rn++)ms.setValue(I,"_gl_DrawID",rn),ot.render(Ue[rn]/sn,_t[rn])}else if(F.isInstancedMesh)ot.renderInstances(Ye,vt,F.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_t=Math.min(V.instanceCount,Ue);ot.renderInstances(Ye,vt,_t)}else ot.render(Ye,vt)};function lt(M,N,V){M.transparent===!0&&M.side===Hn&&M.forceSinglePass===!1?(M.side=Vt,M.needsUpdate=!0,Yr(M,N,V),M.side=si,M.needsUpdate=!0,Yr(M,N,V),M.side=Hn):Yr(M,N,V)}this.compile=function(M,N,V=null){V===null&&(V=M),p=Ee.get(V),p.init(N),y.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==V&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let te=F.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){let ve=te[fe];lt(ve,V,F),H.add(ve)}else lt(te,V,F),H.add(te)}),p=y.pop(),H},this.compileAsync=function(M,N,V=null){let H=this.compile(M,N,V);return new Promise(F=>{function te(){if(H.forEach(function(fe){xe.get(fe).currentProgram.isReady()&&H.delete(fe)}),H.size===0){F(M);return}setTimeout(te,10)}Re.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let tt=null;function Jn(M){tt&&tt(M)}function Un(){Vi.stop()}function Wl(){Vi.start()}let Vi=new nf;Vi.setAnimationLoop(Jn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(M){tt=M,ie.setAnimationLoop(M),M===null?Vi.stop():Vi.start()},ie.addEventListener("sessionstart",Un),ie.addEventListener("sessionend",Wl),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,P),p=Ee.get(M,y.length),p.init(N),y.push(p),z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(z,In,N.reversedDepth),X=this.localClippingEnabled,Ie=re.init(this.clippingPlanes,X),m=q.get(M,_.length),m.init(),_.push(m),ie.enabled===!0&&ie.isPresenting===!0){let te=v.xr.getDepthSensingMesh();te!==null&&mc(te,N,-1/0,v.sortObjects)}mc(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ae,pe),We=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,We&&we.addToRenderList(m,M),this.info.render.frame++,Ie===!0&&re.beginShadows();let V=p.state.shadowsArray;Me.render(V,M,N),Ie===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let te=N.cameras;if(F.length>0)for(let fe=0,ve=te.length;fe<ve;fe++){let me=te[fe];ql(H,F,M,me)}We&&we.render(M);for(let fe=0,ve=te.length;fe<ve;fe++){let me=te[fe];Xl(m,M,me,me.viewport)}}else F.length>0&&ql(H,F,M,N),We&&we.render(M),Xl(m,M,N);P!==null&&C===0&&(ze.updateMultisampleRenderTarget(P),ze.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,N),he.resetDefaultState(),w=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Ie===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function mc(M,N,V,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||$.intersectsSprite(M)){H&&Le.setFromMatrixPosition(M.matrixWorld).applyMatrix4(z);let fe=B.update(M),ve=M.material;ve.visible&&m.push(M,fe,ve,V,Le.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||$.intersectsObject(M))){let fe=B.update(M),ve=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Le.copy(M.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Le.copy(fe.boundingSphere.center)),Le.applyMatrix4(M.matrixWorld).applyMatrix4(z)),Array.isArray(ve)){let me=fe.groups;for(let Ne=0,Oe=me.length;Ne<Oe;Ne++){let Pe=me[Ne],Ye=ve[Pe.materialIndex];Ye&&Ye.visible&&m.push(M,fe,Ye,V,Le.z,Pe)}}else ve.visible&&m.push(M,fe,ve,V,Le.z,null)}}let te=M.children;for(let fe=0,ve=te.length;fe<ve;fe++)mc(te[fe],N,V,H)}function Xl(M,N,V,H){let F=M.opaque,te=M.transmissive,fe=M.transparent;p.setupLightsView(V),Ie===!0&&re.setGlobalState(v.clippingPlanes,V),H&&ye.viewport(R.copy(H)),F.length>0&&qr(F,N,V),te.length>0&&qr(te,N,V),fe.length>0&&qr(fe,N,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ql(M,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Hs:Wn,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let te=p.state.transmissionRenderTarget[H.id],fe=H.viewport||R;te.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);let ve=v.getRenderTarget(),me=v.getActiveCubeFace(),Ne=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),We&&we.render(V);let Oe=v.toneMapping;v.toneMapping=ci;let Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),Ie===!0&&re.setGlobalState(v.clippingPlanes,H),qr(M,V,H),ze.updateMultisampleRenderTarget(te),ze.updateRenderTargetMipmap(te),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let it=0,vt=N.length;it<vt;it++){let ut=N[it],ot=ut.object,Ue=ut.geometry,_t=ut.material,je=ut.group;if(_t.side===Hn&&ot.layers.test(H.layers)){let sn=_t.side;_t.side=Vt,_t.needsUpdate=!0,Yl(ot,V,H,Ue,_t,je),_t.side=sn,_t.needsUpdate=!0,Ye=!0}}Ye===!0&&(ze.updateMultisampleRenderTarget(te),ze.updateRenderTargetMipmap(te))}v.setRenderTarget(ve,me,Ne),v.setClearColor(G,Y),Pe!==void 0&&(H.viewport=Pe),v.toneMapping=Oe}function qr(M,N,V){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,te=M.length;F<te;F++){let fe=M[F],ve=fe.object,me=fe.geometry,Ne=fe.group,Oe=fe.material;Oe.allowOverride===!0&&H!==null&&(Oe=H),ve.layers.test(V.layers)&&Yl(ve,N,V,me,Oe,Ne)}}function Yl(M,N,V,H,F,te){M.onBeforeRender(v,N,V,H,F,te),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(v,N,V,H,M,te),F.transparent===!0&&F.side===Hn&&F.forceSinglePass===!1?(F.side=Vt,F.needsUpdate=!0,v.renderBufferDirect(V,N,H,F,M,te),F.side=si,F.needsUpdate=!0,v.renderBufferDirect(V,N,H,F,M,te),F.side=Hn):v.renderBufferDirect(V,N,H,F,M,te),M.onAfterRender(v,N,V,H,F,te)}function Yr(M,N,V){N.isScene!==!0&&(N=ce);let H=xe.get(M),F=p.state.lights,te=p.state.shadowsArray,fe=F.state.version,ve=Z.getParameters(M,F.state,te,N,V),me=Z.getProgramCacheKey(ve),Ne=H.programs;H.environment=M.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(M.isMeshStandardMaterial?wt:Nt).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",K),Ne=new Map,H.programs=Ne);let Oe=Ne.get(me);if(Oe!==void 0){if(H.currentProgram===Oe&&H.lightsStateVersion===fe)return Jl(M,ve),Oe}else ve.uniforms=Z.getUniforms(M),M.onBeforeCompile(ve,v),Oe=Z.acquireProgram(ve,me),Ne.set(me,Oe),H.uniforms=ve.uniforms;let Pe=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=re.uniform),Jl(M,ve),H.needsLights=Lf(M),H.lightsStateVersion=fe,H.needsLights&&(Pe.ambientLightColor.value=F.state.ambient,Pe.lightProbe.value=F.state.probe,Pe.directionalLights.value=F.state.directional,Pe.directionalLightShadows.value=F.state.directionalShadow,Pe.spotLights.value=F.state.spot,Pe.spotLightShadows.value=F.state.spotShadow,Pe.rectAreaLights.value=F.state.rectArea,Pe.ltc_1.value=F.state.rectAreaLTC1,Pe.ltc_2.value=F.state.rectAreaLTC2,Pe.pointLights.value=F.state.point,Pe.pointLightShadows.value=F.state.pointShadow,Pe.hemisphereLights.value=F.state.hemi,Pe.directionalShadowMap.value=F.state.directionalShadowMap,Pe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pe.spotShadowMap.value=F.state.spotShadowMap,Pe.spotLightMatrix.value=F.state.spotLightMatrix,Pe.spotLightMap.value=F.state.spotLightMap,Pe.pointShadowMap.value=F.state.pointShadowMap,Pe.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Oe,H.uniformsList=null,Oe}function Zl(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Ys.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Jl(M,N){let V=xe.get(M);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function If(M,N,V,H,F){N.isScene!==!0&&(N=ce),ze.resetTextureUnits();let te=N.fog,fe=H.isMeshStandardMaterial?N.environment:null,ve=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qi,me=(H.isMeshStandardMaterial?wt:Nt).get(H.envMap||fe),Ne=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,it=!!V.morphAttributes.color,vt=ci;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(vt=v.toneMapping);let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=ut!==void 0?ut.length:0,Ue=xe.get(H),_t=p.state.lights;if(Ie===!0&&(X===!0||M!==S)){let Yt=M===S&&H.id===w;re.setState(H,M,Yt)}let je=!1;H.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==_t.state.version||Ue.outputColorSpace!==ve||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==me||H.fog===!0&&Ue.fog!==te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==Oe||Ue.morphTargets!==Pe||Ue.morphNormals!==Ye||Ue.morphColors!==it||Ue.toneMapping!==vt||Ue.morphTargetsCount!==ot)&&(je=!0):(je=!0,Ue.__version=H.version);let sn=Ue.currentProgram;je===!0&&(sn=Yr(H,N,F));let ms=!1,rn=!1,js=!1,yt=sn.getUniforms(),mn=Ue.uniforms;if(ye.useProgram(sn.program)&&(ms=!0,rn=!0,js=!0),H.id!==w&&(w=H.id,rn=!0),ms||S!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),yt.setValue(I,"projectionMatrix",M.projectionMatrix),yt.setValue(I,"viewMatrix",M.matrixWorldInverse);let jt=yt.map.cameraPosition;jt!==void 0&&jt.setValue(I,ue.setFromMatrixPosition(M.matrixWorld)),Ce.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&yt.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,rn=!0,js=!0)}if(F.isSkinnedMesh){yt.setOptional(I,F,"bindMatrix"),yt.setOptional(I,F,"bindMatrixInverse");let Yt=F.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),yt.setValue(I,"boneTexture",Yt.boneTexture,ze))}F.isBatchedMesh&&(yt.setOptional(I,F,"batchingTexture"),yt.setValue(I,"batchingTexture",F._matricesTexture,ze),yt.setOptional(I,F,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",F._indirectTexture,ze),yt.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",F._colorsTexture,ze));let gn=V.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ne.update(F,V,sn),(rn||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,yt.setValue(I,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(mn.envMap.value=me,mn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),rn&&(yt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Pf(mn,js),te&&H.fog===!0&&j.refreshFogUniforms(mn,te),j.refreshMaterialUniforms(mn,H,k,se,p.state.transmissionRenderTarget[M.id]),Ys.upload(I,Zl(Ue),mn,ze)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ys.upload(I,Zl(Ue),mn,ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&yt.setValue(I,"center",F.center),yt.setValue(I,"modelViewMatrix",F.modelViewMatrix),yt.setValue(I,"normalMatrix",F.normalMatrix),yt.setValue(I,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Yt=H.uniformsGroups;for(let jt=0,gc=Yt.length;jt<gc;jt++){let Hi=Yt[jt];Ve.update(Hi,sn),Ve.bind(Hi,sn)}}return sn}function Pf(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Lf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,N,V){let H=xe.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),xe.get(M.texture).__webglTexture=N,xe.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let V=xe.get(M);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let Df=I.createFramebuffer();this.setRenderTarget=function(M,N=0,V=0){P=M,T=N,C=V;let H=!0,F=null,te=!1,fe=!1;if(M){let me=xe.get(M);if(me.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(me.__webglFramebuffer===void 0)ze.setupRenderTarget(M);else if(me.__hasExternalTextures)ze.rebindTextures(M,xe.get(M.texture).__webglTexture,xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Pe=M.depthTexture;if(me.__boundDepthTexture!==Pe){if(Pe!==null&&xe.has(Pe)&&(M.width!==Pe.image.width||M.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(M)}}let Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let Oe=xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?F=Oe[N][V]:F=Oe[N],te=!0):M.samples>0&&ze.useMultisampledRTT(M)===!1?F=xe.get(M).__webglMultisampledFramebuffer:Array.isArray(Oe)?F=Oe[V]:F=Oe,R.copy(M.viewport),L.copy(M.scissor),O=M.scissorTest}else R.copy(Se).multiplyScalar(k).floor(),L.copy(He).multiplyScalar(k).floor(),O=J;if(V!==0&&(F=Df),ye.bindFramebuffer(I.FRAMEBUFFER,F)&&H&&ye.drawBuffers(M,F),ye.viewport(R),ye.scissor(L),ye.setScissorTest(O),te){let me=xe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,V)}else if(fe){let me=N;for(let Ne=0;Ne<M.textures.length;Ne++){let Oe=xe.get(M.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,Oe.__webglTexture,V,me)}}else if(M!==null&&V!==0){let me=xe.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,me.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(M,N,V,H,F,te,fe,ve=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me){ye.bindFramebuffer(I.FRAMEBUFFER,me);try{let Ne=M.textures[ve],Oe=Ne.format,Pe=Ne.type;if(!Ce.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&V>=0&&V<=M.height-F&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve),I.readPixels(N,V,H,F,Te.convert(Oe),Te.convert(Pe),te))}finally{let Ne=P!==null?xe.get(P).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,N,V,H,F,te,fe,ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&fe!==void 0&&(me=me[fe]),me)if(N>=0&&N<=M.width-H&&V>=0&&V<=M.height-F){ye.bindFramebuffer(I.FRAMEBUFFER,me);let Ne=M.textures[ve],Oe=Ne.format,Pe=Ne.type;if(!Ce.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve),I.readPixels(N,V,H,F,Te.convert(Oe),Te.convert(Pe),0);let it=P!==null?xe.get(P).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,it);let vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ru(I,vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ye),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(Ye),I.deleteSync(vt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,V=0){let H=Math.pow(2,-V),F=Math.floor(M.image.width*H),te=Math.floor(M.image.height*H),fe=N!==null?N.x:0,ve=N!==null?N.y:0;ze.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,fe,ve,F,te),ye.unbindTexture()};let Uf=I.createFramebuffer(),Nf=I.createFramebuffer();this.copyTextureToTexture=function(M,N,V=null,H=null,F=0,te=null){te===null&&(F!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=F,F=0):te=0);let fe,ve,me,Ne,Oe,Pe,Ye,it,vt,ut=M.isCompressedTexture?M.mipmaps[te]:M.image;if(V!==null)fe=V.max.x-V.min.x,ve=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Ne=V.min.x,Oe=V.min.y,Pe=V.isBox3?V.min.z:0;else{let gn=Math.pow(2,-F);fe=Math.floor(ut.width*gn),ve=Math.floor(ut.height*gn),M.isDataArrayTexture?me=ut.depth:M.isData3DTexture?me=Math.floor(ut.depth*gn):me=1,Ne=0,Oe=0,Pe=0}H!==null?(Ye=H.x,it=H.y,vt=H.z):(Ye=0,it=0,vt=0);let ot=Te.convert(N.format),Ue=Te.convert(N.type),_t;N.isData3DTexture?(ze.setTexture3D(N,0),_t=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ze.setTexture2DArray(N,0),_t=I.TEXTURE_2D_ARRAY):(ze.setTexture2D(N,0),_t=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let je=I.getParameter(I.UNPACK_ROW_LENGTH),sn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=I.getParameter(I.UNPACK_SKIP_PIXELS),rn=I.getParameter(I.UNPACK_SKIP_ROWS),js=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);let yt=M.isDataArrayTexture||M.isData3DTexture,mn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let gn=xe.get(M),Yt=xe.get(N),jt=xe.get(gn.__renderTarget),gc=xe.get(Yt.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let Hi=0;Hi<me;Hi++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(M).__webglTexture,F,Pe+Hi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,te,vt+Hi)),I.blitFramebuffer(Ne,Oe,fe,ve,Ye,it,fe,ve,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||xe.has(M)){let gn=xe.get(M),Yt=xe.get(N);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Uf),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nf);for(let jt=0;jt<me;jt++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,F,Pe+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,F),mn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,te,vt+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,te),F!==0?I.blitFramebuffer(Ne,Oe,fe,ve,Ye,it,fe,ve,I.COLOR_BUFFER_BIT,I.NEAREST):mn?I.copyTexSubImage3D(_t,te,Ye,it,vt+jt,Ne,Oe,fe,ve):I.copyTexSubImage2D(_t,te,Ye,it,Ne,Oe,fe,ve);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else mn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(_t,te,Ye,it,vt,fe,ve,me,ot,Ue,ut.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(_t,te,Ye,it,vt,fe,ve,me,ot,ut.data):I.texSubImage3D(_t,te,Ye,it,vt,fe,ve,me,ot,Ue,ut):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,Ye,it,fe,ve,ot,Ue,ut.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,Ye,it,ut.width,ut.height,ot,ut.data):I.texSubImage2D(I.TEXTURE_2D,te,Ye,it,fe,ve,ot,Ue,ut);I.pixelStorei(I.UNPACK_ROW_LENGTH,je),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,sn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),I.pixelStorei(I.UNPACK_SKIP_ROWS,rn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,js),te===0&&N.generateMipmaps&&I.generateMipmap(_t),ye.unbindTexture()},this.initRenderTarget=function(M){xe.get(M).__webglFramebuffer===void 0&&ze.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ze.setTextureCube(M,0):M.isData3DTexture?ze.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ze.setTexture2DArray(M,0):ze.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,ye.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Bi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var wn=1,Ht=2,Xe=3,uf=4,ge=5,Jg=6,Ae=7,dt=8,Gr=9,cf=new Di,$g=new ks(.5,10,7),Kg=new Pr(.55,0),lf=new Ir(.5,.5,1,12),jg=new Ln,Qg=new Lr(.38,.12,7,20),e1=new U(0,1,0),hi=new U,hf=new Be,zl=new Pn,t1=new Mn,n1=new U,i1=new U,kl=new mt,St=class{constructor(){Q(this,"positions",[]);Q(this,"normals",[]);Q(this,"color",[]);Q(this,"indices",[]);Q(this,"uvs",[]);Q(this,"root",new mt)}frame(e,t,n,r,s){let a=this.root;this.root=a.clone().multiply(new mt().makeRotationY(r).setPosition(e,t,n)),s(),this.root=a}shape(e,t,n,r,s,a,o,h,c=0,l=0,u=0,f=0,d){Number.isNaN(l)||zl.setFromEuler(t1.set(l,u,f,"YXZ")),kl.compose(n1.set(t,n,r),zl,i1.set(s,a,o)).premultiply(this.root),hf.getNormalMatrix(kl);let{position:g,normal:x,uv:m}=e.attributes,p=this.positions.length/3,_=(h>>16)/255,y=(h>>8&255)/255,v=(h&255)/255;for(let E=0;E<g.count;E++)hi.fromBufferAttribute(g,E).applyMatrix4(kl),this.positions.push(hi.x,hi.y,hi.z),hi.fromBufferAttribute(x,E).applyNormalMatrix(hf),this.normals.push(hi.x,hi.y,hi.z),this.color.push(_,y,v,c),d?this.uvs.push(d[0]+m.getX(E)*d[2],d[1]+m.getY(E)*d[3]):this.uvs.push(0,0);if(e.index)for(let E=0;E<e.index.count;E++)this.indices.push(e.index.getX(E)+p);else for(let E=0;E<g.count;E++)this.indices.push(E+p)}b(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(cf,e,t,n,r,s,a,o,h,c,l,u)}s(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape($g,e,t,n,r,s,a,o,h,c,l,u)}r(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(Kg,e,t,n,r,s,a,o,h,c,l,u)}c(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(lf,e,t,n,r,s,a,o,h,c,l,u)}ring(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(Qg,e,t,n,r,s,a,o,h,c,l,u)}label(e,t,n,r,s,a,o=0,h=0){this.shape(jg,e,t,n,r,s,1,16777215,Jg,h,o,0,a)}line(e,t,n,r,s=0,a=!1){let o=hi.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),h=o.length();zl.setFromUnitVectors(e1,o.normalize()),this.shape(a?cf:lf,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,h,n,r,s,NaN)}panel(e,t,n,r,s,a,o=0){let h=[e,t,n,r].map(u=>new U(...u).applyMatrix4(this.root)),c=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();c.dot(new U(...s).transformDirection(this.root))<0&&(c.negate(),h.reverse());let l=this.positions.length/3;for(let u of h)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((a>>16)/255,(a>>8&255)/255,(a&255)/255,o),this.uvs.push(0,0);this.indices.push(l,l+1,l+2,l,l+2,l+3)}mesh(e){let t=new Mt;return t.setAttribute("position",new Ke(this.positions,3)),t.setAttribute("normal",new Ke(this.normals,3)),t.setAttribute("coat",new Ke(this.color,4)),t.setAttribute("uv",new Ke(this.uvs,2)),t.setIndex(this.indices),new Rt(t,e)}};function ff(i=512){let e=Zt(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let a=Float32Array.from({length:s*s},()=>e()-.5);for(let o=0;o<i*i;o++){let h=o%i*s/i,c=Math.floor(o/i)*s/i,l=Math.floor(h),u=Math.floor(c),f=h-l,d=c-u,g=(l+1)%s,x=(u+1)%s;n[o]+=((a[l+u*s]*(1-f)+a[g+u*s]*f)*(1-d)+(a[l+x*s]*(1-f)+a[g+x*s]*f)*d)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new Er(t,i,i);return r.wrapS=r.wrapT=Us,r.generateMipmaps=!0,r.minFilter=Gn,r.magFilter=ln,r.needsUpdate=!0,r}function s1(){let i=Bi(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of Fn)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of Fn)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new kn(i.canvas);return e.flipY=!1,e}function r1(){let i=Bi(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,a){let o=i.createRadialGradient(n,r,0,n,r,s);o.addColorStop(0,a),o.addColorStop(.43,a+"95"),o.addColorStop(1,a+"00"),i.fillStyle=o,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new kn(i.canvas);return t.flipY=!1,t}var o1=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],a1=`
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
}`,c1=`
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
    ${o1.map(([i,e,t,n,r,s,a,o])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${a})${o?"*flick":""},n,v,shine);`).join(`
`)}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
    if(P.y>4.18&&abs(P.x)>9.9){
      vec3 tint=P.x<0.?vec3(1.75,1.02,.48):vec3(.44,1.46,1.21);
      light+=lamp(vec3(sign(P.x)*13.36,6.62,P.x<0.?2.:11.),5.6,tint,n,v,shine);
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
}`;function df(i,e,t){return new It({vertexShader:a1,fragmentShader:c1,uniforms:{noiseMap:{value:e},ao:{value:s1()},spill:{value:r1()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new U}}})}function pf(i){let e=new It({side:Vt,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Rt(new ks(104,32,18),e);return t.renderOrder=-1,t}var l1={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function mf(i,e=!1){let t=i.getContext("2d"),n=Zt(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(o,h,c){t.save(),t.translate(1,h),t.scale(c,1),t.fillStyle="#eae8d9";for(let l of o)t.fill(new Path2D(l1[l]),"evenodd"),t.translate(l==="E"?66:l==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let o=0;o<(e?6500:35e3);o++){let h=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let l=n()**7+.15;if(t.fillRect(h,c,l,l*n()*2),o%97===0){t.fillRect(h,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(h+n()*11,c+n()*2,.9,.56)}}for(let o=0;o<26;o++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let h=n()*510,c=n()*247;t.beginPath(),t.moveTo(h,c);for(let l=0;l<6;l++)h+=n()*3-2.5,c+=n()*3,t.lineTo(h,c);t.stroke()}let s=Bi(160,160),a=s.createImageData(160,160);for(let o=0;o<a.data.length;o+=4){let h=n()*255;a.data[o]=a.data[o+1]=a.data[o+2]=h,a.data[o+3]=255}s.putImageData(a,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var Js=2369332,Ka=4674141,h1=7565927,gf=3161666,ja=1119771,u1=new U(0,1,0),Yn=i=>{let e=kt(i,0,1);return e*e*(3-2*e)},Qa=class{constructor(e,t){Q(this,"root",new Ct);Q(this,"bent");Q(this,"open");Q(this,"sleeve");Q(this,"anchor",new U);Q(this,"axis",new U);Q(this,"side");this.side=t;let n=s=>{let a=new St;a.s(0,0,-.023,.139,.098,.144,Js,Ae),a.s(0,.029,-.026,.13,.072,.121,Ka,Ae),a.b(0,.061,-.023,.062,.008,.05,Js,Ae,.04),a.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let o=0;o<4;o++){let h=(o-1.5)*.031*t,c=[.88,1,.96,.81][o];if(a.s(h,.04,-.076,.036,.057,.061,ja,Ae),a.s(h,.054,-.071,.029,.032,.043,5200225,0,-.24),s)a.s(h,.009,-.091,.036,.091*c,.051,Js,Ae,-.13),a.s(h,-.035,-.074,.035,.038,.067,Ka,Ae,.45),a.b(h,.025,-.115,.026,.007,.005,h1,Ae);else{let l=.092*c;a.s(h,.031,-.052-l*.62,.034,.042,l,Ka,Ae,-.12),a.s(h,.002,-.061-l,.032,.059,.037,Js,Ae,.48),a.s(h,.043,-.059-l*.79,.029,.017,.024,ja,Ae)}}return a.s(-.057*t,-.017,-.038,.052,.069,.094,Ka,Ae,.34,.19*t),a.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,Js,Ae,.22,(s?-.81:.34)*t),a.c(0,0,.027,.126,.057,.126,ja,Ae,Math.PI/2),a.c(0,0,.01,.13,.012,.13,5792102,Ae,Math.PI/2),a.b(0,.062,.029,.079,.012,.035,2436144,Ae),a.b(.013*t,.071,.029,.029,.006,.014,15302976,ge),a.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new St;r.c(0,.5,0,.158,1,.158,gf,Ae);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,gf,Ae,.12*t);r.c(0,.899,0,.151,.155,.151,ja,Ae),r.c(0,.856,0,.154,.03,.154,8409913,Ae),r.c(0,.99,0,.128,.05,.128,Js,Ae),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,a,o){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,a,o,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(u1,this.axis.normalize())}},ec=class{constructor(e,t){Q(this,"arms");this.arms=[new Qa(t,-1),new Qa(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=Yn(r/.14)*(1-Yn((r-.8)/.2));for(let a of this.arms){let o=(e.climb.ride.up?1:-1)*r*6*Math.PI+a.side*Math.PI/2;a.pose(a.side*.215*n,-.44+(.425+.152*Math.sin(o))*s,-.37-(.14+.07*Math.cos(o))*s,!1,1.18-.25*Math.cos(o),a.side*.23,a.side*.07)}return s}for(let[s,a]of this.arms.entries()){let o=kt((r-.077*s)/.923,0,1),h=Yn(o/.33),c=Yn((o-.35)/.65);a.pose(a.side*(.25-.066*h+.06*c)*n,-.412+.29*h-.286*c,-.298-.285*h+.35*c,!1,.24-.52*c,a.side*.16,a.side*.15)}return Yn(r/.21)*(1-Yn((r-.72)/.28))}if(e.swing>0){let r=or-e.swing,s=Yn((r-.016)/(ar-.016)),a=Yn((r-ar-.017)/.284),o=s-a,h=Math.sin(Math.PI*o);return this.arms[0].pose((-.295+.268*o-.037*h)*n,-.366+.314*o+.11*h,-.223-.398*o+.025*h,!0,.14+.18*o,-.33+.09*o,-.52+.45*o),Yn(r/.105)*(1-Yn((r-.241)/.253))}return 0}};var $s=Math.PI,Vl=11183243,tc=7413526,Hl=2169114,nc=1250331;function f1(){let i=Bi(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Rt(new Ln(1.58,1.31),new ts({map:new kn(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-$s/2,t}function d1(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new Mt,n=[],r=[],s=Zt(i*742);for(let a=0;a<e.length;a++){let[o,h,c]=e[a];for(let l=0;l<20;l++){let u=l*$s/10,f=a*20+l,d=a*20+(l+1)%20;n.push(Math.sin(u)*(h+s()*.022),o-s()*(a===0?.186:.033),Math.cos(u)*(c+s()*.021)+(o-1)*.12),a>0&&r.push(f-20,d-20,d,d,f,f-20)}}return t.setAttribute("position",new Ke(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function p1(i,e){let t=new Ct,n=new Ct,r=new Ct;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],a=[6182216,6308416,3888475][e],o=[3750979,4472635,3749175][e],h=new St,c=u=>{u.add(h.mesh(i)),h=new St},l=Zt(e*465+952);h.shape(d1(e),0,0,0,1,1,1,a,Ae),h.c(0,1.45,.119,.137,.21,.16,s,dt,.43),h.r(0,1.259,.203,.207,.334,.068,3550761,Ae,.17);for(let u of[-1,1]){h.r(.111*u,1.294,.198,.09,.287,.083,8746858,Ae,.18,0,-u*.44),h.b(.157*u,1.173,.137,.121,.13,.047,a,Ae,.17,.58*u,.14*u),h.b(.157*u,1.221,.153,.135,.04,.042,7563099,Ae,.17,.58*u,.14*u);for(let f=0;f<5;f++)h.r(u*(.09+l()*.12),.833+l()*.36,.12,.072,l()*.16,.052,5058857,Ae,.16,.6*u,l());h.s(.19*u,1.35,.084,.204,.124,.216,a,Ae)}for(let u=0;u<19;u++)h.r((l()-.5)*.2,1.33-l()*.26,.224,.01+l()*.024,.03+l()*.104,.019,l()>.35?5250074:tc,Ae,.21,.14,l()-.5);h.b(0,1,.167,.031,.379,.013,3550500,Ae,.11);for(let u=0;u<5;u++)h.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,Vl);if(e===2)for(let u of[-1,1])h.b(.141*u,1.26,.194,.052,.261,.02,13865273,Ae,.18,.38*u,-.06*u);c(n),h.s(0,.15,.029,.241,.288,.258,s,dt,.12),h.r(0,.069,.069,.202,.141,.195,8416857,dt),h.r(0,.011,.112,.143,.093,.135,5974821,dt,.45),h.s(0,.051,.152,.153,.105,.058,Hl,Ae),h.r(0,-.004,.138,.149,.065,.091,s,dt,.07);for(let u=-3;u<=3;u++)h.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+l()*.016,.012,Vl,dt,.14,0,l()*.26),u!==1&&h.b(u*.014,.023,.179-.001*u*u,.012,.008+l()*.015,.011,Vl,dt,.24,0,-l()*.31);h.r(0,.133,.16,.047,.09,.063,s,dt,-.29),h.r(0,.104,.183,.042,.025,.022,Hl,dt);for(let u of[-1,1]){h.r(.114*u,.13,.022,.044,.084,.047,s,dt),h.r(.073*u,.112,.121,.073,.06,.079,s,dt,-.11,0,u*.36),h.s(.052*u,.158,.143,.092,.07,.046,2958369,Ae,0,.23*u,.1*u),h.s(.05*u,.159,.166,.041,.028,.019,16742676,ge,0,.17*u,.18*u),h.s(.05*u,.159,.176,.016,.016,.008,16777133,ge),h.r(.055*u,.19,.137,.118,.049,.067,s,dt,.27,.31*u,.3*u),h.r(.085*u,.058,.111,.042,.106,.051,7419690,dt,.4,0,-.21*u);for(let f=0;f<5;f++)h.r(u*(.035+l()*.043),l()*.065,.163,.012,.047,.022,tc,dt,.16,0,.13)}if(h.r(-.053,.238,.123,.051,.06,.028,6760224,dt,.6),e!==1){h.s(0,.219,-.024,.253,.182,.235,3223080,Ae,-.14);for(let u=0;u<23;u++)h.r(l()*.158-.079,.284+l()*.023,.032+l()*.03,.035,l()*.078+.018,.067,Hl,Ae,-l(),l(),l())}else h.r(.044,.243,.09,.13,.086,.091,tc,dt);c(r);for(let u of[-1,1]){let f=new Ct,d=new Ct;n.add(f),f.position.set(.245*u,1.305,.041),f.add(d),d.position.set(.029*u,-.321,0),h.s(.006*u,-.093,0,.18,.356,.199,a,Ae),h.c(.021*u,-.209,0,.154,.199,.15,a,Ae,0,0,u*.064);for(let m=0;m<7;m++)h.r(.02*u+.05*Math.sin(m),-.31+l()*.036,.047*Math.cos(m),.07,l()*.117,.071,a,Ae,.13);h.r(.026*u,-.31,0,.125,.102,.112,s,dt),c(f),h.s(0,-.112,0,.115,.28,.116,s,dt),h.c(0,-.24,0,.077,.147,.086,s,dt),h.r(u*.019,-.143,.029,.063,.135,.042,tc,dt,.19),h.s(0,-.334,0,.104,.143,.069,s,dt);for(let m=0;m<4;m++){let p=(m-1.5)*.025;h.c(p*1.2,-.41,.01,.021,.084,.023,s,dt,-.2,0,p*4),h.c(p*1.37,-.454+l()*.024,.038,.02,.054,.022,8672072,dt,-.89)}h.s(-u*.055,-.347,.028,.037,.099,.044,s,dt,-.52,0,-.54*u),c(d);let g=new Ct,x=new Ct;t.add(g),g.position.set(u*.126,.852,0),g.add(x),x.position.set(0,-.42,0),h.s(0,-.159,0,.22,.556,.249,o,Ae),h.c(0,-.335,0,.176,.195,.19,o,Ae),h.r(0,-.383,.052,.16,.137,.111,e===1?6570292:o,Ae),c(g),h.c(0,-.175,0,.15,.374,.159,o,Ae),h.s(0,-.118,-.021,.17,.308,.188,o,Ae),h.b(0,-.36,.046,.177,.126,.295,2433314,Ae),h.s(0,-.357,.147,.175,.117,.19,2433314,Ae),h.b(0,-.415,.063,.18,.034,.34,nc,Ae),c(x)}return t}var ic=class{constructor(e,t){Q(this,"world");Q(this,"models");Q(this,"shade",f1());Q(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>p1(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new Ct,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,a]=r.children,[o,h,c]=s.children,[l,,u,f]=o.children,d=Math.min(1,n.dead*2.1),g=n.walk,x=n.pain/.15,m=Math.sin(n.wind/.34*$s),p=zt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;a.visible=!n.climb&&n.grounded,r.position.set(n.x,p,n.z),r.rotation.y=n.yaw,a.position.y=.024,a.scale.y=1+d,s.scale.set(n.scale,no(n),n.scale),s.position.y=(.025*Math.sin(2*g)+.012*Math.sin(4*t+n.id))*(1-d)+d*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-d*1.61+_*.29-y*.165,o.rotation.set(.105+m*.27-x*.32+.041*Math.sin(g),.15*Math.cos(g),.064*Math.cos(g)+.026),l.rotation.set(-.123+x*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(g+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,E]of[h,c].entries()){let T=g+v*$s,C=v===0?u:f;E.rotation.x=-Math.sin(T)*.535-.055-_*(v?.33:1.07),E.children[0].rotation.x=Math.max(0,Math.cos(T))*.71+.08,C.rotation.set(-.58-.51*v+.35*Math.sin(T)-m*.6+x*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(T))*(v*2-1)),C.children[0].rotation.x=-.45+.23*Math.sin(T+1)}}}},sc=class{constructor(e){Q(this,"camera",new At(58,1,.01,4));Q(this,"stage",new ns);Q(this,"rig",new Ct);Q(this,"hands");Q(this,"cell");Q(this,"flash");Q(this,"mat");this.mat=new It({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new ec(this.stage,this.mat);let t=new St,n=1777962,r=4278868,s=9016732,a=13075789,o=16752424,h=6813695,c=(l,u,f,d,g=0,x=0,m=0)=>t.c(x,m,l,u,f,u,d,g,$s/2);c(-.16,.129,.67,n),c(-.34,.109,.31,h,ge);for(let l=0;l<10;l++)c(-.45+l*.022,.134,.013,l%3===0?a:r);for(let l of[-1,1]){t.b(.062*l,.016,-.405,.018,.04,.341,s),t.b(.078*l,-.005,-.456,.013,.018,.205,h,ge),t.b(.07*l,.029,-.501,.014,.032,.068,a),t.b(.069*l,-.021,-.029,.024,.128,.285,r),t.b(.082*l,-.004,-.035,.006,.027,.257,a),t.b(.054*l,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*l,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,nc);for(let l=0;l<11;l++)t.b(0,.086,.154-l*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,a),t.b(0,.146,-.044,.004,.004,.004,16731164,ge);for(let l=0;l<5;l++)t.b(-.054,.086,.023+l*.021,.011,.005,.012,h,ge);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,nc);for(let l=0;l<4;l++)t.b(-.031+l*.02,.022,.204,.013,.022,.004,l===3?o:h,ge);for(let l of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,l,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let l of[-1,1]){let u=.061*l,f=l<0?-.197:.112;t.s(u,-.116,f,.154,.166,.207,2631466,Ae,-.32);for(let d=0;d<4;d++)t.s(u*1.26,-.064,f-.075+d*.041,.054,.117,.044,3355191,Ae,.16,0,-.26),t.b(u*1.58,-.056,f-.068+d*.041,.021,.047,.03,2434342,Ae,.09,0,.21);t.s(u*1.31,-.048,f+.041,.069,.111,.063,2369067,Ae,-.84),t.line([u,-.144,f+.032],[u*3.5,-.37,f+.316],.19,3291968,Ae),t.line([u*1.39,-.176,f+.073],[u*1.68,-.205,f+.107],.182,1514015,Ae)}this.rig.add(t.mesh(this.mat)),t=new St,c(.009,.075,.251,n,0,-.102,.024);for(let l=0;l<7;l++)c(-.086+l*.029,.078,.016,a,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,h,ge,-.102,.024),c(.157,.036,.014,nc,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new St;for(let l=0;l<7;l++)t.r(0,0,-.62,.053,.073,.28,l%2===0?12845055:3592191,ge,Math.sin(l*2)*.41,Math.cos(l*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,a=r.moving*(1-.84*s),o=Math.sin(r.reload/lr*$s);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let h=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(h*.109+c*(1-s)+Math.sin(r.bob)*a*.014-o*.07,-h*.49-.146-(1-s)*(n<1?.171:.084)+.007*a*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+o*.024+r.kick*.015,-.51+r.kick*.052-.018*o),this.rig.rotation.set(-h*.26+(1-s)*.066+r.kick*.09+o*.53,(1-s)*.154+o*.54,(1-s)*(-.054+a*.045*Math.sin(r.bob))-o*.54,"YXZ"),this.cell.position.set(-.062*o,0,.21*o),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var Ks=Math.PI,Kt=4739418,Ot=1317667,rc=14000963,fn=16757818,_f=16379592,xf=1722706,oc=8912877,yf=12074532,ac=.15;function vf(i,e,t){for(let n of tr){let r=new St,s=n.side;for(let a of n.floors){let o=a.h+ac,{x:h,z:c,d:l,w:u}=a;r.b(h,o-.096,c,u,.124,l,2370610);for(let f=-19;f<=19;f++)r.b(h,o-.018,c+f*.149,u,.036,.047,Kt);for(let f of[-1,1]){let d=c+f*(l*.5-.046);r.b(h,o-.1,d,u,.22,.098,Ot),r.b(h,o+.95,d,u,.068,.066,Kt),r.b(h,o+.49,d,u,.033,.046,Kt);for(let x of[7.58,8.58,9.63])r.b(s*x,o+.47,d,.064,1,.062,Kt);r.line([s*7.65,o-.14,d],[s*10.28,o-.94,d],.078,Ot,0,!0);let g=c+f*1.08;r.b(s*pt,o+.474,g,.066,1,.07,Kt),r.b(s*pt,o+.93,c+f*2.64,.07,.07,.56,Kt)}r.b(s*pt,o-.065,c,.085,.155,l,Ot);for(let f=-4;f<=4;f++)r.b(s*pt,o+.46,c+.234*f,.041,.92,.041,Kt);r.b(s*pt,o+.95,c,.07,.074,2.24,Kt),r.b(s*pt,o+.465,c,.055,.052,2.24,Kt),r.b(s*(pt+.065),o+.006,c,.12,.013,2.18,rc),r.b(s*pt,o-.083,c,.105,.075,.62,fn,ge)}for(let a of $n.filter(o=>o.tower===n)){let o=a.low.h+ac,h=a.high.h+ac,c=h-o,l=a.z,u=o+(a.index?0:.12);for(let d of[-1,1]){let g=l+d*.46;r.b(s*7.41,(u+h+.79)/2,g,.089,h+.79-u,.079,rc);for(let x of[u+.19,h-.17,h+.74])r.b(s*7.46,x,g,.21,.085,.094,Kt),r.b(s*7.347,x,g,.034,.056,.063,16766840,ge);r.b(s*7.495,h+.81,g,.26,.062,.084,fn),r.b(s*7.61,h+.412,g,.068,.82,.075,rc)}let f=Math.round(c/.31);for(let d=1;d<f;d++){let g=o+d*c/f;r.b(s*7.402,g,l,.072,.056,.91,10983287),d%3===1&&r.b(s*7.358,g,l,.015,.047,.68,16429902,ge)}for(let d of[!1,!0]){let g=(d?o:h)+.019,x=d&&!a.index?6.87:7.94,m=d?fn:7724287;for(let p of[-1,1])for(let _=0;_<2;_++){let y=x+(d?1:-1)*.19*_;r.line([s*(y+(d?.098:-.098)),g,l],[s*(y-(d?.098:-.098)),g,l+p*.31],.047,m,ge,!0)}d||r.b(s*7.54,g,l,.105,.03,.82,m,ge)}if(!a.index){r.b(s*7.406,h-.44,l,.07,.23,.75,Ot);for(let d of[-1,1])r.line([s*7.359,h-.35,l],[s*7.359,h-.5,l+d*.245],.042,fn,ge,!0);t(s*7.26,h-.43,l,1.28,fn,.38)}}i.add(r.mesh(e))}}function bf(i,e,t,n,r,s){let a=qe+ac,o=a+2.8,h=t?fn:oc,c=t?8869425:2581591;i.b(0,(r+a)/2,-4.08,14,a-r,8.16,s,wn),i.b(0,(o+n)/2,-4.08,14,n-o,8.16,s,wn);for(let l of[-1,1]){i.b(l*5.48,a+1.4,-4.08,3.04,2.8,8.16,s,wn),i.b(l*2.62,a+1.4,-.06,2.69,2.8,.14,s,wn),i.b(l*1.28,a+1.39,.055,.117,2.78,.29,Ot),i.b(l*1.25,a+1.39,.214,.048,2.78,.037,h,ge),i.b(l*2.64,a+1.4,-.142,2.66,2.8,.06,6776930,Xe),i.b(l*2.64,a+1.41,-.18,1.44,1.59,.075,Ot);for(let u=-4;u<=4;u++)i.b(l*2.64,a+1.5+u*.16,-.23,1.38,.11,.055,Kt,0,.38)}i.b(0,a+1.4,-6.82,8,2.8,2.61,4409669,Xe),i.b(0,a-.017,-2.66,7.96,.038,5.62,t?6309685:6584184,t?Xe:Gr),i.b(0,a+2.77,-2.66,7.96,.09,5.65,8291199,Xe),i.b(0,a+2.6,.108,2.62,.41,.207,Ot),i.label(0,a+2.61,.226,2.39,.338,e[t?"dispatch":"stockroom"]),i.b(0,a+2.48,-.128,1.2,.36,.14,Ot),i.label(0,a+2.48,-.21,1.06,.279,e.exit,Ks);for(let l of[-1,1]){i.b(l*3.526,a+1.18,-2.98,.818,2.36,3.92,Ot);for(let f=0;f<5;f++){let d=-1.41-.775*f;if(t){i.b(l*3.48,a+1.18,d,.75,2.28,.737,f===1?3428948:5138021);for(let g of[1.88,1.98,2.08,.26,.36])i.b(l*3.087,a+g,d,.036,.036,.43,Ot);i.b(l*3.07,a+1.16,d+.25,.065,.25,.061,rc),i.b(l*3.088,a+1.646,d,.028,.1,.217,13354670)}else for(let g=0;g<4;g++)i.b(l*3.41,a+.36+.535*g,d,.72,.47,.735,5466211),i.b(l*3.037,a+.36+.535*g,d,.05,.135,.31,g===2?c:12961713)}let u=l===1?-4.1:-1.44;i.b(0,a+2.66,u,2.41,.096,.35,Ot);for(let f of[-1,1])i.b(0,a+2.6,u+f*.083,2.21,.05,.046,t?_f:oc,ge)}i.b(0,a+.5,-4.998,4.55,1,.99,c,Xe),i.b(0,a+1,-4.98,4.69,.091,1.11,12430733,Xe),i.b(0,a+1.93,-5.452,3.15,1.11,.11,Ot),i.label(0,a+2.08,-5.389,2.71,.56,e[t?"power":"pharm"]);for(let l=-3;l<=3;l++)i.b(l*.608,a+.51,-4.486,.58,.78,.041,Kt),i.b(l*.608,a+.802,-4.45,.24,.054,.092,10593184);for(let l of[-1,1]){i.b(1.45*l,a+1.31,-4.931,.91,.51,.68,Ot),i.b(1.45*l,a+1.32,-4.576,.72,.29,.055,c);for(let u=-2;u<=2;u++)i.b(1.45*l+u*.11,a+1.31,-4.54,.061,u%2?.11:.19,.035,h,ge)}if(t)i.b(0,a+1.059,-4.76,.721,.034,.51,Ot);else for(let l of[-1,1])i.b(0,a+1.26,-4.75,l===1?.08:.32,l===1?.32:.08,.03,oc,ge)}function Mf(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,xf),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*Ks/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,fn,ge),i.b(t*1.194,.99,-.52,.079,.414,4.13,xf);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,Ot)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*Ks/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?yf:fn,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,fn,ge),i.b(.63*t,2.42,1.02,.177,.062,.063,_f,ge)}i.b(0,2.345,.883,2.04,.08,.468,Ot),i.b(0,2.462,.95,1.42,.138,.16,fn,ge),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,Kt);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,Ot),i.label(0,2.275,-2.88,1.279,.222,e.power,Ks);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,Kt);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,oc,ge)}}function Sf(i,e,t){let n=new St;n.ring(0,.126,0,.303,.303,.47,fn,ge),n.b(0,-.123,0,.056,.311,.039,fn,ge);for(let a of[-.234,-.146])n.b(.047,a,0,.103,.044,.038,fn,ge);n.b(-.139,-.088,0,.161,.223,.043,yf,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,_s.z),i.add(r),n=new St,n.b(0,0,0,1.428,.981,.061,Kt);for(let a=-5;a<=5;a++)n.b(0,.083*a,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,Ot),n.label(0,.04,-.11,.684,.309,t.live,Ks),n.b(0,-.179,-.112,.612,.033,.036,16737070,ge);let s=n.mesh(e);return s.position.set(Qt.x,1.668,Qt.z-.172),i.add(s),a=>{r.visible=a.task==="search",r.position.y=5.725+.062*Math.sin(a.time*2.83),r.rotation.y=Ks*.5+.7*Math.sin(a.time*1.83);let o=a.task==="open"?Math.max(0,Math.min(1,(a.notice-2.76)/.64)):1;s.scale.y=o,s.position.y=1.668+.49*(1-o),s.visible=o>.005}}var ui=Math.PI,Bt=2106666,m1=8489614,g1=1185563;function wf(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:m1,a=t?Xe:0,o=[0,0,1],h=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let l=1;l<c.length;l++){let[u,f,d]=c[l-1],[g,x,m]=c[l];i.panel([-.79,f,u],[.79,f,u],[.79,x,g],[-.79,x,g],h,e,a);for(let p of[-1,1]){let _=[p,.5,0];i.panel([.79*p,f,u],[p*d,f-.079,u],[p*m,x-.079,g],[.79*p,x,g],_,e,a),i.panel([p*d,f-.079,u],[p*d,.642,u],[p*m,.642,g],[p*m,x-.079,g],_,e,a),i.panel([p*d,.642,u],[p*d*.955,.305,u],[p*m*.955,.305,g],[p*m,.642,g],_,e,a),i.line([p*d,.648,u],[p*m,.648,g],.024,Bt,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,Bt),i.b(0,.547,-2.231,1.803,.494,.081,e,a),i.b(0,.507,2.234,1.696,.34,.084,e,a),i.b(0,.333,0,1.99,.116,2.071,e,a),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,Ht),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,Ht),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],h,e,a);for(let l of[-1,1]){let u=[l,0,0];i.panel([l*.946,.981,-1.552],[l*.938,.925,1.209],[l*.782,1.498,.411],[l*.787,1.512,-.807],u,r,Ht),i.panel([l*.964,.951,-1.578],[l*.967,.937,-1.236],[l*.796,1.515,-.634],[l*.785,1.517,-.811],u,e,a),i.line([l*.954,.918,1.232],[l*.78,1.498,.41],.068,e,0,!0),i.line([l*.958,.949,-1.57],[l*.786,1.51,-.796],.079,e,0,!0),i.line([l*.787,1.505,-.814],[l*.782,1.498,.401],.047,e,0,!0),i.line([l*.956,.945,-.345],[l*.789,1.507,-.255],.093,Bt,0,!0),i.line([l*.955,.986,-1.53],[l*.955,.915,1.23],.035,s,0,!0),i.line([l*.969,.929,1.24],[l*.969,.78,2.07],.021,Bt,0,!0),i.line([l*.56,.958,1.16],[l*.72,.852,1.958],.016,s,0,!0),i.line([l*.177,1.003,1.143],[l*.74,.964,1.123],.024,Bt,0,!0),i.b(1.024*l,.993,.88,.188,.062,.115,Bt),i.b(1.13*l,1.042,.903,.166,.115,.165,e,0,0,l*.14),i.b(1.13*l,1.046,.833,.154,.092,.032,s,Ht,0,l*.14);for(let f of[-.962,-.32,.935])i.line([1.025*l,.869,f],[1.024*l,.673,f],.016,Bt,0,!0),i.line([1.024*l,.673,f],[.984*l,.364,f+.031],.014,Bt,0,!0);for(let f of[-.765,-.15])i.b(1.028*l,.797,f,.035,.044,.191,s);for(let f of[-1.471,1.388]){i.c(1.016*l,.4,f,.858,.044,.858,790547,0,0,0,ui/2);let d=g=>[1.046*l,.394+Math.sin(g)*.437,f+Math.cos(g)*.437];for(let g=0;g<10;g++)i.line(d(g*ui/10),d((g+1)*ui/10),.044,e,0,!0);i.c(.982*l,.377,f,.753,.201,.753,g1,0,0,0,ui/2),i.c(1.088*l,.377,f,.47,.024,.47,Bt,0,0,0,ui/2),i.ring(1.104*l,.377,f,.491,.491,.178,s,0,0,ui/2),i.c(1.127*l,.377,f,.146,.047,.146,s,0,0,0,ui/2);for(let g=0;g<7;g++){let x=2*ui*g/7;i.b(1.116*l,.377+.125*Math.sin(x),f+.125*Math.cos(x),.034,.042,.164,s,0,-x)}}i.b(l*.696,.675,2.193,.539,.197,.128,Bt,0,0,l*.256),i.b(l*.693,.679,2.21,.525,.154,.131,t?Bt:11059146,Ht,0,l*.256),i.b(l*.912,.68,2.145,.066,.135,.151,t?Bt:12608293,0,0,l*.256),i.b(l*.731,.789,-2.222,.434,.18,.11,Bt,0,0,-l*.124),i.b(l*.731,.797,-2.237,.391,.14,.127,t?Bt:9381659,t?0:ge,0,-l*.124),i.b(l*.714,.818,-2.304,.242,.031,.021,t?Bt:14834233,0,0,-l*.124)}i.b(0,.601,2.253,.862,.327,.091,Bt);for(let l=0;l<5;l++)i.b(0,.518+l*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,a),i.b(0,.413,-2.268,1.884,.171,.146,e,a),i.b(0,.29,2.297,1.708,.073,.091,Bt),i.b(0,.281,-2.248,1.645,.086,.101,Bt),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],o,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,ui))}var Tt=Math.PI,Dt=3158326,dn=1251358,Zn=11320256,Ut=13145933,zi=16760177,ps=9175027,ki=6305578,fi=14010280,Wr=9976622,cc=11197183;function Tf(i,e,t,n){let r=Zt(122),s=new St,a=()=>{i.add(s.mesh(e)),s=new St};function o(h,c,l,u,f=1.6){s.b(h,c+.071,l,f+.22,.1,.37,Dt);for(let d of[-.086,.086])s.b(h,c,l+d,f,.057,.054,u,ge);n(h,c-.055,l,2.3,u,.42)}for(let{x:h,z:c,w:l,d:u,h:f,finish:d}of Gi){let g=d==="concrete"||d==="shop";s.b(h,f/2,c,l,f,u,g?6315613:d==="rear"?7557440:7426122,g?Xe:wn)}for(let h of[-1,1]){s.b(18.93*h,.052,-4.5,17.23,.173,53,6315611,Xe),s.b(14.25*h,3.62,-4.5,8.5,.36,53,4736837,Xe),s.b(18.49*h,8.9,-4.5,.18,10,53,6769475,wn);for(let c of[-16,-9,-2,5,12,17])for(let l of[5.9,9.2,12.5])s.b(18.61*h,l,c,.13,1.82,1.32,dn),s.b(18.69*h,l,c,.05,1.61,1.14,r()<.13?12227427:2502713,Ht),s.b(18.76*h,l-.96,c,.52,.12,1.63,Dt),s.b(18.74*h,l,c,.055,.056,1.21,Dt);a()}for(let{id:h,side:c,z:l,size:u}of di){let f=h==="garage",d=h==="diner",g=h==="hotel",x=d?ps:h==="pharm"?10483116:f?cc:zi,m=g||h==="rialto";for(let _ of f?[10]:[10,18.5]){s.b(c*_,3.31,l,.42,.62,u+.28,m?ki:Dt),s.b(c*_,2.984,l,.43,.042,u+.12,x,ge);for(let y of[-1,1]){let v=l+y*(u/2+.056);s.b(_*c,1.58,v,.44,2.94,.16,m?Ut:Zn),s.b(_*c,1.64,v-y*.062,.46,2.78,.028,x,ge)}_===18.5?(s.label(c*(_+.224),3.31,l,2.67,.49,t[h==="pharm"?"pharm":g?"laurel":d?"diner":h==="auto"?"shop":"theater"],c*Tt/2),s.label(c*(_-.224),3.31,l,2.08,.4,t[c>0?"yard":"alley"],-c*Tt/2)):s.label(c*10.23,3.29,l,1.21,.42,t.st,c*Tt/2),n(_*c,2.9,l,3,x,.35)}if(f||g||d)continue;let p=h==="rialto";for(let _ of[-1,1]){let y=l+_*(u/2-.034);for(let v of[.4,1.26,2.92])s.b(c*14.25,v,y,8.19,.095,.09,p?Ut:Zn);for(let v of[11.2,13.3,15.32,17.31])if(s.b(c*v,1.65,y,.13,3.19,.14,p?Ut:Dt),p){s.b(c*v,1.86,y-_*.081,.66,1.81,.11,8006952);for(let E of[1.12,2.61])s.b(c*v,E,y-_*.141,.67,.04,.036,Ut);for(let E of[-1,1])s.b(c*v+E*.105,1.87,y-_*.149,.07,.96,.026,zi,ge,0,0,E*.24)}if(!p){s.b(c*14.25,1.58,y-_*.016,5.61,2.84,.042,4541003);for(let v=0;v<18;v++)s.b(c*14.25,.25+v*.151,y-_*.055,5.61,.024,.036,7698551);s.label(c*14.25,1.65,y-_*.083,1.72,.42,t[h==="pharm"?"pharm":"shop"],_===1?Tt:0)}for(let v of[11.97,14.25,16.53])s.b(c*v,3.26,y-_*.29,.12,.18,.15,Dt),s.b(c*v,3.1,y-_*.29,.095,.16,.1,x,ge)}if(p){s.b(-14.25,.148,l,8.46,.013,2.51,7481377,Ae);for(let _ of[-1,1])s.b(-14.25,.158,l+_*1.12,8.46,.013,.052,Ut);for(let _=0;_<14;_++)for(let y of[-1,1])s.s(-10.51-_*.57,3.18,l+y*1.14,.1,.1,.1,16768674,ge)}for(let _ of[12,16.5])o(c*_,3.23,l+.87,x,1.22);a()}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,Gr),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let h of[-4.706,8.7]){s.b(-14.25,1.68,h,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,h,7.99,.06,.095,c>2?ps:Zn,c>2?ge:0)}for(let h of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(h,1.28,c,.082,2.28,4.78,3564646);let l=h<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(h+l,u,c,.06,.046,4.78,Zn);for(let u=-2;u<=2;u++)s.b(h+l,1.87,c+u*.922,.054,.85,.85,1056547,Ht),s.b(h+l,3.01,c+u*.94,.068,.048,.87,ps,ge)}for(let{kind:h,x:c,z:l,w:u,d:f}of pi)if(h==="booth"){for(let d of[-1,1]){s.b(c,.42,l+d*1.17,u,.51,.81,Dt),s.b(c,.705,l+d*1.17,u,.16,.82,Wr),s.b(c,1.03,l+d*1.467,u,.73,.22,Wr,0,.085*d),s.b(c,1.4,l+d*1.492,u+.01,.047,.21,fi);for(let g=-3;g<=3;g++)s.b(c+g*.27,1.05,l+d*1.354,.021,.59,.023,7545887,0,.085*d)}s.c(c,.51,l,.135,.72,.135,Zn),s.b(c,.893,l,u*.85,.089,.97,Zn),s.b(c,.95,l,u*.84,.027,.95,fi),s.c(c-.38,1.034,l,.143,.16,.143,fi),s.c(c-.38,1.119,l,.117,.009,.117,ki),s.c(c+.26,1.11,l-.245,.089,.29,.089,Wr),s.c(c,2.96,l,.034,.91,.034,Dt),s.s(c,2.555,l,.61,.33,.61,Wr),s.c(c,2.49,l,.53,.1,.53,16770739,ge),n(c,2.41,l,1.54,zi,.53)}else if(h==="counter"){s.b(c,.714,l,u-.105,1.14,f-.12,2389624);for(let d of[.276,.38,1.01,1.105])s.b(c,d,l,u-.05,.038,f-.08,Zn);s.b(c,1.25,l,u,.132,f,fi);for(let d of[-1,1])s.b(c+.17,1.49,l+d*1.27,.33,.36,.34,Zn);s.b(c+.14,1.58,l,.49,.49,.57,dn),s.b(c+.39,1.68,l,.02,.123,.45,ps,ge)}else if(h==="shelf"){s.b(c,1.33,l,u,2.36,f,Dt);for(let d of[.6,1.2,1.8,2.4])s.b(c,d,l+.32,u,.067,.22,Zn);for(let d=0;d<25;d++){let g=.16+r()*.29;s.c(c-3.14+d*.258,1.23+g*.5,l+.31,.121,g,.121,[Wr,fi,4358777,Ut][d%4])}s.label(c,2.13,l+.332,2.8,.49,t.coffee)}else if(h==="jukebox"){s.b(c,.83,l,u,1.37,f,ki),s.c(c,1.52,l,u,f,u,Ut,0,Tt/2),s.c(c,1.52,l-.422,.94,.03,.94,dn,0,Tt/2),s.ring(c,1.52,l-.452,.84,.84,.29,ps,ge),s.b(c,1.125,l-.464,.82,.241,.12,zi,ge);for(let d=-3;d<=3;d++)s.b(c+d*.12,.63,l-.45,.035,.57,.049,Ut);n(c,1.51,l-.5,1.68,ps,.6)}for(let h of[-15.93,-12.58])o(h,3.21,2,ps,2.62);a(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,Gr),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Ae);for(let h of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+h*c,8.46,.012,.047,Ut);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+h*.91,.174,.014,.174,Ut,0,0,Tt/4)}for(let h of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(h,1.782,c,.082,3.28,4.86,ki);let l=h<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(h+l,u,c,.08,.065,4.86,Ut);for(let u=-2;u<=2;u++)s.b(h+l,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(h+l*2.33,2.19,c+u*.92,.11,.59,.15,zi,ge)}for(let{kind:h,x:c,z:l,w:u,d:f}of pi)if(h==="column"){s.b(c,1.75,l,.63,3.28,.63,7760474,Xe);for(let d of[.36,3.16])s.b(c,d,l,u,.41,f,ki);for(let d of[.58,.69,2.95,2.83])s.b(c,d,l,.739,.052,.739,Ut);for(let d of[-1,1])s.b(c+d*.316,1.762,l,.035,1.85,.056,zi,ge)}else if(h==="desk"){s.b(c,.705,l,u-.15,1.16,f-.096,ki);for(let d=-2;d<=2;d++)s.b(c+d*.88,.748,l,.747,.72,f-.069,8671287);for(let d of[.255,1.16])s.b(c,d,l,u-.13,.052,f-.028,Ut);s.b(c,1.308,l,u,.152,f,11574136,Xe),s.s(c-.826,1.43,l-.329,.212,.16,.212,Ut),s.b(c+.79,1.63,l,.724,.46,.1,dn,0,-.15),s.b(c+.79,1.45,l,.12,.2,.14,dn);for(let d=0;d<5;d++)s.b(c+r()-.62,1.397+d*.007,l+.153,.34,.007,.25,fi,0,r()*.47)}else if(h==="mail"){s.b(c,1.54,l,u,2.77,f,ki),s.label(c,2.6,l-.288,3.23,.48,t.reception,Tt);for(let d=-6;d<=6;d++)for(let g=0;g<4;g++)s.b(c+d*.39,1.139+g*.31,l-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+d*.39,1.09+g*.31,l-.301,.22,.105,.05,fi,0,0,r()*.2),s.b(c+d*.39,1.265+g*.31,l-.305,.103,.042,.023,Ut)}else if(h==="sofa"){s.b(c,.46,l,u,.55,f,2242608),s.b(c,.948,l-.39,u,.74,.32,3165252);for(let d of[-1,1])s.b(c+d*1.63,.76,l,.27,.51,f,3426617);for(let d=-1;d<=1;d++)s.b(c+d,.72,l+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,Ut,0,Tt/2),s.c(c,2.397,-9.63,1.064,.033,1.064,fi,0,Tt/2);for(let d=0;d<12;d++)s.b(c+.46*Math.sin(d*Tt/6),2.397+.46*Math.cos(d*Tt/6),-9.603,.036,.09,.02,dn,0,0,-d*Tt/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,dn),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,dn)}else h==="table"&&(s.b(c,.443,l,u-.42,.57,f-.43,ki),s.b(c,.739,l,u,.132,f,8741195),s.b(c,.826,l,.44,.064,.31,fi,0,.3));for(let h of[-6.65,-2.96,.73]){s.c(14.24,3.227,h,.075,.39,.075,Ut);for(let[c,l]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,h,l,.129,l,16768938,ge),s.c(14.24,c-.063,h,l+.04,.039,l+.04,Ut);n(14.24,2.653,h,3.19,zi,.64)}a(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,Xe),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,Xe),s.b(22.99,4.759,-10.126,9.23,.078,.29,Ut),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.16,1.85,-23.843,2.13,1.15,t.p1);for(let h of[12.26,15.75,19.49,23.17,26.71])s.b(h,.15,-21.22,.072,.018,5.51,12691295),h<23&&s.b(h,.151,-12.36,.072,.017,4.52,12691295);for(let h of[12.5,17.7,24.55]){s.b(h,3.234,-17,.63,.34,13.89,7632505,Xe);for(let c of[-21.25,-16.88,-12.65])o(h,2.93,c,cc,2.7)}for(let h of[-20.31,-19.82,-14.54])s.b(18.86,3.011,h,16.52,.127,.14,7946548);for(let{kind:h,x:c,z:l,w:u,d:f,h:d}of pi)if(h==="pillar"){s.b(c,1.82,l,u,3.62,f,8618108,Xe),s.b(c,.91,l,u+.044,1.53,f+.044,3158582);for(let g=0;g<4;g++)s.b(c,.42+g*.321,l,u+.058,.128,f+.058,13867828);s.b(c,1.776,l,u+.011,.158,f+.011,3306134);for(let g of[-1,1])s.label(c,2.27,l+g*.482,.718,.42,t.p1,g>0?0:Tt)}else if(h==="island"){s.b(c,.355,l,u,.44,f,7698297,Xe);for(let g of[-1,1]){s.b(c,1.55,l+g*1.43,2.54,1.95,2.11,3757650);for(let x of[-1,1]){for(let m=-4;m<=4;m++)s.b(c+x*1.29,1.49,l+g*1.43+m*.189,.213,1.36,.052,5862250);s.c(c+x*.72,2.81,l+g*1.43,.19,.58,.19,dn);for(let m=0;m<4;m++)s.c(c+x*.72,2.62+m*.121,l+g*1.43,.332,.054,.332,7440262);s.c(c+x*1.67,1.76,l+g*3.29,.12,3.26,.12,Zn),s.c(c+x*1.67,3.412,l+g*3.29,.117,.153,.117,16734234,ge)}for(let x of[.63,1.19,2.78])s.b(c+1.65*g,x,l,.058,.056,f-.23,Dt),s.b(c,x,l+3.3*g,u-.11,.056,.058,Dt);for(let x=0;x<29;x++)s.b(c+1.65*g,1.68,l-3.212+x*.23,.034,2.22,.034,Dt);for(let x=0;x<15;x++)s.b(c-1.61+x*.23,1.68,l+3.3*g,.036,2.22,.036,Dt);s.label(c,1.751,l+3.35*g,1.43,.764,t.live,g>0?0:Tt),s.label(c+g*1.716,1.637,l,1.58,.43,t.danger,g*Tt/2),n(c,3.164,l+g*1.38,3.82,4635391,.54)}}else if(h==="crate"){s.b(c,d/2+.134,l,u,d,f,7163959,Xe);for(let g of[-1,1])s.b(c,.923,l+g*(f/2-.096),u+.031,d,.119,11239767),s.b(c+g*(u/2-.096),.923,l,.137,d,f+.03,10449228),s.b(c,.921+.669*g,l,u+.041,.113,f+.067,9660747),s.line([c+g*(u/2+.03),.25,l-f/2+.1],[c+g*(u/2+.03),1.563,l+f/2-.1],.113,9597526,0,!0),s.label(c,1.027,l+g*(f/2+.022),u*.47,.32,t.electric,g>0?0:Tt)}a();for(let h of[-1,1]){s.frame(h*27.5,0,0,-h*Tt/2,()=>{s.b(0,7.306,-.43,61,14.8,.86,5589061,wn);for(let c of[.59,3.83,4.14,10.31,14.61])s.b(0,c,.048,59,.151,.222,Dt);for(let c=-5;c<=5;c++){let l=c*4.03;if(c%2===0){s.b(l,1.719,.04,3.53,3.23,.103,dn),s.b(l,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(l,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(l,3.43,.27,3.83,.119,.73,Dt)}else{for(let u of[-1,1])s.c(l+u*.91,7.26,.116,.108,14.5,.108,Dt);s.b(l,1.61,.127,1.39,1.657,.21,4412753),s.label(l,1.72,.24,.857,.441,t.live)}for(let u of[5.46,8.47,11.97]){s.b(l,u,.045,2.49,1.687,.203,dn),s.b(l,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,Ht);for(let f of[-.58,.009,.58])s.b(l+f,u,.199,.077,1.52,.072,Dt);s.b(l,u,.201,2.39,.073,.077,Dt),s.b(l,u-.841,.156,2.59,.104,.41,7432544,Xe)}}for(let c of[-14,-7,1,9,15])s.b(c,3.846,.691,.217,.15,1.49,dn),s.b(c,3.756,1.369,.737,.23,.479,Dt),s.b(c,3.616,1.369,.635,.087,.387,h*c>0?zi:cc,ge),n(26.129*h,3.49,h*c,3.81,h*c>0?16753998:cc,.69)});for(let c of h===1?[-6,6,14]:[-14,-5,7,13])for(let l of[0,.23])for(let u=0;u<9;u++){let f=d=>[h*(18.43+d*1.02),6.73+l-Math.sin(d*Tt/9)*1.36,c+d*.246+l];s.line(f(u),f(u+1),.036,dn,0,!0)}for(let c=0;c<68;c++){let l=h*(18.8+r()*8.32),u=r()*35-17.42;s.b(l,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,Xe,0,r()*Tt)}for(let c of[-1,1]){let l=h===1?c===1?18:-24:c*19;s.label(h*22.81,2.52,l-c*.024,4.3,.79,t[h===1?"yard":"alley"],c===1?Tt:0)}a()}}var tn=Math.PI,gt=1448219,ct=4276549,Dn=9537657;var Ef=15244081,Gl=16774082;function Af(i=!1){let e=i?1024:2048,t=Bi(e,e),n=Zt(753);i&&t.scale(.5,.5);let r={};function s(o,h,c,l,u,f,d,g,x=!0,m=!1){if(r[o]=[(h+2)/2048,1-(c+u-2)/2048,(l-4)/2048,(u-4)/2048],t.save(),t.translate(h,c),t.fillStyle=g,t.fillRect(0,0,l,u),t.beginPath(),t.rect(0,0,l,u),t.clip(),t.strokeStyle=d,t.shadowColor=d,t.shadowBlur=x?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,l-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d,m)for(let p=0;p<f.length;p++){t.font="bold 177px sans-serif",t.fillStyle=p===2?"#ffa359":d,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(f[p],l/2,(p+.53)*u/f.length,l*.76)}else t.font=(o==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(f,l/2,u*.542,l*.92),x&&t.fillText(f,l/2,u*.542,l*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let p=0;p<l*u/220;p++)t.fillRect(n()*l,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1);let a=new kn(t.canvas);return a.anisotropy=i?1:4,{map:a,uv:r}}async function Cf(i,e,t,n){let r=Zt(72),s=[],a=(g,x,m,p,_,y=.6)=>s.push({x:g,y:x,z:m,size:p,color:_,strength:y}),o=new St,h=()=>{i.add(o.mesh(e)),o=new St},c=new St;c.b(0,-.031,-4,27,.06,85,4540496,uf);let l=c.mesh(e);i.add(l);function u(g,x,m,p){let _=g;for(let y=1;y<=12;y++){let v=y/12,E=[g[0]+v*(x[0]-g[0]),g[1]+v*(x[1]-g[1])-m*v*(1-v)*4,g[2]+v*(x[2]-g[2])];o.line(_,E,p,1381660,0,!0),_=E}}for(let g of[-1,1]){for(let x=-19;x<15;x++)if(o.b(8.46*g,.014,x*2,3.87,.253,1.979,7827818,Xe),o.b(6.51*g,.036,x*2,.24,.27,1.988,9736330,Xe),x%4===0){o.b(6.15*g,.006,x*2,.43,.02,.79,gt);for(let m=-4;m<=4;m++)o.b(6.15*g,.022,x*2+m*.08,.42,.016,.034,Dn)}for(let x=0;x<270;x++){let m=(r()**.42*8.5+1)*g,p=r()*54-31,_=Math.abs(m)>6.41?.164:.018;if(x%4===0)o.b(m,_,p,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,Xe,0,r()*6);else{let y=.026+r()**4*.19;o.r(m,_,p,y*1.8,y,y*1.25,r()>.4?6710886:3682092,Xe,0,r()*6,r())}}for(let x of[-28,-12,10,19])if(!di.some(m=>m.side===g&&Math.abs(x+.75-m.z)<m.size/2+1.5))for(let m=0;m<6;m++){let p=g*(8.45+r()),_=x+1.55*r(),y=.45+r()*.46;o.r(p,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),o.c(p,.19+y,_,.18,.14,.18,1776672)}}for(let[g,x]of[[1,7],[-3,-16],[3,-28]]){o.c(g,.002,x,.95,.022,.95,ct),o.ring(g,.012,x,.86,.86,.089,gt,0,tn/2);for(let m=-3;m<=3;m++)o.b(g+m*.086,.018,x,.03,.01,.54,gt)}h(),await n("Raising the storefronts",55);function f(g,x,m,p,_,y){let v=m*3.28+4.6,E=g==="hotel"?9732461:7170661,T=y?3.45:0;_?bf(o,t,g==="diner",v,T,p):o.b(0,(v+T)/2,-4.08,x,v-T,8.16,p,wn),o.b(0,y?3.59:2,.05,x,y?.84:4.01,.21,ct,Xe);for(let R of[3.97,4.25,v-.68,v-.24,v])_&&R===4.25||(o.b(0,R,.13,x+.05,.18,.53,E,Xe),o.b(0,R-.135,.22,x+.07,.07,.48,gt));let C=Math.max(2,Math.round(x/2.76)),P=x/C;for(let R=0;R<C;R++){let L=(R+.5)*P-x/2;if(!y||Math.abs(L)-P/2>=y/2-.05){o.b(L-P/2,2,.25,.34,4.08,.58,E,Xe),o.b(L,1.74,.175,P-.38,2.84,.094,1053981,Ht);for(let O=-1;O<=1;O++)o.b(L+O*(P-.45)/2,1.72,.239,.065,2.91,.08,Dn);if(o.b(L,2.61,.245,P-.41,.1,.08,ct),g==="garage"||g==="shop"){o.b(L,1.73,.3,P-.31,2.93,.11,4407878);for(let O=0;O<14;O++)o.b(L,.41+O*.198,.37,P-.34,.047,.044,7630967)}else if(r()>.27)for(let O=0;O<3;O++)o.b(L,.73+.61*O,.31+O*.025,P-.1,.22,.072,O===0?7819834:5849908,Xe,0,0,(r()-.5)*.44)}for(let O=0;O<m;O++){if(_&&O===0&&Math.abs(L)<1.3)continue;let G=5.86+O*3.28,Y=r()<.09;o.b(L,G,.065,1.68,2.41,.17,gt),o.b(L,G,.173,1.39,2.12,.065,Y?11961688:1054500,Y?ge:Ht);for(let W of[-1,1])o.b(L+.79*W,G,.174,.12,2.27,.19,E,Xe),o.b(L,G+W*1.173,.21,1.88,.145,.42,E,Xe);if(o.b(L,G+.11,.23,1.51,.079,.102,ct),o.b(L,G,.23,.055,2.27,.08,ct),r()<.19&&O>0&&!_&&Math.abs(L)>3.3){o.b(L,G-.83,.47,1.02,.59,.69,8617589);for(let W=-2;W<=2;W++)o.b(L,G-.83+W*.084,.821,.89,.027,.015,ct)}}R%2===0&&o.b(L,v+.68,-1.5,1.9,1.26,1.5,ct)}let w=Wi-pt,S=qe+.15;o.b(0,S-.051,w/2,x,.102,w,5263705,Xe);for(let R of[-6.89,-3.44,0,3.44,6.89])o.b(R,S+.012,w/2,.052,.029,w,Dn);if(o.b(0,S+.008,w-.057,x,.023,.096,14791793),g==="hotel"||g==="theater"){o.b(0,3.56,1.49,x-.58,.88,2.75,5841956);for(let R of[3.08,3.23,3.95,4.08])o.b(0,R,1.59,x-.44,.058,2.74,16749384,ge);o.label(0,3.605,2.88,x*.62,.64,t[g==="hotel"?"laurel":"theater"]);for(let R=0;R<30;R++)o.s((R-14.5)*(x-.64)/30,3.13,2.89,.08,.08,.08,Gl,ge);if(g==="hotel"){for(let R of[7.7,12.79])o.b(0,R,1.25,.3,.17,2.42,ct);o.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let R of[-1,1])o.label(R*.247,10.45,2.27,1.38,6.39,t.hotel,R*tn/2),o.b(R*.23,10.45,3,.054,6.45,.054,16738116,ge);o.b(0,10.45,3,.092,6.41,.052,16729381,ge)}}else{for(let L=0;L<22;L++){let O=(L+.5-11)*x/22,G=L%3===0?10326660:g==="diner"?2114634:3291461;o.b(O,3.534,1.413,x/22,1.115,2.674,G),o.b(O,3.137,2.763,x/22,.316,.147,G)}if(o.b(0,3.67,2.768,x-.41,.793,.105,2106412),o.label(0,3.656,2.836,Math.min(x-.6,g==="diner"?5.6:7.9),.706,t[g]),g==="diner"){for(let L of[3.21,4.09])o.b(0,L,2.837,x-.28,.049,.061,5373951,ge);o.b(-4.95,7.96,1.53,.28,.95,2.8,gt);for(let L of[-1,1])o.label(-4.95+L*.15,7.96,1.53,2.75,.83,t.cafe,L*tn/2)}}o.c(x/2-.46,v/2,.32,.128,v,.128,gt);for(let R=0;R<5;R++)o.b(x/2-.46,R*3.19+.64,.32,.187,.12,.187,ct)}for(let g of[-1,1]){let x=g>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],m=[6637378,6448235,8411467,7628901,5457992];for(let p=0;p<5;p++){let _=-32+p*14+(g>0?1:6);o.frame(g*10.35,0,_,-g*tn/2,()=>f(x[p],14,[6,4,6,4,6][p],m[p],g===-1&&_===2||g===1&&_===11,di.find(y=>y.side===g&&y.z===_)?.size??0)),h()}}vf(i,e,a),a(-13.62,6.19,2,3.4,16759648,.56),a(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let g of[-1,1]){for(let m=-3;m<=3;m++){let p=m*9,_=g*(39+r()*12),y=12+r()*27;o.b(p,y/2,_,9,y,9,4275776,wn);for(let v=0;v<Math.floor(y/3.5);v++)for(let E=-1;E<=1;E++){let T=r()<.09;o.b(p+E*2.5,v*3.5+1.5,_-4.52*g,1.53,2.25,.12,T?13080418:gt,T?ge:Ht)}o.b(p,y+.8,_,4,1.6,4,ct),o.c(p-2,y+2,_,.13,6,.13,gt)}let x=g<0?-31.2:22.2;o.frame(0,0,x,g<0?0:tn,()=>{for(let m=-3;m<=3;m++){o.b(m*3,.59,0,2.98,1.18,.65,7762282,Xe),o.b(m*3,1.15,0,3,.18,.76,12558425),o.c(m*3,1.69,0,.09,3.5,.09,gt);for(let p=0;p<12;p++)o.line([m*3-1.5+p*.25,1.23,0],[m*3+p*.25,3.28,0],.018,ct,0,!0),o.line([m*3+1.5-p*.25,1.23,0],[m*3-p*.25,3.28,0],.018,ct,0,!0)}o.b(0,3.28,0,21,.054,.054,ct),o.label(0,1.92,.13,3.5,1.1,t.warning);for(let m of[-6,6])o.label(m,.68,.34,2.36,.5,t.danger),o.c(m,3.5,0,.2,.32,.2,16723474,ge),a(m,3.5,x,1.9,16720905)})}h();for(let[g,[x,m]]of yi.entries()){let p=Math.sign(x),_=x-p*1.02;o.c(x,3.5,m,.22,7,.22,5062711),o.c(x,.62,m,.38,1.3,.38,ct),o.b(x,6.78,m,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(o.c(x+y,6.94,m,.1,.33,.1,gt),g+2<yi.length){let[v,E]=yi[g+2];u([x+y,7,m],[v+y,7,E],.9+y*.22,.033)}g%2===0&&(u([x,6.5,m],[-x,6.65,m-7],1.28,.038),u([x,6.58,m],[-x,6.71,m-7],1.54,.018)),o.line([x,5.08,m],[_,5.96,m],.079,ct),o.b(_,5.97,m,.75,.17,.48,ct),o.b(_,5.846,m,.63,.084,.39,g===0||g===5?13627647:Gl,ge),a(_,5.74,m,4.8,g===0||g===5?9293567:16757583,.74),a(_,5.79,m,1.6,16769442,.99),g%2&&(o.b(x,3.3,m,1.55,.42,.12,ct),o.label(x,3.3,m+.063,1.48,.39,t.st),o.b(x,2.26,m,.78,.78,.13,gt),o.label(x,2.26,m+.067,.75,.75,t.stop)),o.b(x,1.3,m,.25,.31,.25,Ef)}for(let g of[5.6,7.9,10.2])a(7.6,g,-2.56,5,16722702,.4);a(8,3.1,-3,8,16734742,.41),a(-8.7,3.32,2,7,1697528,.44),h();function d(g){o.b(0,.5,0,2.36-.25,.32,5.5,gt),o.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,g),o.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,g,0,.064),o.b(0,1.33+.41,.06,2.36-.15,.91,1.84,g),o.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,Ht,-.34),o.b(0,1.33+.46,1.11,.04,.782,.058,gt,0,-.34),o.b(0,1.33+.895,.087,2.36+.025,.136,1.95,g),o.b(0,1.33+.865,1.098,2.36-.12,.063,.224,gt,0,.12);for(let y of[-1,1])o.b(y*1.14,1.071,.02,.068,.094,2.78,Dn),o.b(y*1.191,1.798,-1.25,.041,1.45,.035,ct),o.b(y*1.195,2.41,-1.86,.048,.039,1.629,Dn),o.b(y*1.198,1.28,-1.86,.054,.094,1.627,ct),o.b(y*.987,1.363,1.385,.079,.061,.42,ct);o.b(0,1.33+.44,-.9,2.36-.39,.684,.07,gt,Ht,.19);for(let y of[-1,1]){o.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,g,0,!0),o.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,Ht),o.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,g),o.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,Dn),o.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,gt),o.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,ct),o.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,gt),o.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,ge),o.b(y*.26,1.33+.16,1.184,.63,.035,.045,gt,0,0,0,.22),o.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Gl,ge,tn/2),o.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,Dn),o.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,ge);for(let v of[-1,1]){let E=v*1.8399999999999999,T=(2.36/2-.104)*y,C=.494;o.b(T,C*1.8,E,.51,.24,C*2.37,g),o.c(T,C,E,C*2,.39,C*2,1053721,0,0,0,tn/2),o.c(T+.201*y,C,E,C*1.21,.026,C*1.21,ct,0,0,0,tn/2),o.ring(T+.22*y,C,E,C*1.22,C*1.22,.44,Dn,0,0,tn/2);for(let P=0;P<6;P++)o.b(T+.24*y,C+Math.cos(P*tn/3)*C*.34,E+Math.sin(P*tn/3)*C*.34,.035,.054,.054,gt)}}{o.b(0,1.68,-1.85,2.36,1.84,1.76,g),o.b(0,2.58,-1.85,2.36+.04,.09,1.89,Dn);for(let y of[-1,1])o.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*tn/2),o.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,Dn);o.b(0,2.398,.12,1.42,.152,.28,gt);for(let y=-2;y<=2;y++)o.b(y*.28,2.412,.23,.24,.12,.1,13458199)}o.b(0,1.33-.237,2.75+.04,1.23,.456,.12,gt);for(let y=-2;y<=2;y++)o.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,Dn);o.b(0,.47,2.75+.075,2.36+.072,.163,.23,ct),o.b(0,.48,-2.75-.06,2.36+.045,.14,.18,ct),o.label(0,.47,2.75+.196,.45,.174,t.plate),o.label(0,.68,-2.75-.08,.45,.174,t.plate,tn);{for(let y of[-.59,.59])o.b(y,.89,2.75+.25,.067,.86,.109,ct);o.b(0,1.28,2.75+.249,1.24,.067,.073,ct),o.b(0,.66,2.75+.249,1.24,.067,.073,ct)}}for(let{x:g,z:x,w:m,kind:p}of _i){if(p==="divider"){o.b(g,.28,x,m,.56,.66,9209726,Xe),o.b(g,.66,x,m,.399,.38,8552310,Xe);for(let _ of[-1,1]){o.b(g,.687,x+_*.197,m,.26,.04,gt);for(let y=0;y<Math.floor(m/.38);y++)o.b(g-m/2+.21+y*.38,.687,x+_*.226,.169,.287,.021,Ef,0,0,0,.49)}}else if(p==="bin"){o.b(g,.72,x,1.61,1.38,3.24,2510923),o.b(g,1.46,x,1.71,.16,3.37,gt);for(let _=-3;_<=3;_++)o.b(g,.76,x+_*.46,1.69,1.27,.057,4088920)}else{let _=p==="truck",y=p==="wreck",v=y?4471605:g>23?6255223:g>18?6567479:g>9?5398620:g>0?5466487:6960176;if(o.frame(g,Math.abs(g)>6.4?.14:0,x,_?0:y?-.056:tn+(Math.abs(g)<6?.065:.016),()=>{_?(d(g>0?14276797:5857362),g>0&&Mf(o,t)):wf(o,v,y,t.plate)}),_&&g>0)for(let E of[-1,1])a(g+E*.89,2.43,x+.79,1.68,16754232,.67);if(_)for(let E of[-1,1])a(g+.88*E,1.11,x+3.01,3.3,16760675,.77),a(g+.88*E,1.11,x+3.03,1.4,16773044,.95)}h()}return await n("Opening the side streets",68),Tf(i,e,t,a),{glows:s,floor:l,syncItems:Sf(i,e,t)}}function Rf(i,e,t,n=!1){let r=Zt(451),s={value:0},a={value:1},o=[],h=[];function c(d,g,x,m,p,_,y,v){(d===2||d===4?h:o).push([g,x,m,p,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,d,r(),r()])}for(let{x:d,y:g,z:x,size:m,color:p,strength:_}of t)c(0,d,g,x,m,m,p,_),_>.72&&c(0,d,g,x,m*1.4,m*.097,p,_*.5);for(let{x:d,z:g,kind:x}of _i)if(x==="wreck"){for(let m=0;m<(n?48:85);m++){let p=.38+r()*1.42;c(1,d+r()*1.63-.815,1.02,g+1.61+(r()-.5)*1.29,p,p*(1.2+r()),16736263,.88)}for(let m=0;m<(n?18:32);m++)c(2,d+r()-.5,2.02,g+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let m=0;m<(n?44:88);m++)c(3,d+r()*2-1,1,g+1.65,.024,.11,16757290,.98);c(0,d,2,g+2.49,9,9,16731402,.65),c(0,d,1.55,g+2.49,4,4,16736267,.8)}for(let d=0;d<(n?16:28);d++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let d of[h,o]){let g=new Ur,x=new Ln(1,1);g.index=x.index,g.attributes=x.attributes;let m=new Nr(new Float32Array(d.flat()),12,1);g.setAttribute("origin",new Ui(m,3,0)),g.setAttribute("size",new Ui(m,2,3)),g.setAttribute("tint",new Ui(m,4,5)),g.setAttribute("param",new Ui(m,3,9)),g.instanceCount=d.length;let p=new It({transparent:!0,depthWrite:!1,blending:d===o?rs:ri,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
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
      }`}),_=new Rt(g,p);_.frustumCulled=!1,_.renderOrder=d===o?4:3,i.add(_)}let l=[];for(let d=0;d<(n?1100:2600);d++){let g=r()*32-16,x=r()*17,m=r()*32-16;l.push(g,x,m,g,x,m)}let u=new Mt;u.setAttribute("position",new Ke(l,3));let f=new is(u,new It({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:a},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return f.frustumCulled=!1,f.renderOrder=7,i.add(f),{clock:s,rain:f,rainOn:a}}var lc=class{constructor(e,t,n){Q(this,"renderer");Q(this,"world",new ns);Q(this,"camera",new At(63,1,.045,150));Q(this,"mirrorCam",new At);Q(this,"target",new bn(512,288,{depthBuffer:!0}));Q(this,"material");Q(this,"street");Q(this,"fx");Q(this,"quality",1);Q(this,"w",1);Q(this,"h",1);Q(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new Ja({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{En.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await Nn("Painting street signs",26);let e=Af(this.compact);await Nn("Creating road textures",37);let t=ff(this.compact?256:512);this.material=df(e.map,t,this.target.texture),this.world.add(pf(t)),await Nn("Building Mercer Street",47),this.street=await Cf(this.world,this.material,e.uv,Nn),await Nn("Adding weather",71),this.fx=Rf(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,a,o){let h=this.camera;h.position.set(e,t,n),h.rotation.set(s,-r,a,"YXZ"),h.fov!==o&&(h.fov=o,h.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:a}=this;this.fx.clock.value=a.uniforms.t.value=e,this.fx.rain.visible=t,a.uniforms.wet.value=+t,a.uniforms.reflectOn.value=+(this.quality>0),this.quality>0&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,a.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,a.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var hc=class{constructor(){Q(this,"ctx");Q(this,"master");Q(this,"bed");Q(this,"drops");Q(this,"buffer");Q(this,"muted",!1);Q(this,"volume",.65)}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let a=e.createOscillator(),o=e.createGain();a.frequency.value=s,o.gain.value=s>90?.013:.036,a.connect(o).connect(this.bed),a.start()}for(let s of[310,2800]){let a=e.createBufferSource(),o=e.createBiquadFilter(),h=e.createGain();a.buffer=n,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=.43,h.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=h),a.connect(o).connect(h).connect(this.bed),a.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",a=0,o=0){let h=this.ctx;if(!h||!this.master||this.muted)return;let c=h.currentTime+a,l=h.createGain(),u=h.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,o)),l.connect(u).connect(this.master),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(r,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let f=h.createBufferSource(),d=h.createBiquadFilter();f.buffer=this.buffer,d.type="bandpass",d.frequency.setValueAtTime(e,c),d.frequency.exponentialRampToValueAtTime(t,c+n),f.connect(d).connect(l),f.start(c,Math.random()),f.stop(c+n+.01)}else{let f=h.createOscillator();f.type=s,f.frequency.setValueAtTime(e,c),f.frequency.exponentialRampToValueAtTime(t,c+n),f.connect(l),f.start(c),f.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,a=Math.hypot(r,s),o=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(a+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,o),this.note(1500,185,.145,.59,"noise",0,o),this.note(454,122,.122,.25,"triangle",.014,o),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,o);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let h=0;h<3;h++)this.note(520*2**(h/3),530*2**(h/3),.26,.136,"sine",h*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,o),this.note(360,114,.38,.2,"noise",.06,o);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,o),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,o);break;case"growl":{let h=.29/(1+a*.055);this.note(253,56,.85,h*2.6,"noise",0,o),this.note(91+Math.random()*46,44,.74,h*.41,"sawtooth",.02,o),this.note(288,59,.61,h*.67,"triangle",.07,o);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[h,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",h*.13);break}}};var pn=i=>document.getElementById(i),uc=class{constructor(e,t){Q(this,"keys",new Set);Q(this,"clicks",new Set);Q(this,"touch",nr);Q(this,"stickX",0);Q(this,"stickY",0);Q(this,"jump",!1);Q(this,"reload",!1);Q(this,"single",!1);Q(this,"melee",!1);Q(this,"duck",!1);Q(this,"aim",!1);Q(this,"locked",!1);Q(this,"firstMotion",!1);Q(this,"hooks");Q(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let a=new Map;function o(_,y){a.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let h=_=>{if(!n()||this.locked)return;let y=a.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,E=_.clientY-y.y;y.moved+=Math.hypot(v,E),y.x=_.clientX,y.y=_.clientY,this.look(v,E,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||o(_,e))}),e.addEventListener("pointermove",h),e.addEventListener("pointerup",_=>{let y=a.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=pn("stick"),l=c.querySelector("i"),u=-1,f=-1,d=-1,g=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,E=(_.clientX-y.x-y.width*.5)/v,T=(_.clientY-y.y-y.height*.5)/v,C=Math.max(1,Math.hypot(E,T));this.stickX=E/C,this.stickY=T/C,l.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,o(_,c),g(_))},c.onpointermove=g;let x=pn("fire");x.onpointerdown=_=>{n()&&(f=_.pointerId,o(_,x),this.clicks.add(5),this.single=!0)},x.onpointermove=h;let m=pn("meleeBtn");m.onpointerdown=_=>{n()&&(d=_.pointerId,o(_,m),this.melee=!0,this.clicks.add(6))},m.onpointermove=h;let p=_=>{_.pointerId===d&&(this.clicks.delete(6),d=-1),a.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,l.style.transform="",u=-1),_.pointerId===f&&(this.clicks.delete(5),f=-1)};m.addEventListener("lostpointercapture",p),window.addEventListener("pointercancel",p),window.addEventListener("pointerup",p),pn("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,pn("duckBtn").classList.remove("active")},pn("reloadBtn").onpointerdown=()=>this.reload=!0,pn("aimBtn").onpointerdown=()=>pn("aimBtn").classList.toggle("active",this.aim=!this.aim),pn("duckBtn").onpointerdown=()=>pn("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=kt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,pn("duckBtn").classList.remove("active"),pn("aimBtn").classList.remove("active"),pn("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=ph();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var fc=class{constructor(e){Q(this,"geometry",new Mt);Q(this,"lines");Q(this,"points",new Xt(new Float32Array(384),3).setUsage(xl));Q(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new is(this.geometry,new zs({transparent:!0,depthWrite:!1,blending:rs})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new U((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new U(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let a=0,o=c=>this.points.setXYZ(a++,c.x,c.y,c.z),h=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let l=r;for(let u=1;u<=13;u++){let f=r.clone().lerp(s,u/13);u!==13&&f.add(new U(h(.09),h(.09),h(.09))),o(l),o(f),l=f}}for(let c=0;c<22;c++)o(s),o(s.clone().add(new U(h(.7),h(.65),h(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var De=i=>document.getElementById(i),xt=i=>document.querySelector(i),nn=(i,e)=>{De(i).textContent!==e&&(De(i).textContent=e)},Xr=i=>String(i).padStart(2,"0"),dc=(i,e,t)=>{De(i).title=t,De(i).setAttribute("aria-label",t),xt("#"+i+" use").setAttribute("href","#"+e)},pc=xt("#view");async function x1(){await Nn("Starting the 3D view",14),pc.addEventListener("webglcontextlost",J=>{J.preventDefault();let $=document.querySelector("dialog[open]");$&&$.close(),document.exitPointerLock?.(),En.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let i=pc.getContext("webgl2",{alpha:!1,antialias:!qi,powerPreference:qi?"default":"high-performance"});if(!i){En.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}mf(xt("#title"),qi);let e=new lc(pc,i,qi);await e.prepare(),await Nn("Preparing the infected",78);let t=new ic(e.world,e.material),n=new sc(e.material),r=new fc(e.world),s=new hc,a=new vs(!0);for(let[J,$]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let Ie=a.add(J,$);Ie.yaw=Math.atan2(-.7-J,14.6-$),Ie.walk=2*Ie.id}let o=new vs,h="home",c=()=>h==="play",l=0,u=0,f=0,d=0,g=0,x=0,m=!0,p=xt("#dialog"),_=xt("#blockMap"),y=-1;function v(){return![0,3,7].includes(Tn(o.p))}let E={quality:qi?0:1,sens:100,vol:65,rain:!0,bob:!0,meter:!1,muted:!1},T={...E},C=nr?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(T,JSON.parse(localStorage.getItem(C)||"{}"))}catch{}bc&&(T.quality=0,T.rain=!1);let P=new uc(pc,{active:c,game:()=>o,pause:()=>O(),summon:()=>G(),sens:()=>T.sens/100});function w(){T.quality=Number.isFinite(T.quality)?kt(Math.round(T.quality),0,2):E.quality,e.quality!==T.quality&&(e.quality=T.quality,e.resize()),s.muted=T.muted,s.volume=T.vol/100,s.levels(c(),T.rain,v());let J=T.vol===0||T.muted;dc("mute",J?"muted":"speaker",J?"Enable sound":"Mute sound");for(let $ of["quality","sens","vol"])xt("#"+$).value=String(T[$]);for(let $ of["rain","bob","meter"])xt("#"+$).checked=T[$];De("fps").hidden=!T.meter;try{localStorage.setItem(C,JSON.stringify(T))}catch{}m=!0}for(let J of["quality","sens","vol"]){let $=xt("#"+J);$.oninput=()=>{T[J]=Number($.value),J==="vol"&&(T.muted=!1),w()},J==="vol"&&($.onchange=()=>{s.start(),w(),s.click()})}for(let J of["rain","bob","meter"]){let $=xt("#"+J);$.onchange=()=>{T[J]=$.checked,w()}}De("defaults").onclick=()=>{Object.assign(T,E),w()},De("mute").onclick=()=>{s.start(),T.vol?T.muted=!T.muted:(T.vol=65,T.muted=!1),w(),s.click()},De("fullscreen").hidden=!document.fullscreenEnabled,De("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{De("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let J=!!document.fullscreenElement;dc("fullscreen",J?"shrink":"expand",J?"Exit full screen":"Full screen")});for(let J of document.querySelectorAll("[data-panel]"))J.onclick=()=>{De("options").hidden=J.dataset.panel!=="options",De("controls").hidden=J.dataset.panel!=="controls",p.showModal(),p.scrollTop=0};p.onclick=J=>{if(J.target===p){let $=p.getBoundingClientRect();(J.clientX<$.left||J.clientX>$.right||J.clientY<$.top||J.clientY>$.bottom)&&p.close()}},De("closeDialog").onclick=()=>p.close(),document.addEventListener("click",J=>{J.target.closest("button")&&!c()&&(s.start(),s.levels(!1,T.rain),s.click())});function S(){let J=h==="home",$=c();if(De("home").hidden=!J,De("intermission").hidden=J||$,De("overlay").hidden=$,De("hud").hidden=!$,De("pauseBtn").hidden=!$,De("mapBtn").hidden=!$,De("summon").hidden=o.mode!=="field",De("damage").style.opacity="0",$||P.release(),!$&&!J){let Ie=o.mode==="field",X=o.state==="won",z=o.state==="lost";nn("runName",Ie?"Field Test":"The Blackout"),nn("endTitle",X?"Survived":z?"Overrun":"Paused"),nn("results",(Ie?"":"Wave "+Xr(o.wave)+"  /  ")+o.kills+" down  /  "+Math.floor(o.time/60)+":"+Xr(Math.floor(o.time%60))),xt("#continue span").textContent=X?"Go endless":z?"Try again":"Resume",De("again").hidden=z,xt("#again span").textContent=Ie?"Reset test":"Restart run"}s.levels($,T.rain,v()),l=performance.now(),u=0,m=!0,document.activeElement?.blur()}function R(J=!1){o=new vs(J),r.ttl=0,L()}function L(){h="play",s.start(),S(),s.click(),P.capture()}function O(){c()&&(h="paused",S())}function G(){c()&&o.mode==="field"&&o.summon()}let Y=!1;function W(){_.open&&(_.close(),Y&&h==="paused"&&!document.hidden&&L())}function se(){if(p.open||_.open||!De("boot").hidden)return;Y=c(),Y&&O();let J=h==="home"?0:Tn(o.p),$=o.mode==="field"&&h==="paused",Ie=$?ht=>{o.relocate(ht)&&(Y=!0,r.ttl=0,W())}:void 0,X=xt("#floorPlan"),z=h==="home"?_n[0]:o.p,ue=h==="home"?"search":o.task;_h(X,z,J,Ie,ue),xt("#routeCaption b").textContent=ue==="open"?"Truck 04 open":ue==="carrying"?"Truck 04 \xB7 rear":"Above Night Owl",X.style.cursor=$?"pointer":"default";let Le=De("destinations");Le.replaceChildren(),_n.forEach(({name:ht,color:I},et)=>{let Re=document.createElement($?"button":"div"),Ce=document.createElement("b");Ce.textContent=String(et+1),Ce.style.backgroundColor=I,Re.classList.toggle("here",et===J),Re.append(Ce,document.createTextNode(ht)),Ie&&(Re.setAttribute("aria-label","Travel to "+ht),Re.onclick=()=>Ie(et)),Le.append(Re)}),nn("where",h==="home"?"Start on Mercer Street":Kr(o.p)??_n[J].name),De("drills").hidden=!$;let ce=ue==="carrying",We=ce?"Truck 04":"Ladder run";dc("ladderTest",ce?"serviceKey":"ladder",We),xt("#ladderTest span").textContent=We,De("ladderTest").onclick=()=>{!$||!(ce?o.truckTest():o.ladderTest())||(Y=!0,r.ttl=0,W())},De("mapHelp").hidden=$,De("practice").onclick=()=>{!$||!o.practice()||(Y=!0,r.ttl=0,W())},nn("mapHelp",$?"Choose a location to travel and reset targets.":h==="home"?"Use Field Test to jump between locations.":"Gold rails go up. Blue marks lead down."),xt("#mapReturn span").textContent=Y?"Resume":"Back",_.showModal(),_.scrollTop=0}De("mapReturn").onclick=W,_.oncancel=J=>{J.preventDefault(),W()},De("mapBtn").onclick=De("mapLink").onclick=se,window.addEventListener("keydown",J=>{J.code!=="KeyM"||J.repeat||J.metaKey||J.altKey||J.ctrlKey||(J.preventDefault(),_.open?W():se())}),De("pauseBtn").onclick=O,De("start").onclick=()=>R(),De("field").onclick=()=>R(!0),De("summon").onclick=G,De("again").onclick=()=>R(o.mode==="field"),De("continue").onclick=()=>{if(o.state==="lost")return R();o.state==="won"&&(o.endless=!0,o.nextWave()),L()},De("mainMenu").onclick=()=>{h="home",r.ttl=0,S()};let k=xt("#direction").getContext("2d"),ae="";function pe(){let J=o,$=J.p,Ie=J.mode==="field";nn("wave",Ie?"Field test":"Wave "+Xr(J.wave)),nn("left",J.remaining+" infected"),Tn($)!==y&&(y=Tn($),s.levels(!0,T.rain,v())),nn("area",Kr($)??_n[y].name),nn("capacity","/ "+J.capacity);let X=J.task==="search"?"Key above Night Owl":J.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";xt("#job span").textContent!==X&&(xt("#job span").textContent=X),De("job").classList.toggle("done",J.task==="open");let z=J.climbTarget(),ue=J.standing(),Le=De("actionCue"),ce="",We=P.touch?"Tap":"Space";$.climb?.ride?ce=$.climb.ride.up?"Going up":"Going down":$.climb?ce="Climbing":z?.ride?ce=(P.touch?"Ladder":We+" / Ladder")+(z.ride.up?" up":" down"):z?ce=(P.touch?"\u2191":"Space")+"  /  Climb "+z.surface.label:J.notice>0?ce=J.objective:J.atTruck&&J.task==="search"?ce="Locked \xB7 Key above Night Owl":J.task==="search"&&$.y>=qe&&Xi($)?.side===-1?ce="Collect the key":Ie&&ue&&!Kr($)&&(ce=ue.label),Le.hidden=!ce||!!$.reload||!!$.swing,ce&&xt("#actionCue span").textContent!==ce&&(xt("#actionCue span").textContent=ce);let ht=z?.ride?z.ride.up?"Ladder up":"Ladder down":z?"Climb":"Jump";ae!==ht&&(ae=ht,dc("jumpBtn",z?.ride?"ladder":z?"climb":"jump",ht),De("jumpBtn").classList.toggle("available",!!z),De("jumpBtn").classList.toggle("down",z?.ride?.up===!1));let I=z?.ride||$.climb?.ride?"ladder":z||$.climb||!J.notice&&!J.atTruck&&!Xi($)?"climb":"serviceKey",et=xt("#actionCue use");et.getAttribute("href")!=="#"+I&&et.setAttribute("href","#"+I),De("meleeBtn").classList.toggle("striking",$.swing>.15),De("meleeBtn").classList.toggle("contact",$.impact>0),nn("hp",String($.hp)),nn("charge",Xr($.charge)),xt("#health div").style.width=$.hp+"%",xt("#health div").style.background=$.hp<=40?"var(--ember)":"var(--paper)",De("charge").style.color=$.charge<6?"var(--ember)":"var(--paper)",De("damage").style.opacity=String(Math.max($.hurt*1.74,$.hp<=20?.28:0)),De("reticle").style.opacity=String(1-$.aim),De("reticle").style.transform="translate(-50%,-50%) scale("+(1+$.kick*.6+.17*$.moving)+")",De("hitmark").style.opacity=String($.hit*9),De("hitmark").style.color=$.impact>0?"#ffbd75":$.critical?"#ff7034":"white",De("loadingCell").hidden=$.reload===0||!!$.swing||!!$.climb,xt("#loadingCell i").style.width=(1-$.reload/lr)*100+"%",nn("callout",J.delay>0?(J.wave===1?"Survive "+Ec+" waves":"Wave "+Xr(J.wave-1)+" clear")+"  \xB7  "+Math.ceil(J.delay):"");let Re="";J.time<7&&(P.touch?Re=J.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":P.locked?Re=Ie?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Re="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause"),De("help").hidden=!Re,nn("help",Re),k.clearRect(0,0,360,360);for(let Ce of J.mobs)if(Ce.hp>0){let ye=Ce.x-$.x,rt=Ce.z-$.z,xe=Math.hypot(ye,rt),ze=Math.atan2(ye,-rt)-$.yaw;if(Math.cos(ze)>.76&&xe>2)continue;k.save(),k.translate(180,180),k.rotate(ze),k.fillStyle=xe<3?"#ff4917":xe<9?"#ff8242":"#f4e7c8",k.globalAlpha=kt(1.1-xe*.035,.42,.97),k.beginPath(),k.moveTo(0,-169),k.lineTo(-10,-150),k.lineTo(0,-155),k.lineTo(10,-150),k.closePath(),k.shadowColor="black",k.shadowBlur=5,k.fill(),k.restore()}}function Se(J){let $=e.material.uniforms,Ie=e.w/e.h;if(e.street.syncItems(h==="home"?a:o),h==="home"){let X=Ie<1?.216-Ie*.45:-.06;e.view(-.7,1.26,14.6,X+.008*Math.sin(f*.23),Ie<1?.134:.078,0,Ie<1?72:60);for(let z of a.mobs)z.walk=z.id*2+Math.sin(f*1.84+z.id)*.24;t.update(a.mobs,f+1.5),$.flash.value=0,r.update(0),e.draw(f+.43,T.rain)}else{let X=o,z=X.p,ue=T.bob?z.moving*(1-z.aim):0;t.update(X.mobs,X.time);let Le=(Ie<1?77:65)-z.aim*20;e.view(z.x,z.y+z.eye+zt(z.x)+Math.sin(2*z.bob)*.021*ue-(T.bob?z.land*.052:0),z.z,z.yaw,z.pitch,.008*ue*Math.cos(z.bob)+(T.bob?z.impact*.096:0),Le),$.pulse.value.set(z.x+Math.sin(z.yaw),z.y+z.eye+zt(z.x)-.1,z.z-Math.cos(z.yaw)),$.flash.value=z.flash/.075,r.update(J);for(let ce of X.effects)s.play(ce,X),["hit","kill","impact"].includes(ce.kind)&&r.fire(ce,e.camera,z.aim);X.effects.length=0,e.draw(X.time,T.rain),n.draw(e.renderer,X,Ie),c()&&pe()}}function He(J){if(En.stopped()||(requestAnimationFrame(He),document.hidden)||!c()&&!m&&(h!=="home"||p.open||_.open||J-d<1e3/(qi?15:24)))return;let $=kt((J-l)/1e3,0,.12);if(l=J,d=J,m=!1,c()){for(u+=$;u>=cr;)o.tick(P.read(cr)),u-=cr;o.state!=="running"&&(h="end",S())}else h==="home"&&(f+=$);Se($),x++,J-g>700&&(nn("fps",Math.round(x*1e3/(J-g))+" FPS"),x=0,g=J)}if(window.addEventListener("resize",()=>{e.resize(),m=!0}),w(),S(),await Nn("Lighting Mercer Street",92),Se(0),i.isContextLost())throw new Error("Lost graphics context at startup");En.ready(),g=l=performance.now(),requestAnimationFrame(He)}x1().catch(i=>{console.error(i),En.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
