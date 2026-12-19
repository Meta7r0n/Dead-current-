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
"use strict";(()=>{var B0=Object.defineProperty;var k0=(i,e,t)=>e in i?B0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var K=(i,e,t)=>k0(i,typeof e!="symbol"?e+"":e,t);var ze={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},kt={west:10,east:26.9,north:-23.5,south:10.5},$e=i=>i.x>=ze.edge||(i.y??0)<-1.7,Ki=(i,e=0)=>Math.abs(i-ze.top)<=ze.half-e+1e-6,Bu=({x:i,z:e})=>{if(e<=ze.top+ze.half)return ze.landing*Math.max(0,Math.min(1,(i-ze.edge)/(ze.inside-ze.edge)));let t=(e-ze.top-ze.half)/(ze.end-ze.top-2*ze.half);return ze.landing+(-4.6-ze.landing)*Math.min(1,t)},Un=i=>$e(i)?i.x<ze.edge?-4.6:Bu(i):0,ku=i=>$e(i)?i.x>=ze.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,Ol=i=>$e(i)&&i.x<12.18&&Math.abs(i.z-ze.end)<1.32,ar=[0,1].flatMap(i=>Array.from({length:10},(e,t)=>({x:i?24.06:12.84,z:(t<5?-22:-4.5)+(t%5+.5)*2.7,side:i,n:t+1+i*10}))),to=[2,8,14,17].map((i,e)=>({...ar[i-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][e]})),no=[15.79,21.11].flatMap(i=>[-19.3,-11.2,-1.8,6.3].map(e=>({x:i,z:e,w:.71,d:.71,h:4.38,kind:"column"}))),io=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([i,e,t,n,r])=>({x:i,z:e,w:t,d:n,h:r,kind:"crate"})),so=[...no,...io,...to];function gn(i,e,t,n,r=-4.6,s=-.25){return{x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,h:s,bottom:r,kind:"wall"}}var{edge:As,top:Ln,end:Dn,half:mt,inside:Zi,outside:Ji}=ze,Bl=[gn(9.8,10,-23.7,10.7),gn(10,27.1,-23.7,-23.5),gn(10,27.1,10.5,10.7),gn(26.9,27.1,-23.5,Dn-mt),gn(26.9,27.1,Dn+mt,10.5)],kl=[gn(As,Ji+.2,Ln-mt-.2,Ln-mt,-4.6,3.54),gn(As,Zi,Ln+mt,Ln+mt+.2,-4.6,3.54),gn(Zi-.2,Zi,Ln+mt,Dn-mt,-4.6,1.36),gn(Ji,Ji+.2,Ln-mt,Dn+mt,-4.6,1.36),gn(26.9,Zi,Dn-mt-.2,Dn-mt,-4.6,-.25),gn(26.9,Ji+.2,Dn+mt,Dn+mt+.2,-4.6,-.25)],V0=gn(kt.west,kt.west+.36,Dn-1.38,Dn+1.38,-4.6,-4.6+2.68),Cs=[...Bl,...kl,V0];function Vl(i){let{x:e,z:t}=i;return e>=kt.west&&e<=kt.east&&t>=kt.north&&t<=kt.south||e>=As&&e<=Ji&&Ki(t)||e>=Zi&&e<=Ji&&t>=Ln-mt&&t<=Dn+mt||e>=kt.east&&e<=Ji&&Math.abs(t-Dn)<=mt}var Vu=[];function Hl(i,e,t,n,r,s){for(let o=0;o<r;o++){let a={x:i+t*(s?(o+.5)/r:.5),z:e+n*(s?.5:(o+.5)/r)},l=Bu(a);Vu.push({...a,w:s?t/r:t,d:s?n:n/r,h:l,bottom:l-.35})}}Hl(As,Ln-mt,Zi-As,2*mt,66,!0);Hl(Zi,Ln-mt,2*mt,2*mt,1,!0);Hl(Zi,Ln+mt,2*mt,Dn-Ln-2*mt,83,!1);var Hu=[...Cs,...Vu,gn(10,27.48,-23.5,10.5,-.25,0),gn(10,Ji,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Ln-mt],[Ln+mt,10.5]].map(([i,e])=>gn(As,As+.15,i,e,0,3.6))];var lt={west:-27.5,east:27.5,north:-31,south:22},H={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},$t=(H.north+H.south)/2,jt=({x:i,z:e})=>i>=H.start&&i<H.end&&e>H.north&&e<H.south,cr=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],Gu={x:cr[2].x,z:cr[2].z+.55,y:cr[2].h+.03},Le={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},ro=i=>i<-10&&i>-18.5?Le.back:lt.south,Gl=[-1,1].map(i=>({kind:"hoist",x:Le.x+i*Le.post,z:Le.carZ,w:.57,d:.7,h:4.16})),Wl=[{kind:"toolwall",x:Le.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...Gl],oo=[{x:Le.x,z:Le.carZ,w:2.04,d:4.62,bottom:Le.rise+.21,h:Le.rise+.96},{x:Le.x,z:Le.carZ+.17,w:1.84,d:2.51,bottom:Le.rise+.96,h:Le.rise+1.52},...[-1,1].flatMap(i=>[{x:Le.x+i*1.2,z:Le.carZ,w:1.23,d:1.95,bottom:Le.rise-.012,h:Le.rise+.23},...[-1.388,1.471].map(e=>({x:Le.x+i*.98,z:Le.carZ+e,w:.27,d:.75,bottom:Le.rise,h:Le.rise+.77}))])],$i=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],cn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function di({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var Rs=[];function Rt(i,e,t,n,r="brick",s=4.18){Rs.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}Rt(-27.5,-10,-31,-19,"brick",10);Rt(-27.5,-18.5,19,22,"brick",10);Rt(10,27.5,-31,-24,"concrete",9);Rt(10,27.5,18,22,"brick",9);for(let i of $i){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,o=Math.max(i.z-7,n?-19:-24),a=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){Rt(10,18.5,o,H.storeNorth,"shop"),Rt(H.back,18.5,H.storeNorth,e,"rear");for(let[l,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Rt(l,c,H.storeSouth,e,"partition");Rt(10,18.5,t,H.north,"partition"),Rt(10,18.5,H.south,a,"shop"),Rt(H.end,18.5,H.north,H.south,"rear",4.06)}else if(i.id==="auto"){for(let[l,c]of[[r,Le.x-Le.width/2],[Le.x+Le.width/2,s]])Rt(l,c,e-.29,e,"partition"),Rt(l,c,t,t+.29,"partition");for(let[l,c]of[[r,r+.36],[s-.36,s]])Rt(l,c,9.05,e,"shop"),Rt(l,c,t,Le.back,"shop",5);Rt(r,s,Le.back-.3,Le.back,"concrete",5)}else if(i.id==="rialto")Rt(r,s,o,e,"partition"),Rt(r,s,t,a,"partition");else for(let l of[!0,!1]){if(!l&&i.id==="garage")continue;let c=n===l?s-.34:r;Rt(c,c+.34,o,e,l?"shop":"rear"),Rt(c,c+.34,t,a,l?"shop":"rear")}}Rt(-18.5,-10,-5.04,-4.75,"partition");Rt(-18.5,-10,8.75,9.05,"partition");Rt(10,18.5,-10.16,-9.8,"partition");Rt(10,18.5,3.75,4.08,"partition");var Ps={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},ji=[...cr,...Wl,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},Ps,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],Xl=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],Nt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));function ql(i){let e=Ps.x-i.x,t=Ps.z-Ps.d/2-i.z;return!i.climb&&i.y<.75&&t>0&&Math.hypot(e,t)<=2.36&&Math.sin(i.yaw)*e-Math.cos(i.yaw)*(t+.22)>.67*Math.hypot(e,t+.22)&&i.pitch<.69&&i.pitch>-1.33}var ua=class{constructor(e,t){K(this,"media");K(this,"sound");K(this,"mixer");K(this,"analyser");K(this,"bins",new Uint8Array(128));K(this,"serial",0);K(this,"requested",!1);K(this,"active",!1);K(this,"volume",.6);K(this,"level",0);K(this,"failed",!1);this.media=e,this.sound=t,e.onended=()=>{e.ended&&this.stop()},e.onerror=()=>{this.requested&&e.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let e=this.sound.ctx;if(!(!e||!this.sound.master||this.mixer))try{let t=e.createGain(),n=e.createAnalyser();n.fftSize=256,n.minDecibels=-68,n.maxDecibels=-8,n.smoothingTimeConstant=.42,e.createMediaElementSource(this.media).connect(n).connect(t).connect(this.sound.master),this.analyser=n,this.mixer=t}catch{}}mix(e){this.volume=e,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*e,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=e*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(e){e!==this.active&&(this.active=e,this.requested&&(e?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let e=++this.serial,t=this.media;this.sound.start(),(!t.getAttribute("src")||t.error)&&(t.src=t.dataset.track),this.connect(),this.mixer&&(t.muted=!1,t.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{t.play().catch(()=>{e===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let e=(this.bins[0]+this.bins[1]+this.bins[2])/765,t=Math.max(0,Math.min(1,(e-.41)*2.6));return this.level+=(t-this.level)*(t>this.level?.82:.32),this.level}};var De=4.06,Zu=3.28,Qt=7.51,es=10.35,H0=9.14,Qi=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],fr={x:-14.22,z:2,y:De},Sn={x:4.35,z:-1.68};function pi(i){if(i.x>es-.23&&i.x<=H.back&&i.z>=H.stockNorth&&(i.z<=H.north||i.z<=H.south&&i.x>=H.end))return Qi[1];if(-i.x>es-.23&&-i.x<16.12&&Math.abs(i.z-Qi[0].z)<4.14)return Qi[0]}function ao(i,e,t,n,r,s,o){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:o}}var co=[-1,1].map(i=>ao(i*(Qt+es)/2,-4.5,es-Qt,53,De,"awning","Awning")),Jl=[ao(-13.1,2,6,8.2,De,"office",Qi[0].name),ao((10.1+H.back)/2,(H.stockNorth+H.south)/2,H.back-10.1,H.south-H.stockNorth,De,"office",Qi[1].name)],Kl=[{x:(10+H.back)/2,z:(H.stockNorth+H.north)/2,w:H.back-10,d:H.north-H.stockNorth,h:De},{x:(H.end+H.back)/2,z:$t,w:H.back-H.end,d:H.south-H.north,h:De}],Wu=(H.end-H.start)/H.steps,ma=Array.from({length:H.steps},(i,e)=>({x:H.start+(e+.5)*Wu,z:$t,w:Wu,d:H.south-H.north,h:De*(e+1)/H.steps})),lo=i=>Math.max(0,Math.min(De,(i-H.start)*De/(H.end-H.start))),G0=ao((H.start+H.end)/2,$t,H.end-H.start,H.south-H.north,De,"stairs","Pharmacy stairs");function Ju(i){return{...G0,h:lo(i)}}var ho=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>ao(i.side*(Qt+es)/2,i.z,es-Qt,5.88,De+(t+1)*Zu,"escape",i.name+" \xB7 L"+(t+2)))})),Ku=[...co,...Jl,...ho.flatMap(i=>i.floors)],Is=ho.flatMap(i=>{let e=co.find(t=>t.x*i.side>0);return i.floors.map((t,n)=>{let r=n%2===0?-1:1,s=i.side*H0,o=i.z+r*1.86,a=n===0?e:i.floors[n-1],l={x:s,z:o,w:1.26,d:1.34,h:t.h},c=o+r*.55,h=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:o,plane:c,approach:h,low:a,high:t,side:i.side,hole:l}})}),lr=new Map([[Jl[1],Kl]]);for(let i of Is){let{high:e,hole:t}=i,n=e.x-e.w/2,r=e.x+e.w/2,s=e.z-e.d/2,o=e.z+e.d/2,a=t.x-t.w/2,l=t.x+t.w/2,c=t.z-t.d/2,h=t.z+t.d/2,u=(m,x,d,g)=>({x:(m+x)/2,z:(d+g)/2,w:x-m,d:g-d,h:e.h});lr.set(e,[u(n,r,s,c),u(n,r,h,o),u(n,a,c,h),u(l,r,c,h)])}var $u=(i,e,t)=>Math.abs(i.x-e.x)<e.w/2+t-1e-6&&Math.abs(i.z-e.z)<e.d/2+t-1e-6;function hr(i,e,t=i.y){if(jt(i)||t<De-1e-5||Math.abs(i.x)<Qt-e)return;let n;for(let r of Ku)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!lr.has(r)||lr.get(r).some(s=>$u(i,s,e)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function Xu(i){let e=i.x<0?-1:1;return ho.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function ga(i){let e=ku(i);if(e)return e;if(i.x<-10&&i.x>-18.5&&i.y<De&&i.z>9.05){if(i.z<Le.parts)return"East End \xB7 Parts";if(i.z>Le.bay)return"East End \xB7 Lift bay"}if(jt(i))return"Pharmacy stairs";if(i.y<De&&i.x>10&&i.x<=H.back&&i.z>H.storeNorth&&i.z<H.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=De-.001)return pi(i)?.name??hr(i,.32)?.label}function ju(i,e){return{x:i.x,z:i.approach,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function $l(i,e){if(!i.grounded||i.climb||i.y<De-.001)return null;for(let t of Is){let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=(i.z-t.tower.z)*t.dir;if(!(-Math.cos(e)*t.dir<.56||Math.abs(i.x-t.x)>.64||r<.28||r>2.13))return ju(t,n)}return null}var Yl=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function Qu(i){let e=i.climb,{ladder:t}=e.ride,n=e.progress,r=Yl(n/.2),s=Yl((n-.8)/.2);i.x=e.from.x+(t.x-e.from.x)*r,i.z=e.from.z+(t.z-e.from.z)*r+(e.z-t.z)*s;let o=Yl((n-.21)/.58);i.y=e.from.y+(e.surface.h-e.from.y)*o+.045*Math.sin(Math.PI*n)}function ef(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=De||i.y<2.25)return null;let o=Qt-.32-Math.abs(i.x);if(o<-.03||o>n*e*r/s)return null;let a=i.z+Math.max(0,o+.27)*t/(e*r);return a<lt.north+.34||a>lt.south-.34?null:{x:r*(Qt+.52),z:a,surface:co[r===1?1:0]}}var ur=[],jl=[];function Mn(i,e,t,n,r,s=3.75,o=30){ur.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:o,bottom:s})}for(let{side:i,z:e}of Qi){if(Mn(i,10,10.45,-31,e-1.28,3.75,De+2.8),Mn(i,10,10.45,e+1.28,22,3.75,De+2.8),Mn(i,10,18.5,-31,22,De+2.8),i===1){Mn(1,10.38,18.5,-31,H.stockNorth),Mn(1,10.38,18.5,H.south,22),Mn(1,H.back,18.5,H.stockNorth,H.south),Mn(1,10.38,H.end,H.rail,H.north,De,De+1.16),Mn(1,10.38,H.front,H.north,H.south),Mn(1,H.front,H.back,H.stockNorth,H.stockNorth+.76,De,De+2.46);continue}Mn(i,10.38,18.5,-31,e-3.96),Mn(i,10.38,18.5,e+3.96,22),Mn(i,15.87,18.5,e-3.96,e+3.96),Mn(i,14.76,15.9,e-2.31,e+2.31,De,De+1.05);for(let t of[-1,1])Mn(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,De,De+2.53)}for(let i of Ku)for(let e of lr.get(i)??[i])jl.push({...e,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of Is){ur.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let e of[-1,1])ur.push({x:i.x+e*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var da=[...ur,...jl];function tf(i){if(i.climb?.ride)return 32;if(jt(i))return De+2.72;if(i.y<De-.001)return 1/0;if(pi(i))return De+2.72;for(let e of jl)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function nf(i,e,t,n){let r=i.x,s=i.z,o=hr(i,n),a=o?.host.kind==="escape"&&i.y-o.h<.95?o:void 0,l=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,a&&Math.abs(i.x)<Qt+n&&(i.x=Math.sign(r)*(Qt+n)),da.some(l)&&(i.x=r),i.z=Math.max(lt.north+n,Math.min(lt.south-n,i.z+t)),a&&Math.abs(i.z-a.z)>a.d/2-n&&(i.z=a.z+Math.sign(i.z-a.z)*(a.d/2-n)),da.some(l)&&(i.z=s)}function qu(i,e){return{x:i.x,z:i.approach,board:ju(i,e),fromY:e?i.low.h:i.high.h}}function Ql(i,e){let n=e.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function W0(i,e,t){let{x:n,z:r,roof:s}=Ql(e,t),o=i.grounded&&t.find(a=>i.x*e.x>0&&Math.abs(a.h-i.y)<.02&&$u(i,a,.27));if(o){let a=Math.sign(o.x);return{x:o.x+a*.51,z:o.z,fromY:o.h,board:{x:a*(Qt+.52),z:o.z,surface:co[a>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function X0(i,e){let t=pi(i),n=pi(e),r=t??n;if(!r||t===n)return e;let s=!!t,o=r.side;return Math.abs(i.z-r.z)>.58?{x:o*(s?11.48:8.85),z:r.z}:{x:o*(s?8.85:11.48),z:r.z}}var sf={x:H.start+1,z:$t},Zl={x:(H.end+H.back)/2,z:$t},pa={x:Zl.x,z:11.7},Yu=i=>i.x>=H.end&&i.z>H.rail-.42,eh=i=>pi(i)===Qi[1]||jt(i)?sf:null;function q0(i,e){return Yu(i)&&e.x<H.end+.34||Yu(e)&&i.x<H.end+.34?pa:e}function fa(i,e){let t=X0(i,e);if(pi(i)===Qi[1])return q0(i,t);if(pi(i))return t;let n=Math.sign(i.x)*8.03;return Math.abs(t.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:t.z}:t}function rf(i,e,t){let n=e.climb??e,r=e.climb?.surface.h??e.y,s=r>=De-.001?hr({x:n.x,z:n.z,y:r},.32):void 0,o=i.y>=De-.001?hr(i,.27):void 0,a=jt(n);if(jt(i))return a?n:s&&s.x>0?Zl:{x:9.42,z:$t};if(!o)return s?eh(n)??W0(i,n,t):null;if(o===Jl[1]&&(!s||s.x<0))return i.x<H.end+.34&&i.z<H.rail?pa:i.z<H.north+.46?Zl:a?n:sf;if(o===co[1]&&a)return fa(i,pa);let l=Xu(i),c=Math.round((o.h-De)/Zu),h=s&&s.x*i.x>0,u=h&&s.host.kind==="escape"?Xu(s):null;if(c>0&&(!h||u!==l||s.h<o.h))return qu(Is.find(m=>m.tower===l&&m.index===c),!1);if(!h)return fa(i,{x:Math.sign(i.x)*6.26,z:5.35});if(u&&s.h>o.h){let m=qu(Is.find(x=>x.tower===u&&x.index===c+1),!0);return c?m:fa(i,m)}return c?n:fa(i,n)}var ei=window.dcStartup,uo=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",th=new URLSearchParams(location.search).get("low")==="1",Ls=uo||th;async function mi(i,e){if(ei.stopped())throw new Error("Startup interrupted");if(ei.status(i,e),await new Promise(t=>setTimeout(t,20)),ei.stopped())throw new Error("Startup interrupted")}var Vt=(i,e,t)=>Math.max(e,Math.min(t,i)),ns=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.9,z:-13.81,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],is=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],gi=[...ns,...is.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...Rs.map(i=>({...i,kind:"wall"})),...ji];function ln(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var Y0={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},ts=gi.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function o(a,l,c,h){return{host:i,x:e,z:t+(a+l)*.5,w:n,d:l-a,h:c,label:h}}return s==="car"?[o(-r/2,-.87,.925,"Hood"),o(-.87,1.14,1.51,"Car roof"),o(1.14,r/2,.978,"Trunk")]:s==="truck"?[o(-r/2,-.89,2.63,"Van roof"),o(-.89,1.23,2.31,"Cab roof"),o(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:Y0[s]??""}]}),Ds=[...[...Cs,...no,...io].map(i=>({...i,host:i,h:i.kind==="wall"?i.h:-4.6+i.h,label:i.kind==="crate"?"Crate":""})),...to.flatMap(i=>{let e=i.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([t,n,r,s])=>({host:i,x:i.x+e*Number(t),z:i.z,w:Number(n),d:i.d,h:-4.6+Number(r),label:String(s)}))})],Z0=ts.filter(i=>i.label),Nn=1e-6;function fo(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,o=(n.x+n.w/2+r-i.x)*e,a=(n.z-n.d/2-r-i.z)*t,l=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,o),Math.min(a,l));return c<=Math.min(Math.max(s,o),Math.max(a,l))?c:1/0}function Fn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if($e(i)||$e(e)){if($e(i)!==$e(e)){let o=$e(i)?e:i,a=$e(i)?i:e;return o.x>=26.85&&a.x>=ze.edge&&Ki(i.z,t)&&Ki(e.z,t)}for(let o of Ds)if(!(o.label&&n<0&&o.h<=n)&&fo(i,r,s,o,t)<=1)return!1;return!0}if(n>=De){for(let o of ur)if(o.bottom<=n+1.42&&o.h>n&&fo(i,r,s,o,t)<=1)return!1;return!0}for(let o of n>0?ts:gi)if(o.h>n&&fo(i,r,s,o,t)<=1)return!1;return!0}function po(i,e,t=1/0){if($e(i)){let r;for(let s of Ds)s.label&&s.h<=t+Nn&&s.h>(r?.h??-4.6)&&ln(i.x,i.z,e-Nn,s)&&(r=s);return r}if(jt(i))return Ju(i.x);if(t>=De&&Number.isFinite(t)){let r=hr({...i,y:t},e);if(r)return r}let n;for(let r of Z0)r.h<=t+Nn&&r.h>(n?.h??0)&&ln(i.x,i.z,e-Nn,r)&&(n=r);return n}function dr(i,e){return!i.label||i.h>e+Nn}function mo(i,e,t,n){if($e(i)){let s=Un(i);if(i.x+=e,i.x<ze.edge&&Ki(i.z,n)&&i.y>-1.7&&s>-1.7){(i.grounded||i.y<0)&&(i.y=0),of(i,0,t,n);return}for(let a of Ds)dr(a,i.y)&&ln(i.x,i.z,n-Nn,a)&&(i.x=a.x+Math.sign(i.x-a.x)*(a.w/2+n));i.z+=t;for(let a of Ds)dr(a,i.y)&&ln(i.x,i.z,n-Nn,a)&&(i.z=a.z+Math.sign(i.z-a.z)*(a.d/2+n));let o=Un(i);(i.grounded&&i.y<=s+Nn||i.y<o)&&(i.y=o,i.vy=0,i.grounded=!0);return}let r=jt(i);if(r?(i.x+=e,i.z=Vt(i.z+t,H.north+n,H.south-n)):i.y>=De?nf(i,e,t,n):of(i,e,t,n),r||jt(i)){let s=lo(i.x);(i.grounded||i.y<=s)&&(i.y=s,i.vy=0,i.grounded=!0)}}function of(i,e,t,n){let{north:r,east:s,west:o}=lt,a=i.x,l=i.z,c=()=>i.y>.36&&i.z>=Le.bay&&i.x<-10&&oo.some(u=>i.y+1.6>u.bottom&&ln(i.x,i.z,n,u)),h=Ki(i.z,n);i.x=Vt(i.x+e,o+n,h?s+.25:s-n),c()&&(i.x=a),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>Qt-n&&(i.x=Math.sign(i.x)*(Qt-n));for(let u of ts)dr(u,i.y)&&ln(i.x,i.z,n-Nn,u)&&(i.x=u.x+(i.x>u.x?1:-1)*(u.w/2+n));if(i.x>s-n){i.z=Vt(i.z+t,ze.top-ze.half+n,ze.top+ze.half-n),i.x>=s&&i.grounded&&(i.y=Un(i));return}i.z=Vt(i.z+t,r+n,ro(i.x)-n),c()&&(i.z=l);for(let u of ts)dr(u,i.y)&&ln(i.x,i.z,n-Nn,u)&&(i.z=u.z+(i.z>u.z?1:-1)*(u.d/2+n))}function go(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=De||jt(i))return null;let o=$e(i)?Ds:ts,a=$e(i)?null:ef(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let l=Math.hypot(e,t);if(l<.001)return null;e/=l,t/=l;let c=1/(e||1e-9),h=1/(t||1e-9),u,m=r;for(let f of o){if(!dr(f,i.y))continue;let _=fo(i,c,h,f,n-Nn);_<m&&(u=f,m=_)}if(!u?.label||u.h-i.y>s+Nn)return null;let x=u,d=(f,_,y)=>f+Vt(y-f,-Math.max(0,_/2-n-.055),Math.max(0,_/2-n-.055)),g=d(x.x,x.w,i.x+e*(m+n+.39)),p=d(x.z,x.d,i.z+t*(m+n+.39));if((g-i.x)*e+(p-i.z)*t<.48*Math.hypot(g-i.x,p-i.z)||g<lt.west+n||g>lt.east-n||p<lt.north+n||p>lt.south-n)return null;for(let f of o)if(!(f===x||!dr(f,i.y))&&fo(i,1/(g-i.x||1e-9),1/(p-i.z||1e-9),f,n-Nn)<=1)return null;return{x:g,z:p,surface:x}}function _a(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var xa=i=>{let e=Vt(i,0,1);return e*e*(3-2*e)};function nh(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.leap){let r=xa(n);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*xa(n/.79)+.34*Math.sin(n*Math.PI)}else if(t.ride)Qu(i);else{let r=xa((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*xa(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function af(i){if($e(i))return Math.min(2.81,Un(i)+3.59);let e=tf(i);if(e!==1/0)return e+Nt(i.x);if(i.x>9.5&&i.x<10.58&&(i.z>=H.storeNorth&&i.z<=H.storeSouth||i.z>=H.north&&i.z<=H.south))return 2.6;let t=di(i);if(t===4&&i.z>Le.bay){let n=3.15;for(let r of oo)ln(i.x,i.z,.325,r)&&(n=Math.min(n,r.bottom+Nt(i.x)-.065));return n}return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function cf(i,e){return Math.max(.89,Math.min(e,af(i)-Nt(i.x)-i.y))}function ya(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=po(i,t,n)?.h??Un(i),o=Math.max(s,af(i)-1.58);i.y>o&&i.vy>0&&(i.y=Math.max(n,o),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var vo=1/90,lf=24,bo=1.35,oh=3;function sn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var xo=.51,_o=.153,df=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function va(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&di(i)===6?.16:0))}var ba=(lt.east-lt.west)*2-1,pf=(Le.back-lt.north)*2-1,xr=ba*pf,ah=52,mf=69,pr=xr+ah*mf,Sa={x:lt.west+.5,z:lt.north+.5,w:ba,h:pf,start:0},yo={x:10,z:-23.5,w:ah,h:mf,start:xr},ss=Array.from({length:pr},(i,e)=>{let{x:t,z:n,w:r,start:s}=e<xr?Sa:yo;return{x:t+(e-s)%r*.5,z:n+Math.floor((e-s)/r)*.5,y:s?-4.6:0}}),gf=[...so,...Cs],mr=ss.map((i,e)=>e<xr?i.z<ro(i.x)&&!gi.some(t=>ln(i.x,i.z,.31,t)):Vl(i)&&!gf.some(t=>ln(i.x,i.z,.31,t))),sh=new Int16Array(pr*4).fill(-1);function Ma(i,e){for(let t=i*4;t<i*4+4;t++)if(sh[t]===-1){sh[t]=e;return}throw new Error("Extra navigation edge")}for(let i=0;i<pr;i++)if(mr[i]){let{start:e,w:t}=i<xr?Sa:yo;for(let n of[i-1,i-t])n<e||!mr[n]||Math.abs(ss[n].x-ss[i].x)>.5||Fn(ss[i],ss[n],.27)&&(Ma(i,n),Ma(n,i))}for(let i=-17;i<=-15.5;i+=.5){let e=(i-Sa.z)*2*ba+ba-1,t=xr+(i-yo.z)*2*ah+(ze.edge-yo.x)*2;mr[e]&&mr[t]&&Ki(i,.31)&&(Ma(e,t),Ma(t,e))}function ih(i){let e=$e(i),t=e?yo:Sa,n=Vt(Math.round((i.x-t.x)*2),0,t.w-1),r=Vt(Math.round((i.z-t.z)*2),0,t.h-1),s=t.start+n+r*t.w;if(mr[s])return s;let o=(e?so:gi).some(c=>ln(i.x,i.z,0,c)),a=1/0,l=-1;for(let c=Math.max(0,r-5);c<=Math.min(t.h-1,r+5);c++)for(let h=Math.max(0,n-5);h<=Math.min(t.w-1,n+5);h++){let u=t.start+c*t.w+h;if(!mr[u])continue;let m=ss[u],x=(i.x-m.x)**2+(i.z-m.z)**2;if(x<a){let d=x+(o||Fn(i,m,0)?0:12);d<a&&(a=d,l=u)}}if(l<0)throw new Error("Position outside walkable map");return l}var rh=class{constructor(){K(this,"next",new Int16Array(pr));K(this,"queue",new Int16Array(pr));K(this,"cost",new Int16Array(pr));K(this,"from",-1);K(this,"lastLower",!1);K(this,"lastX",1/0);K(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z&&this.lastLower===$e(e))return;this.lastLower=$e(e),this.lastX=e.x,this.lastZ=e.z;let t=ih(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let o=s*4;o<s*4+4;o++){let a=sh[o];if(a===-1)break;this.next[a]===-1&&(this.next[a]=s,this.cost[a]=this.cost[s]+1,this.queue[n++]=a)}}}distance(e,t){return this.update(t),this.cost[ih(e)]*.5}target(e,t){if(Fn(e,t,.27))return t;this.update(t);let n=ih(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!Fn(e,ss[s],.26999))break;n=s}return ss[n]}};function hf(i,e,t,n,r,s){let o=(s.x-s.w/2-i.x)/(t||1e-9),a=(s.x+s.w/2-i.x)/(t||1e-9),l=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),h=((s.bottom===void 0?0:s.bottom+Nt(s.x))-e)/(n||1e-9),u=(s.h+Nt(s.x)-e)/(n||1e-9),m=Math.max(.01,Math.min(o,a),Math.min(l,c),Math.min(h,u));return m<=Math.min(Math.max(o,a),Math.max(l,c),Math.max(h,u))?m:1/0}var uf=ts.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),ff=[...ts,...da,...oo,...ma,...Hu,...Ds.filter(i=>i.host.kind!=="wall").map(i=>({...i,bottom:-4.6}))],J0=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(i=>({...i,y:-4.6})),gr=class{constructor(e=!1){K(this,"task","search");K(this,"notice",0);K(this,"holdRail",0);K(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:lf,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});K(this,"mobs",[]);K(this,"flow",new rh);K(this,"rand",sn(606));K(this,"time",0);K(this,"kills",0);K(this,"wave",1);K(this,"pending",5);K(this,"delay",2.8);K(this,"spawnIn",0);K(this,"serial",0);K(this,"stepAt",2);K(this,"endless",!1);K(this,"mode","survival");K(this,"state","running");K(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:lf}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let e=this.p;return e.y<.7&&e.z<Sn.z&&Math.abs(e.x-Sn.x)<1.54&&Sn.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-fr.y)<.08&&Math.hypot(t.x-fr.x,t.z-fr.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:Sn.x-1.16,z:Sn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t,n=0){let r={x:e,z:t,y:n,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(r),r}spawn(){let e=this.p,n=($e(e)?[...Xl,...J0]:Xl).filter(u=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(u.x)<10).filter(u=>Math.hypot(u.x-e.x,u.z-e.z)>10&&!this.mobs.some(m=>Math.hypot(m.x-u.x,m.z-u.z)<.8));if(!n.length)return!1;let r=e.y>=De||e.climb?.ride?eh(e)??Ql(e,uf):e,s=n.map(u=>({o:u,d:this.flow.distance(u,r)})).filter(u=>u.d>0).sort((u,m)=>u.d-m.d);if(!s.length)return!1;let o=s.filter(u=>u.d<Math.max(33,s[0].d+9)).map(u=>u.o),a=o.filter(u=>(u.x-e.x)*Math.sin(e.yaw)-(u.z-e.z)*Math.cos(e.yaw)>6),l=a.length&&(this.serial<3||this.rand()<.56)?a:o,c=l[Math.floor(this.rand()*l.length)],h=this.add(c.x,c.z,c.y);return this.effect("growl",h),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=De||jt(e)||e.climb?.ride){this.spawn();return}if($e(e)){for(let t of[9,6,4,2]){let n={x:e.x+t*Math.sin(e.yaw),z:e.z-t*Math.cos(e.yaw),y:-4.6};if(Vl(n)&&Fn(e,n,.32)&&!gf.some(r=>ln(n.x,n.z,.32,r))&&!this.mobs.some(r=>Math.hypot(n.x-r.x,n.z-r.z)<.72)){this.add(n.x,n.z,Un(n));return}}this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(!jt({x:n,z:r})&&Math.abs(n)<lt.east-.4&&r>-30.5&&r<ro(n)-.4&&Fn(e,{x:n,z:r},.37,e.y)&&!gi.some(s=>ln(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!cn[e])return!1;this.holdRail=0,this.notice=0;let{x:t,z:n,yaw:r}=cn[e].arrival??cn[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:cn[e].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+Nt(e.x),o=60,a,l=!1;for(let h of ff)o=Math.min(o,hf(e,s,t,r,n,h));for(let h of this.mobs)if(h.hp>0){let u=va(h);for(let[m,x,d]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let g=x*h.scale/(d*u),p=h.x-e.x,f=(m*u+h.y+Nt(h.x)-s)*g,_=h.z-e.z,y=t*t+r*r*g*g+n*n,v=p*t+f*r*g+_*n,b=v*v-y*(p*p+f*f+_*_-(x*h.scale)**2);if(b<0)continue;let S=(v-Math.sqrt(b))/y;S>0&&S<o&&(o=S,a=h,l=m>1.4)}}let c={x:e.x+t*o,z:e.z+n*o};a?(a.hp-=l?100:34,a.pain=.15,e.hit=.16,e.critical=l,a.hp<=0?(this.kills++,this.effect("kill",c,s+r*o)):this.effect("hit",c,s+r*o)):this.effect("impact",c,s+r*o)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=$l(e,e.yaw);return t||(e.pitch>.79?null:go(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>Un(e)+.01?po(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,_a(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,o=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),a=Math.cos(n.yaw),l=Math.sin(n.yaw),c=(e.side*a+e.forward*l)*o,h=(e.side*l-e.forward*a)*o;this.holdRail&&(e.forward<.2||-a*this.holdRail<.56||Math.abs(e.side)>.35?this.holdRail=0:(c=0,h=0));let u=Math.hypot(c,h)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let m=$l(n,n.yaw);m?.ride&&Math.abs(n.x-m.ride.ladder.x)<.42&&(n.z-m.ride.ladder.tower.z)*m.ride.ladder.dir>.79&&this.beginClimb(m)}if(e.jump&&n.grounded&&r&&!n.climb){let m=e.forward>=-.1?this.climbTarget():null;m&&(m.ride||!u||m.surface.h-n.y>1.02||["car","truck"].includes(m.surface.host.kind))?this.beginClimb(m):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let m=go(n,c,h,.32,n.altitude>=2.25?.64:.27);m&&m.surface.h-n.altitude>1.02&&m.surface.h-n.altitude<=(m.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(m)}else if(n.grounded&&n.y>Un(n)+.5){let m=this.standing();if(m?.host.kind==="car"||m?.host.kind==="truck"){let x=go(n,c,h,.32,.06,.7);x&&x.surface.host===m.host&&this.beginClimb(x)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let m=n.climb,x=Math.floor(m.progress*6);nh(n,t)?(this.holdRail=m.ride&&e.forward>.2?m.ride.ladder.dir:0,n.land=.72,this.effect("land")):m.ride&&Math.floor(m.progress*6)!==x&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let m=n.vy,x=n.x,d=n.z;ya(n,t,.32),n.grounded&&(n.grab=0,m<-3.1&&(n.land=Math.min(1,-m*.12),this.effect("land"))),mo(n,c,h,.32);let g=Math.hypot(n.x-x,n.z-d);n.bob+=g*3.5,n.moving+=((n.grounded?Math.min(1,g/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=cf(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let l of this.mobs){if(l.hp<=0)continue;let c=l.x-e.x,h=l.z-e.z,u=Math.hypot(c,h),m=l.y+Nt(l.x)-e.y-Nt(e.x),x=(t*c-n*h)/Math.max(.001,u);if(u>1.83||x<.59||Math.abs(m)>1.65||Math.hypot(u,m*.72)>1.94)continue;let d=m+1.32*va(l)-e.eye;if(Math.abs(Math.atan2(d,u)-e.pitch)>1.16)continue;let g=u+(.98-x)*.86;if(g>=r)continue;let p=e.y+Nt(e.x)+e.eye;ff.some(f=>hf(e,p,c,d,h,f)<.98)||(s=l,r=g)}if(!s)return;let o=s;o.hp-=50,o.wind=0,o.bite=Math.max(.67,o.bite),o.pain=.15,o.stagger=.35;let a=Math.max(.01,Math.hypot(o.x-e.x,o.z-e.z));o.shoveX=(o.x-e.x)/a*3.95,o.shoveZ=(o.z-e.z)/a*3.95,e.hit=.175,e.impact=.13,e.critical=!1,o.hp<=0&&this.kills++,this.effect(o.hp<=0?"finish":"strike",o,o.y+Nt(o.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=xo,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>xo-_o&&n.swing<=xo-_o&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=bo,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=vo){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>Un(n)+.15?po(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let p=s.climb;s.y<p.surface.h&&(s.x=p.from.x,s.z=p.from.z),s.climb=null}s.grounded||ya(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&nh(s,t)&&(s.bite=.34);continue}if((s.y!==0||$e(s))&&ya(s,t,.27),s.stagger>0){mo(s,s.shoveX*t,s.shoveZ*t,.27);let p=Math.exp(-9*t);s.shoveX*=p,s.shoveZ*=p;continue}let o=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(n.y,s.y),l=Math.abs(s.y-n.y)<1.09,c=jt(n)||jt(s)||n.y>=De||s.y>=De||n.climb?.ride?rf(s,n,uf):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-c.fromY)<.08){let p=c.board;s.yaw=p.ride?p.ride.ladder.dir>0?0:Math.PI:Math.atan2(p.x-s.x,p.z-s.z),_a(s,p,p.ride?1.95:p.leap?1.09:1.38),this.effect("scramble",s);continue}let h=!c&&r&&s.y>Un(s)&&po(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(h||r.h>s.y+.03)&&$e(s)===$e(n)&&ln(s.x,s.z,.95,r.host)){let p=go(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(p&&p.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),_a(s,p,.58+.34*(p.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?jt(s)||s.y>=De||s.y>0&&Fn(s,c,.26999,s.y)?c:this.flow.target(s,c):h||s.y>Un(s)&&Fn(s,n,.26999,s.y)?n:this.flow.target(s,n),m=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(m-s.yaw),Math.cos(m-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&o<1.6&&n.inv===0&&l&&Fn(s,n,0,a)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else o<1.28&&s.bite<=0&&l&&Fn(s,n,0,a)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let x=(s.pain>0?.18:s.wind?.35:1)*s.pace,d=0,g=0;(o>1.06||u!==n)&&(d=x*Math.sin(m),g=x*Math.cos(m),s.walk+=x*t*4.3);for(let p of this.mobs)if(p.hp>0&&p!==s&&Math.abs(p.y-s.y)<.8&&!c?.board){let f=s.x-p.x,_=s.z-p.z,y=Math.hypot(f,_);y<.75&&y>0&&(d+=f/y*(.75-y)*4,g+=_/y*(.75-y)*4)}if(mo(s,d*t,g*t,.27),o<.73&&l&&Fn(s,n,0,a)){let p=Math.atan2(n.x-s.x,n.z-s.z);mo(s,-Math.sin(p)*(.73-o),-Math.cos(p)*(.73-o),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===oh&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var K0=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function xf(i,e,t,n,r="search"){let s=i.getContext("2d"),o=lt.east-lt.west,a=Le.back-lt.north,l=lt.south-lt.north;i.width=(o+4)*20,i.height=(a+4)*20,s.setTransform(20,0,0,20,i.width/2,(-lt.north+2)*20);function c(x,d,g,p,f,_){s.fillStyle=f,s.fillRect(x-g/2,d-p/2,g,p),_&&(s.lineWidth=.09,s.strokeStyle=_,s.strokeRect(x-g/2,d-p/2,g,p))}function h(x,d,g,p){s.beginPath(),s.arc(x,d,g,0,2*Math.PI),s.fillStyle=p,s.fill()}let u=$e(e),m=[];if(u){let x=i.height/40,d=22.5;s.setTransform(x,0,0,x,i.width/2-d*x,i.height/2-ze.end*x),c((kt.east+kt.west)/2,ze.end,kt.east-kt.west,kt.south-kt.north,"#2c3e46");for(let{x:g,z:p}of ar)c(g,p,5.1,2.66,p<ze.end?"#234f61":"#624132","#b6bab0");c(31.625,ze.top,8.25,2.75,"#556769"),c(34.375,-11.31,2.75,9.63,"#556769"),c(31.325,ze.end,8.85,2.75,"#556769");for(let g of Cs)c(g.x,g.z,g.w,g.d,"#c6cfc8");for(let g of so)c(g.x,g.z,g.w,g.d,g.kind==="crate"?"#926b40":g.kind==="car"?"#18272c":"#d4aa49","#c3b08d");s.font="bold 1.25px sans-serif",s.textBaseline="middle",s.textAlign="center",s.fillStyle="#c6dddf",s.fillText("P2",6.81,-21.67),s.fillText("N \u2191",6.81,-19.64),s.fillText("P1",29.3,-19.2),s.fillText("\u2190",29.5,ze.top),s.fillText("\u2191",34.37,-11.33),s.fillText("\u2192",30.31,ze.end),s.fillStyle="#ff8764",c(10,ze.end,.56,2.67,"#f35938"),s.fillText("LOCKED",6.36,ze.end),i.onclick=n?g=>{let p=i.getBoundingClientRect(),f=d+((g.clientX-p.x)/p.width-.5)*i.width/x,_=ze.end+((g.clientY-p.y)/p.height-.5)*40;Math.hypot(f-29.3,_+18)<2.4&&n(6)}:null}else{c(0,-4.5,o,l,"#34444a","#9eaeac"),c(0,-4.5,12.8,l,"#253136");for(let d=-29;d<22;d+=4)c(0,d,.126,1.93,"#869596");for(let d=-25;d<=25;d+=5)c(d,-4.5,.043,l,"#a0bec123");for(let d=-30;d<=20;d+=5)c(0,d,o,.043,"#a0bec123");for(let d of $i){let{side:g,z:p,size:f}=d,_=di({x:g*14.25,z:p});c(g*14.25,p,8.5,["hotel","garage","diner"].includes(d.id)?13.83:f,cn[_].color+(_===t?"71":"2c"));for(let y of d.id==="garage"?[10]:[10,18.5])c(y*g,p,.32,f,cn[_].color)}c(Le.x,17.5,8.5,17,"#364349");for(let[d,g]of[[9.05,Le.parts],[Le.bay,Le.back]])c(Le.x,(d+g)/2,8.5,g-d,cn[4].color+(t===4?"66":"2b"));c(Le.x,Le.carZ,2.15,4.6,"#925f3e","#efac65"),c(Le.x,Le.carZ,1.88,2.25,"#2a3c47");let x=cn[8].color;for(let[d,g]of[[H.storeNorth,H.storeSouth],[H.north,H.south]])c(14.25,(d+g)/2,8.5,g-d,x+(t===8?"66":"2c")),c(10,(d+g)/2,.32,g-d,x);for(let d=0;d<8;d++)c(H.start+d*(H.end-H.start)/8,$t,.2,2.82,"#adcbbe");for(let d of Rs)c(d.x,d.z,d.w,d.d,"#121c21","#627075");for(let d of[...ns,...ji])c(d.x,d.z,d.w,d.d,"#152125","#8a9390");for(let[d,g]of is)h(d,g,.247,"#a6a28f");if(c(Sn.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",Sn.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif",c(27.12,ze.top,.64,2.75,"#ffd386"),m=K0.map(([d,g],p)=>{let f=cn[p].color;return Math.hypot(d-e.x,g-e.z)<3.09&&(p===0||p===3||p===7?g+=e.z>g?-4:4:d+=e.x>=d?-2.64:2.64),p===t&&h(d,g,2.02,"#fff9e3"),h(d,g,1.82,"#0a1015"),h(d,g,1.58,f),s.fillStyle="#11171a",s.fillText(String(p+1),d,g+.073),{x:d,z:g}}),r==="carrying"){let d=Sn.x,g=Sn.z-1.55;h(d,g,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(d-.49,g-.45,.47,0,Math.PI*2),s.moveTo(d-.16,g-.12),s.lineTo(d+.71,g+.75),s.lineTo(d+.98,g+.49),s.stroke()}}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),u&&s.scale(.62,.62),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),u||(i.onclick=n?x=>{let d=i.getBoundingClientRect(),g=(x.clientX-d.left)/d.width*(o+4)-o/2-2,p=(x.clientY-d.top)/d.height*(a+4)+lt.north-2,f=m.findIndex(_=>Math.hypot(_.x-g,_.z-p)<2.51);f!==-1&&n(f)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Bf=0,zh=1,kf=2;var Oh=1,Vf=2,yi=3,Fi=0,rn=1,vi=2,Bi=0,zi=1,Ys=2,Bh=3,kh=4,Hf=5,ps=100,Gf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,Jf=202,Kf=203,Xa=204,qa=205,$f=206,jf=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,vc=0,bc=1,Mc=2,Bs=3,Sc=4,wc=5,Tc=6,Ec=7,Vh=0,od=1,ad=2,ki=0,cd=1,ld=2,hd=3,ud=4,fd=5,dd=6,pd=7;var Hh=300,Zs=301,Js=302,Ac=303,Cc=304,qo=306,Ir=1e3,fs=1001,Ya=1002,wn=1003,md=1004;var Yo=1005;var kn=1006,Rc=1007;var bi=1008;var Mi=1009,Gh=1010,Wh=1011,Or=1012,Pc=1013,Ms=1014,Si=1015,Br=1016,Ic=1017,Lc=1018,kr=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,Jn=1023,Lr=1026,Vr=1027,Jh=1028,Dc=1029,Kh=1030,Uc=1031;var Nc=1033,Zo=33776,Jo=33777,Ko=33778,$o=33779,Fc=35840,zc=35841,Oc=35842,Bc=35843,kc=36196,Vc=37492,Hc=37496,Gc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,Jc=37814,Kc=37815,$c=37816,jc=37817,Qc=37818,el=37819,tl=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,cl=36285,ll=36286;var Ao=2300,Za=2301,Wa=2302,Lh=2400,Dh=2401,Uh=2402;var gd=3200,xd=3201;var _d=0,yd=1,Vi="",Bn="srgb",ks="srgb-linear",Co="linear",ot="srgb";var Os=7680;var Nh=519,vd=512,bd=513,Md=514,$h=515,Sd=516,wd=517,Td=518,Ed=519,Ja=35044,jh=35048;var Qh="300 es",ri=2e3,Ro=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ch=Math.PI/180,Ka=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function $0(i,e){return(i%e+e)%e}function lh(i,e,t){return(1-t)*i+t*e}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],m=s[o+0],x=s[o+1],d=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=x,e[t+2]=d,e[t+3]=g;return}if(u!==g||l!==m||c!==x||h!==d){let p=1-a,f=l*m+c*x+h*d+u*g,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,f*_);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*p+m*v,c=c*p+x*v,h=h*p+d*v,u=u*p+g*v,p===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],m=s[o+1],x=s[o+2],d=s[o+3];return e[t]=a*d+h*u+l*x-c*m,e[t+1]=l*d+h*m+c*u-a*x,e[t+2]=c*d+h*x+a*m-l*u,e[t+3]=h*d-a*u-l*m-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),m=l(n/2),x=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=m*h*u+c*x*d,this._y=c*x*u-m*h*d,this._z=c*h*d+m*x*u,this._w=c*h*u-m*x*d;break;case"YXZ":this._x=m*h*u+c*x*d,this._y=c*x*u-m*h*d,this._z=c*h*d-m*x*u,this._w=c*h*u+m*x*d;break;case"ZXY":this._x=m*h*u-c*x*d,this._y=c*x*u+m*h*d,this._z=c*h*d+m*x*u,this._w=c*h*u-m*x*d;break;case"ZYX":this._x=m*h*u-c*x*d,this._y=c*x*u+m*h*d,this._z=c*h*d-m*x*u,this._w=c*h*u+m*x*d;break;case"YZX":this._x=m*h*u+c*x*d,this._y=c*x*u+m*h*d,this._z=c*h*d-m*x*u,this._w=c*h*u-m*x*d;break;case"XZY":this._x=m*h*u-c*x*d,this._y=c*x*u-m*h*d,this._z=c*h*d+m*x*u,this._w=c*h*u+m*x*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=n+a+u;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(h-l)*x,this._y=(s-c)*x,this._z=(o-r)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-l)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+c)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(s-c)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-r)/x,this._x=(s+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let x=1-t;return this._w=x*o+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=r*u+this._y*m,this._z=s*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new F,_f=new oi,He=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],x=n[5],d=n[8],g=r[0],p=r[3],f=r[6],_=r[1],y=r[4],v=r[7],b=r[2],S=r[5],M=r[8];return s[0]=o*g+a*_+l*b,s[3]=o*p+a*y+l*S,s[6]=o*f+a*v+l*M,s[1]=c*g+h*_+u*b,s[4]=c*p+h*y+u*S,s[7]=c*f+h*v+u*M,s[2]=m*g+x*_+d*b,s[5]=m*p+x*y+d*S,s[8]=m*f+x*v+d*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,m=a*l-h*s,x=c*s-o*l,d=t*u+n*m+r*x;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(a*n-r*o)*g,e[3]=m*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=x*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uh.makeScale(e,t)),this}rotate(e){return this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new He;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Po("canvas");return i.style.display="block",i}var yf={};function Dr(i){i in yf||(yf[i]=!0,console.warn(i))}function Cd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var vf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j0(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ot&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?Co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:vf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}var je=j0();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Po("canvas")),_r.width=e.width,_r.height=e.height;let r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fh(r[o].image)):s.push(fh(r[o]))}else s=fh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,dh=new F,_n=class i extends Oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fs,r=fs,s=kn,o=bi,a=Jn,l=Mi,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ds(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Hh;_n.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],x=l[5],d=l[9],g=l[2],p=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(d+p)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(x+1)/2,b=(f+1)/2,S=(h+m)/4,M=(u+g)/4,C=(d+p)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=S/n,s=M/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=C/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=M/s,r=C/s),this.set(n,r,s,t),this}let _=Math.sqrt((p-d)*(p-d)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(p-d)/_,this.y=(u-g)/_,this.z=(m-h)/_,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new _n(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(s,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Ta.subVectors(this.max,Mo),yr.subVectors(e.a,Mo),vr.subVectors(e.b,Mo),br.subVectors(e.c,Mo),rs.subVectors(vr,yr),os.subVectors(br,vr),Us.subVectors(yr,br);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Us.z,Us.y,rs.z,0,-rs.x,os.z,0,-os.x,Us.z,0,-Us.x,-rs.y,rs.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return!ph(t,yr,vr,br,Ta)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,yr,vr,br,Ta))?!1:(Ea.crossVectors(rs,os),t=[Ea.x,Ea.y,Ea.z],ph(t,yr,vr,br,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],ni=new F,wa=new ms,yr=new F,vr=new F,br=new F,rs=new F,os=new F,Us=new F,Mo=new F,Ta=new F,Ea=new F,Ns=new F;function ph(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ns.fromArray(i,s);let a=r.x*Math.abs(Ns.x)+r.y*Math.abs(Ns.y)+r.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tp=new ms,So=new F,mh=new F,Vs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(So,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(mh)),this.expandByPoint(So.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new F,gh=new F,Aa=new F,as=new F,xh=new F,Ca=new F,_h=new F,Lo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gh.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),as.copy(this.origin).sub(gh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=as.dot(this.direction),l=-as.dot(Aa),c=as.lengthSq(),h=Math.abs(1-o*o),u,m,x,d;if(h>0)if(u=o*l-a,m=o*a-l,d=s*h,u>=0)if(m>=-d)if(m<=d){let g=1/h;u*=g,m*=g,x=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;else m=-s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;else m<=-d?(u=Math.max(0,-(-o*s+a)),m=u>0?-s:Math.min(Math.max(-s,-l),s),x=-u*u+m*(m+2*l)+c):m<=d?(u=0,m=Math.min(Math.max(-s,-l),s),x=m*(m+2*l)+c):(u=Math.max(0,-(o*s+a)),m=u>0?s:Math.min(Math.max(-s,-l),s),x=-u*u+m*(m+2*l)+c);else m=o>0?-s:s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gh).addScaledVector(Aa,m),x}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),h>=0?(s=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,s){xh.subVectors(t,e),Ca.subVectors(n,e),_h.crossVectors(xh,Ca);let o=this.direction.dot(_h),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(Ca.crossVectors(as,Ca));if(l<0)return null;let c=a*this.direction.dot(xh.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(_h);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,m,x,d,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,m,x,d,g,p)}set(e,t,n,r,s,o,a,l,c,h,u,m,x,d,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=x,f[7]=d,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let m=o*h,x=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=x+d*c,t[5]=m-g*c,t[9]=-a*l,t[2]=g-m*c,t[6]=d+x*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*h,x=l*u,d=c*h,g=c*u;t[0]=m+g*a,t[4]=d*a-x,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=x*a-d,t[6]=g+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*h,x=l*u,d=c*h,g=c*u;t[0]=m-g*a,t[4]=-o*u,t[8]=d+x*a,t[1]=x+d*a,t[5]=o*h,t[9]=g-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*h,x=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=d*c-x,t[8]=m*c+g,t[1]=l*u,t[5]=g*c+m,t[9]=x*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,x=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=g-m*u,t[8]=d*u+x,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=x*u+d,t[10]=m-g*u}else if(e.order==="XZY"){let m=o*l,x=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+g,t[5]=o*h,t[9]=x*u-d,t[2]=d*u-x,t[6]=a*h,t[10]=g*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),cs.crossVectors(n,zn),cs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),cs.crossVectors(n,zn)),cs.normalize(),Ra.crossVectors(zn,cs),r[0]=cs.x,r[4]=Ra.x,r[8]=zn.x,r[1]=cs.y,r[5]=Ra.y,r[9]=zn.y,r[2]=cs.z,r[6]=Ra.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],x=n[13],d=n[2],g=n[6],p=n[10],f=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=r[0],M=r[4],C=r[8],T=r[12],E=r[1],I=r[5],N=r[9],z=r[13],k=r[2],X=r[6],G=r[10],Q=r[14],Y=r[3],le=r[7],ge=r[11],pe=r[15];return s[0]=o*S+a*E+l*k+c*Y,s[4]=o*M+a*I+l*X+c*le,s[8]=o*C+a*N+l*G+c*ge,s[12]=o*T+a*z+l*Q+c*pe,s[1]=h*S+u*E+m*k+x*Y,s[5]=h*M+u*I+m*X+x*le,s[9]=h*C+u*N+m*G+x*ge,s[13]=h*T+u*z+m*Q+x*pe,s[2]=d*S+g*E+p*k+f*Y,s[6]=d*M+g*I+p*X+f*le,s[10]=d*C+g*N+p*G+f*ge,s[14]=d*T+g*z+p*Q+f*pe,s[3]=_*S+y*E+v*k+b*Y,s[7]=_*M+y*I+v*X+b*le,s[11]=_*C+y*N+v*G+b*ge,s[15]=_*T+y*z+v*Q+b*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],x=e[14],d=e[3],g=e[7],p=e[11],f=e[15];return d*(+s*l*u-r*c*u-s*a*m+n*c*m+r*a*x-n*l*x)+g*(+t*l*x-t*c*m+s*o*m-r*o*x+r*c*h-s*l*h)+p*(+t*c*u-t*a*x-s*o*u+n*o*x+s*a*h-n*c*h)+f*(-r*a*h-t*l*u+t*a*m+r*o*u-n*o*m+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],x=e[11],d=e[12],g=e[13],p=e[14],f=e[15],_=u*p*c-g*m*c+g*l*x-a*p*x-u*l*f+a*m*f,y=d*m*c-h*p*c-d*l*x+o*p*x+h*l*f-o*m*f,v=h*g*c-d*u*c+d*a*x-o*g*x-h*a*f+o*u*f,b=d*u*l-h*g*l-d*a*m+o*g*m+h*a*p-o*u*p,S=t*_+n*y+r*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/S;return e[0]=_*M,e[1]=(g*m*s-u*p*s-g*r*x+n*p*x+u*r*f-n*m*f)*M,e[2]=(a*p*s-g*l*s+g*r*c-n*p*c-a*r*f+n*l*f)*M,e[3]=(u*l*s-a*m*s-u*r*c+n*m*c+a*r*x-n*l*x)*M,e[4]=y*M,e[5]=(h*p*s-d*m*s+d*r*x-t*p*x-h*r*f+t*m*f)*M,e[6]=(d*l*s-o*p*s-d*r*c+t*p*c+o*r*f-t*l*f)*M,e[7]=(o*m*s-h*l*s+h*r*c-t*m*c-o*r*x+t*l*x)*M,e[8]=v*M,e[9]=(d*u*s-h*g*s-d*n*x+t*g*x+h*n*f-t*u*f)*M,e[10]=(o*g*s-d*a*s+d*n*c-t*g*c-o*n*f+t*a*f)*M,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*x-t*a*x)*M,e[12]=b*M,e[13]=(h*g*r-d*u*r+d*n*m-t*g*m-h*n*p+t*u*p)*M,e[14]=(d*a*r-o*g*r-d*n*l+t*g*l+o*n*p-t*a*p)*M,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*m+t*a*m)*M,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,m=s*c,x=s*h,d=s*u,g=o*h,p=o*u,f=a*u,_=l*c,y=l*h,v=l*u,b=n.x,S=n.y,M=n.z;return r[0]=(1-(g+f))*b,r[1]=(x+v)*b,r[2]=(d-y)*b,r[3]=0,r[4]=(x-v)*S,r[5]=(1-(m+f))*S,r[6]=(p+_)*S,r[7]=0,r[8]=(d+y)*M,r[9]=(p-_)*M,r[10]=(1-(m+g))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ii.copy(this);let c=1/s,h=1/o,u=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ri,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),m=(t+e)/(t-e),x=(n+r)/(n-r),d,g;if(l)d=s/(o-s),g=o*s/(o-s);else if(a===ri)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ro)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),m=-(t+e)/(t-e),x=-(n+r)/(n-r),d,g;if(l)d=1/(o-s),g=o/(o-s);else if(a===ri)d=-2/(o-s),g=-(o+s)/(o-s);else if(a===Ro)d=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new F,ii=new wt,np=new F(0,0,0),ip=new F(1,1,1),cs=new F,Ra=new F,zn=new F,Mf=new wt,Sf=new oi,Zn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],m=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,wf=new F,Sr=new oi,Li=new wt,Pa=new F,wo=new F,rp=new F,op=new oi,Tf=new F(1,0,0),Ef=new F(0,1,0),Af=new F(0,0,1),Cf={type:"added"},ap={type:"removed"},wr={type:"childadded",child:null},yh={type:"childremoved",child:null},Vn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Zn,n=new oi,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new He}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Af,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(wo,Pa,this.up):Li.lookAt(Pa,wo,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Li),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cf),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cf),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),x=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vn.DEFAULT_UP=new F(0,1,0);Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new F,Di=new F,vh=new F,Ui=new F,Tr=new F,Er=new F,Rf=new F,bh=new F,Mh=new F,Sh=new F,wh=new Lt,Th=new Lt,Eh=new Lt,us=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),si.subVectors(e,t),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){si.subVectors(r,t),Di.subVectors(n,t),vh.subVectors(e,t);let o=si.dot(si),a=si.dot(Di),l=si.dot(vh),c=Di.dot(Di),h=Di.dot(vh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let m=1/u,x=(c*l-a*h)*m,d=(o*h-a*l)*m;return s.set(1-x-d,d,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return wh.setScalar(0),Th.setScalar(0),Eh.setScalar(0),wh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wh,s.x),o.addScaledVector(Th,s.y),o.addScaledVector(Eh,s.z),o}static isFrontFacing(e,t,n,r){return si.subVectors(n,t),Di.subVectors(e,t),si.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Tr.subVectors(r,n),Er.subVectors(s,n),bh.subVectors(e,n);let l=Tr.dot(bh),c=Er.dot(bh);if(l<=0&&c<=0)return t.copy(n);Mh.subVectors(e,r);let h=Tr.dot(Mh),u=Er.dot(Mh);if(h>=0&&u<=h)return t.copy(r);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Tr,o);Sh.subVectors(e,s);let x=Tr.dot(Sh),d=Er.dot(Sh);if(d>=0&&x<=d)return t.copy(s);let g=x*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Er,a);let p=h*d-x*u;if(p<=0&&u-h>=0&&x-d>=0)return Rf.subVectors(s,r),a=(u-h)/(u-h+(x-d)),t.copy(r).addScaledVector(Rf,a);let f=1/(p+g+m);return o=g*f,a=m*f,t.copy(n).addScaledVector(Tr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=je.workingColorSpace){if(e=$0(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ah(o,s,e+1/3),this.g=Ah(o,s,e),this.b=Ah(o,s,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=Bn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return je.workingToColorSpace(un.copy(this),e),Math.round(Je(un.r*255,0,255))*65536+Math.round(Je(un.g*255,0,255))*256+Math.round(Je(un.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Bn){je.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Ia);let n=lh(ls.h,Ia.h,t),r=lh(ls.s,Ia.s,t),s=lh(ls.l,Ia.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new st;st.NAMES=Rd;var cp=0,gs=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=zi,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hs=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new F,La=new Qe,lp=0,fn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ja,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}};var Uo=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var No=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hp=0,qn=new wt,Ch=new Vn,Ar=new F,On=new ms,To=new ms,en=new F,Dt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?No:Uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];On.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(On.min,To.min),On.expandByPoint(en),en.addVectors(On.max,To.max),On.expandByPoint(en)):(On.expandByPoint(To.min),On.expandByPoint(To.max))}On.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(e,c),en.add(Ar)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new F,l[C]=new F;let c=new F,h=new F,u=new F,m=new Qe,x=new Qe,d=new Qe,g=new F,p=new F;function f(C,T,E){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,T),d.fromBufferAttribute(s,E),h.sub(c),u.sub(c),x.sub(m),d.sub(m);let I=1/(x.x*d.y-d.x*x.y);isFinite(I)&&(g.copy(h).multiplyScalar(d.y).addScaledVector(u,-x.y).multiplyScalar(I),p.copy(u).multiplyScalar(x.x).addScaledVector(h,-d.x).multiplyScalar(I),a[C].add(g),a[T].add(g),a[E].add(g),l[C].add(p),l[T].add(p),l[E].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,T=_.length;C<T;++C){let E=_[C],I=E.start,N=E.count;for(let z=I,k=I+N;z<k;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new F,v=new F,b=new F,S=new F;function M(C){b.fromBufferAttribute(r,C),S.copy(b);let T=a[C];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),v.crossVectors(S,T);let I=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,T=_.length;C<T;++C){let E=_[C],I=E.start,N=E.count;for(let z=I,k=I+N;z<k;z+=3)M(e.getX(z+0)),M(e.getX(z+1)),M(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let m=0,x=e.count;m<x;m+=3){let d=e.getX(m+0),g=e.getX(m+1),p=e.getX(m+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,x=t.count;m<x;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),x=0,d=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?x=l[g]*a.data.stride+a.offset:x=l[g]*h;for(let f=0;f<h;f++)m[d++]=c[x++]}return new fn(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],x=e(m,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let x=c[u];h.push(x.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let m=0,x=u.length;m<x;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new wt,Fs=new Lo,Da=new Vs,If=new F,Ua=new F,Na=new F,Fa=new F,Rh=new F,za=new F,Lf=new F,Oa=new F,Gt=class extends Vn{constructor(e=new Dt,t=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){za.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Rh.fromBufferAttribute(u,e),o?za.addScaledVector(Rh,h):za.addScaledVector(Rh.sub(t),h))}t.add(za)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(Da.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Da,If)===null||Fs.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,m=s.groups,x=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=m.length;d<g;d++){let p=m[d],f=o[p.materialIndex],_=Math.max(p.start,x.start),y=Math.min(a.count,Math.min(p.start+p.count,x.start+x.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),M=a.getX(v+1),C=a.getX(v+2);r=Ba(this,f,e,n,c,h,u,S,M,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,x.start),g=Math.min(a.count,x.start+x.count);for(let p=d,f=g;p<f;p+=3){let _=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);r=Ba(this,o,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=m.length;d<g;d++){let p=m[d],f=o[p.materialIndex],_=Math.max(p.start,x.start),y=Math.min(l.count,Math.min(p.start+p.count,x.start+x.count));for(let v=_,b=y;v<b;v+=3){let S=v,M=v+1,C=v+2;r=Ba(this,f,e,n,c,h,u,S,M,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let p=d,f=g;p<f;p+=3){let _=p,y=p+1,v=p+2;r=Ba(this,o,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function up(i,e,t,n,r,s,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Fi,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oa);return c<t.near||c>t.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ua),i.getVertexPosition(l,Na),i.getVertexPosition(c,Fa);let h=up(i,e,t,n,Ua,Na,Fa,Lf);if(h){let u=new F;us.getBarycoord(Lf,Ua,Na,Fa,u),r&&(h.uv=us.getInterpolatedAttribute(r,a,l,c,u,new Qe)),s&&(h.uv1=us.getInterpolatedAttribute(s,a,l,c,u,new Qe)),o&&(h.normal=us.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new F,materialIndex:0};us.getNormal(Ua,Na,Fa,m.normal),h.face=m,h.barycoord=u}return h}var xs=class i extends Dt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,x=0;d("z","y","x",-1,-1,n,t,e,o,s,0),d("z","y","x",1,-1,n,t,-e,o,s,1),d("x","z","y",1,1,e,n,t,r,o,2),d("x","z","y",1,-1,e,n,-t,r,o,3),d("x","y","z",1,-1,e,t,n,r,s,4),d("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function d(g,p,f,_,y,v,b,S,M,C,T){let E=v/M,I=b/C,N=v/2,z=b/2,k=S/2,X=M+1,G=C+1,Q=0,Y=0,le=new F;for(let ge=0;ge<G;ge++){let pe=ge*I-z;for(let Xe=0;Xe<X;Xe++){let at=Xe*E-N;le[g]=at*_,le[p]=pe*y,le[f]=k,c.push(le.x,le.y,le.z),le[g]=0,le[p]=0,le[f]=S>0?1:-1,h.push(le.x,le.y,le.z),u.push(Xe/M),u.push(1-ge/C),Q+=1}}for(let ge=0;ge<C;ge++)for(let pe=0;pe<M;pe++){let Xe=m+pe+X*ge,at=m+pe+X*(ge+1),ut=m+(pe+1)+X*(ge+1),Ke=m+(pe+1)+X*ge;l.push(Xe,at,Ke),l.push(at,ut,Ke),Y+=6}a.addGroup(x,Y,T),x+=Y,m+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let r in n)e[r]=n[r]}return e}function fp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Pd={clone:Ks,merge:dn},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=fp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fo=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new F,Df=new Qe,Uf=new Qe,Ht=class extends Fo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Df,Uf),t.subVectors(Uf,Df)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ch*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Rr=1,ec=class extends Vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let s=new Ht(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let o=new Ht(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Cr,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Cr,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,m,x),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},zo=class extends _n{constructor(e=[],t=Zs,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Bi});s.uniforms.tEquirect.value=t;let o=new Gt(r,s),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=kn),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ut=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),f=this._getHandJoint(c,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),x=.02,d=.005;c.inputState.pinching&&m>x+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=x-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Gs=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ja,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new F,_s=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Oo=class extends _n{constructor(e=null,t=1,n=1,r,s,o,a,l,c=wn,h=wn,u,m){super(null,o,a,l,c,h,r,s,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ph=new F,gp=new F,xp=new He,xi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ph.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ph),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),r=this.coplanarPoint(Ph).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new Vs,_p=new Qe(.5,.5),ka=new F,Bo=class{constructor(e=new xi,t=new xi,n=new xi,r=new xi,s=new xi,o=new xi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],m=s[6],x=s[7],d=s[8],g=s[9],p=s[10],f=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-o,x-h,f-d,b-_).normalize(),r[1].setComponents(c+o,x+h,f+d,b+_).normalize(),r[2].setComponents(c+a,x+u,f+g,b+y).normalize(),r[3].setComponents(c-a,x-u,f-g,b-y).normalize(),n)r[4].setComponents(l,m,p,v).normalize(),r[5].setComponents(c-l,x-m,f-p,b-v).normalize();else if(r[4].setComponents(c-l,x-m,f-p,b-v).normalize(),t===ri)r[5].setComponents(c+l,x+m,f+p,b+v).normalize();else if(t===Ro)r[5].setComponents(l,m,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=_p.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ka.x=r.normal.x>0?e.max.x:e.min.x,ka.y=r.normal.y>0?e.max.y:e.min.y,ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new F,sc=new F,Nf=new wt,Eo=new Lo,Va=new Vs,Ih=new F,Ff=new F,rc=class extends Vn{constructor(e=new Dt,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ic.fromBufferAttribute(t,r-1),sc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;Nf.copy(r).invert(),Eo.copy(e.ray).applyMatrix4(Nf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let x=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=x,p=d-1;g<p;g+=c){let f=h.getX(g),_=h.getX(g+1),y=Ha(this,e,Eo,l,f,_,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(d-1),p=h.getX(x),f=Ha(this,e,Eo,l,g,p,d-1);f&&t.push(f)}}else{let x=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=x,p=d-1;g<p;g+=c){let f=Ha(this,e,Eo,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=Ha(this,e,Eo,l,d-1,x,d-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ha(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ic.fromBufferAttribute(a,r),sc.fromBufferAttribute(a,s),t.distanceSqToSegment(ic,sc,Ih,Ff)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ih);if(!(c<e.near||c>e.far))return{distance:c,point:Ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zf=new F,Of=new F,Ws=class extends rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)zf.fromBufferAttribute(t,r),Of.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zf.distanceTo(Of);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tn=class extends _n{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends _n{constructor(e,t,n=Ms,r,s,o,a=wn,l=wn,c,h=Lr,u=1){if(h!==Lr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vo=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xs=class i extends Dt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],m=[],x=[],d=0,g=[],p=n/2,f=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(x,2));function _(){let v=new F,b=new F,S=0,M=(t-e)/n;for(let C=0;C<=s;C++){let T=[],E=C/s,I=E*(t-e)+e;for(let N=0;N<=r;N++){let z=N/r,k=z*l+a,X=Math.sin(k),G=Math.cos(k);b.x=I*X,b.y=-E*n+p,b.z=I*G,u.push(b.x,b.y,b.z),v.set(X,M,G).normalize(),m.push(v.x,v.y,v.z),x.push(z,1-E),T.push(d++)}g.push(T)}for(let C=0;C<r;C++)for(let T=0;T<s;T++){let E=g[T][C],I=g[T+1][C],N=g[T+1][C+1],z=g[T][C+1];(e>0||T!==0)&&(h.push(E,I,z),S+=3),(t>0||T!==s-1)&&(h.push(I,N,z),S+=3)}c.addGroup(f,S,0),f+=S}function y(v){let b=d,S=new Qe,M=new F,C=0,T=v===!0?e:t,E=v===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,p*E,0),m.push(0,E,0),x.push(.5,.5),d++;let I=d;for(let N=0;N<=r;N++){let k=N/r*l+a,X=Math.cos(k),G=Math.sin(k);M.x=T*G,M.y=p*E,M.z=T*X,u.push(M.x,M.y,M.z),m.push(0,E,0),S.x=X*.5+.5,S.y=G*.5*E+.5,x.push(S.x,S.y),d++}for(let N=0;N<r;N++){let z=b+N,k=I+N;v===!0?h.push(k,k+1,z):h.push(k+1,k,z),C+=3}c.addGroup(f,C,v===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oc=class i extends Dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new F,v=new F,b=new F;for(let S=0;S<t.length;S+=3)x(t[S+0],y),x(t[S+1],v),x(t[S+2],b),l(y,v,b,_)}function l(_,y,v,b){let S=b+1,M=[];for(let C=0;C<=S;C++){M[C]=[];let T=_.clone().lerp(v,C/S),E=y.clone().lerp(v,C/S),I=S-C;for(let N=0;N<=I;N++)N===0&&C===S?M[C][N]=T:M[C][N]=T.clone().lerp(E,N/I)}for(let C=0;C<S;C++)for(let T=0;T<2*(S-C)-1;T++){let E=Math.floor(T/2);T%2===0?(m(M[C][E+1]),m(M[C+1][E]),m(M[C][E])):(m(M[C][E+1]),m(M[C+1][E+1]),m(M[C+1][E]))}}function c(_){let y=new F;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new F;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=p(_)/2/Math.PI+.5,b=f(_)/Math.PI+.5;o.push(v,1-b)}d(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),M=Math.min(y,v,b);S>.9&&M<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function m(_){s.push(_.x,_.y,_.z)}function x(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function d(){let _=new F,y=new F,v=new F,b=new F,S=new Qe,M=new Qe,C=new Qe;for(let T=0,E=0;T<s.length;T+=9,E+=6){_.set(s[T+0],s[T+1],s[T+2]),y.set(s[T+3],s[T+4],s[T+5]),v.set(s[T+6],s[T+7],s[T+8]),S.set(o[E+0],o[E+1]),M.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),b.copy(_).add(y).add(v).divideScalar(3);let I=p(b);g(S,E+0,_,I),g(M,E+2,y,I),g(C,E+4,v,I)}}function g(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ho=class i extends oc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class i extends Dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,m=t/l,x=[],d=[],g=[],p=[];for(let f=0;f<h;f++){let _=f*m-o;for(let y=0;y<c;y++){let v=y*u-s;d.push(v,-_,0),g.push(0,0,1),p.push(y/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let y=_+c*f,v=_+c*(f+1),b=_+1+c*(f+1),S=_+1+c*f;x.push(y,v,S),x.push(v,b,S)}this.setIndex(x),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zr=class i extends Dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,m=new F,x=[],d=[],g=[],p=[];for(let f=0;f<=n;f++){let _=[],y=f/n,v=0;f===0&&o===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(r+S*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+S*s)*Math.sin(o+y*a),d.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),p.push(S+v,1-y),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=h[f][_+1],v=h[f][_],b=h[f+1][_],S=h[f+1][_+1];(f!==0||o>0)&&x.push(y,v,S),(f!==n-1||l<Math.PI)&&x.push(v,b,S)}this.setIndex(x),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(g,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ys=class i extends Dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new F,u=new F,m=new F;for(let x=0;x<=n;x++)for(let d=0;d<=r;d++){let g=d/r*s,p=x/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(g),u.y=(e+t*Math.cos(p))*Math.sin(g),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(u,h).normalize(),l.push(m.x,m.y,m.z),c.push(d/r),c.push(x/n)}for(let x=1;x<=n;x++)for(let d=1;d<=r;d++){let g=(r+1)*x+d-1,p=(r+1)*(x-1)+d-1,f=(r+1)*(x-1)+d,_=(r+1)*x+d;o.push(g,p,_),o.push(p,f,_)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ac=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ga(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends qs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:s=e,a=2*t-n;break;case Uh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*n-t;break;case Uh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,x=this._weightNext,d=(n-t)/(r-t),g=d*d,p=g*d,f=-m*p+2*m*g-m*d,_=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*d+1,y=(-1-x)*p+(1.5+x)*g+.5*d,v=x*p-x*g;for(let b=0;b!==a;++b)s[b]=f*o[h+b]+_*o[c+b]+y*o[l+b]+v*o[u+b];return s}},hc=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let m=0;m!==a;++m)s[m]=o[c+m]*u+o[l+m]*h;return s}},uc=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&yp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,m=u-n,x=u+n;for(let d=0;d!==n;++d){let g=t[u+d];if(g!==t[m+d]||g!==t[x+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,m=o*n;for(let x=0;x!==n;++x)t[m+x]=t[u+x]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Za;var vs=class extends Hn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ao;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};fc.prototype.ValueTypeName="color";var dc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};dc.prototype.ValueTypeName="number";var pc=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Go=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Hn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ao;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};mc.prototype.ValueTypeName="vector";var gc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let x=c[u],d=c[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Id=new gc,xc=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _c=class extends Fo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wo=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nu="\\[\\]\\.:\\/",vp=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",bp="[^"+nu.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",iu),Sp=/(WCOD+)?/.source.replace("WCOD",bp),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Ep=new RegExp("^"+Mp+Sp+wp+Tp+"$"),Ap=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let r=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=Ep.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ap.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Fh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var Xo=class extends nc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function su(i,e,t,n){let r=Cp(n);switch(t){case Yh:return i*e;case Jh:return i*e/r.components*r.byteLength;case Dc:return i*e/r.components*r.byteLength;case Kh:return i*e*2/r.components*r.byteLength;case Uc:return i*e*2/r.components*r.byteLength;case Zh:return i*e*3/r.components*r.byteLength;case Jn:return i*e*4/r.components*r.byteLength;case Nc:return i*e*4/r.components*r.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case kc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cp(i){switch(i){case Mi:case Gh:return{byteLength:1,components:1};case Or:case Wh:case Br:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case Ms:case Pc:case Si:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function t0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),a.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((x,d)=>x.start-d.start);let m=0;for(let x=1;x<u.length;x++){let d=u[m],g=u[x];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++m,u[m]=g)}u.length=m+1;for(let x=0,d=u.length;x<d;x++){let g=u[x];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Rm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,z1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Ip,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:zp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:kp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:$p,color_pars_vertex:jp,color_vertex:Qp,common:em,cube_uv_reflection_fragment:tm,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:am,colorspace_pars_fragment:cm,envmap_fragment:lm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:ym,lights_lambert_fragment:vm,lights_lambert_pars_fragment:bm,lights_pars_begin:Mm,lights_toon_fragment:wm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Am,lights_physical_fragment:Cm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:zm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:km,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Km,normal_pars_vertex:$m,normal_vertex:jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:o1,project_vertex:a1,dithering_fragment:c1,dithering_pars_fragment:l1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:x1,skinning_vertex:_1,skinnormal_vertex:y1,specularmap_fragment:v1,specularmap_pars_fragment:b1,tonemapping_fragment:M1,tonemapping_pars_fragment:S1,transmission_fragment:w1,transmission_pars_fragment:T1,uv_pars_fragment:E1,uv_pars_vertex:A1,uv_vertex:C1,worldpos_vertex:R1,background_vert:P1,background_frag:I1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:U1,cube_frag:N1,depth_vert:F1,depth_frag:z1,distanceRGBA_vert:O1,distanceRGBA_frag:B1,equirect_vert:k1,equirect_frag:V1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:W1,meshbasic_frag:X1,meshlambert_vert:q1,meshlambert_frag:Y1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:K1,meshnormal_frag:$1,meshphong_vert:j1,meshphong_frag:Q1,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:cg,sprite_frag:lg},ue={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},wi={basic:{uniforms:dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:dn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:dn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:dn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:dn([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:dn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:dn([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:dn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:dn([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:dn([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:dn([ue.lights,ue.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wi.physical={uniforms:dn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var hl={r:0,b:0,g:0},$s=new Zn,hg=new wt;function ug(i,e,t,n,r,s,o){let a=new st(0),l=s===!0?0:1,c,h,u=null,m=0,x=null;function d(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,b=d(y);b===null?f(a,l):b&&b.isColor&&(f(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){let b=d(v);b&&(b.isCubeTexture||b.mapping===qo)?(h===void 0&&(h=new Gt(new xs(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ks(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),$s.copy(v.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler($s)),h.material.toneMapped=je.getTransfer(b.colorSpace)!==ot,(u!==b||m!==b.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,m=b.version,x=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Gt(new ai(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ks(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=je.getTransfer(b.colorSpace)!==ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||m!==b.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,m=b.version,x=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(hl,tu(i)),n.buffers.color.setClear(hl.r,hl.g,hl.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:g,addToRenderList:p,dispose:_}}function fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(E,I,N,z,k){let X=!1,G=u(z,N,I);s!==G&&(s=G,c(s.object)),X=x(E,z,N,k),X&&d(E,z,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(E,I,N,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,N){let z=N.wireframe===!0,k=n[E.id];k===void 0&&(k={},n[E.id]=k);let X=k[I.id];X===void 0&&(X={},k[I.id]=X);let G=X[z];return G===void 0&&(G=m(l()),X[z]=G),G}function m(E){let I=[],N=[],z=[];for(let k=0;k<t;k++)I[k]=0,N[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:E,attributes:{},index:null}}function x(E,I,N,z){let k=s.attributes,X=I.attributes,G=0,Q=N.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ge=k[Y],pe=X[Y];if(pe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),ge===void 0||ge.attribute!==pe||pe&&ge.data!==pe.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function d(E,I,N,z){let k={},X=I.attributes,G=0,Q=N.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let ge=X[Y];ge===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));let pe={};pe.attribute=ge,ge&&ge.data&&(pe.data=ge.data),k[Y]=pe,G++}s.attributes=k,s.attributesNum=G,s.index=z}function g(){let E=s.newAttributes;for(let I=0,N=E.length;I<N;I++)E[I]=0}function p(E){f(E,0)}function f(E,I){let N=s.newAttributes,z=s.enabledAttributes,k=s.attributeDivisors;N[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),k[E]!==I&&(i.vertexAttribDivisor(E,I),k[E]=I)}function _(){let E=s.newAttributes,I=s.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==E[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function y(E,I,N,z,k,X,G){G===!0?i.vertexAttribIPointer(E,I,N,k,X):i.vertexAttribPointer(E,I,N,z,k,X)}function v(E,I,N,z){g();let k=z.attributes,X=N.getAttributes(),G=I.defaultAttributeValues;for(let Q in X){let Y=X[Q];if(Y.location>=0){let le=k[Q];if(le===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(le=E.instanceColor)),le!==void 0){let ge=le.normalized,pe=le.itemSize,Xe=e.get(le);if(Xe===void 0)continue;let at=Xe.buffer,ut=Xe.type,Ke=Xe.bytesPerElement,L=ut===i.INT||ut===i.UNSIGNED_INT||le.gpuType===Pc;if(le.isInterleavedBufferAttribute){let U=le.data,oe=U.stride,_e=le.offset;if(U.isInstancedInterleavedBuffer){for(let ee=0;ee<Y.locationSize;ee++)f(Y.location+ee,U.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ee=0;ee<Y.locationSize;ee++)p(Y.location+ee);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ee=0;ee<Y.locationSize;ee++)y(Y.location+ee,pe/Y.locationSize,ut,ge,oe*Ke,(_e+pe/Y.locationSize*ee)*Ke,L)}else{if(le.isInstancedBufferAttribute){for(let U=0;U<Y.locationSize;U++)f(Y.location+U,le.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let U=0;U<Y.locationSize;U++)p(Y.location+U);i.bindBuffer(i.ARRAY_BUFFER,at);for(let U=0;U<Y.locationSize;U++)y(Y.location+U,pe/Y.locationSize,ut,ge,pe*Ke,pe/Y.locationSize*U*Ke,L)}}else if(G!==void 0){let ge=G[Q];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Y.location,ge);break;case 3:i.vertexAttrib3fv(Y.location,ge);break;case 4:i.vertexAttrib4fv(Y.location,ge);break;default:i.vertexAttrib1fv(Y.location,ge)}}}}_()}function b(){C();for(let E in n){let I=n[E];for(let N in I){let z=I[N];for(let k in z)h(z[k].object),delete z[k];delete I[N]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let N in I){let z=I[N];for(let k in z)h(z[k].object),delete z[k];delete I[N]}delete n[E.id]}function M(E){for(let I in n){let N=n[I];if(N[E.id]===void 0)continue;let z=N[E.id];for(let k in z)h(z[k].object),delete z[k];delete N[E.id]}}function C(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function dg(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let x=0;for(let d=0;d<u;d++)x+=h[d];t.update(x,n,1)}function l(c,h,u,m){if(u===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<c.length;d++)o(c[d],h[d],m[d]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,h,0,m,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g]*m[g];t.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==Jn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let C=M===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Mi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Si&&!C)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=d>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function mg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new xi,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let x=u.length!==0||m||n!==0||r;return r=m,n=u.length,x},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,x){let d=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!r||d===null||d.length===0||s&&!p)s?h(null):c();else{let _=s?0:n,y=_*4,v=f.clippingState||null;l.value=v,v=h(d,m,y,x);for(let b=0;b!==y;++b)v[b]=t[b];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,m,x,d){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,d!==!0||p===null){let f=x+g*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,v=x;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function gg(i){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=Zs:a===Cc&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ac||a===Cc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Gr=4,Ld=[.125,.215,.35,.446,.526,.582],er=20,ru=new _c,Dd=new st,ou=null,au=0,cu=0,lu=!1,Qs=(1+Math.sqrt(5))/2,Hr=1/Qs,Ud=[new F(-Qs,Hr,0),new F(Qs,Hr,0),new F(-Hr,0,Qs),new F(Hr,0,Qs),new F(0,Qs,-Hr),new F(0,Qs,Hr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],xg=new F,dl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=xg}=s;ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ou,au,cu),this._renderer.xr.enabled=lu,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ou=this._renderer.getRenderTarget(),au=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Br,format:Jn,colorSpace:ks,depthBuffer:!1},r=Nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(s)),this._blurMaterial=yg(s,e,t)}return r}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,ru)}_sceneToCubeUV(e,t,n,r,s){let l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,x=u.toneMapping;u.getClearColor(Dd),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new Hs({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new Gt(new xs,g),f=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,f=!0):(g.color.copy(Dd),f=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;ul(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),f&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=x,u.autoClear=m,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Zs||e.mapping===Js;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ul(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ru)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ud[(r-s-1)%Ud.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[r],c),m=c.uniforms,x=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*er-1),g=s/d,p=isFinite(s)?1+Math.floor(h*g):er;p>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${er}`);let f=[],_=0;for(let M=0;M<er;++M){let C=M/g,T=Math.exp(-C*C/2);f.push(T),M===0?_+=T:M<p&&(_+=2*T)}for(let M=0;M<f.length;M++)f[M]=f[M]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=d,m.mipInt.value=y-n;let v=this._sizeLods[r],b=3*v*(r>y-Gr?r-y+Gr:0),S=4*(this._cubeSize-v);ul(t,b,S,3*v,2*v),l.setRenderTarget(t),l.render(u,ru)}};function _g(i){let e=[],t=[],n=[],r=i,s=i-Gr+1+Ld.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Gr?l=Ld[o-i+Gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,d=6,g=3,p=2,f=1,_=new Float32Array(g*d*x),y=new Float32Array(p*d*x),v=new Float32Array(f*d*x);for(let S=0;S<x;S++){let M=S%3*2/3-1,C=S>2?0:-1,T=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];_.set(T,g*d*S),y.set(m,p*d*S);let E=[S,S,S,S,S,S];v.set(E,f*d*S)}let b=new Dt;b.setAttribute("position",new fn(_,g)),b.setAttribute("uv",new fn(y,p)),b.setAttribute("faceIndex",new fn(v,f)),e.push(b),r>Gr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nd(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function yg(i,e,t){let n=new Float32Array(er),r=new F(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Fd(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function zd(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function vg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ac||l===Cc,h=l===Zs||l===Js;if(c||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new dl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let x=a.image;return c&&x&&x.height>0||h&&x&&r(x)?(t===null&&(t=new dl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Mg(i,e,t,n){let r={},s=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let d in m.attributes)e.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete r[m.id];let x=s.get(m);x&&(e.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(u){let m=u.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function c(u){let m=[],x=u.index,d=u.attributes.position,g=0;if(x!==null){let _=x.array;g=x.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],M=_[y+2];m.push(b,S,S,M,M,b)}}else if(d!==void 0){let _=d.array;g=d.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,M=y+2;m.push(b,S,S,M,M,b)}}else return;let p=new(eu(m)?No:Uo)(m,1);p.version=g;let f=s.get(u);f&&e.remove(f),s.set(u,p)}function h(u){let m=s.get(u);if(m){let x=u.index;x!==null&&m.version<x.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sg(i,e,t){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,x){i.drawElements(n,x,s,m*o),t.update(x,n,1)}function c(m,x,d){d!==0&&(i.drawElementsInstanced(n,x,s,m*o,d),t.update(x,n,d))}function h(m,x,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,m,0,d);let p=0;for(let f=0;f<d;f++)p+=x[f];t.update(p,n,1)}function u(m,x,d,g){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,x[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,x,0,s,m,0,g,0,d);let f=0;for(let _=0;_<d;_++)f+=x[_]*g[_];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Tg(i,e,t){let n=new WeakMap,r=new Lt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let T=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",T)};m!==void 0&&m.texture.dispose();let x=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;x===!0&&(y=1),d===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),M=new Io(S,v,b,u);M.type=Si,M.needsUpdate=!0;let C=y*4;for(let E=0;E<u;E++){let I=p[E],N=f[E],z=_[E],k=v*b*4*E;for(let X=0;X<I.count;X++){let G=X*C;x===!0&&(r.fromBufferAttribute(I,X),S[k+G+0]=r.x,S[k+G+1]=r.y,S[k+G+2]=r.z,S[k+G+3]=0),d===!0&&(r.fromBufferAttribute(N,X),S[k+G+4]=r.x,S[k+G+5]=r.y,S[k+G+6]=r.z,S[k+G+7]=0),g===!0&&(r.fromBufferAttribute(z,X),S[k+G+8]=r.x,S[k+G+9]=r.y,S[k+G+10]=r.z,S[k+G+11]=z.itemSize===4?r.w:1)}}m={count:u,texture:M,size:new Qe(v,b)},n.set(a,m),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let d=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Eg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var n0=new _n,Od=new ko(1,1),i0=new Io,s0=new Qa,r0=new zo,Bd=[],kd=[],Vd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Bd[r];if(s===void 0&&(s=new Float32Array(r),Bd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),Xt(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),Xt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),Xt(t,n)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Hg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Od.compareFunction=$h,s=Od):s=n0,t.setTexture2D(e||s,r)}function Gg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||s0,r)}function Wg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||r0,r)}function Xg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||i0,r)}function qg(i){switch(i){case 5126:return Ag;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Ig;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Fg;case 35669:case 35673:return zg;case 5125:return Og;case 36294:return Bg;case 36295:return kg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function $g(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jg(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qg(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ex(i,e){i.uniform1iv(this.addr,e)}function tx(i,e){i.uniform2iv(this.addr,e)}function nx(i,e){i.uniform3iv(this.addr,e)}function ix(i,e){i.uniform4iv(this.addr,e)}function sx(i,e){i.uniform1uiv(this.addr,e)}function rx(i,e){i.uniform2uiv(this.addr,e)}function ox(i,e){i.uniform3uiv(this.addr,e)}function ax(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){let n=this.cache,r=e.length,s=ml(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||n0,s[o])}function lx(i,e,t){let n=this.cache,r=e.length,s=ml(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||s0,s[o])}function hx(i,e,t){let n=this.cache,r=e.length,s=ml(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||r0,s[o])}function ux(i,e,t){let n=this.cache,r=e.length,s=ml(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||i0,s[o])}function fx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return Kg;case 35674:return $g;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qg(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fx(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Wd(i,e){i.seq.push(e),i.map[e.id]=e}function dx(i,e,t){let n=i.name,r=n.length;for(hu.lastIndex=0;;){let s=hu.exec(n),o=hu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Wd(t,c===void 0?new uu(a,i,e):new fu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new du(a),Wd(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);dx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var px=37297,mx=0;function gx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qd=new He;function xx(i){je._getMatrix(qd,je.workingColorSpace,i);let e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Co:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+gx(i.getShaderSource(e),a)}else return s}function _x(i,e){let t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yx(i,e){let t;switch(e){case cd:t="Linear";break;case ld:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fl=new F;function vx(){je.getLuminanceCoefficients(fl);let i=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Mx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function Zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(wx,Ex)}var Tx=new Map;function Ex(i,e){let t=Ye[e];if(t===void 0){let n=Tx.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pu(t)}var Ax=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(Ax,Cx)}function Cx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Px(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zs:case Js:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ix(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function Lx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vh:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function Dx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ux(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rx(t),c=Px(t),h=Ix(t),u=Lx(t),m=Dx(t),x=bx(t),d=Mx(s),g=r.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(jo).join(`
`),f.length>0&&(f+=`
`)):(p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),f=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ki?yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=pu(o),o=Zd(o,t),o=Jd(o,t),a=pu(a),a=Zd(a,t),a=Jd(a,t),o=Kd(o),a=Kd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+p+o,v=_+f+a,b=Xd(r,r.VERTEX_SHADER,y),S=Xd(r,r.FRAGMENT_SHADER,v);r.attachShader(g,b),r.attachShader(g,S),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(I){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",z=r.getShaderInfoLog(b)||"",k=r.getShaderInfoLog(S)||"",X=N.trim(),G=z.trim(),Q=k.trim(),Y=!0,le=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,b,S);else{let ge=Yd(r,b,"vertex"),pe=Yd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ge+`
`+pe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||Q==="")&&(le=!1);le&&(I.diagnostics={runnable:Y,programLog:X,vertexShader:{log:G,prefix:p},fragmentShader:{log:Q,prefix:f}})}r.deleteShader(b),r.deleteShader(S),C=new Wr(r,g),T=Sx(r,g)}let C;this.getUniforms=function(){return C===void 0&&M(this),C};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,px)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var Nx=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=Nx++,this.code=e,this.usedTimes=0}};function Fx(i,e,t,n,r,s,o){let a=new Do,l=new mu,c=new Set,h=[],u=r.logarithmicDepthBuffer,m=r.vertexTextures,x=r.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,E,I,N,z){let k=N.fog,X=z.geometry,G=T.isMeshStandardMaterial?N.environment:null,Q=(T.isMeshStandardMaterial?t:e).get(T.envMap||G),Y=Q&&Q.mapping===qo?Q.image.height:null,le=d[T.type];T.precision!==null&&(x=r.getMaxPrecision(T.precision),x!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead."));let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=ge!==void 0?ge.length:0,Xe=0;X.morphAttributes.position!==void 0&&(Xe=1),X.morphAttributes.normal!==void 0&&(Xe=2),X.morphAttributes.color!==void 0&&(Xe=3);let at,ut,Ke,L;if(le){let rt=wi[le];at=rt.vertexShader,ut=rt.fragmentShader}else at=T.vertexShader,ut=T.fragmentShader,l.update(T),Ke=l.getVertexShaderID(T),L=l.getFragmentShaderID(T);let U=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),_e=z.isInstancedMesh===!0,ee=z.isBatchedMesh===!0,Re=!!T.map,St=!!T.matcap,P=!!Q,qe=!!T.aoMap,Oe=!!T.lightMap,Te=!!T.bumpMap,xe=!!T.normalMap,ft=!!T.displacementMap,ye=!!T.emissiveMap,Ve=!!T.metalnessMap,dt=!!T.roughnessMap,xt=T.anisotropy>0,R=T.clearcoat>0,w=T.dispersion>0,V=T.iridescence>0,J=T.sheen>0,j=T.transmission>0,Z=xt&&!!T.anisotropyMap,Pe=R&&!!T.clearcoatMap,ce=R&&!!T.clearcoatNormalMap,we=R&&!!T.clearcoatRoughnessMap,Ee=V&&!!T.iridescenceMap,se=V&&!!T.iridescenceThicknessMap,me=J&&!!T.sheenColorMap,Be=J&&!!T.sheenRoughnessMap,Ae=!!T.specularMap,fe=!!T.specularColorMap,We=!!T.specularIntensityMap,D=j&&!!T.transmissionMap,re=j&&!!T.thicknessMap,he=!!T.gradientMap,be=!!T.alphaMap,te=T.alphaTest>0,$=!!T.alphaHash,Se=!!T.extensions,Ge=ki;T.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let _t={shaderID:le,shaderType:T.type,shaderName:T.name,vertexShader:at,fragmentShader:ut,defines:T.defines,customVertexShaderID:Ke,customFragmentShaderID:L,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:ee,batchingColor:ee&&z._colorsTexture!==null,instancing:_e,instancingColor:_e&&z.instanceColor!==null,instancingMorph:_e&&z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ks,alphaToCoverage:!!T.alphaToCoverage,map:Re,matcap:St,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:Y,aoMap:qe,lightMap:Oe,bumpMap:Te,normalMap:xe,displacementMap:m&&ft,emissiveMap:ye,normalMapObjectSpace:xe&&T.normalMapType===yd,normalMapTangentSpace:xe&&T.normalMapType===_d,metalnessMap:Ve,roughnessMap:dt,anisotropy:xt,anisotropyMap:Z,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:we,dispersion:w,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:J,sheenColorMap:me,sheenRoughnessMap:Be,specularMap:Ae,specularColorMap:fe,specularIntensityMap:We,transmission:j,transmissionMap:D,thicknessMap:re,gradientMap:he,opaque:T.transparent===!1&&T.blending===zi&&T.alphaToCoverage===!1,alphaMap:be,alphaTest:te,alphaHash:$,combine:T.combine,mapUv:Re&&g(T.map.channel),aoMapUv:qe&&g(T.aoMap.channel),lightMapUv:Oe&&g(T.lightMap.channel),bumpMapUv:Te&&g(T.bumpMap.channel),normalMapUv:xe&&g(T.normalMap.channel),displacementMapUv:ft&&g(T.displacementMap.channel),emissiveMapUv:ye&&g(T.emissiveMap.channel),metalnessMapUv:Ve&&g(T.metalnessMap.channel),roughnessMapUv:dt&&g(T.roughnessMap.channel),anisotropyMapUv:Z&&g(T.anisotropyMap.channel),clearcoatMapUv:Pe&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(T.sheenRoughnessMap.channel),specularMapUv:Ae&&g(T.specularMap.channel),specularColorMapUv:fe&&g(T.specularColorMap.channel),specularIntensityMapUv:We&&g(T.specularIntensityMap.channel),transmissionMapUv:D&&g(T.transmissionMap.channel),thicknessMapUv:re&&g(T.thicknessMap.channel),alphaMapUv:be&&g(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||xt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Re||be),fog:!!k,useFog:T.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Re&&T.map.isVideoTexture===!0&&je.getTransfer(T.map.colorSpace)===ot,decodeVideoTextureEmissive:ye&&T.emissiveMap.isVideoTexture===!0&&je.getTransfer(T.emissiveMap.colorSpace)===ot,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===vi,flipSided:T.side===rn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Se&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&T.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function f(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)E.push(I),E.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(_(E,T),y(E,T),E.push(i.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function _(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function y(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){let E=d[T.type],I;if(E){let N=wi[E];I=Pd.clone(N.uniforms)}else I=T.uniforms;return I}function b(T,E){let I;for(let N=0,z=h.length;N<z;N++){let k=h[N];if(k.cacheKey===E){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Ux(i,E,T,s),h.push(I)),I}function S(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function M(T){l.remove(T)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:h,dispose:C}}function zx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ox(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,m,x,d,g,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:x,groupOrder:d,renderOrder:u.renderOrder,z:g,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=x,f.groupOrder=d,f.renderOrder=u.renderOrder,f.z=g,f.group=p),e++,f}function a(u,m,x,d,g,p){let f=o(u,m,x,d,g,p);x.transmission>0?n.push(f):x.transparent===!0?r.push(f):t.push(f)}function l(u,m,x,d,g,p){let f=o(u,m,x,d,g,p);x.transmission>0?n.unshift(f):x.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,m){t.length>1&&t.sort(u||Ox),n.length>1&&n.sort(m||jd),r.length>1&&r.sort(m||jd)}function h(){for(let u=e,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Bx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qd,i.set(n,[o])):r>=s.length?(o=new Qd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new st};break;case"SpotLight":t={position:new F,direction:new F,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wx(i){let e=new kx,t=Vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let r=new F,s=new wt,o=new wt;function a(c){let h=0,u=0,m=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let x=0,d=0,g=0,p=0,f=0,_=0,y=0,v=0,b=0,S=0,M=0;c.sort(Gx);for(let T=0,E=c.length;T<E;T++){let I=c[T],N=I.color,z=I.intensity,k=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*z,u+=N.g*z,m+=N.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);M++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,Y=t.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[x]=Y,n.directionalShadowMap[x]=X,n.directionalShadowMatrix[x]=I.shadow.matrix,_++}n.directional[x]=G,x++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[g]=G;let Q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[g]=Q.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=X,v++}g++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=G,p++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,Y=t.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[d]=Y,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=I.shadow.matrix,y++}n.point[d]=G,d++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[f]=G,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let C=n.hash;(C.directionalLength!==x||C.pointLength!==d||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==M)&&(n.directional.length=x,n.spot.length=g,n.rectArea.length=p,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=M,C.directionalLength=x,C.pointLength=d,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=M,n.version=Hx++)}function l(c,h){let u=0,m=0,x=0,d=0,g=0,p=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let y=c[f];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),u++}else if(y.isSpotLight){let v=n.spot[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let v=n.rectArea[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),d++}else if(y.isPointLight){let v=n.point[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function e0(i){let e=new Wx(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Xx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new e0(i),e.set(r,[a])):s>=o.length?(a=new e0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function Zx(i,e,t){let n=new Bo,r=new Qe,s=new Qe,o=new Lt,a=new ac({depthPacking:xd}),l=new cc,c={},h=t.maxTextureSize,u={[Fi]:rn,[rn]:Fi,[vi]:vi},m=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let d=new Dt;d.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Gt(d,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let f=this.type;this.render=function(S,M,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let T=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=f!==yi&&this.type===yi,k=f===yi&&this.type!==yi;for(let X=0,G=S.length;X<G;X++){let Q=S[X],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let le=Y.getFrameExtents();if(r.multiply(le),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/le.x),r.x=s.x*le.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/le.y),r.y=s.y*le.y,Y.mapSize.y=s.y)),Y.map===null||z===!0||k===!0){let pe=this.type!==yi?{minFilter:wn,magFilter:wn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Yn(r.x,r.y,pe),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ge=Y.getViewportCount();for(let pe=0;pe<ge;pe++){let Xe=Y.getViewport(pe);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),N.viewport(o),Y.updateMatrices(Q,pe),n=Y.getFrustum(),v(M,C,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===yi&&_(Y,C),Y.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(T,E,I)};function _(S,M){let C=e.update(g);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Yn(r.x,r.y)),m.uniforms.shadow_pass.value=S.map.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,C,m,g,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value=S.mapSize,x.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,C,x,g,null)}function y(S,M,C,T){let E=null,I=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=C.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=E.uuid,z=M.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let X=k[z];X===void 0&&(X=E.clone(),k[z]=X,M.addEventListener("dispose",b)),E=X}if(E.visible=M.visible,E.wireframe=M.wireframe,T===yi?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:u[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=C}return E}function v(S,M,C,T,E){if(S.visible===!1)return;if(S.layers.test(M.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===yi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let z=e.update(S),k=S.material;if(Array.isArray(k)){let X=z.groups;for(let G=0,Q=X.length;G<Q;G++){let Y=X[G],le=k[Y.materialIndex];if(le&&le.visible){let ge=y(S,le,T,E);S.onBeforeShadow(i,S,M,C,z,ge,Y),i.renderBufferDirect(C,null,z,ge,S,Y),S.onAfterShadow(i,S,M,C,z,ge,Y)}}}else if(k.visible){let X=y(S,k,T,E);S.onBeforeShadow(i,S,M,C,z,X,null),i.renderBufferDirect(C,null,z,X,S,null),S.onAfterShadow(i,S,M,C,z,X,null)}}let N=S.children;for(let z=0,k=N.length;z<k;z++)v(N[z],M,C,T,E)}function b(S){S.target.removeEventListener("dispose",b);for(let C in c){let T=c[C],E=S.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var Jx={[vc]:bc,[Mc]:Tc,[Sc]:Ec,[Bs]:wc,[bc]:vc,[Tc]:Mc,[Ec]:Sc,[wc]:Bs};function Kx(i,e){function t(){let D=!1,re=new Lt,he=null,be=new Lt(0,0,0,0);return{setMask:function(te){he!==te&&!D&&(i.colorMask(te,te,te,te),he=te)},setLocked:function(te){D=te},setClear:function(te,$,Se,Ge,_t){_t===!0&&(te*=Ge,$*=Ge,Se*=Ge),re.set(te,$,Se,Ge),be.equals(re)===!1&&(i.clearColor(te,$,Se,Ge),be.copy(re))},reset:function(){D=!1,he=null,be.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,he=null,be=null,te=null;return{setReversed:function($){if(re!==$){let Se=e.get("EXT_clip_control");$?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),re=$;let Ge=te;te=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function($){$?U(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function($){he!==$&&!D&&(i.depthMask($),he=$)},setFunc:function($){if(re&&($=Jx[$]),be!==$){switch($){case vc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=$}},setLocked:function($){D=$},setClear:function($){te!==$&&(re&&($=1-$),i.clearDepth($),te=$)},reset:function(){D=!1,he=null,be=null,te=null,re=!1}}}function r(){let D=!1,re=null,he=null,be=null,te=null,$=null,Se=null,Ge=null,_t=null;return{setTest:function(rt){D||(rt?U(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(rt){re!==rt&&!D&&(i.stencilMask(rt),re=rt)},setFunc:function(rt,Ri,fi){(he!==rt||be!==Ri||te!==fi)&&(i.stencilFunc(rt,Ri,fi),he=rt,be=Ri,te=fi)},setOp:function(rt,Ri,fi){($!==rt||Se!==Ri||Ge!==fi)&&(i.stencilOp(rt,Ri,fi),$=rt,Se=Ri,Ge=fi)},setLocked:function(rt){D=rt},setClear:function(rt){_t!==rt&&(i.clearStencil(rt),_t=rt)},reset:function(){D=!1,re=null,he=null,be=null,te=null,$=null,Se=null,Ge=null,_t=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,x=[],d=null,g=!1,p=null,f=null,_=null,y=null,v=null,b=null,S=null,M=new st(0,0,0),C=0,T=!1,E=null,I=null,N=null,z=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=Q>=2);let le=null,ge={},pe=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),at=new Lt().fromArray(pe),ut=new Lt().fromArray(Xe);function Ke(D,re,he,be){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(D,$),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<he;Se++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let L={};L[i.TEXTURE_2D]=Ke(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=Ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=Ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=Ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Bs),Te(!1),xe(zh),U(i.CULL_FACE),qe(Bi);function U(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function oe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function _e(D,re){return u[D]!==re?(i.bindFramebuffer(D,re),u[D]=re,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ee(D,re){let he=x,be=!1;if(D){he=m.get(re),he===void 0&&(he=[],m.set(re,he));let te=D.textures;if(he.length!==te.length||he[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Se=te.length;$<Se;$++)he[$]=i.COLOR_ATTACHMENT0+$;he.length=te.length,be=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,be=!0);be&&i.drawBuffers(he)}function Re(D){return d!==D?(i.useProgram(D),d=D,!0):!1}let St={[ps]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};St[Xf]=i.MIN,St[qf]=i.MAX;let P={[Yf]:i.ZERO,[Zf]:i.ONE,[Jf]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[$f]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(D,re,he,be,te,$,Se,Ge,_t,rt){if(D===Bi){g===!0&&(oe(i.BLEND),g=!1);return}if(g===!1&&(U(i.BLEND),g=!0),D!==Hf){if(D!==p||rt!==T){if((f!==ps||v!==ps)&&(i.blendEquation(i.FUNC_ADD),f=ps,v=ps),rt)switch(D){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,b=null,S=null,M.set(0,0,0),C=0,p=D,T=rt}return}te=te||re,$=$||he,Se=Se||be,(re!==f||te!==v)&&(i.blendEquationSeparate(St[re],St[te]),f=re,v=te),(he!==_||be!==y||$!==b||Se!==S)&&(i.blendFuncSeparate(P[he],P[be],P[$],P[Se]),_=he,y=be,b=$,S=Se),(Ge.equals(M)===!1||_t!==C)&&(i.blendColor(Ge.r,Ge.g,Ge.b,_t),M.copy(Ge),C=_t),p=D,T=!1}function Oe(D,re){D.side===vi?oe(i.CULL_FACE):U(i.CULL_FACE);let he=D.side===rn;re&&(he=!he),Te(he),D.blending===zi&&D.transparent===!1?qe(Bi):qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let be=D.stencilWrite;a.setTest(be),be&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){E!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),E=D)}function xe(D){D!==Bf?(U(i.CULL_FACE),D!==I&&(D===zh?i.cullFace(i.BACK):D===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),I=D}function ft(D){D!==N&&(G&&i.lineWidth(D),N=D)}function ye(D,re,he){D?(U(i.POLYGON_OFFSET_FILL),(z!==re||k!==he)&&(i.polygonOffset(re,he),z=re,k=he)):oe(i.POLYGON_OFFSET_FILL)}function Ve(D){D?U(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function dt(D){D===void 0&&(D=i.TEXTURE0+X-1),le!==D&&(i.activeTexture(D),le=D)}function xt(D,re,he){he===void 0&&(le===null?he=i.TEXTURE0+X-1:he=le);let be=ge[he];be===void 0&&(be={type:void 0,texture:void 0},ge[he]=be),(be.type!==D||be.texture!==re)&&(le!==he&&(i.activeTexture(he),le=he),i.bindTexture(D,re||L[D]),be.type=D,be.texture=re)}function R(){let D=ge[le];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){at.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function Be(D){ut.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ut.copy(D))}function Ae(D,re){let he=c.get(re);he===void 0&&(he=new WeakMap,c.set(re,he));let be=he.get(D);be===void 0&&(be=i.getUniformBlockIndex(re,D.name),he.set(D,be))}function fe(D,re){let be=c.get(re).get(D);l.get(re)!==be&&(i.uniformBlockBinding(re,be,D.__bindingPointIndex),l.set(re,be))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,ge={},u={},m=new WeakMap,x=[],d=null,g=!1,p=null,f=null,_=null,y=null,v=null,b=null,S=null,M=new st(0,0,0),C=0,T=!1,E=null,I=null,N=null,z=null,k=null,at.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:U,disable:oe,bindFramebuffer:_e,drawBuffers:ee,useProgram:Re,setBlending:qe,setMaterial:Oe,setFlipSided:Te,setCullFace:xe,setLineWidth:ft,setPolygonOffset:ye,setScissorTest:Ve,activeTexture:dt,bindTexture:xt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Ee,texImage3D:se,updateUBOMapping:Ae,uniformBlockBinding:fe,texStorage2D:ce,texStorage3D:we,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:me,viewport:Be,reset:We}}function $x(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,u,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,w){return x?new OffscreenCanvas(R,w):Po("canvas")}function g(R,w,V){let J=1,j=xt(R);if((j.width>V||j.height>V)&&(J=V/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*j.width),Pe=Math.floor(J*j.height);u===void 0&&(u=d(Z,Pe));let ce=w?d(Z,Pe):u;return ce.width=Z,ce.height=Pe,ce.getContext("2d").drawImage(R,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Pe+")."),ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){return R.generateMipmaps}function f(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,V,J,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let Pe=j?Co:je.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Pe===ot?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,w){let V;return R?w===null||w===Ms||w===kr?V=i.DEPTH24_STENCIL8:w===Si?V=i.DEPTH32F_STENCIL8:w===Or&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ms||w===kr?V=i.DEPTH_COMPONENT24:w===Si?V=i.DEPTH_COMPONENT32F:w===Or&&(V=i.DEPTH_COMPONENT16),V}function b(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function M(R){let w=R.target;w.removeEventListener("dispose",M),E(w)}function C(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,J=m.get(V);if(J){let j=J[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(R),Object.keys(J).length===0&&m.delete(V)}n.remove(R)}function T(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,J=m.get(V);delete J[w.__cacheKey],o.memory.textures--}function E(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let j=0;j<w.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[J][j]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let J=0,j=V.length;J<j;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(R)}let I=0;function N(){I=0}function z(){let R=I;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function k(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){let V=n.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function G(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){L(V,R,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Q(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){L(V,R,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function Y(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){U(V,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let le={[Ir]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},ge={[wn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[Yo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},pe={[vd]:i.NEVER,[Ed]:i.ALWAYS,[bd]:i.LESS,[$h]:i.LEQUAL,[Md]:i.EQUAL,[Td]:i.GEQUAL,[Sd]:i.GREATER,[wd]:i.NOTEQUAL};function Xe(R,w){if(w.type===Si&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===Rc||w.magFilter===Yo||w.magFilter===bi||w.minFilter===kn||w.minFilter===Rc||w.minFilter===Yo||w.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,le[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,le[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,le[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wn||w.minFilter!==Yo&&w.minFilter!==bi||w.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function at(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let J=w.source,j=m.get(J);j===void 0&&(j={},m.set(J,j));let Z=k(w);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[Z].usedTimes++;let Pe=j[R.__cacheKey];Pe!==void 0&&(j[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&T(w)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return V}function ut(R,w,V){return Math.floor(Math.floor(R/V)/w)}function Ke(R,w,V,J){let Z=R.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,J,w.data);else{Z.sort((se,me)=>se.start-me.start);let Pe=0;for(let se=1;se<Z.length;se++){let me=Z[Pe],Be=Z[se],Ae=me.start+me.count,fe=ut(Be.start,w.width,4),We=ut(me.start,w.width,4);Be.start<=Ae+1&&fe===We&&ut(Be.start+Be.count-1,w.width,4)===fe?me.count=Math.max(me.count,Be.start+Be.count-me.start):(++Pe,Z[Pe]=Be)}Z.length=Pe+1;let ce=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let se=0,me=Z.length;se<me;se++){let Be=Z[se],Ae=Math.floor(Be.start/4),fe=Math.ceil(Be.count/4),We=Ae%w.width,D=Math.floor(Ae/w.width),re=fe,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,We,D,re,he,V,J,w.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ce),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function L(R,w,V){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let j=at(R,w),Z=w.source;t.bindTexture(J,R.__webglTexture,i.TEXTURE0+V);let Pe=n.get(Z);if(Z.version!==Pe.__version||j===!0){t.activeTexture(i.TEXTURE0+V);let ce=je.getPrimaries(je.workingColorSpace),we=w.colorSpace===Vi?null:je.getPrimaries(w.colorSpace),Ee=w.colorSpace===Vi||ce===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=g(w.image,!1,r.maxTextureSize);se=dt(w,se);let me=s.convert(w.format,w.colorSpace),Be=s.convert(w.type),Ae=y(w.internalFormat,me,Be,w.colorSpace,w.isVideoTexture);Xe(J,w);let fe,We=w.mipmaps,D=w.isVideoTexture!==!0,re=Pe.__version===void 0||j===!0,he=Z.dataReady,be=b(w,se);if(w.isDepthTexture)Ae=v(w.format===Vr,w.type),re&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,me,Be,null));else if(w.isDataTexture)if(We.length>0){D&&re&&t.texStorage2D(i.TEXTURE_2D,be,Ae,We[0].width,We[0].height);for(let te=0,$=We.length;te<$;te++)fe=We[te],D?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,me,Be,fe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,me,Be,fe.data);w.generateMipmaps=!1}else D?(re&&t.texStorage2D(i.TEXTURE_2D,be,Ae,se.width,se.height),he&&Ke(w,se,me,Be)):t.texImage2D(i.TEXTURE_2D,0,Ae,se.width,se.height,0,me,Be,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){D&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,We[0].width,We[0].height,se.depth);for(let te=0,$=We.length;te<$;te++)if(fe=We[te],w.format!==Jn)if(me!==null)if(D){if(he)if(w.layerUpdates.size>0){let Se=su(fe.width,fe.height,w.format,w.type);for(let Ge of w.layerUpdates){let _t=fe.data.subarray(Ge*Se/fe.data.BYTES_PER_ELEMENT,(Ge+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ge,fe.width,fe.height,1,me,_t)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,me,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,se.depth,me,Be,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ae,fe.width,fe.height,se.depth,0,me,Be,fe.data)}else{D&&re&&t.texStorage2D(i.TEXTURE_2D,be,Ae,We[0].width,We[0].height);for(let te=0,$=We.length;te<$;te++)fe=We[te],w.format!==Jn?me!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,me,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,fe.width,fe.height,me,Be,fe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,fe.width,fe.height,0,me,Be,fe.data)}else if(w.isDataArrayTexture)if(D){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,se.width,se.height,se.depth),he)if(w.layerUpdates.size>0){let te=su(se.width,se.height,w.format,w.type);for(let $ of w.layerUpdates){let Se=se.data.subarray($*te/se.data.BYTES_PER_ELEMENT,($+1)*te/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,me,Be,Se)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Be,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,se.width,se.height,se.depth,0,me,Be,se.data);else if(w.isData3DTexture)D?(re&&t.texStorage3D(i.TEXTURE_3D,be,Ae,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Be,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,se.width,se.height,se.depth,0,me,Be,se.data);else if(w.isFramebufferTexture){if(re)if(D)t.texStorage2D(i.TEXTURE_2D,be,Ae,se.width,se.height);else{let te=se.width,$=se.height;for(let Se=0;Se<be;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,te,$,0,me,Be,null),te>>=1,$>>=1}}else if(We.length>0){if(D&&re){let te=xt(We[0]);t.texStorage2D(i.TEXTURE_2D,be,Ae,te.width,te.height)}for(let te=0,$=We.length;te<$;te++)fe=We[te],D?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me,Be,fe):t.texImage2D(i.TEXTURE_2D,te,Ae,me,Be,fe);w.generateMipmaps=!1}else if(D){if(re){let te=xt(se);t.texStorage2D(i.TEXTURE_2D,be,Ae,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Be,se)}else t.texImage2D(i.TEXTURE_2D,0,Ae,me,Be,se);p(w)&&f(J),Pe.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function U(R,w,V){if(w.image.length!==6)return;let J=at(R,w),j=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Z=n.get(j);if(j.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Pe=je.getPrimaries(je.workingColorSpace),ce=w.colorSpace===Vi?null:je.getPrimaries(w.colorSpace),we=w.colorSpace===Vi||Pe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,me=[];for(let $=0;$<6;$++)!Ee&&!se?me[$]=g(w.image[$],!0,r.maxCubemapSize):me[$]=se?w.image[$].image:w.image[$],me[$]=dt(w,me[$]);let Be=me[0],Ae=s.convert(w.format,w.colorSpace),fe=s.convert(w.type),We=y(w.internalFormat,Ae,fe,w.colorSpace),D=w.isVideoTexture!==!0,re=Z.__version===void 0||J===!0,he=j.dataReady,be=b(w,Be);Xe(i.TEXTURE_CUBE_MAP,w);let te;if(Ee){D&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,We,Be.width,Be.height);for(let $=0;$<6;$++){te=me[$].mipmaps;for(let Se=0;Se<te.length;Se++){let Ge=te[Se];w.format!==Jn?Ae!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Ge.width,Ge.height,Ae,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Ge.width,Ge.height,Ae,fe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,We,Ge.width,Ge.height,0,Ae,fe,Ge.data)}}}else{if(te=w.mipmaps,D&&re){te.length>0&&be++;let $=xt(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,We,$.width,$.height)}for(let $=0;$<6;$++)if(se){D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,me[$].width,me[$].height,Ae,fe,me[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,me[$].width,me[$].height,0,Ae,fe,me[$].data);for(let Se=0;Se<te.length;Se++){let _t=te[Se].image[$].image;D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,_t.width,_t.height,Ae,fe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,We,_t.width,_t.height,0,Ae,fe,_t.data)}}else{D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ae,fe,me[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Ae,fe,me[$]);for(let Se=0;Se<te.length;Se++){let Ge=te[Se];D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,Ae,fe,Ge.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,We,Ae,fe,Ge.image[$])}}}p(w)&&f(i.TEXTURE_CUBE_MAP),Z.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function oe(R,w,V,J,j,Z){let Pe=s.convert(V.format,V.colorSpace),ce=s.convert(V.type),we=y(V.internalFormat,Pe,ce,V.colorSpace),Ee=n.get(w),se=n.get(V);if(se.__renderTarget=w,!Ee.__hasExternalTextures){let me=Math.max(1,w.width>>Z),Be=Math.max(1,w.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,we,me,Be,w.depth,0,Pe,ce,null):t.texImage2D(j,Z,we,me,Be,0,Pe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,se.__webglTexture,0,ft(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,se.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=v(w.stencilBuffer,j),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=ft(w);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Z,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let J=w.textures;for(let j=0;j<J.length;j++){let Z=J[j],Pe=s.convert(Z.format,Z.colorSpace),ce=s.convert(Z.type),we=y(Z.internalFormat,Pe,ce,Z.colorSpace),Ee=ft(w);V&&ye(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,w.width,w.height):ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let j=J.__webglTexture,Z=ft(w);if(w.depthTexture.format===Lr)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===Vr)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Re(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=R.texture.mipmaps;J&&J.length>0?ee(w.__webglFramebuffer[0],R):ee(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),_e(w.__webglDepthbuffer[J],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else{let J=R.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),_e(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,w,V){let J=n.get(R);w!==void 0&&oe(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Re(R)}function P(R){let w=R.texture,V=n.get(R),J=n.get(w);R.addEventListener("dispose",M);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Pe=j.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ce]=[];for(let we=0;we<w.mipmaps.length;we++)V.__webglFramebuffer[ce][we]=i.createFramebuffer()}else V.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)V.__webglFramebuffer[ce]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ce=0,we=j.length;ce<we;ce++){let Ee=n.get(j[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){let we=j[ce];V.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let Ee=s.convert(we.format,we.colorSpace),se=s.convert(we.type),me=y(we.internalFormat,Ee,se,we.colorSpace,R.isXRRenderTarget===!0),Be=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,V.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,w);for(let ce=0;ce<6;ce++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)oe(V.__webglFramebuffer[ce][we],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else oe(V.__webglFramebuffer[ce],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ce=0,we=j.length;ce<we;ce++){let Ee=j[ce],se=n.get(Ee),me=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,se.__webglTexture),Xe(me,Ee),oe(V.__webglFramebuffer,R,Ee,i.COLOR_ATTACHMENT0+ce,me,0),p(Ee)&&f(me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,J.__webglTexture),Xe(ce,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)oe(V.__webglFramebuffer[we],R,w,i.COLOR_ATTACHMENT0,ce,we);else oe(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ce,0);p(w)&&f(ce),t.unbindTexture()}R.depthBuffer&&Re(R)}function qe(R){let w=R.textures;for(let V=0,J=w.length;V<J;V++){let j=w[V];if(p(j)){let Z=_(R),Pe=n.get(j).__webglTexture;t.bindTexture(Z,Pe),f(Z),t.unbindTexture()}}}let Oe=[],Te=[];function xe(R){if(R.samples>0){if(ye(R)===!1){let w=R.textures,V=R.width,J=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),ce=w.length>1;if(ce)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let we=R.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let se=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,j,i.NEAREST),l===!0&&(Oe.length=0,Te.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ee),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(Z),Te.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let se=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ft(R){return Math.min(r.maxSamples,R.samples)}function ye(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function dt(R,w){let V=R.colorSpace,J=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ks&&V!==Vi&&(je.getTransfer(V)===ot?(J!==Jn||j!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=St,this.setupRenderTarget=P,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ye}function jx(i,e){function t(n,r=Vi){let s,o=je.getTransfer(r);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Zh)return i.RGB;if(n===Jn)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===Kh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===Ko||n===$o)if(o===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===zc||n===Oc||n===Bc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Vc||n===Hc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kc||n===Vc)return o===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===il)return o===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Qx,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends Oi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,x=null,d=null,g=typeof XRWebGLBinding<"u",p=new xu,f={},_=t.getContextAttributes(),y=null,v=null,b=[],S=[],M=new Qe,C=null,T=new Ht;T.viewport=new Lt;let E=new Ht;E.viewport=new Lt;let I=[T,E],N=new yc,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let U=b[L];return U===void 0&&(U=new Nr,b[L]=U),U.getTargetRaySpace()},this.getControllerGrip=function(L){let U=b[L];return U===void 0&&(U=new Nr,b[L]=U),U.getGripSpace()},this.getHand=function(L){let U=b[L];return U===void 0&&(U=new Nr,b[L]=U),U.getHandSpace()};function X(L){let U=S.indexOf(L.inputSource);if(U===-1)return;let oe=b[U];oe!==void 0&&(oe.update(L.inputSource,L.frame,c||o),oe.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Q);for(let L=0;L<b.length;L++){let U=S[L];U!==null&&(S[L]=null,b[L].disconnect(U))}z=null,k=null,p.reset();for(let L in f)delete f[L];e.setRenderTarget(y),x=null,m=null,u=null,r=null,v=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,_e=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Vr:Lr,_e=_.stencil?kr:Ms);let Re={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=this.getBinding(),m=u.createProjectionLayer(Re),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new Yn(m.textureWidth,m.textureHeight,{format:Jn,type:Mi,depthTexture:new ko(m.textureWidth,m.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new Yn(x.framebufferWidth,x.framebufferHeight,{format:Jn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ke.setContext(r),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(L){for(let U=0;U<L.removed.length;U++){let oe=L.removed[U],_e=S.indexOf(oe);_e>=0&&(S[_e]=null,b[_e].disconnect(oe))}for(let U=0;U<L.added.length;U++){let oe=L.added[U],_e=S.indexOf(oe);if(_e===-1){for(let Re=0;Re<b.length;Re++)if(Re>=S.length){S.push(oe),_e=Re;break}else if(S[Re]===null){S[Re]=oe,_e=Re;break}if(_e===-1)break}let ee=b[_e];ee&&ee.connect(oe)}}let Y=new F,le=new F;function ge(L,U,oe){Y.setFromMatrixPosition(U.matrixWorld),le.setFromMatrixPosition(oe.matrixWorld);let _e=Y.distanceTo(le),ee=U.projectionMatrix.elements,Re=oe.projectionMatrix.elements,St=ee[14]/(ee[10]-1),P=ee[14]/(ee[10]+1),qe=(ee[9]+1)/ee[5],Oe=(ee[9]-1)/ee[5],Te=(ee[8]-1)/ee[0],xe=(Re[8]+1)/Re[0],ft=St*Te,ye=St*xe,Ve=_e/(-Te+xe),dt=Ve*-Te;if(U.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(dt),L.translateZ(Ve),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ee[10]===-1)L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let xt=St+Ve,R=P+Ve,w=ft-dt,V=ye+(_e-dt),J=qe*P/R*xt,j=Oe*P/R*xt;L.projectionMatrix.makePerspective(w,V,J,j,xt,R),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function pe(L,U){U===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(U.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let U=L.near,oe=L.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),N.near=E.near=T.near=U,N.far=E.far=T.far=oe,(z!==N.near||k!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,k=N.far),N.layers.mask=L.layers.mask|6,T.layers.mask=N.layers.mask&3,E.layers.mask=N.layers.mask&5;let _e=L.parent,ee=N.cameras;pe(N,_e);for(let Re=0;Re<ee.length;Re++)pe(ee[Re],_e);ee.length===2?ge(N,T,E):N.projectionMatrix.copy(T.projectionMatrix),Xe(L,N,_e)};function Xe(L,U,oe){oe===null?L.matrix.copy(U.matrixWorld):(L.matrix.copy(oe.matrixWorld),L.matrix.invert(),L.matrix.multiply(U.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Ka*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(m===null&&x===null))return l},this.setFoveation=function(L){l=L,m!==null&&(m.fixedFoveation=L),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=L)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(L){return f[L]};let at=null;function ut(L,U){if(h=U.getViewerPose(c||o),d=U,h!==null){let oe=h.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let _e=!1;oe.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let P=0;P<oe.length;P++){let qe=oe[P],Oe=null;if(x!==null)Oe=x.getViewport(qe);else{let xe=u.getViewSubImage(m,qe);Oe=xe.viewport,P===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let Te=I[P];Te===void 0&&(Te=new Ht,Te.layers.enable(P),Te.viewport=new Lt,I[P]=Te),Te.matrix.fromArray(qe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(qe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),P===0&&(N.matrix.copy(Te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(Te)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let P=u.getDepthInformation(oe[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(ee&&ee.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<oe.length;P++){let qe=oe[P].camera;if(qe){let Oe=f[qe];Oe||(Oe=new Vo,f[qe]=Oe);let Te=u.getCameraImage(qe);Oe.sourceTexture=Te}}}}for(let oe=0;oe<b.length;oe++){let _e=S[oe],ee=b[oe];_e!==null&&ee!==void 0&&ee.update(_e,U,c||o)}at&&at(L,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let Ke=new t0;Ke.setAnimationLoop(ut),this.setAnimationLoop=function(L){at=L},this.dispose=function(){}}},js=new Zn,t2=new wt;function n2(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,tu(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,_,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),u(p,f)):f.isMeshPhongMaterial?(s(p,f),h(p,f)):f.isMeshStandardMaterial?(s(p,f),m(p,f),f.isMeshPhysicalMaterial&&x(p,f,v)):f.isMeshMatcapMaterial?(s(p,f),d(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),g(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,_,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===rn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===rn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,v=_.envMapRotation;y&&(p.envMap.value=y,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),p.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(js)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=y*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function x(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function i2(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(d(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(_,b);let S=e.render.frame;s[_.id]!==S&&(m(_),s[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),b=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let y=r[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,M=v.length;S<M;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let T=0,E=C.length;T<E;T++){let I=C[T];if(x(I,S,T,b)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],k=0;for(let X=0;X<z.length;X++){let G=z[X],Q=g(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+k,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(_,y,v,b){let S=_.value,M=y+"_"+v;if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:b[M]=S.clone(),!0;{let C=b[M];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[M]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function d(_){let y=_.uniforms,v=0,b=16;for(let M=0,C=y.length;M<C;M++){let T=Array.isArray(y[M])?y[M]:[y[M]];for(let E=0,I=T.length;E<I;E++){let N=T[E],z=Array.isArray(N.value)?N.value:[N.value];for(let k=0,X=z.length;k<X;k++){let G=z[k],Q=g(G),Y=v%b,le=Y%Q.boundary,ge=Y+le;v+=le,ge!==0&&b-ge<Q.storage&&(v+=b-ge),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Q.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var pl=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let d=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Bn;let S=0,M=0,C=null,T=-1,E=null,I=new Lt,N=new Lt,z=null,k=new st(0),X=0,G=t.width,Q=t.height,Y=1,le=null,ge=null,pe=new Lt(0,0,G,Q),Xe=new Lt(0,0,G,Q),at=!1,ut=new Bo,Ke=!1,L=!1,U=new wt,oe=new F,_e=new Lt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function St(){return C===null?Y:1}let P=n;function qe(A,O){return t.getContext(A,O)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",te,!1),P===null){let O="webgl2";if(P=qe(O,A),P===null)throw qe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Oe,Te,xe,ft,ye,Ve,dt,xt,R,w,V,J,j,Z,Pe,ce,we,Ee,se,me,Be,Ae,fe,We;function D(){Oe=new bg(P),Oe.init(),Ae=new jx(P,Oe),Te=new pg(P,Oe,e,Ae),xe=new Kx(P,Oe),Te.reversedDepthBuffer&&m&&xe.buffers.depth.setReversed(!0),ft=new wg(P),ye=new zx,Ve=new $x(P,Oe,xe,ye,Te,Ae,ft),dt=new gg(v),xt=new vg(v),R=new Pp(P),fe=new fg(P,R),w=new Mg(P,R,ft,fe),V=new Eg(P,w,R,ft),se=new Tg(P,Te,Ve),ce=new mg(ye),J=new Fx(v,dt,xt,Oe,Te,fe,ce),j=new n2(v,ye),Z=new Bx,Pe=new Xx(Oe),Ee=new ug(v,dt,xt,xe,V,x,l),we=new Zx(v,V,Te),We=new i2(P,ft,Te,xe),me=new dg(P,Oe,ft),Be=new Sg(P,Oe,ft),ft.programs=J.programs,v.capabilities=Te,v.extensions=Oe,v.properties=ye,v.renderLists=Z,v.shadowMap=we,v.state=xe,v.info=ft}D();let re=new _u(v,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(G,Q,!1))},this.getSize=function(A){return A.set(G,Q)},this.setSize=function(A,O,W=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Q=O,t.width=Math.floor(A*Y),t.height=Math.floor(O*Y),W===!0&&(t.style.width=A+"px",t.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(G*Y,Q*Y).floor()},this.setDrawingBufferSize=function(A,O,W){G=A,Q=O,Y=W,t.width=Math.floor(A*W),t.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,O,W,q){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,O,W,q),xe.viewport(I.copy(pe).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(Xe)},this.setScissor=function(A,O,W,q){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,O,W,q),xe.scissor(N.copy(Xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(A){xe.setScissorTest(at=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,W=!0){let q=0;if(A){let B=!1;if(C!==null){let ne=C.texture.format;B=ne===Nc||ne===Uc||ne===Dc}if(B){let ne=C.texture.type,de=ne===Mi||ne===Ms||ne===Or||ne===kr||ne===Ic||ne===Lc,Me=Ee.getClearColor(),ve=Ee.getClearAlpha(),Fe=Me.r,ke=Me.g,Ue=Me.b;de?(d[0]=Fe,d[1]=ke,d[2]=Ue,d[3]=ve,P.clearBufferuiv(P.COLOR,0,d)):(g[0]=Fe,g[1]=ke,g[2]=Ue,g[3]=ve,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}O&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),Z.dispose(),Pe.dispose(),ye.dispose(),dt.dispose(),xt.dispose(),V.dispose(),fe.dispose(),We.dispose(),J.dispose(),re.dispose(),re.removeEventListener("sessionstart",fi),re.removeEventListener("sessionend",Du),Ts.stop()};function he(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=ft.autoReset,O=we.enabled,W=we.autoUpdate,q=we.needsUpdate,B=we.type;D(),ft.autoReset=A,we.enabled=O,we.autoUpdate=W,we.needsUpdate=q,we.type=B}function te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){let O=A.target;O.removeEventListener("dispose",$),Se(O)}function Se(A){Ge(A),ye.remove(A)}function Ge(A){let O=ye.get(A).programs;O!==void 0&&(O.forEach(function(W){J.releaseProgram(W)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,q,B,ne){O===null&&(O=ee);let de=B.isMesh&&B.matrixWorld.determinant()<0,Me=D0(A,O,W,q,B);xe.setMaterial(q,de);let ve=W.index,Fe=1;if(q.wireframe===!0){if(ve=w.getWireframeAttribute(W),ve===void 0)return;Fe=2}let ke=W.drawRange,Ue=W.attributes.position,Ze=ke.start*Fe,ct=(ke.start+ke.count)*Fe;ne!==null&&(Ze=Math.max(Ze,ne.start*Fe),ct=Math.min(ct,(ne.start+ne.count)*Fe)),ve!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,ve.count)):Ue!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,Ue.count));let It=ct-Ze;if(It<0||It===1/0)return;fe.setup(B,q,Me,W,ve);let vt,pt=me;if(ve!==null&&(vt=R.get(ve),pt=Be,pt.setIndex(vt)),B.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*St()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(B.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),xe.setLineWidth(Ne*St()),B.isLineSegments?pt.setMode(P.LINES):B.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else B.isPoints?pt.setMode(P.POINTS):B.isSprite&&pt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,At=B._multiDrawCounts,it=B._multiDrawCount,Pn=ve?R.get(ve).bytesPerElement:1,or=ye.get(q).currentProgram.getUniforms();for(let In=0;In<it;In++)or.setValue(P,"_gl_DrawID",In),pt.render(Ne[In]/Pn,At[In])}else if(B.isInstancedMesh)pt.renderInstances(Ze,It,B.count);else if(W.isInstancedBufferGeometry){let Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,Ne);pt.renderInstances(Ze,It,At)}else pt.render(Ze,It)};function _t(A,O,W){A.transparent===!0&&A.side===vi&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,ha(A,O,W),A.side=Fi,A.needsUpdate=!0,ha(A,O,W),A.side=vi):ha(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),f=Pe.get(W),f.init(O),y.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let q=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let Me=ne[de];_t(Me,W,B),q.add(Me)}else _t(ne,W,B),q.add(ne)}),f=y.pop(),q},this.compileAsync=function(A,O,W=null){let q=this.compile(A,O,W);return new Promise(B=>{function ne(){if(q.forEach(function(de){ye.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){B(A);return}setTimeout(ne,10)}Oe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let rt=null;function Ri(A){rt&&rt(A)}function fi(){Ts.stop()}function Du(){Ts.start()}let Ts=new t0;Ts.setAnimationLoop(Ri),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(A){rt=A,re.setAnimationLoop(A),A===null?Ts.stop():Ts.start()},re.addEventListener("sessionstart",fi),re.addEventListener("sessionend",Du),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(O),O=re.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,C),f=Pe.get(A,y.length),f.init(O),y.push(f),U.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ut.setFromProjectionMatrix(U,ri,O.reversedDepth),L=this.localClippingEnabled,Ke=ce.init(this.clippingPlanes,L),p=Z.get(A,_.length),p.init(),_.push(p),re.enabled===!0&&re.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&Fl(ne,O,-1/0,v.sortObjects)}Fl(A,O,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(le,ge),Re=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Re&&Ee.addToRenderList(p,A),this.info.render.frame++,Ke===!0&&ce.beginShadows();let W=f.state.shadowsArray;we.render(W,A,O),Ke===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,B=p.transmissive;if(f.setupLights(),O.isArrayCamera){let ne=O.cameras;if(B.length>0)for(let de=0,Me=ne.length;de<Me;de++){let ve=ne[de];Nu(q,B,A,ve)}Re&&Ee.render(A);for(let de=0,Me=ne.length;de<Me;de++){let ve=ne[de];Uu(p,A,ve,ve.viewport)}}else B.length>0&&Nu(q,B,A,O),Re&&Ee.render(A),Uu(p,A,O);C!==null&&M===0&&(Ve.updateMultisampleRenderTarget(C),Ve.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,O),fe.resetDefaultState(),T=-1,E=null,y.pop(),y.length>0?(f=y[y.length-1],Ke===!0&&ce.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Fl(A,O,W,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ut.intersectsSprite(A)){q&&_e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(U);let de=V.update(A),Me=A.material;Me.visible&&p.push(A,de,Me,W,_e.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ut.intersectsObject(A))){let de=V.update(A),Me=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_e.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),_e.copy(de.boundingSphere.center)),_e.applyMatrix4(A.matrixWorld).applyMatrix4(U)),Array.isArray(Me)){let ve=de.groups;for(let Fe=0,ke=ve.length;Fe<ke;Fe++){let Ue=ve[Fe],Ze=Me[Ue.materialIndex];Ze&&Ze.visible&&p.push(A,de,Ze,W,_e.z,Ue)}}else Me.visible&&p.push(A,de,Me,W,_e.z,null)}}let ne=A.children;for(let de=0,Me=ne.length;de<Me;de++)Fl(ne[de],O,W,q)}function Uu(A,O,W,q){let B=A.opaque,ne=A.transmissive,de=A.transparent;f.setupLightsView(W),Ke===!0&&ce.setGlobalState(v.clippingPlanes,W),q&&xe.viewport(I.copy(q)),B.length>0&&la(B,O,W),ne.length>0&&la(ne,O,W),de.length>0&&la(de,O,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Nu(A,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Br:Mi,minFilter:bi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ne=f.state.transmissionRenderTarget[q.id],de=q.viewport||I;ne.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),ve=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(k),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Re&&Ee.render(W);let ke=v.toneMapping;v.toneMapping=ki;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),Ke===!0&&ce.setGlobalState(v.clippingPlanes,q),la(A,W,q),Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ct=0,It=O.length;ct<It;ct++){let vt=O[ct],pt=vt.object,Ne=vt.geometry,At=vt.material,it=vt.group;if(At.side===vi&&pt.layers.test(q.layers)){let Pn=At.side;At.side=rn,At.needsUpdate=!0,Fu(pt,W,q,Ne,At,it),At.side=Pn,At.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne))}v.setRenderTarget(Me,ve,Fe),v.setClearColor(k,X),Ue!==void 0&&(q.viewport=Ue),v.toneMapping=ke}function la(A,O,W){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ne=A.length;B<ne;B++){let de=A[B],Me=de.object,ve=de.geometry,Fe=de.group,ke=de.material;ke.allowOverride===!0&&q!==null&&(ke=q),Me.layers.test(W.layers)&&Fu(Me,O,W,ve,ke,Fe)}}function Fu(A,O,W,q,B,ne){A.onBeforeRender(v,O,W,q,B,ne),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,O,W,q,A,ne),B.transparent===!0&&B.side===vi&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,A,ne),B.side=Fi,B.needsUpdate=!0,v.renderBufferDirect(W,O,q,B,A,ne),B.side=vi):v.renderBufferDirect(W,O,q,B,A,ne),A.onAfterRender(v,O,W,q,B,ne)}function ha(A,O,W){O.isScene!==!0&&(O=ee);let q=ye.get(A),B=f.state.lights,ne=f.state.shadowsArray,de=B.state.version,Me=J.getParameters(A,B.state,ne,O,W),ve=J.getProgramCacheKey(Me),Fe=q.programs;q.environment=A.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(A.isMeshStandardMaterial?xt:dt).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",$),Fe=new Map,q.programs=Fe);let ke=Fe.get(ve);if(ke!==void 0){if(q.currentProgram===ke&&q.lightsStateVersion===de)return Ou(A,Me),ke}else Me.uniforms=J.getUniforms(A),A.onBeforeCompile(Me,v),ke=J.acquireProgram(Me,ve),Fe.set(ve,ke),q.uniforms=Me.uniforms;let Ue=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=ce.uniform),Ou(A,Me),q.needsLights=N0(A),q.lightsStateVersion=de,q.needsLights&&(Ue.ambientLightColor.value=B.state.ambient,Ue.lightProbe.value=B.state.probe,Ue.directionalLights.value=B.state.directional,Ue.directionalLightShadows.value=B.state.directionalShadow,Ue.spotLights.value=B.state.spot,Ue.spotLightShadows.value=B.state.spotShadow,Ue.rectAreaLights.value=B.state.rectArea,Ue.ltc_1.value=B.state.rectAreaLTC1,Ue.ltc_2.value=B.state.rectAreaLTC2,Ue.pointLights.value=B.state.point,Ue.pointLightShadows.value=B.state.pointShadow,Ue.hemisphereLights.value=B.state.hemi,Ue.directionalShadowMap.value=B.state.directionalShadowMap,Ue.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ue.spotShadowMap.value=B.state.spotShadowMap,Ue.spotLightMatrix.value=B.state.spotLightMatrix,Ue.spotLightMap.value=B.state.spotLightMap,Ue.pointShadowMap.value=B.state.pointShadowMap,Ue.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=ke,q.uniformsList=null,ke}function zu(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Ou(A,O){let W=ye.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function D0(A,O,W,q,B){O.isScene!==!0&&(O=ee),Ve.resetTextureUnits();let ne=O.fog,de=q.isMeshStandardMaterial?O.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ks,ve=(q.isMeshStandardMaterial?xt:dt).get(q.envMap||de),Fe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color,It=ki;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(It=v.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=vt!==void 0?vt.length:0,Ne=ye.get(q),At=f.state.lights;if(Ke===!0&&(L===!0||A!==E)){let mn=A===E&&q.id===T;ce.setState(q,A,mn)}let it=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==At.state.version||Ne.outputColorSpace!==Me||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==ve||q.fog===!0&&Ne.fog!==ne||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ce.numPlanes||Ne.numIntersection!==ce.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ke||Ne.morphTargets!==Ue||Ne.morphNormals!==Ze||Ne.morphColors!==ct||Ne.toneMapping!==It||Ne.morphTargetsCount!==pt)&&(it=!0):(it=!0,Ne.__version=q.version);let Pn=Ne.currentProgram;it===!0&&(Pn=ha(q,O,B));let or=!1,In=!1,eo=!1,Ct=Pn.getUniforms(),Wn=Ne.uniforms;if(xe.useProgram(Pn.program)&&(or=!0,In=!0,eo=!0),q.id!==T&&(T=q.id,In=!0),or||E!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(P,"projectionMatrix",A.projectionMatrix),Ct.setValue(P,"viewMatrix",A.matrixWorldInverse);let bn=Ct.map.cameraPosition;bn!==void 0&&bn.setValue(P,oe.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,In=!0,eo=!0)}if(B.isSkinnedMesh){Ct.setOptional(P,B,"bindMatrix"),Ct.setOptional(P,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ct.setValue(P,"boneTexture",mn.boneTexture,Ve))}B.isBatchedMesh&&(Ct.setOptional(P,B,"batchingTexture"),Ct.setValue(P,"batchingTexture",B._matricesTexture,Ve),Ct.setOptional(P,B,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",B._indirectTexture,Ve),Ct.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",B._colorsTexture,Ve));let Xn=W.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&se.update(B,W,Pn),(In||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,Ct.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Wn.envMap.value=ve,Wn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Wn.envMapIntensity.value=O.environmentIntensity),In&&(Ct.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&U0(Wn,eo),ne&&q.fog===!0&&j.refreshFogUniforms(Wn,ne),j.refreshMaterialUniforms(Wn,q,Y,Q,f.state.transmissionRenderTarget[A.id]),Wr.upload(P,zu(Ne),Wn,Ve)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wr.upload(P,zu(Ne),Wn,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(P,"center",B.center),Ct.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ct.setValue(P,"normalMatrix",B.normalMatrix),Ct.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let mn=q.uniformsGroups;for(let bn=0,zl=mn.length;bn<zl;bn++){let Es=mn[bn];We.update(Es,Pn),We.bind(Es,Pn)}}return Pn}function U0(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function N0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,W){let q=ye.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=O,ye.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let W=ye.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let F0=P.createFramebuffer();this.setRenderTarget=function(A,O=0,W=0){C=A,S=O,M=W;let q=!0,B=null,ne=!1,de=!1;if(A){let ve=ye.get(A);if(ve.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(ve.__hasExternalTextures)Ve.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ue=A.depthTexture;if(ve.__boundDepthTexture!==Ue){if(Ue!==null&&ye.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);let ke=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?B=ke[O][W]:B=ke[O],ne=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?B=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[W]:B=ke,I.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else I.copy(pe).multiplyScalar(Y).floor(),N.copy(Xe).multiplyScalar(Y).floor(),z=at;if(W!==0&&(B=F0),xe.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&xe.drawBuffers(A,B),xe.viewport(I),xe.scissor(N),xe.setScissorTest(z),ne){let ve=ye.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,W)}else if(de){let ve=O;for(let Fe=0;Fe<A.textures.length;Fe++){let ke=ye.get(A.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,W,ve)}}else if(A!==null&&W!==0){let ve=ye.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(A,O,W,q,B,ne,de,Me=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){xe.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Fe=A.textures[Me],ke=Fe.format,Ue=Fe.type;if(!Te.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&W>=0&&W<=A.height-B&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(O,W,q,B,Ae.convert(ke),Ae.convert(Ue),ne))}finally{let Fe=C!==null?ye.get(C).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,q,B,ne,de,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(O>=0&&O<=A.width-q&&W>=0&&W<=A.height-B){xe.bindFramebuffer(P.FRAMEBUFFER,ve);let Fe=A.textures[Me],ke=Fe.format,Ue=Fe.type;if(!Te.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.bufferData(P.PIXEL_PACK_BUFFER,ne.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me),P.readPixels(O,W,q,B,Ae.convert(ke),Ae.convert(Ue),0);let ct=C!==null?ye.get(C).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,ct);let It=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cd(P,It,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ne),P.deleteBuffer(Ze),P.deleteSync(It),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,W=0){let q=Math.pow(2,-W),B=Math.floor(A.image.width*q),ne=Math.floor(A.image.height*q),de=O!==null?O.x:0,Me=O!==null?O.y:0;Ve.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,de,Me,B,ne),xe.unbindTexture()};let z0=P.createFramebuffer(),O0=P.createFramebuffer();this.copyTextureToTexture=function(A,O,W=null,q=null,B=0,ne=null){ne===null&&(B!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=B,B=0):ne=0);let de,Me,ve,Fe,ke,Ue,Ze,ct,It,vt=A.isCompressedTexture?A.mipmaps[ne]:A.image;if(W!==null)de=W.max.x-W.min.x,Me=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,ke=W.min.y,Ue=W.isBox3?W.min.z:0;else{let Xn=Math.pow(2,-B);de=Math.floor(vt.width*Xn),Me=Math.floor(vt.height*Xn),A.isDataArrayTexture?ve=vt.depth:A.isData3DTexture?ve=Math.floor(vt.depth*Xn):ve=1,Fe=0,ke=0,Ue=0}q!==null?(Ze=q.x,ct=q.y,It=q.z):(Ze=0,ct=0,It=0);let pt=Ae.convert(O.format),Ne=Ae.convert(O.type),At;O.isData3DTexture?(Ve.setTexture3D(O,0),At=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),At=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),At=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let it=P.getParameter(P.UNPACK_ROW_LENGTH),Pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),or=P.getParameter(P.UNPACK_SKIP_PIXELS),In=P.getParameter(P.UNPACK_SKIP_ROWS),eo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,vt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue);let Ct=A.isDataArrayTexture||A.isData3DTexture,Wn=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Xn=ye.get(A),mn=ye.get(O),bn=ye.get(Xn.__renderTarget),zl=ye.get(mn.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let Es=0;Es<ve;Es++)Ct&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,B,Ue+Es),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(O).__webglTexture,ne,It+Es)),P.blitFramebuffer(Fe,ke,de,Me,Ze,ct,de,Me,P.DEPTH_BUFFER_BIT,P.NEAREST);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ye.has(A)){let Xn=ye.get(A),mn=ye.get(O);xe.bindFramebuffer(P.READ_FRAMEBUFFER,z0),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,O0);for(let bn=0;bn<ve;bn++)Ct?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,B,Ue+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,B),Wn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mn.__webglTexture,ne,It+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mn.__webglTexture,ne),B!==0?P.blitFramebuffer(Fe,ke,de,Me,Ze,ct,de,Me,P.COLOR_BUFFER_BIT,P.NEAREST):Wn?P.copyTexSubImage3D(At,ne,Ze,ct,It+bn,Fe,ke,de,Me):P.copyTexSubImage2D(At,ne,Ze,ct,Fe,ke,de,Me);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Wn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(At,ne,Ze,ct,It,de,Me,ve,pt,Ne,vt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(At,ne,Ze,ct,It,de,Me,ve,pt,vt.data):P.texSubImage3D(At,ne,Ze,ct,It,de,Me,ve,pt,Ne,vt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ne,Ze,ct,de,Me,pt,Ne,vt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ne,Ze,ct,vt.width,vt.height,pt,vt.data):P.texSubImage2D(P.TEXTURE_2D,ne,Ze,ct,de,Me,pt,Ne,vt);P.pixelStorei(P.UNPACK_ROW_LENGTH,it),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,or),P.pixelStorei(P.UNPACK_SKIP_ROWS,In),P.pixelStorei(P.UNPACK_SKIP_IMAGES,eo),ne===0&&O.generateMipmaps&&P.generateMipmap(At),xe.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){S=0,M=0,C=null,xe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};function Kn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var zt=1,on=2,ie=3,l0=4,ae=5,s2=6,Ie=7,Mt=8,qr=9,o0=new xs,r2=new zr(.5,10,7),o2=new Ho(.55,0),a0=new Xs(.5,.5,1,12),a2=new ai,c2=new ys(.38,.12,7,20),l2=new F(0,1,0),Gi=new F,c0=new He,vu=new oi,h2=new Zn,u2=new F,f2=new F,bu=new wt,tt=class{constructor(){K(this,"positions",[]);K(this,"normals",[]);K(this,"color",[]);K(this,"indices",[]);K(this,"uvs",[]);K(this,"root",new wt)}frame(e,t,n,r,s){let o=this.root;this.root=o.clone().multiply(new wt().makeRotationY(r).setPosition(e,t,n)),s(),this.root=o}shape(e,t,n,r,s,o,a,l,c=0,h=0,u=0,m=0,x){Number.isNaN(h)||vu.setFromEuler(h2.set(h,u,m,"YXZ")),bu.compose(u2.set(t,n,r),vu,f2.set(s,o,a)).premultiply(this.root),c0.getNormalMatrix(bu);let{position:d,normal:g,uv:p}=e.attributes,f=this.positions.length/3,_=(l>>16)/255,y=(l>>8&255)/255,v=(l&255)/255;for(let b=0;b<d.count;b++)Gi.fromBufferAttribute(d,b).applyMatrix4(bu),this.positions.push(Gi.x,Gi.y,Gi.z),Gi.fromBufferAttribute(g,b).applyNormalMatrix(c0),this.normals.push(Gi.x,Gi.y,Gi.z),this.color.push(_,y,v,c),x?this.uvs.push(x[0]+p.getX(b)*x[2],x[1]+p.getY(b)*x[3]):this.uvs.push(0,0);if(e.index)for(let b=0;b<e.index.count;b++)this.indices.push(e.index.getX(b)+f);else for(let b=0;b<d.count;b++)this.indices.push(b+f)}b(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(o0,e,t,n,r,s,o,a,l,c,h,u)}s(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(r2,e,t,n,r,s,o,a,l,c,h,u)}r(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(o2,e,t,n,r,s,o,a,l,c,h,u)}c(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(a0,e,t,n,r,s,o,a,l,c,h,u)}ring(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(c2,e,t,n,r,s,o,a,l,c,h,u)}label(e,t,n,r,s,o,a=0,l=0){this.shape(a2,e,t,n,r,s,1,16777215,s2,l,a,0,o)}line(e,t,n,r,s=0,o=!1){let a=Gi.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=a.length();vu.setFromUnitVectors(l2,a.normalize()),this.shape(o?o0:a0,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,l,n,r,s,NaN)}panel(e,t,n,r,s,o,a=0){let l=[e,t,n,r].map(u=>new F(...u).applyMatrix4(this.root)),c=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0])).normalize();c.dot(new F(...s).transformDirection(this.root))<0&&(c.negate(),l.reverse());let h=this.positions.length/3;for(let u of l)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((o>>16)/255,(o>>8&255)/255,(o&255)/255,a),this.uvs.push(0,0);this.indices.push(h,h+1,h+2,h,h+2,h+3)}mesh(e){let t=new Dt;return t.setAttribute("position",new et(this.positions,3)),t.setAttribute("normal",new et(this.normals,3)),t.setAttribute("coat",new et(this.color,4)),t.setAttribute("uv",new et(this.uvs,2)),t.setIndex(this.indices),new Gt(t,e)}};function h0(i=512){let e=sn(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let o=Float32Array.from({length:s*s},()=>e()-.5);for(let a=0;a<i*i;a++){let l=a%i*s/i,c=Math.floor(a/i)*s/i,h=Math.floor(l),u=Math.floor(c),m=l-h,x=c-u,d=(h+1)%s,g=(u+1)%s;n[a]+=((o[h+u*s]*(1-m)+o[d+u*s]*m)*(1-x)+(o[h+g*s]*(1-m)+o[d+g*s]*m)*x)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new Oo(t,i,i);return r.wrapS=r.wrapT=Ir,r.generateMipmaps=!0,r.minFilter=bi,r.magFilter=kn,r.needsUpdate=!0,r}function d2(){let i=Kn(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of gi)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of gi)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new Tn(i.canvas);return e.flipY=!1,e}function p2(){let i=Kn(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,o){let a=i.createRadialGradient(n,r,0,n,r,s);a.addColorStop(0,o),a.addColorStop(.43,o+"95"),a.addColorStop(1,o+"00"),i.fillStyle=a,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])e(n,6.62,4.56,"#83c5b1"),e(n,15.37,4.21,"#bd813e");for(let n of[-16.52,-12.11])e(n,10.7,4.7,"#dc9e61"),e(n,20.21,4.72,"#6f9ebc"),e(n,24.24,4.1,"#657e92");e(-14.3,7.91,2.4,"#4bacc0"),e(-14.3,7.65,1.21,"#f79841"),e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new Tn(i.canvas);return t.flipY=!1,t}var m2=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],g2=`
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
}`,x2=`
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
    ${m2.map(([i,e,t,n,r,s,o,a])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${o})${a?"*flick":""},n,v,shine);`).join(`
`)}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
    if(P.z>5.3&&P.z<8.76&&abs(P.x+14.3)<2.25){
      light+=lamp(vec3(-14.3,1.65,8.01),1.64,vec3(.08,.88,.77),n,v,shine);
      light+=lamp(vec3(-14.3,.51,7.9),1.18,vec3(1.25,.42,.12),n,v,shine);
    }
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
    // Keep the two floors optically separate. Each bay samples only its
    // nearest two light rails, independent of the number of parking spaces.
    if((P.y<-.12 && P.x>9.79)||P.x>27.48){
      float lane=clamp(floor((P.z+23.5)/5.67),0.,5.);
      float lz=-20.665+5.67*lane;
      float lx=P.x<18.45?14.0:22.9;
      vec3 tint=P.z<-6.5?vec3(.62,1.33,1.69):vec3(1.7,1.11,.61);
      light=vec3(.205,.268,.34)*(.9+.27*n.y);
      light+=lamp(vec3(lx,-.92,lz),7.35,tint,n,v,shine);
      light+=lamp(vec3(18.45,-.89,lz),6.1,vec3(.91,1.18,1.32),n,v,shine);
      light+=lamp(vec3(10.87,-1.91,-6.5),4.6,vec3(2.4,.27,.09),n,v,shine);
      if(P.x>25.8){
        light+=lamp(vec3(30.2,1.73,-16.12),5.,vec3(1.88,1.37,.62),n,v,shine);
        light+=lamp(vec3(34.36,.34,-15.88),5.8,vec3(.83,1.44,1.8),n,v,shine);
        light+=lamp(vec3(34.36,-1.4,-8.5),6.,vec3(1.81,1.24,.54),n,v,shine);
        light+=lamp(vec3(28.4,-1.28,-6.5),5.,vec3(.74,1.57,1.56),n,v,shine);
      }
      if(P.y<-4.35)light*=.52+.48*smoothstep(0.,1.14,min(min(P.x-10.,27.-P.x),min(P.z+23.5,10.5-P.z)));
    }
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
    if(P.y>-.1 && P.y<.239 && n.y>.74 && type!=4. && type!=5.){
      outColor+=bounce*(.055+.11*rim)*(.46+rough.r);
      outColor*=.3+.7*texture2D(ao,footprint).r;
    }
    float haze=(1.-exp(-max(0.,dist-2.2)*.027))*(.93+.13*ns(P.xz*.027));
    vec3 fog=mix(vec3(.31,.385,.47),vec3(.53,.60,.66),smoothstep(4.,34.,P.y));
    outColor=mix(outColor,fog,haze*(type==5.?.58:.96));
  }
  gl_FragColor=vec4(outColor,1.);
}`;function u0(i,e,t){return new Pt({vertexShader:g2,fragmentShader:x2,uniforms:{noiseMap:{value:e},ao:{value:d2()},spill:{value:p2()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new F}}})}function f0(i){let e=new Pt({side:rn,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Gt(new zr(104,32,18),e);return t.renderOrder=-1,t}var _2={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function d0(i,e=!1){let t=i.getContext("2d"),n=sn(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(a,l,c){t.save(),t.translate(1,l),t.scale(c,1),t.fillStyle="#eae8d9";for(let h of a)t.fill(new Path2D(_2[h]),"evenodd"),t.translate(h==="E"?66:h==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let a=0;a<(e?6500:35e3);a++){let l=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let h=n()**7+.15;if(t.fillRect(l,c,h,h*n()*2),a%97===0){t.fillRect(l,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(l+n()*11,c+n()*2,.9,.56)}}for(let a=0;a<26;a++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let l=n()*510,c=n()*247;t.beginPath(),t.moveTo(l,c);for(let h=0;h<6;h++)l+=n()*3-2.5,c+=n()*3,t.lineTo(l,c);t.stroke()}let s=Kn(160,160),o=s.createImageData(160,160);for(let a=0;a<o.data.length;a+=4){let l=n()*255;o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var Yr=2369332,gl=4674141,y2=7565927,p0=3161666,xl=1119771,v2=new F(0,1,0),Ti=i=>{let e=Vt(i,0,1);return e*e*(3-2*e)},_l=class{constructor(e,t){K(this,"root",new Ut);K(this,"bent");K(this,"open");K(this,"sleeve");K(this,"anchor",new F);K(this,"axis",new F);K(this,"side");this.side=t;let n=s=>{let o=new tt;o.s(0,0,-.023,.139,.098,.144,Yr,Ie),o.s(0,.029,-.026,.13,.072,.121,gl,Ie),o.b(0,.061,-.023,.062,.008,.05,Yr,Ie,.04),o.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let a=0;a<4;a++){let l=(a-1.5)*.031*t,c=[.88,1,.96,.81][a];if(o.s(l,.04,-.076,.036,.057,.061,xl,Ie),o.s(l,.054,-.071,.029,.032,.043,5200225,0,-.24),s)o.s(l,.009,-.091,.036,.091*c,.051,Yr,Ie,-.13),o.s(l,-.035,-.074,.035,.038,.067,gl,Ie,.45),o.b(l,.025,-.115,.026,.007,.005,y2,Ie);else{let h=.092*c;o.s(l,.031,-.052-h*.62,.034,.042,h,gl,Ie,-.12),o.s(l,.002,-.061-h,.032,.059,.037,Yr,Ie,.48),o.s(l,.043,-.059-h*.79,.029,.017,.024,xl,Ie)}}return o.s(-.057*t,-.017,-.038,.052,.069,.094,gl,Ie,.34,.19*t),o.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,Yr,Ie,.22,(s?-.81:.34)*t),o.c(0,0,.027,.126,.057,.126,xl,Ie,Math.PI/2),o.c(0,0,.01,.13,.012,.13,5792102,Ie,Math.PI/2),o.b(0,.062,.029,.079,.012,.035,2436144,Ie),o.b(.013*t,.071,.029,.029,.006,.014,15302976,ae),o.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new tt;r.c(0,.5,0,.158,1,.158,p0,Ie);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,p0,Ie,.12*t);r.c(0,.899,0,.151,.155,.151,xl,Ie),r.c(0,.856,0,.154,.03,.154,8409913,Ie),r.c(0,.99,0,.128,.05,.128,Yr,Ie),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,o,a){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,o,a,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(v2,this.axis.normalize())}},yl=class{constructor(e,t){K(this,"arms");this.arms=[new _l(t,-1),new _l(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=Ti(r/.14)*(1-Ti((r-.8)/.2));for(let o of this.arms){let a=(e.climb.ride.up?1:-1)*r*6*Math.PI+o.side*Math.PI/2;o.pose(o.side*.215*n,-.44+(.425+.152*Math.sin(a))*s,-.37-(.14+.07*Math.cos(a))*s,!1,1.18-.25*Math.cos(a),o.side*.23,o.side*.07)}return s}for(let[s,o]of this.arms.entries()){let a=Vt((r-.077*s)/.923,0,1),l=Ti(a/.33),c=Ti((a-.35)/.65);o.pose(o.side*(.25-.066*l+.06*c)*n,-.412+.29*l-.286*c,-.298-.285*l+.35*c,!1,.24-.52*c,o.side*.16,o.side*.15)}return Ti(r/.21)*(1-Ti((r-.72)/.28))}if(e.swing>0){let r=xo-e.swing,s=Ti((r-.016)/(_o-.016)),o=Ti((r-_o-.017)/.284),a=s-o,l=Math.sin(Math.PI*a);return this.arms[0].pose((-.295+.268*a-.037*l)*n,-.366+.314*a+.11*l,-.223-.398*a+.025*l,!0,.14+.18*a,-.33+.09*a,-.52+.45*a),Ti(r/.105)*(1-Ti((r-.241)/.253))}return 0}};var Zr=Math.PI,Mu=11183243,vl=7413526,Su=2169114,bl=1250331;function b2(){let i=Kn(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Gt(new ai(1.58,1.31),new Hs({map:new Tn(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-Zr/2,t}function M2(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new Dt,n=[],r=[],s=sn(i*742);for(let o=0;o<e.length;o++){let[a,l,c]=e[o];for(let h=0;h<20;h++){let u=h*Zr/10,m=o*20+h,x=o*20+(h+1)%20;n.push(Math.sin(u)*(l+s()*.022),a-s()*(o===0?.186:.033),Math.cos(u)*(c+s()*.021)+(a-1)*.12),o>0&&r.push(m-20,x-20,x,x,m,m-20)}}return t.setAttribute("position",new et(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function S2(i,e){let t=new Ut,n=new Ut,r=new Ut;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],o=[6182216,6308416,3888475][e],a=[3750979,4472635,3749175][e],l=new tt,c=u=>{u.add(l.mesh(i)),l=new tt},h=sn(e*465+952);l.shape(M2(e),0,0,0,1,1,1,o,Ie),l.c(0,1.45,.119,.137,.21,.16,s,Mt,.43),l.r(0,1.259,.203,.207,.334,.068,3550761,Ie,.17);for(let u of[-1,1]){l.r(.111*u,1.294,.198,.09,.287,.083,8746858,Ie,.18,0,-u*.44),l.b(.157*u,1.173,.137,.121,.13,.047,o,Ie,.17,.58*u,.14*u),l.b(.157*u,1.221,.153,.135,.04,.042,7563099,Ie,.17,.58*u,.14*u);for(let m=0;m<5;m++)l.r(u*(.09+h()*.12),.833+h()*.36,.12,.072,h()*.16,.052,5058857,Ie,.16,.6*u,h());l.s(.19*u,1.35,.084,.204,.124,.216,o,Ie)}for(let u=0;u<19;u++)l.r((h()-.5)*.2,1.33-h()*.26,.224,.01+h()*.024,.03+h()*.104,.019,h()>.35?5250074:vl,Ie,.21,.14,h()-.5);l.b(0,1,.167,.031,.379,.013,3550500,Ie,.11);for(let u=0;u<5;u++)l.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,Mu);if(e===2)for(let u of[-1,1])l.b(.141*u,1.26,.194,.052,.261,.02,13865273,Ie,.18,.38*u,-.06*u);c(n),l.s(0,.15,.029,.241,.288,.258,s,Mt,.12),l.r(0,.069,.069,.202,.141,.195,8416857,Mt),l.r(0,.011,.112,.143,.093,.135,5974821,Mt,.45),l.s(0,.051,.152,.153,.105,.058,Su,Ie),l.r(0,-.004,.138,.149,.065,.091,s,Mt,.07);for(let u=-3;u<=3;u++)l.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+h()*.016,.012,Mu,Mt,.14,0,h()*.26),u!==1&&l.b(u*.014,.023,.179-.001*u*u,.012,.008+h()*.015,.011,Mu,Mt,.24,0,-h()*.31);l.r(0,.133,.16,.047,.09,.063,s,Mt,-.29),l.r(0,.104,.183,.042,.025,.022,Su,Mt);for(let u of[-1,1]){l.r(.114*u,.13,.022,.044,.084,.047,s,Mt),l.r(.073*u,.112,.121,.073,.06,.079,s,Mt,-.11,0,u*.36),l.s(.052*u,.158,.143,.092,.07,.046,2958369,Ie,0,.23*u,.1*u),l.s(.05*u,.159,.166,.041,.028,.019,16742676,ae,0,.17*u,.18*u),l.s(.05*u,.159,.176,.016,.016,.008,16777133,ae),l.r(.055*u,.19,.137,.118,.049,.067,s,Mt,.27,.31*u,.3*u),l.r(.085*u,.058,.111,.042,.106,.051,7419690,Mt,.4,0,-.21*u);for(let m=0;m<5;m++)l.r(u*(.035+h()*.043),h()*.065,.163,.012,.047,.022,vl,Mt,.16,0,.13)}if(l.r(-.053,.238,.123,.051,.06,.028,6760224,Mt,.6),e!==1){l.s(0,.219,-.024,.253,.182,.235,3223080,Ie,-.14);for(let u=0;u<23;u++)l.r(h()*.158-.079,.284+h()*.023,.032+h()*.03,.035,h()*.078+.018,.067,Su,Ie,-h(),h(),h())}else l.r(.044,.243,.09,.13,.086,.091,vl,Mt);c(r);for(let u of[-1,1]){let m=new Ut,x=new Ut;n.add(m),m.position.set(.245*u,1.305,.041),m.add(x),x.position.set(.029*u,-.321,0),l.s(.006*u,-.093,0,.18,.356,.199,o,Ie),l.c(.021*u,-.209,0,.154,.199,.15,o,Ie,0,0,u*.064);for(let p=0;p<7;p++)l.r(.02*u+.05*Math.sin(p),-.31+h()*.036,.047*Math.cos(p),.07,h()*.117,.071,o,Ie,.13);l.r(.026*u,-.31,0,.125,.102,.112,s,Mt),c(m),l.s(0,-.112,0,.115,.28,.116,s,Mt),l.c(0,-.24,0,.077,.147,.086,s,Mt),l.r(u*.019,-.143,.029,.063,.135,.042,vl,Mt,.19),l.s(0,-.334,0,.104,.143,.069,s,Mt);for(let p=0;p<4;p++){let f=(p-1.5)*.025;l.c(f*1.2,-.41,.01,.021,.084,.023,s,Mt,-.2,0,f*4),l.c(f*1.37,-.454+h()*.024,.038,.02,.054,.022,8672072,Mt,-.89)}l.s(-u*.055,-.347,.028,.037,.099,.044,s,Mt,-.52,0,-.54*u),c(x);let d=new Ut,g=new Ut;t.add(d),d.position.set(u*.126,.852,0),d.add(g),g.position.set(0,-.42,0),l.s(0,-.159,0,.22,.556,.249,a,Ie),l.c(0,-.335,0,.176,.195,.19,a,Ie),l.r(0,-.383,.052,.16,.137,.111,e===1?6570292:a,Ie),c(d),l.c(0,-.175,0,.15,.374,.159,a,Ie),l.s(0,-.118,-.021,.17,.308,.188,a,Ie),l.b(0,-.36,.046,.177,.126,.295,2433314,Ie),l.s(0,-.357,.147,.175,.117,.19,2433314,Ie),l.b(0,-.415,.063,.18,.034,.34,bl,Ie),c(g)}return t}var Ml=class{constructor(e,t){K(this,"world");K(this,"models");K(this,"shade",b2());K(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>S2(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new Ut,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,o]=r.children,[a,l,c]=s.children,[h,,u,m]=a.children,x=Math.min(1,n.dead*2.1),d=n.walk,g=n.pain/.15,p=Math.sin(n.wind/.34*Zr),f=Nt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;o.visible=!n.climb&&n.grounded,r.position.set(n.x,f,n.z),r.rotation.y=n.yaw,o.position.y=.024,o.scale.y=1+x,s.scale.set(n.scale,va(n),n.scale),s.position.y=(.025*Math.sin(2*d)+.012*Math.sin(4*t+n.id))*(1-x)+x*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-x*1.61+_*.29-y*.165,a.rotation.set(.105+p*.27-g*.32+.041*Math.sin(d),.15*Math.cos(d),.064*Math.cos(d)+.026),h.rotation.set(-.123+g*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(d+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,b]of[l,c].entries()){let S=d+v*Zr,M=v===0?u:m;b.rotation.x=-Math.sin(S)*.535-.055-_*(v?.33:1.07),b.children[0].rotation.x=Math.max(0,Math.cos(S))*.71+.08,M.rotation.set(-.58-.51*v+.35*Math.sin(S)-p*.6+g*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(S))*(v*2-1)),M.children[0].rotation.x=-.45+.23*Math.sin(S+1)}}}},Sl=class{constructor(e){K(this,"camera",new Ht(58,1,.01,4));K(this,"stage",new Gs);K(this,"rig",new Ut);K(this,"hands");K(this,"cell");K(this,"flash");K(this,"mat");this.mat=new Pt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new yl(this.stage,this.mat);let t=new tt,n=1777962,r=4278868,s=9016732,o=13075789,a=16752424,l=6813695,c=(h,u,m,x,d=0,g=0,p=0)=>t.c(g,p,h,u,m,u,x,d,Zr/2);c(-.16,.129,.67,n),c(-.34,.109,.31,l,ae);for(let h=0;h<10;h++)c(-.45+h*.022,.134,.013,h%3===0?o:r);for(let h of[-1,1]){t.b(.062*h,.016,-.405,.018,.04,.341,s),t.b(.078*h,-.005,-.456,.013,.018,.205,l,ae),t.b(.07*h,.029,-.501,.014,.032,.068,o),t.b(.069*h,-.021,-.029,.024,.128,.285,r),t.b(.082*h,-.004,-.035,.006,.027,.257,o),t.b(.054*h,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*h,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,bl);for(let h=0;h<11;h++)t.b(0,.086,.154-h*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,o),t.b(0,.146,-.044,.004,.004,.004,16731164,ae);for(let h=0;h<5;h++)t.b(-.054,.086,.023+h*.021,.011,.005,.012,l,ae);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,bl);for(let h=0;h<4;h++)t.b(-.031+h*.02,.022,.204,.013,.022,.004,h===3?a:l,ae);for(let h of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,h,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let h of[-1,1]){let u=.061*h,m=h<0?-.197:.112;t.s(u,-.116,m,.154,.166,.207,2631466,Ie,-.32);for(let x=0;x<4;x++)t.s(u*1.26,-.064,m-.075+x*.041,.054,.117,.044,3355191,Ie,.16,0,-.26),t.b(u*1.58,-.056,m-.068+x*.041,.021,.047,.03,2434342,Ie,.09,0,.21);t.s(u*1.31,-.048,m+.041,.069,.111,.063,2369067,Ie,-.84),t.line([u,-.144,m+.032],[u*3.5,-.37,m+.316],.19,3291968,Ie),t.line([u*1.39,-.176,m+.073],[u*1.68,-.205,m+.107],.182,1514015,Ie)}this.rig.add(t.mesh(this.mat)),t=new tt,c(.009,.075,.251,n,0,-.102,.024);for(let h=0;h<7;h++)c(-.086+h*.029,.078,.016,o,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,l,ae,-.102,.024),c(.157,.036,.014,bl,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new tt;for(let h=0;h<7;h++)t.r(0,0,-.62,.053,.073,.28,h%2===0?12845055:3592191,ae,Math.sin(h*2)*.41,Math.cos(h*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,o=r.moving*(1-.84*s),a=Math.sin(r.reload/bo*Zr);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let l=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(l*.109+c*(1-s)+Math.sin(r.bob)*o*.014-a*.07,-l*.49-.146-(1-s)*(n<1?.171:.084)+.007*o*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+a*.024+r.kick*.015,-.51+r.kick*.052-.018*a),this.rig.rotation.set(-l*.26+(1-s)*.066+r.kick*.09+a*.53,(1-s)*.154+a*.54,(1-s)*(-.054+o*.045*Math.sin(r.bob))-a*.54,"YXZ"),this.cell.position.set(-.062*a,0,.21*a),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var Jr=Math.PI,$n=4739418,qt=1317667,w2=14000963,Ss=16757818,g0=16379592,m0=1722706,T2=8912877,x0=12074532,wu=.15;function _0(i,e){for(let s of ho){let o=new tt,a=s.side;for(let l of Is.filter(c=>c.tower===s)){let{high:c,low:h,hole:u,plane:m,dir:x}=l,d=c.h+wu,g=h.h+wu;for(let M of lr.get(c)){let{x:C,z:T,w:E,d:I}=M;o.b(C,d-.092,T,E,.127,I,2304304);let N=Math.ceil(I/.145);for(let z=0;z<N;z++)o.b(C,d-.016,T+(z+.5-N/2)*I/N,E,.032,.039,$n)}let{x:p,z:f,w:_,d:y}=c,v=a*(Qt+.035);o.b(v,d-.077,f,.1,.17,y,qt),o.b(v,d+.988,f,.076,.071,y,$n),o.b(v,d+.394,f,.047,.044,y,3554370);for(let M=-12;M<=12;M++){let C=M%6===0;o.b(v,d+.48,f+M*.239,C?.065:.033,.984,C?.062:.033,C?$n:3554370),C&&o.b(v,d+.084,f+M*.239,.094,.16,.084,qt)}for(let M of[-1,1]){let C=f+M*(y/2-.042);o.b(p,d-.089,C,_,.19,.093,qt),o.b(p,d+.987,C,_,.066,.071,$n),o.b(p,d+.396,C,_,.04,.04,3554370);for(let T=1;T<11;T++)o.b(a*(Qt+T*.236),d+.477,C,.042,1,.047,3554370);o.line([v,d-.138,C],[a*10.31,d-.958,C],.079,3554370,0,!0),o.b(a*10.26,d-.9,C,.129,.33,.18,qt)}let b=d-g;for(let M of[-1,1]){let C=l.x+M*.465;o.b(C,g+b*.5+.404,m,.061,b+.808,.09,$n),o.b(C,g+b*.5,m-x*.051,.049,b,.012,6844537);for(let E of[g+.13,d-.123,d+.765])o.b(C,E,m,.096,.11,.127,qt);o.b(C,d+.62,m,.071,.22,.097,9929315);let T=u.x+M*u.w*.5;o.b(T,d-.066,u.z,.054,.152,u.d,3554370),o.b(T,d+.861,u.z,.056,.059,u.d,6844537),o.b(T,d+.431,u.z,.042,.037,u.d,3554370);for(let E of[-1,1])o.b(T,d+.435,u.z+E*(u.d-.05)/2,.062,.872,.057,$n);o.line([C,d+.78,m],[T,d+.858,m],.053,$n,0,!0),o.b(T,d+.705,u.z-x*(u.d-.05)/2,.065,.122,.063,9929315)}let S=Math.round(b/.3);for(let M=1;M<=S;M++){let C=g+M*b/S;o.b(l.x,C,m,.914,.054,.073,6844537),o.b(l.x,C+.029,m,.754,.009,.07,10656905)}o.b(l.x,d-.062,u.z-x*u.d/2,u.w,.135,.055,9929315)}i.add(o.mesh(e))}}function y0(i,e,t,n,r){let s=De+wu,o=s+2.8,a=Ss,l=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,zt),i.b(0,(o+t)/2,-4.08,14,t-o,8.16,r,zt);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,zt),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,zt),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,qt),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,a,ae),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,ie),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,qt);for(let h=-4;h<=4;h++)i.b(c*2.64,s+1.5+h*.16,-.23,1.38,.11,.055,$n,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,ie),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,ie),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,ie),i.b(0,s+2.6,.108,2.62,.41,.207,qt),i.label(0,s+2.61,.226,2.39,.338,e.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,qt),i.label(0,s+2.48,-.21,1.06,.279,e.exit,Jr);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,qt);for(let u=0;u<5;u++){let m=-1.41-.775*u;i.b(c*3.48,s+1.18,m,.75,2.28,.737,u===1?3428948:5138021);for(let x of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+x,m,.036,.036,.43,qt);i.b(c*3.07,s+1.16,m+.25,.065,.25,.061,w2),i.b(c*3.088,s+1.646,m,.028,.1,.217,13354670)}let h=c===1?-4.1:-1.44;i.b(0,s+2.66,h,2.41,.096,.35,qt);for(let u of[-1,1])i.b(0,s+2.6,h+u*.083,2.21,.05,.046,g0,ae)}i.b(0,s+.5,-4.998,4.55,1,.99,l,ie),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,ie),i.b(0,s+1.93,-5.452,3.15,1.11,.11,qt),i.label(0,s+2.08,-5.389,2.71,.56,e.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,$n),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,qt),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,l);for(let h=-2;h<=2;h++)i.b(1.45*c+h*.11,s+1.31,-4.54,.061,h%2?.11:.19,.035,a,ae)}i.b(0,s+1.059,-4.76,.721,.034,.51,qt)}function v0(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,m0),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*Jr/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,Ss,ae),i.b(t*1.194,.99,-.52,.079,.414,4.13,m0);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,qt)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*Jr/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?x0:Ss,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,Ss,ae),i.b(.63*t,2.42,1.02,.177,.062,.063,g0,ae)}i.b(0,2.345,.883,2.04,.08,.468,qt),i.b(0,2.462,.95,1.42,.138,.16,Ss,ae),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,$n);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,qt),i.label(0,2.275,-2.88,1.279,.222,e.power,Jr);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,$n);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,T2,ae)}}function b0(i,e,t){let n=new tt;n.ring(0,.126,0,.303,.303,.47,Ss,ae),n.b(0,-.123,0,.056,.311,.039,Ss,ae);for(let o of[-.234,-.146])n.b(.047,o,0,.103,.044,.038,Ss,ae);n.b(-.139,-.088,0,.161,.223,.043,x0,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,fr.z),i.add(r),n=new tt,n.b(0,0,0,1.428,.981,.061,$n);for(let o=-5;o<=5;o++)n.b(0,.083*o,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,qt),n.label(0,.04,-.11,.684,.309,t.live,Jr),n.b(0,-.179,-.112,.612,.033,.036,16737070,ae);let s=n.mesh(e);return s.position.set(Sn.x,1.668,Sn.z-.172),i.add(s),o=>{r.visible=o.task==="search",r.position.y=5.725+.062*Math.sin(o.time*2.83),r.rotation.y=Jr*.5+.7*Math.sin(o.time*1.83);let a=o.task==="open"?Math.max(0,Math.min(1,(o.notice-2.76)/.64)):1;s.scale.y=a,s.position.y=1.668+.49*(1-a),s.visible=a>.005}}var Wi=Math.PI,tn=2106666,E2=8489614,A2=1185563;function Kr(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:E2,o=t?ie:0,a=[0,0,1],l=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let h=1;h<c.length;h++){let[u,m,x]=c[h-1],[d,g,p]=c[h];i.panel([-.79,m,u],[.79,m,u],[.79,g,d],[-.79,g,d],l,e,o);for(let f of[-1,1]){let _=[f,.5,0];i.panel([.79*f,m,u],[f*x,m-.079,u],[f*p,g-.079,d],[.79*f,g,d],_,e,o),i.panel([f*x,m-.079,u],[f*x,.642,u],[f*p,.642,d],[f*p,g-.079,d],_,e,o),i.panel([f*x,.642,u],[f*x*.955,.305,u],[f*p*.955,.305,d],[f*p,.642,d],_,e,o),i.line([f*x,.648,u],[f*p,.648,d],.024,tn,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,tn),i.b(0,.547,-2.231,1.803,.494,.081,e,o),i.b(0,.507,2.234,1.696,.34,.084,e,o),i.b(0,.333,0,1.99,.116,2.071,e,o),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,on),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,on),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],l,e,o);for(let h of[-1,1]){let u=[h,0,0];i.panel([h*.946,.981,-1.552],[h*.938,.925,1.209],[h*.782,1.498,.411],[h*.787,1.512,-.807],u,r,on),i.panel([h*.964,.951,-1.578],[h*.967,.937,-1.236],[h*.796,1.515,-.634],[h*.785,1.517,-.811],u,e,o),i.line([h*.954,.918,1.232],[h*.78,1.498,.41],.068,e,0,!0),i.line([h*.958,.949,-1.57],[h*.786,1.51,-.796],.079,e,0,!0),i.line([h*.787,1.505,-.814],[h*.782,1.498,.401],.047,e,0,!0),i.line([h*.956,.945,-.345],[h*.789,1.507,-.255],.093,tn,0,!0),i.line([h*.955,.986,-1.53],[h*.955,.915,1.23],.035,s,0,!0),i.line([h*.969,.929,1.24],[h*.969,.78,2.07],.021,tn,0,!0),i.line([h*.56,.958,1.16],[h*.72,.852,1.958],.016,s,0,!0),i.line([h*.177,1.003,1.143],[h*.74,.964,1.123],.024,tn,0,!0),i.b(1.024*h,.993,.88,.188,.062,.115,tn),i.b(1.13*h,1.042,.903,.166,.115,.165,e,0,0,h*.14),i.b(1.13*h,1.046,.833,.154,.092,.032,s,on,0,h*.14);for(let m of[-.962,-.32,.935])i.line([1.025*h,.869,m],[1.024*h,.673,m],.016,tn,0,!0),i.line([1.024*h,.673,m],[.984*h,.364,m+.031],.014,tn,0,!0);for(let m of[-.765,-.15])i.b(1.028*h,.797,m,.035,.044,.191,s);for(let m of[-1.471,1.388]){i.c(1.016*h,.4,m,.858,.044,.858,790547,0,0,0,Wi/2);let x=d=>[1.046*h,.394+Math.sin(d)*.437,m+Math.cos(d)*.437];for(let d=0;d<10;d++)i.line(x(d*Wi/10),x((d+1)*Wi/10),.044,e,0,!0);i.c(.982*h,.377,m,.753,.201,.753,A2,0,0,0,Wi/2),i.c(1.088*h,.377,m,.47,.024,.47,tn,0,0,0,Wi/2),i.ring(1.104*h,.377,m,.491,.491,.178,s,0,0,Wi/2),i.c(1.127*h,.377,m,.146,.047,.146,s,0,0,0,Wi/2);for(let d=0;d<7;d++){let g=2*Wi*d/7;i.b(1.116*h,.377+.125*Math.sin(g),m+.125*Math.cos(g),.034,.042,.164,s,0,-g)}}i.b(h*.696,.675,2.193,.539,.197,.128,tn,0,0,h*.256),i.b(h*.693,.679,2.21,.525,.154,.131,t?tn:11059146,on,0,h*.256),i.b(h*.912,.68,2.145,.066,.135,.151,t?tn:12608293,0,0,h*.256),i.b(h*.731,.789,-2.222,.434,.18,.11,tn,0,0,-h*.124),i.b(h*.731,.797,-2.237,.391,.14,.127,t?tn:9381659,t?0:ae,0,-h*.124),i.b(h*.714,.818,-2.304,.242,.031,.021,t?tn:14834233,0,0,-h*.124)}i.b(0,.601,2.253,.862,.327,.091,tn);for(let h=0;h<5;h++)i.b(0,.518+h*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,o),i.b(0,.413,-2.268,1.884,.171,.146,e,o),i.b(0,.29,2.297,1.708,.073,.091,tn),i.b(0,.281,-2.248,1.645,.086,.101,tn),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],a,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,Wi))}var wl=Math.PI,En=15135733,yn=16761189,Tu=2562073,Tl=8730916,Ei=1185565,Qo=4454111,Eu=16746287,Au=16772028,ea=1,gt=2,El=3,C2=4,R2=5,P2=7;function I2(){let i=Kn(1024,512);i.textAlign="center",i.textBaseline="middle";function e(n,r,s,o){let a=i.createLinearGradient(0,n,0,n+r);a.addColorStop(0,o),a.addColorStop(.47,s),a.addColorStop(1,o),i.fillStyle=a,i.fillRect(0,n,1024,r)}e(0,199,"#034341","#02171d"),i.fillStyle="#e2fff2",i.shadowColor="#1dfde3",i.shadowBlur=18,i.font="italic bold 162px Georgia,serif",i.fillText("Night Owl",512,103,770),i.shadowBlur=0;for(let n of[72,952])i.fillStyle="#ffce72",i.font="74px serif",i.fillText("\u2726",n,100);e(202,152,"#fff3c7","#e29f59"),i.fillStyle="#7f231d",i.fillRect(10,213,105,130),i.fillStyle="#fff1c3",i.font="bold 62px Arial,sans-serif",i.fillText("A1",62,280),i.fillStyle="#341a19",i.font="bold 69px Arial,sans-serif",i.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),i.font="bold 38px monospace",i.fillText("T R O N N A L D    /    3 : 0 2",566,316),e(358,154,"#b73528","#641817"),i.fillStyle="#ffebb6",i.font="bold 101px Georgia,serif",i.fillText("45",512,440);let t=new Tn(i.canvas);return t.anisotropy=4,t}var L2=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,D2=`
uniform sampler2D artwork,noiseMap;
uniform float beat,running,playhead,flash;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  vec3 v=normalize(cameraPosition-W), n=normalize(N), r=reflect(-v,n);
  float facing=max(dot(n,v),0.), k=floor(paint.a+.5);
  vec2 p=vec2(P.x+P.z*.8,P.y);
  float dust=texture2D(noiseMap,p*1.47).g-.5;
  float key=max(0.,dot(n,normalize(vec3(.35,.86,-.55))));
  vec3 c=paint.rgb*(.44+.65*key+.11*dust);
  float glint=pow(max(0.,1.-abs(r.y-.54)),25.)+.6*pow(max(0.,1.-abs(r.y+.34)),36.);
  float rim=pow(1.-facing,2.);
  if(k==1.){
    float grain=texture2D(noiseMap,vec2(p.x*1.23+.015*sin(p.y*12.),p.y*.063)).r;
    c*=.65+.66*grain+.09*sin(187.*grain);
    c+=vec3(.26,.16,.11)*(rim+.45*glint);
  }else if(k==2.){
    float h=r.y+.18*sin(4.*r.x)+.09*r.z;
    vec3 sky=mix(vec3(.32,.18,.15),vec3(.5,.77,.79),smoothstep(-.15,.04,h));
    sky+=vec3(.46)*smoothstep(.31,.8,h);
    sky*=.34+.66*smoothstep(.0,.092,abs(h-.09));
    c=paint.rgb*(sky+.86*glint+.32*rim+.135+.17*dust);
  }else if(k==3.){
    float phase=abs(P.x)*6.+P.y*2.7;
    float shine=.64+.27*facing+.15*abs(sin(phase))+.1*dust;
    float move=running*(.13+.18*sin(phase-playhead*3.6)+.42*beat);
    c=paint.rgb*(shine+move)+vec3(.4,.37,.26)*pow(facing,8.)*(.55+move);
  }else if(k==4.){
    vec2 weave=vec2(p.x+p.y,p.x-p.y)*93.;
    float grain=.5+.5*cos(weave.x*6.283)*cos(weave.y*6.283);
    float cloth=mix(grain,.45,smoothstep(.18,.7,length(fwidth(weave))));
    float d=length(vec2(P.x,P.y-.485));
    c=vec3(.078,.058,.047)+vec3(.41,.26,.12)*cloth*(.4+smoothstep(.216,.236,d));
    c+=vec3(.88,.35,.08)*(.17+.68*beat)*(1.-smoothstep(.015,.07,abs(d-.19)));
  }else if(k==5.){
    float radius=length(P.xy);
    float grooves=.5+.5*sin(radius*1480.);
    float arc=pow(abs(dot(normalize(P.xy+.0001),normalize(vec2(.4+v.x,1.+v.y)))),12.);
    c=vec3(.038,.037,.058)+vec3(.1,.19,.2)*(arc+.24*grooves)+.13*glint;
    c+=.06*sin(165.*radius)*arc;
  }else if(k==6.){
    c=texture2D(artwork,st).rgb*(.98+.07*dust);
  }else if(k==7.){
    float threshold=abs(P.x)/.376;
    float on=step(threshold,.09+running*(.21+beat*.72+.086*sin(playhead*12.)));
    c=paint.rgb*(.17+.91*on);
  }
  c+=vec3(.43,.72,.9)*flash*key;
  float fog=1.-exp(-max(0.,length(cameraPosition-W)-2.2)*.027);
  gl_FragColor=vec4(mix(c,vec3(.31,.385,.47),fog),1.);
}`;function M0(i,e,t){let{x:n,z:r}=Ps,s=new Pt({vertexShader:L2,fragmentShader:D2,uniforms:{artwork:{value:I2()},noiseMap:e.uniforms.noiseMap,flash:e.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),o=new Ut;o.position.set(n,Nt(n),r),o.rotation.y=wl,i.add(o);let a=new tt,l=new tt,c=new Xs(.5,.5,1,64);function h(p,f,_,y,v,b,S,M=0){p.shape(c,f,_,y,2*v,b,2*v,S,M,wl/2)}let u=1.392;function m(p,f,_,y,v,b=!0){let S=new ys(p,_,9,54,wl);if(a.shape(S,0,u,f,1,1,1,y,v),b)for(let M of[-1,1])a.c(M*p,(u+.14)/2,f,2*_,u-.14,2*_,y,v)}function x(p,f,_,y,v,b){a.shape(new ys(_,y,8,54),0,p,f,1,1,1,v,b)}a.b(0,.74,-.045,1.092,1.304,.693,Tl,ea),h(a,0,u,-.045,.546,.692,Tl,ea),a.b(0,.057,0,1.032,.114,.747,Ei);for(let[p,f,_,y]of[[.115,1.136,.783,En],[.159,1.146,.808,Tu],[.197,1.118,.8,yn]])a.b(0,p,0,f,.044,_,y,y===Tu?ea:gt);a.b(0,.8,.307,1.017,1.23,.037,Ei),h(a,0,u,.303,.528,.043,Ei),m(.541,.319,.019,En,gt),m(.512,.332,.013,yn,gt),m(.47,.334,.039,Qo,El),m(.419,.345,.015,En,gt),m(.39,.344,.014,Eu,El),m(.366,.345,.01,yn,gt);for(let p of[-1,1]){for(let f of[.249,.275,.865,1.061,1.386])a.b(.464*p,f,.346,.194,f===.249?.072:.023,.09,En,gt);a.b(.465*p,.882,.344,.156,.259,.084,Tl,ea);for(let f=0;f<5;f++)a.b(.465*p,.832+f*.037,.395,.126,.014,.025,yn,gt);for(let f of[-1,1])a.b(p*.546,.766,f*.225,.015,1.101,.022,yn,gt);for(let f=0;f<7;f++)a.b(p*.547,.36+.046*f,-.077,.018,.021,.34,Ei);for(let f of[.235,.847,1.292])for(let _ of[-.27,.27])a.s(p*.549,f,_,.025,.034,.034,En,gt)}for(let p of[-1.23,-.74,0,.74,1.23])for(let f of[-.025,0,.025]){let _=p+f;a.b(.459*Math.sin(_),u+.459*Math.cos(_),.365,.012,.176,.058,f===0?yn:En,gt,0,0,-_)}for(let p=-2;p<=2;p++)a.b(p*.026,1.88,.395,.021,.137-.031*Math.abs(p),.04,yn,gt);let d=1.318;h(a,0,d,.329,.311,.027,604984),x(d,.346,.305,.013,yn,gt),x(d,.347,.284,.009,Qo,El),h(a,0,d,.345,.272,.025,Ei),h(l,0,0,0,.255,.018,Ei,R2),h(l,0,0,.012,.096,.01,14301218),h(l,0,0,.02,.082,.008,15554354);for(let p of[-1,1])for(let f=0;f<3;f++)l.b(0,p*(.045+f*.009),.027,.092-f*.015,.004,.005,Au);l.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),h(l,0,0,.034,.012,.012,yn,gt);let g=l.mesh(s);g.position.set(0,d,.369),o.add(g),h(a,.279,1.473,.373,.053,.082,En,gt),h(a,.279,1.473,.415,.032,.015,Tu),a.line([.279,1.473,.431],[.223,1.304,.432],.018,En,gt),a.line([.223,1.304,.432],[.148,1.227,.424],.018,En,gt),a.b(.149,1.227,.422,.044,.078,.032,Au,0,0,0,-.81),a.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),a.b(0,1.655,.359,.562,.126,.065,yn,gt),a.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let p of[-1,1])for(let f=0;f<3;f++)a.b(p*(.291-.019*f),1.608+f*.036,.39,.041-f*.009,.013,.023,En,gt);a.b(0,.977,.356,.823,.198,.123,Tl,ea),a.b(0,.981,.414,.789,.164,.036,yn,gt),a.label(0,.988,.437,.745,.118,[0,.315,1,.283]),a.b(0,.897,.408,.782,.058,.077,Ei);for(let p=-12;p<=12;p++)a.b(p*.03,.897,.45,.022,.03,.014,Math.abs(p)>9?Eu:Qo,P2);a.b(0,.808,.387,.792,.113,.15,En,gt),a.b(0,.822,.454,.752,.081,.056,Ei);for(let p=-8;p<=8;p++)a.b(p*.043,.823,.488,.037,.058,.072,(p+8)%5===0?11871773:Au,0,-.32);a.b(0,.482,.332,.697,.56,.02,Ei,C2);for(let p of[-1,1]){a.b(p*.348,.482,.342,.027,.579,.048,yn,gt);for(let f=-5;f<=5;f++){let _=f*.117,y=Math.max(-.273,-.335-_),v=Math.min(.273,.335-_);a.line([p*(_+y),.484+y,.356],[p*(_+v),.484+v,.356],.009,yn,gt,!0)}for(let f=0;f<2;f++)a.b(p*(.292+f*.031),.485,.374,.015,.554,.041,En,gt);h(a,.459*p,.703,.376,.055,.048,En,gt),h(a,.459*p,.703,.403,.04,.015,yn,gt),a.b(.459*p,.703,.415,.012,.056,.01,Ei)}h(a,0,.487,.369,.085,.051,En,gt),h(a,0,.487,.402,.072,.021,1912374),x(.487,.418,.061,.006,Eu,El);for(let p=-2;p<=2;p++)a.b(p*.015,.487,.421,.009,.078-Math.abs(p)*.021,.015,yn,gt);o.add(a.mesh(s));for(let p of[-1,1])t(n+p*.469,1.326,r-.419,.71,Qo,.19);return t(n,2.02,r-.411,.89,Qo,.24),(p,f,_)=>{s.uniforms.running.value=+p,s.uniforms.playhead.value=f,s.uniforms.beat.value=_,g.rotation.z=-(f*.75%1)*2*wl}}var Ot=Math.PI,ci=3160126,li=1383973,$r=10266533,Ai=13933880,tr=14142896,ta=1665144,jr=10175773,Al=13236991,nr=16767371,Cu=16730152;function U2(){let i=Kn(1024,1024),e={};function t(o,a,l,c,h,u,m,x="#ffedc3"){i.fillStyle=m,i.fillRect(l,c,h,u),i.textAlign="center",i.textBaseline="middle",i.font="900 "+Math.floor(u*.77)+"px Arial, sans-serif",i.fillStyle=x,i.fillText(a,l+h*.5,c+u*.54,h*.89),e[o]=[(l+2)/1024,1-(c+u-2)/1024,(h-4)/1024,(u-4)/1024]}let n="#124557",r="#923b1d",s="#17232c";t("down","P2   \u2193   LOWER PARKING",0,0,1024,132,s),t("turn","P2   \u2192",0,132,512,138,n),t("up","\u2190   P1",512,132,512,138,n),t("door","SERVICE   02",0,270,640,106,s),t("lock","LOCKED",640,270,384,106,"#801c14"),t("A","A",0,376,196,184,n),t("B","B",196,376,196,184,r),t("p2","P2",392,376,346,184,s),t("out","P1  \u2191",738,376,286,184,n);for(let o of ar)t("n"+o.n,String(o.n).padStart(2,"0"),(o.n-1)%5*204,560+Math.floor((o.n-1)/5)*116,204,116,o.z<ze.end?n:r);return{map:new Tn(i.canvas),uv:e}}function S0(i,e,t,n){let r=U2(),s=new tt,o=new tt,{top:a,end:l,half:c,edge:h,outside:u,inside:m,landing:x}=ze,d=(m+u)/2,g=-4.6+.15;function p(y,v,b,S,M,C,T=0){s.label(y,v,b,S,M,r.uv[C],T)}function f(y,v,b,S,M,C=0){o.frame(y,v,b,C,()=>{o.b(0,.089,0,S+.23,.136,.33,ci);for(let T of[-1,1])o.b(0,0,.087*T,S,.055,.056,M,ae)}),n(y,v-.052,b,1.98,M,.29)}o.frame(h,0,a,-Ot/2,()=>{o.b(0,3.115,0,3.46,.52,.42,li);for(let y=0;y<4;y++)o.b(0,2.793+y*.121,.164,2*c,.104,.146,$r);o.b(0,2.706,.142,2*c,.056,.26,Ai),o.b(0,2.669,.189,2.51,.029,.09,nr,ae);for(let y of[-1,1]){o.b(y*(c+.083),1.542,.065,.195,2.81,.28,ci),o.b(y*(c+.125),1.526,.211,.221,2.751,.091,Ai);for(let v=0;v<9;v++)o.b(y*(c+.125),.285+.304*v,.267,.245,.117,.024,li,0,0,0,.48*y)}for(let y=-6;y<=6;y++)o.b(y*.192,.153,.33,.106,.014,.294,Ai,0,0,-.39)}),p(h-.257,3.049,a,2.97,.413,"down",-Ot/2),n(h-.243,2.54,a,2.4,nr,.46);function _(y,v,b,S,M,C){let T=Math.atan2(M-S,b),E=Math.hypot(M-S,b);o.frame(y,.15+S,v,C,()=>{let I=(N,z,k,X,G,Q=0)=>{o.b(b/2,(M-S)/2+N,z,E,k,X,G,Q,0,0,T)};I(-.091,0,.171,2*c,7172209,ie),I(3.281,0,.208,2*c,3751749,ie);for(let N of[-1,1]){I(.003,N*1.148,.012,.074,Ai),I(.091,N*1.3,.185,.146,ci),I(.88,N*1.354,.28,.065,ta),I(1.065,N*1.34,.045,.082,tr),I(1.199,N*1.289,.053,.074,$r),I(2.776,N*1.232,.071,.082,jr);for(let z=0;z<5;z++){let k=(z+.5)/5;o.b(k*b,k*(M-S)+.37,N*1.335,.158,.066,.09,nr,ae)}}for(let N=0;N<Math.floor(E*2);N++){let z=(N+.5)/Math.floor(E*2);o.b(z*b,z*(M-S)+.002,0,.038,.013,2.06,4410705,ie,0,0,T)}})}_(h,a,m-h,0,x,0),_(d,a+c,l-a-2*c,x,-4.6,-Ot/2);for(let y of[...Bl,...kl]){let{x:v,z:b,w:S,d:M,h:C,bottom:T}=y;o.b(v,(T+C)/2+.15,b,S,C-T,M,5791073,ie)}o.b(d,x+.055,a,2*c,.19,2*c,6711913,ie),o.b(d,x+3.427,a,2*c,.2,2*c,ci),o.b((u+kt.east)/2,g-.098,l,u-kt.east,.196,2*c,6841958,ie),o.b((u+kt.east)/2,g+3.392,l,u-kt.east,.204,2*c,ci),o.b(27.03,g+3.826,l,.19,1.074,2*c,5002844,ie);for(let y of[-1,1])o.b(31.34,g+.894,l+y*1.36,8.64,.291,.051,ta),o.b(31.34,g+1.074,l+y*1.349,8.64,.05,.053,tr),o.b(31.34,g+.02,l+y*1.146,8.64,.032,.077,Ai),o.b(31.36,g+2.985,l+y*1.19,8.55,.104,.106,jr);p(u-.015,x+1.84,a,2.11,.77,"turn",-Ot/2),p(d,g+1.68,l+c-.013,2.06,.74,"turn",Ot),p(u-.016,g+1.72,l,2.04,.74,"up",-Ot/2),p(d,x+1.76,a-c+.021,2.03,.77,"up"),f(30.02,2.02,a,1.69,nr,Ot/2),f(d,x+3.141,a,1.83,Al),f(d,-.19,-11.37,1.67,nr),f(d,g+3.17,l,1.63,nr),f(28.84,g+3.15,l,1.77,Al,Ot/2),o.b(18.45,g-.1,l,16.9,.2,34,6645866,ie),o.b(18.45,-.049,l,16.93,.114,34,4277836,ie);for(let y of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let v of[12.84,24.06])o.b(v,g+.006,y,5.17,.011,.077,tr);o.b(18.45,g+.004,y,5.99,.008,.023,3422010)}for(let y of ar){let v=y.side?1:-1,b=v>0?26.883:10.017,S=y.z<l?ta:jr;o.b(b,g+1.381,y.z,.052,.903,2.707,S),o.b(b,g+1.925,y.z,.062,.073,2.71,tr),o.b(y.x+1.899*v,g+.068,y.z,.185,.14,1.58,4475725,ie);for(let M of[-1,1])o.b(y.x+1.899*v,g+.144,y.z+.48*M,.191,.021,.251,Ai);p(b-.038*v,g+1.386,y.z,1.23,.687,"n"+y.n,-v*Ot/2)}for(let y of[-1,1]){let v=l+y*16.966,b=y<0?ta:jr;o.b(18.45,g+1.38,v,16.85,.92,.092,b),o.b(18.45,g+1.93,v,16.85,.071,.094,tr),p(18.45,g+2.27,v-y*.068,3.07,1.62,"p2",y<0?0:Ot);for(let S of[12.68,24.22]){o.b(S,g+2.39,v-.087*y,3.38,1.211,.123,ci);for(let M=0;M<8;M++)o.b(S,g+1.92+.135*M,v-.163*y,3.21,.055,.112,li)}for(let S=0;S<6;S++){let M=l+y*(3.28+S*2.19);o.b(18.45,g+.01,M,.09,.012,.94,Ai)}for(let S of[16.67,20.28]){let M=S<18?-1:1;o.b(S,g+.012,l+y*6,.153,.013,1.51,tr);for(let C of[-1,1])o.b(S+C*.218,g+.013,l+y*6+M*.569,.135,.015,.714,tr,0,C*M*.752)}}for(let y=0;y<6;y++){let v=-20.665+y*5.67;for(let b of[14,18.45,22.9])f(b,g+3.62,v,2.24,b===18.45||v<l?Al:nr,Ot/2)}for(let y of[11.32,16.63,20.27,25.58]){for(let v of[-.14,.14])o.c(y+v,g+3.766,l,.14,33.95,.14,v<0?jr:ci,0,Ot/2);for(let v=0;v<11;v++)o.b(y,g+3.671,-22+v*3.11,.54,.06,.095,$r)}for(let y of[-19.3,-11.2,-1.8,6.3]){o.b(18.45,g+4.057,y,16.93,.56,.74,5725797,ie),o.b(18.45,g+.011,y,1.64,.018,.321,li);for(let v=-8;v<=8;v++)o.b(18.45+v*.091,g+.022,y,.033,.019,.3,ci)}for(let{x:y,z:v,w:b}of no){let S=v<l?ta:jr;o.b(y,g+2.09,v,b,4.18,b,9670795,ie),o.b(y,g+3.681,v,b+.38,.26,b+.38,7828849,ie),o.b(y,g+.585,v,b+.023,1.17,b+.023,li),o.b(y,g+1.68,v,b+.02,1.036,b+.02,S);for(let M=0;M<4;M++)o.b(y,g+.23+.244*M,v,b+.038,.107,b+.038,Ai);for(let M of[-1,1])p(y,g+1.71,v+M*.375,.62,.66,v<l?"A":"B",M>0?0:Ot),p(y+M*.373,g+1.71,v,.608,.389,"p2",M*Ot/2)}for(let y of to)o.b(y.x,g+.013,y.z,4.47,.019,2.044,2435628,ie),o.frame(y.x,g+.013,y.z,y.side?-Ot/2:Ot/2,()=>Kr(o,y.paint,!1,t.plate));for(let{x:y,z:v,w:b,d:S,h:M}of io)o.frame(y,g,v,0,()=>{o.b(0,M/2,0,b,M,S,9003844,ie);for(let C of[.103,M-.097])o.b(0,C,0,b+.055,.123,S+.059,11634003);o.b(.256*b,M/2,0,.045,M+.04,S+.091,ci);for(let C of[-1,1])o.b(C*(b*.5-.113),M*.5,0,.121,M+.025,S+.053,11370837),o.b(0,M*.5,C*(S*.5-.115),b+.059,M+.023,.121,11634268),o.line([-.38*b,.15,C*(S/2+.024)],[.38*b,M-.15,C*(S/2+.024)],.074,12094554,0,!0),o.line([C*(b/2+.024),.15,-.38*S],[C*(b/2+.024),M-.15,.38*S],.074,12094554,0,!0);o.label(0,M*.653,S*.5+.058,b*.52,.212,t.electric)});o.frame(10,g,l,Ot/2,()=>{o.b(0,1.52,.045,3.7,3.04,.099,ci),o.b(0,1.34,.118,2.65,2.68,.087,li);for(let y of[-1,1]){o.b(y*.608,1.27,.183,1.18,2.54,.08,4279121,ie),o.b(y*.612,1.84,.237,.723,.537,.053,li);for(let v=-3;v<=3;v++)o.b(y*.612+.094*v,1.84,.271,.024,.526,.026,ci);o.b(y*.619,1.111,.257,.914,.091,.121,$r),o.b(y*1.459,1.376,.12,.154,2.751,.22,Ai);for(let v=0;v<9;v++)o.b(y*1.459,.198+.28*v,.244,.161,.131,.033,li,0,0,0,y*.52);o.line([-.52,1.15+y*.19,.323],[.52,1.15-y*.19,.323],.036,li);for(let v=-5;v<=5;v++)o.ring(.094*v,1.15-y*.0344*v,.345,.15,.084,.124,$r,0,v%2*.9,0,-y*.35)}o.ring(0,1.154,.435,.173,.227,.16,$r),o.b(0,1.037,.451,.192,.166,.124,Ai),o.b(0,1.034,.522,.033,.069,.02,li),o.b(1.651,1.41,.167,.218,.389,.132,li),o.b(1.651,1.515,.244,.157,.085,.02,Cu,ae),o.b(0,3.091,.251,2.24,.085,.166,Cu,ae)}),p(10.124,g+2.817,l,2.54,.395,"door",Ot/2),p(10.258,g+1.479,l,.95,.246,"lock",Ot/2),n(10.46,g+3.04,l,2.87,Cu,.83),p(26.863,g+3.678,l,2.038,.611,"out",-Ot/2);for(let y of[-1,1])o.b(26.883,g+1.64,l+y*1.41,.099,3.27,.071,Al,ae);i.add(o.mesh(e)),i.add(s.mesh(new Pt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,atlas:{value:r.map}}})))}var An=Math.PI,Yt=1448735,Zt=3291457,vn=11384498,Cl=1316120,Xi=12333092,Cn=15181097,jn=2251662,Ru=12709375,na=16767634,ir=13287330;function w0(i,e,t,n){let r=new tt,{x:s,carZ:o,parts:a,bay:l,rise:c}=Le,h=.15,u=h+c,[m,x,d,g]=Wl;function p(_,y,v,b,S,M=0){r.frame(_,y,v,M,()=>{r.b(0,.065,0,b+.14,.09,.29,Zt);for(let C of[-.076,.076])r.b(0,0,C,b,.052,.052,S,ae)}),n(_,y-.06,v,2.3,S,.33)}function f(_,y,v,b){r.b(_,y+.145,v,.195,.29,.155,b),r.b(_,y+.305,v,.145,.044,.116,b),r.b(_+.045,y+.347,v,.074,.04,.09,Yt),r.b(_,y+.15,v+.08,.162,.113,.011,ir),r.b(_,y+.164,v+.088,.157,.035,.007,jn)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,ie),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,ie),r.b(s,3.89,l+.04,7.8,1.61,.26,Zt);for(let _ of[-1,1]){let y=_<0,v=y?a:l,b=y?na:Ru;r.frame(s,0,v,y?0:An,()=>{for(let M of[-1,1]){let C=M*(Le.width*.5+.055);r.b(C,1.69,0,.16,3.16,.32,Yt),r.b(C,1.69,.16,.119,3.12,.06,vn);for(let T=0;T<4;T++)r.b(C,.31+T*.22,.195,.12,.1,.013,Cn)}r.b(0,3.25,0,6.28,.5,.37,Yt);for(let M=0;M<6;M++)r.b(0,2.87+M*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,Zt),r.b(0,2.777,.196,5.77,.027,.047,b,ae),r.b(0,3.111,.24,1.77,.51,.09,Yt),r.label(0,3.111,.289,1.68,.45,y?t.parts:t.bay),r.b(0,.161,0,5.94,.01,.134,vn);for(let M=-10;M<=10;M++)r.b(M*.275,.164,-.21,.165,.014,.127,Cn,0,0,-.37)}),p(s+_*2.12,3.3,16,1.72,na,An/2);let S=s+_*3.86;for(let[M,C]of[[11.28,4.44],[22.09,7.18]])r.b(S,.7,M,.074,1.1,C,2966091,ie),r.b(S,1.37,M,.08,.147,C,Xi),r.b(S,1.502,M,.081,.052,C,ir),r.b(S,.225,M,.12,.15,C,Yt),r.line([S-_*.067,2.69,M-C/2],[S-_*.067,2.69,M+C/2],.049,Cn);r.b(s+_*1.342,.163,21.87,.08,.012,6.32,Cn),r.b(s+_*1.69,.163,24.995,.73,.012,.08,Cn),r.b(s+_*2.59,4.48,22,.146,.25,7.31,Zt);for(let M of[20.06,24.19])p(s+_*2.59,4.22,M,2.43,Ru,An/2)}for(let _ of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,_,7.65,.002,.023,4605256,ie);for(let _ of[-2.71,2.71])r.b(s+_,.1575,17.35,.021,.003,16.59,4736322,ie);for(let[_,y,v,b]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+_,.16,y,v,.003,b,.2<v?3881010:4670530,ie,0,y);r.b(s,.161,19.29,2.09,.009,.32,Yt);for(let _=-13;_<=13;_++)r.b(s+.075*_,.169,19.29,.03,.012,.3,Zt);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,ie),r.b(s,1.99,25.65,7.74,.18,.065,Xi),r.b(s,2.146,25.65,7.74,.046,.065,ir),r.label(s,1.38,25.618,3.24,.56,t.shop,An),r.label(-10.436,2.084,23.08,2.015,.6,t.service,-An/2),p(s,4.195,19.17,3.52,Ru),p(s,3.99,25.14,2.45,na),r.frame(m.x,0,m.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,Yt),r.b(0,1.164,0,7.68,.106,.932,9397824,ie),r.b(0,1.132,.455,7.68,.036,.041,vn),r.b(0,1.984,-.392,7.67,1.55,.12,Zt);for(let _ of[-1,1]){let y=_*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let b of[-.69,.69])r.c(y+b,.24,.322,.18,.104,.18,Cl,0,An/2),r.b(y+b,.69,.45,.047,.83,.04,vn);for(let b=0;b<6;b++){let S=.334+b*.136;r.b(y,S,.425,1.315,.127,.069,Xi),r.b(y,S+.024,.471,1.16,.028,.044,vn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let b=0;b<8;b++){let S=y+_*(b*.192-.678),M=.772-b*.055;r.ring(S,2.39,-.248,.115,.115,.112,vn),r.c(S,2.41,-.258,.04,.113,.04,Yt,0,An/2),r.b(S,2.35-M*.5,-.252,.042,M,.032,vn);for(let C of[-1,1])r.b(S+.038*C,2.34-M,-.252,.032,.098,.042,vn,0,0,0,C*.25)}let v=_*3.18;for(let b of[-.593,.593])r.b(v+b,1.455,-.065,.064,2.59,.74,Zt);for(let b=0;b<5;b++){let S=.231+.497*b;if(r.b(v,S,-.063,1.18,.062,.73,7765372),r.b(v,S,.31,1.16,.057,.028,Cn),b<2)r.b(v,S+.211,0,1.04,.35,.644,8414022,ie),r.b(v,S+.234,.325,.31,.11,.015,ir);else for(let M=0;M<4;M++)f(v+(M-1.5)*.256,S+.034,.112,[jn,Xi,Cn][(b+(M>>1))%3])}r.b(v,2.593,.234,1.14,.267,.074,Zt),r.label(v,2.593,.276,.91,.24,t.oil),r.b(_*.773,.641,.13,.075,.95,.53,Zt)}r.label(0,2.313,-.32,1.51,.421,t.service),r.b(0,1.821,-.209,1.42,.067,.202,Yt);for(let _=0;_<9;_++){let y=-.552+_*.138;r.c(y,1.93,-.182,.068,.19,.068,_%3===0?Cn:Xi),r.c(y,1.65,-.182,.021,.335,.021,vn)}r.c(-.432,1.267,.244,.315,.1,.315,jn),r.b(-.432,1.362,.244,.443,.138,.181,jn);for(let _ of[-.154,.139])r.b(-.432+_,1.426,.244,.104,.18,.23,jn),r.b(-.432+_,1.521,.244,.11,.038,.247,vn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,vn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,vn);for(let _=0;_<3;_++)f(1.76+_*.243,1.219,.115,_===1?Cn:jn);r.b(0,2.796,-.107,7.59,.116,.676,Yt)});for(let _ of[-1,1])p(s+_*1.865,2.694,9.69,3.48,na);p(s,3.279,12.15,3.42,na),r.b(s,4.327,o,2*Le.post+.43,.238,.363,jn),r.b(s,4.141,o,3.3,.05,.074,Cn);for(let _ of Gl){let{x:y,z:v}=_,b=Math.sign(y-s);r.b(y,.204,v,_.w,.105,_.d,Zt),r.b(y,2.261,v,.394,4.082,.455,jn),r.b(y-b*.19,2.132,v,.087,3.738,.261,Yt),r.c(y-b*.233,2.129,v,.085,3.698,.085,vn),r.b(y-b*.132,u+.312,v,.349,.79,.541,jn),r.b(y,1.06,v-.237,.235,1.447,.032,Yt);for(let S=0;S<6;S++)r.b(y,.479+.22*S,v-.26,.241,.112,.024,Cn,0,0,0,-.41);r.b(y,3.51,v-.237,.223,.735,.035,ir);for(let S of[-1,1]){r.b(y+b*.13,.469,v+S*.234,.107,.44,.091,jn),r.c(y-b*.171,u+.108,v+S*.182,.218,.235,.218,Zt);let M=s+b*.769,C=v+S*.874;r.line([y-b*.171,u+.094,v+S*.182],[M,u+.094,C],.15,Cn,0,!0),r.c(M,u+.17,C,.197,.16,.197,Yt)}if(r.b(s+b*.69,u+.251,v,.21,.108,2.22,Zt),b>0){r.b(y,1.585,v-.291,.278,.546,.158,10067608);for(let S of[-1,1])r.c(y,1.58+S*.106,v-.386,.093,.053,.093,S>0?8388518:Xi,S>0?ae:0,An/2);r.c(y+.196,1.098,v,.171,.797,.171,Yt),r.line([y+.222,1.396,v],[y+.222,4.337,v],.038,Cl)}}r.frame(s,u,o,An,()=>{Kr(r,12666925,!1,t.plate),r.b(0,.298,0,1.684,.122,4.321,Yt);for(let _ of[-1.471,1.388])r.line([-.98,.342,_],[.98,.342,_],.144,Zt),r.b(0,.28,_,.51,.122,.39,Zt);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,vn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,An/2);for(let _=-1;_<=1;_++)r.b(.192,.233,_*.48,.683,.045,.107,Zt)}),r.frame(x.x,0,x.z,An/2,()=>{for(let _ of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(_,1.281,y,.07,2.247,.078,jn);for(let _=0;_<4;_++){let y=.267+_*.551;r.b(0,y,0,x.d,.088,x.w,Zt),r.b(0,y,.35,x.d,.062,.018,Cn);for(let v=0;v<4;v++){let b=(v-1.5)*.899;if(_===2||v===3)for(let S=-1;S<2;S++)f(b+S*.252,y+.045,.193,_===1?Xi:v%2?jn:Cn);else r.b(b,y+.253,0,.778,.411,.626,9465680,ie),r.b(b,y+.246,.316,.091,.404,.01,11836534),r.b(b-.193,y+.29,.32,.212,.098,.012,ir)}}});for(let _=0;_<5;_++){let y=.303+_*.281;r.c(d.x,y,d.z,d.w-.027,.262,d.d-.027,Cl);for(let v of[-.069,.069])r.c(d.x,y+v,d.z,d.w-.016,.048,d.d-.016,2369065)}r.c(d.x,1.56,d.z,.66,.031,.66,Zt),r.c(d.x,1.58,d.z,.514,.019,.514,Yt),r.frame(g.x,0,g.z,An/2,()=>{r.c(0,.832,0,.685,1.042,.685,Xi);for(let _ of[-1,1])r.s(0,.832+_*.519,0,.68,.31,.68,Xi),r.c(0,.832+_*.375,0,.697,.049,.697,Yt),r.b(_*.21,.244,0,.093,.171,.46,Zt);r.b(0,1.498,0,.701,.075,.466,Zt),r.c(.107,1.68,0,.281,.519,.281,Yt,0,0,0,An/2);for(let _=0;_<5;_++)r.b(-.24,1.56+_*.067,0,.232,.042,.221,vn);r.c(0,1.392,.344,.195,.082,.195,ir,0,An/2),r.b(.014,1.408,.391,.014,.085,.011,Yt,0,0,0,-.55);for(let _=0;_<3;_++)r.ring(.12,.893,.315+_*.037,.539,.561,.41,Cl)}),i.add(r.mesh(e))}var Bt=.15,nt=De+Bt,E0=-Math.PI/2,N2=-E0,Jt=2635065,ws=8950930,Pu=12373709,T0=12831933,ia=14147020,hi=1659468,Rl=1130040,Ci=10354653,sa=15771720,ra=16763256,oa=1120800;function A0(i,e,t,n){let r=sn(244),s=new tt;function o(){i.add(s.mesh(e)),s=new tt}function a(d,g,p,f,_){s.b(d,g+.061,p,f+.18,.13,.37,Jt);for(let y of[-1,1])s.b(d,g-.02,p+y*.083,f,.062,.062,_,ae);n(d,g-.08,p,2.6,_,.31)}function l(d,g,p,f,_,y,v=E0){s.b(d,g,p,.098,_+.1,f+.1,oa),s.label(d+Math.sign(v)*.056,g,p,f,_,t[y],v)}function c(d,g,p,f){for(let[_,y]of[[f,.29*f],[.29*f,f]])s.b(d,g,p,.058,_,y,Ci,ae)}for(let[d,g,p,f]of[[H.storeNorth,H.storeSouth,"prescriptions",Ci],[H.north,H.south,"stairs",ra]]){let _=(d+g)/2,y=g-d;for(let v of[-1,1]){let b=_+v*(y/2+.025);s.b(10.07,1.65,b,.4,3.17,.164,Jt),s.b(9.85,1.62,b,.053,3.06,.086,ws),s.b(9.835,1.57,b-v*.049,.062,2.86,.017,f,ae);for(let S=0;S<5;S++)s.b(9.807,.39+S*.56,b,.025,.042,.04,Pu)}s.b(10.22,3.195,_,.59,.686,y+.21,Jt),s.c(10.25,3.09,_,.438,y-.056,.438,ws,0,Math.PI/2);for(let v=0;v<4;v++)s.b(9.96,2.786+v*.087,_,.127,.078,y-.08,v===0?ws:5792612);s.b(9.951,2.724,_,.22,.052,y-.05,oa),s.b(10.21,2.742,_,.063,.042,y-.23,f,ae);for(let v of[-1,1])s.b(9.874,2.795,_+v*y*.36,.08,.105,.18,Jt);l(9.816,2.952,_,p==="stairs"?1.67:1.87,.334,p),s.b(10.058,.156,_,.21,.023,y-.05,ws),s.b(10.039,.17,_,.048,.012,y-.22,p==="stairs"?sa:hi)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,ie);for(let d of[-1,1])s.b(14.21,.159,11+d*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+d*1.86,8.37,.21,.104,hi);for(let d of[11.93,16.58])a(d,3.225,11,1.48,Ci);for(let[d,g]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(d,1.77,9.105,g,3.2,.071,5598567,ie),s.b(d,1.18,9.155,g,.166,.041,hi),s.b(d,.279,9.16,g,.22,.061,Jt);s.b(13.48,1.996,9.18,1.13,1.13,.083,Rl),s.b(13.48,1.996,9.232,.82,.247,.044,Ci,ae),s.b(13.48,1.996,9.234,.247,.82,.044,Ci,ae),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,ie);for(let d of[.27,1.22,2.91])s.b(14.25,d,12.815,8.45,.13,.098,d===.27?Jt:hi);s.b(14.02,2,12.79,2.88,.63,.076,Jt),s.label(14.02,2,12.74,2.71,.49,t.pharm,Math.PI),o(),s.b(14.14,.148,6.73,8.17,.015,4.69,T0,qr);for(let d of[5.48,8.41])s.b(14,.159,d,7.95,.014,.096,hi);for(let d of[11.36,15.53])a(d,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,ie),s.b(14.25,2.829,4.65,8.42,.45,.077,hi),s.label(13.64,2.825,4.698,1.58,.415,t.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,ie),l(17.819,2.86,6.71,2.12,.476,"prescriptions");let h=[4621452,14846281,13392194,8882346,4228957,6397117];function u(d,g,p,f,_,y){let v=f/_,b=.31,S=h[0];for(let M=0;M<_;M++){if(M%3===0&&(b=.182+r()*.14,S=h[Math.floor(r()*h.length)]),r()<.22)continue;let C=d+(M-(_-1)/2)*v,T=r()>.21?ia:S;M%9===3?(s.c(C,g+b*.4,p,.134,b*.8,.134,10908231),s.c(C,g+b*.85,p,.132,b*.161,.132,Pu),s.c(C,g+b*.425,p,.137,b*.345,.137,T0)):(s.b(C,g+b/2,p,v*.89,b,.183,T,ie),s.b(C,g+b*.57,p+y*.094,v*.877,b*.28,.012,T===ia?S:ia))}}for(let d of cr){let{kind:g,x:p,z:f,w:_,d:y,h:v}=d;if(g==="rxShelves"||g==="rxIsland"){let b=g==="rxShelves",S=b?5:3;s.b(p,Bt+.117,f,_,.233,y,Jt),s.b(p,Bt+v*.5,b?f-.237:f,_,v,.091,hi);for(let M of[-1,1])s.b(p+M*(_/2-.032),Bt+v/2,f,.066,v,y,5862512);for(let M=0;M<S;M++){let C=Bt+.248+M*(b?.403:.341);s.b(p,C,f,_,.047,y,13488584);for(let T of b?[1]:[-1,1])s.b(p,C,f+T*y*.5,_,.055,.022,3626582),u(p,C+.028,f+T*(y/2-.144),_-.103,b?30:10,T)}if(s.b(p,Bt+v,f,_+.01,.076,y+.012,hi),b){s.b(p,Bt+v-.058,f+.256,_,.021,.044,Ci,ae);for(let M=-1;M<=1;M++)s.b(p+M*_/4,Bt+v/2,f,.042,v,y,6720647)}else c(p-_*.5-.024,.846,f,.489)}else if(g==="rxDrawers"){s.b(p,Bt+v/2,f,_-.06,v,y,Jt);for(let b=0;b<6;b++)for(let S=0;S<6;S++){let M=.454+b*.371,C=f+(S-2.5)*.639;s.b(p-.22,M,C,.061,.345,.607,S===3&&b===2?5399907:10596775),s.b(p-.27,M+.076,C,.054,.048,.224,Jt)}}else{s.b(p,Bt+(v-.06)*.5,f,_-.075,v-.06,y-.07,Rl,ie);for(let S of[-1,0,1])s.b(p-_*.5+.021,.673,f+S*.77,.04,.773,.714,hi);s.b(p,Bt+v-.04,f,_,.08,y,14801341,ie),s.b(p-_*.5,Bt+v-.104,f,.03,.035,y-.09,Ci,ae),c(p-_*.5-.022,.659,f,.51),s.b(p,1.228,f-.54,.429,.103,.632,oa),s.c(p,1.424,f-.54,.083,.36,.083,Jt),s.b(p,1.577,f-.54,.089,.456,.678,oa,0,0,0,-.15),s.b(p-.053,1.577,f-.54,.02,.399,.591,2117714,ae,0,0,-.15);for(let S=0;S<4;S++)s.b(p-.099,1.692-S*.066,f-.54,.023,.018,.469-S*.047,10213833,ae);let b=Gu;s.b(b.x,Bt+b.y-.018,b.z,.498,.032,.63,Jt);for(let S of[-1,1])s.b(b.x+S*.24,Bt+b.y+.021,b.z,.027,.062,.64,sa),s.b(b.x,Bt+b.y+.021,b.z+S*.305,.485,.062,.027,sa)}}for(let d=0;d<10;d++)s.b(14.79+r()*.7,.17+d*.001,7.02+r()*1.56,.12,.003,.198,ia,ie,0,r()*3);o();let m=H.end-H.start;s.b(14.12,.149,$t,8.26,.02,H.south-H.north,6648429,ie),s.b(14.17,2.097,H.south+.025,8.3,4.18,.096,9016976,ie),s.b(18.292,5.615,$t,.224,2.828,H.south-H.north,10266017,ie),s.b((H.end+10.38)/2,nt+.468,(H.rail+H.north)/2,H.end-10.38,.987,H.north-H.rail,4419427,ie),s.b((H.end+10.38)/2,nt+.995,(H.rail+H.north)/2,H.end-10.38,.105,.302,Jt),s.b((H.end+10.38)/2,nt+1.05,(H.rail+H.north)/2,H.end-10.38,.032,.25,sa),s.b((H.end+10.38)/2,2.188,H.north+.023,H.end-10.38,4.08,.047,7438971,ie);for(let[d,g]of ma.entries()){let p=g.h+Bt,f=g.x-g.w*.5;s.b(g.x,Bt+g.h*.5,g.z,g.w,g.h,g.d,8094076,ie),s.b(g.x,p-.027,g.z,g.w+.018,.054,g.d,3489604,ie),s.b(f+.019,p+.004,g.z,.046,.014,g.d-.18,14726260),s.b(f-.006,p-.026,g.z,.018,.049,g.d-.18,12554330),s.b(f-.005,p-.151,g.z,.014,.042,g.d-.18,3621953);for(let _ of[-1,1]){let y=$t+_*(g.d*.5-.087);s.b(g.x,p+.058,y,g.w+.006,.214,.116,Rl),d%4===1&&(s.b(f-.005,p-.104,y-_*.293,.036,.082,.252,Jt),s.b(f-.029,p-.104,y-_*.293,.022,.045,.185,ra,ae))}}for(let d of[-1,1]){let g=$t+d*((H.south-H.north)/2-.185);for(let p of[H.start+.09,H.start+m*.33,H.start+m*.66,H.end-.064]){let f=Bt+lo(p);s.c(p,f+.55,g,.051,.943,.051,ws),s.c(p,f+.156,g,.112,.076,.112,Jt)}s.line([H.start,Bt+1.041,g],[H.end,nt+1.041,g],.081,13338433),s.line([H.start,Bt+.586,g],[H.end,nt+.586,g],.035,ws)}s.b(18.14,nt+.667,$t,.091,1.316,H.south-H.north,hi),s.b(18.07,nt+1.32,$t,.061,.081,H.south-H.north,sa),l(18.079,nt+1.976,$t-.05,1.132,.96,"floorTwo"),a(16.58,6.716,15.28,1.72,ra),a(12.33,6.72,15.28,1.24,ra);for(let d of[-1,1]){let g=$t+d*1.68;s.b(10.76,3.66,g,.46,.2,.2,Jt),s.b(10.76,3.623,g,.34,.08,.234,ra,ae)}for(let d of Kl)s.b(d.x,nt-.26,d.z,d.w,.48,d.d,7831160,ie),s.b(d.x,nt-.009,d.z,d.w,.026,d.d,9742755,qr);s.b(14.25,nt+2.767,10.985,8.46,.096,12.03,11186855,ie),s.b(14.25,nt+1.39,4.73,8.46,2.8,1.46,7885381,zt),s.b(14.25,nt+1.39,17.64,8.46,2.8,.72,7885381,zt),s.b(18.309,nt+1.39,9.49,.258,2.8,8.06,11450025,ie);for(let[d,g]of[[H.stockNorth,9.72],[12.28,H.south]])s.b(10.39,nt+1.39,(d+g)/2,.159,2.8,g-d,8413528,zt),s.b(10.489,nt+1.39,(d+g)/2,.051,2.77,g-d,7902347,ie);for(let d of[-1,1]){let g=11+d*1.288;s.b(10.278,nt+1.365,g,.378,2.78,.124,Jt),s.b(10.074,nt+1.365,g,.036,2.72,.043,Ci,ae),s.b(10.432,nt+1.365,g,.131,2.72,.043,Ci,ae)}for(let d of[8.2,13.8,16.6]){s.b(10.525,nt+1.407,d,.038,1.766,1.432,oa);for(let g=0;g<9;g++)s.b(10.56,nt+.687+g*.174,d,.064,.131,1.324,ws,0,0,0,.214)}l(10.097,nt+2.569,11,2.49,.356,"stockroom"),l(10.494,nt+2.569,11,1.044,.369,"exit",N2),s.b(18.127,nt+.662,9.44,.113,1.303,8.06,hi),s.b(18.042,nt+1.313,9.47,.064,.083,8.022,Pu),l(18.041,nt+1.991,10.93,2.822,.557,"pharm"),c(17.972,nt+.864,10.93,.652);let x=H.stockNorth+.38;s.b(14.32,nt+1.17,x,7.59,2.34,.69,Rl);for(let d=0;d<6;d++){let g=11.206+1.25*d;for(let p=0;p<4;p++){let f=nt+.334+p*.563,_=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(g,f,x+.144,1.165,.481,.463,_,ie),s.b(g+.119,f,x+.383,.126,.485,.012,13219205),s.b(g-.267,f+.048,x+.386,.282,.149,.015,ia),s.b(g-.267,f+.076,x+.4,.212,.025,.017,Jt),s.b(g,f-.26,x+.275,1.239,.041,.233,ws)}s.b(g-.615,nt+1.22,x+.37,.062,2.43,.073,Jt)}s.label(12.14,nt+2.482,x+.41,1.036,.328,t.supply);for(let d of[12.29,16.16])a(d,nt+2.554,8.21,2.12,14479335),a(d,nt+2.554,11.763,2.12,Ci);o()}var nn=Math.PI,Kt=3158326,Qn=1251358,qi=11320256,an=13145933,sr=16760177,aa=9175027,rr=6305578,Yi=14010280,ca=9976622,Pl=11197183;function C0(i,e,t,n){let r=sn(122),s=new tt,o=()=>{i.add(s.mesh(e)),s=new tt};function a(l,c,h,u,m=1.6){s.b(l,c+.071,h,m+.22,.1,.37,Kt);for(let x of[-.086,.086])s.b(l,c,h+x,m,.057,.054,u,ae);n(l,c-.055,h,2.3,u,.42)}for(let{x:l,z:c,w:h,d:u,h:m,finish:x}of Rs){let d=x==="concrete"||x==="shop";s.b(l,m/2,c,h,m,u,d?6315613:x==="rear"?7557440:7426122,d?ie:zt)}for(let l of[-1,1]){if(s.b(18.93*l,.052,-4.5,17.23,.173,53,6315611,ie),l<0)s.b(14.25*l,3.62,(Le.bay-31)/2,8.5,.36,Le.bay+31,4736837,ie);else for(let[c,h]of[[-31,H.north],[H.south,22]])s.b(14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,ie);s.b(18.49*l,8.9,-4.5,.18,10,53,6769475,zt);for(let c of[-16,-9,-2,5,12,17])for(let h of[5.9,9.2,12.5])s.b(18.61*l,h,c,.13,1.82,1.32,Qn),s.b(18.69*l,h,c,.05,1.61,1.14,r()<.13?12227427:2502713,on),s.b(18.76*l,h-.96,c,.52,.12,1.63,Kt),s.b(18.74*l,h,c,.055,.056,1.21,Kt);o()}for(let{id:l,side:c,z:h,size:u}of $i){let m=l==="garage",x=l==="diner",d=l==="hotel",g=x?aa:l==="pharm"?10483116:m?Pl:sr,p=d||l==="rialto";for(let f of m?[10]:[10,18.5]){s.b(c*f,3.31,h,.42,.62,u+.28,p?rr:Kt),s.b(c*f,2.984,h,.43,.042,u+.12,g,ae);for(let _ of[-1,1]){let y=h+_*(u/2+.056);s.b(f*c,1.58,y,.44,2.94,.16,p?an:qi),s.b(f*c,1.64,y-_*.062,.46,2.78,.028,g,ae)}f===18.5?(s.label(c*(f+.224),3.31,h,2.67,.49,t[l==="pharm"?"pharm":d?"laurel":x?"diner":l==="auto"?"shop":"theater"],c*nn/2),s.label(c*(f-.224),3.31,h,2.08,.4,t[c>0?"yard":"alley"],-c*nn/2)):s.label(c*10.23,3.29,h,1.21,.42,t.st,c*nn/2),n(f*c,2.9,h,3,g,.35)}if(l==="pharm"){A0(i,e,t,n);continue}if(!(m||d||x)){if(l==="auto"){w0(i,e,t,n);continue}for(let f of[-1,1]){let _=h+f*(u/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,_,8.19,.095,.09,an);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,_,.13,3.19,.14,an),s.b(c*y,1.86,_-f*.081,.66,1.81,.11,8006952);for(let v of[1.12,2.61])s.b(c*y,v,_-f*.141,.67,.04,.036,an);for(let v of[-1,1])s.b(c*y+v*.105,1.87,_-f*.149,.07,.96,.026,sr,ae,0,0,v*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,_-f*.29,.12,.18,.15,Kt),s.b(c*y,3.1,_-f*.29,.095,.16,.1,g,ae)}s.b(-14.25,.148,h,8.46,.013,2.51,7481377,Ie);for(let f of[-1,1])s.b(-14.25,.158,h+f*1.12,8.46,.013,.052,an);for(let f=0;f<14;f++)for(let _ of[-1,1])s.s(-10.51-f*.57,3.18,h+_*1.14,.1,.1,.1,16768674,ae);for(let f of[12,16.5])a(c*f,3.23,h+.87,g,1.22);o()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,qr),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let l of[-4.706,8.7]){s.b(-14.25,1.68,l,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,l,7.99,.06,.095,c>2?aa:qi,c>2?ae:0)}for(let l of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(l,1.28,c,.082,2.28,4.78,3564646);let h=l<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(l+h,u,c,.06,.046,4.78,qi);for(let u=-2;u<=2;u++)s.b(l+h,1.87,c+u*.922,.054,.85,.85,1056547,on),s.b(l+h,3.01,c+u*.94,.068,.048,.87,aa,ae)}for(let{kind:l,x:c,z:h,w:u,d:m}of ji)if(l==="booth"){for(let x of[-1,1]){s.b(c,.42,h+x*1.17,u,.51,.81,Kt),s.b(c,.705,h+x*1.17,u,.16,.82,ca),s.b(c,1.03,h+x*1.467,u,.73,.22,ca,0,.085*x),s.b(c,1.4,h+x*1.492,u+.01,.047,.21,Yi);for(let d=-3;d<=3;d++)s.b(c+d*.27,1.05,h+x*1.354,.021,.59,.023,7545887,0,.085*x)}s.c(c,.51,h,.135,.72,.135,qi),s.b(c,.893,h,u*.85,.089,.97,qi),s.b(c,.95,h,u*.84,.027,.95,Yi),s.c(c-.38,1.034,h,.143,.16,.143,Yi),s.c(c-.38,1.119,h,.117,.009,.117,rr),s.c(c+.26,1.11,h-.245,.089,.29,.089,ca),s.c(c,2.96,h,.034,.91,.034,Kt),s.s(c,2.555,h,.61,.33,.61,ca),s.c(c,2.49,h,.53,.1,.53,16770739,ae),n(c,2.41,h,1.54,sr,.53)}else if(l==="counter"){s.b(c,.714,h,u-.105,1.14,m-.12,2389624);for(let x of[.276,.38,1.01,1.105])s.b(c,x,h,u-.05,.038,m-.08,qi);s.b(c,1.25,h,u,.132,m,Yi);for(let x of[-1,1])s.b(c+.17,1.49,h+x*1.27,.33,.36,.34,qi);s.b(c+.14,1.58,h,.49,.49,.57,Qn),s.b(c+.39,1.68,h,.02,.123,.45,aa,ae)}else if(l==="shelf"){s.b(c,1.33,h,u,2.36,m,Kt);for(let x of[.6,1.2,1.8,2.4])s.b(c,x,h+.32,u,.067,.22,qi);for(let x=0;x<25;x++){let d=.16+r()*.29;s.c(c-3.14+x*.258,1.23+d*.5,h+.31,.121,d,.121,[ca,Yi,4358777,an][x%4])}s.label(c,2.13,h+.332,2.8,.49,t.coffee)}for(let l of[-15.93,-12.58])a(l,3.21,2,aa,2.62);o(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,qr),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Ie);for(let l of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+l*c,8.46,.012,.047,an);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+l*.91,.174,.014,.174,an,0,0,nn/4)}for(let l of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(l,1.782,c,.082,3.28,4.86,rr);let h=l<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(l+h,u,c,.08,.065,4.86,an);for(let u=-2;u<=2;u++)s.b(l+h,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(l+h*2.33,2.19,c+u*.92,.11,.59,.15,sr,ae)}for(let{kind:l,x:c,z:h,w:u,d:m}of ji)if(l==="column"){s.b(c,1.75,h,.63,3.28,.63,7760474,ie);for(let x of[.36,3.16])s.b(c,x,h,u,.41,m,rr);for(let x of[.58,.69,2.95,2.83])s.b(c,x,h,.739,.052,.739,an);for(let x of[-1,1])s.b(c+x*.316,1.762,h,.035,1.85,.056,sr,ae)}else if(l==="desk"){s.b(c,.705,h,u-.15,1.16,m-.096,rr);for(let x=-2;x<=2;x++)s.b(c+x*.88,.748,h,.747,.72,m-.069,8671287);for(let x of[.255,1.16])s.b(c,x,h,u-.13,.052,m-.028,an);s.b(c,1.308,h,u,.152,m,11574136,ie),s.s(c-.826,1.43,h-.329,.212,.16,.212,an),s.b(c+.79,1.63,h,.724,.46,.1,Qn,0,-.15),s.b(c+.79,1.45,h,.12,.2,.14,Qn);for(let x=0;x<5;x++)s.b(c+r()-.62,1.397+x*.007,h+.153,.34,.007,.25,Yi,0,r()*.47)}else if(l==="mail"){s.b(c,1.54,h,u,2.77,m,rr),s.label(c,2.6,h-.288,3.23,.48,t.reception,nn);for(let x=-6;x<=6;x++)for(let d=0;d<4;d++)s.b(c+x*.39,1.139+d*.31,h-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+x*.39,1.09+d*.31,h-.301,.22,.105,.05,Yi,0,0,r()*.2),s.b(c+x*.39,1.265+d*.31,h-.305,.103,.042,.023,an)}else if(l==="sofa"){s.b(c,.46,h,u,.55,m,2242608),s.b(c,.948,h-.39,u,.74,.32,3165252);for(let x of[-1,1])s.b(c+x*1.63,.76,h,.27,.51,m,3426617);for(let x=-1;x<=1;x++)s.b(c+x,.72,h+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,an,0,nn/2),s.c(c,2.397,-9.63,1.064,.033,1.064,Yi,0,nn/2);for(let x=0;x<12;x++)s.b(c+.46*Math.sin(x*nn/6),2.397+.46*Math.cos(x*nn/6),-9.603,.036,.09,.02,Qn,0,0,-x*nn/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,Qn),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,Qn)}else l==="table"&&(s.b(c,.443,h,u-.42,.57,m-.43,rr),s.b(c,.739,h,u,.132,m,8741195),s.b(c,.826,h,.44,.064,.31,Yi,0,.3));for(let l of[-6.65,-2.96,.73]){s.c(14.24,3.227,l,.075,.39,.075,an);for(let[c,h]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,l,h,.129,h,16768938,ae),s.c(14.24,c-.063,l,h+.04,.039,h+.04,an);n(14.24,2.653,l,3.19,sr,.64)}o(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,ie),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,ie),s.b(22.99,4.759,-10.126,9.23,.078,.29,an),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.16,1.85,-23.843,2.13,1.15,t.p1);for(let l of[12.26,15.75,19.49,23.17,26.71])s.b(l,.15,-21.22,.072,.018,5.51,12691295),l<23&&s.b(l,.151,-12.36,.072,.017,4.52,12691295);for(let l of[12.5,17.7,24.55]){s.b(l,3.234,-17,.63,.34,13.89,7632505,ie);for(let c of[-21.25,-16.88,-12.65])a(l,2.93,c,Pl,2.7)}for(let l of[-20.31,-19.82,-14.54])s.b(18.86,3.011,l,16.52,.127,.14,7946548);for(let{kind:l,x:c,z:h,w:u,d:m,h:x}of ji)if(l==="pillar"){s.b(c,1.82,h,u,3.62,m,8618108,ie),s.b(c,.91,h,u+.044,1.53,m+.044,3158582);for(let d=0;d<4;d++)s.b(c,.42+d*.321,h,u+.058,.128,m+.058,13867828);s.b(c,1.776,h,u+.011,.158,m+.011,3306134);for(let d of[-1,1])s.label(c,2.27,h+d*.482,.718,.42,t.p1,d>0?0:nn)}else if(l==="island"){s.b(c,.355,h,u,.44,m,7698297,ie);for(let d of[-1,1]){s.b(c,1.55,h+d*1.43,2.54,1.95,2.11,3757650);for(let g of[-1,1]){for(let p=-4;p<=4;p++)s.b(c+g*1.29,1.49,h+d*1.43+p*.189,.213,1.36,.052,5862250);s.c(c+g*.72,2.81,h+d*1.43,.19,.58,.19,Qn);for(let p=0;p<4;p++)s.c(c+g*.72,2.62+p*.121,h+d*1.43,.332,.054,.332,7440262);s.c(c+g*1.67,1.76,h+d*3.29,.12,3.26,.12,qi),s.c(c+g*1.67,3.412,h+d*3.29,.117,.153,.117,16734234,ae)}for(let g of[.63,1.19,2.78])s.b(c+1.65*d,g,h,.058,.056,m-.23,Kt),s.b(c,g,h+3.3*d,u-.11,.056,.058,Kt);for(let g=0;g<29;g++)s.b(c+1.65*d,1.68,h-3.212+g*.23,.034,2.22,.034,Kt);for(let g=0;g<15;g++)s.b(c-1.61+g*.23,1.68,h+3.3*d,.036,2.22,.036,Kt);s.label(c,1.751,h+3.35*d,1.43,.764,t.live,d>0?0:nn),s.label(c+d*1.716,1.637,h,1.58,.43,t.danger,d*nn/2),n(c,3.164,h+d*1.38,3.82,4635391,.54)}}else if(l==="crate"){s.b(c,x/2+.134,h,u,x,m,7163959,ie);for(let d of[-1,1])s.b(c,.923,h+d*(m/2-.096),u+.031,x,.119,11239767),s.b(c+d*(u/2-.096),.923,h,.137,x,m+.03,10449228),s.b(c,.921+.669*d,h,u+.041,.113,m+.067,9660747),s.line([c+d*(u/2+.03),.25,h-m/2+.1],[c+d*(u/2+.03),1.563,h+m/2-.1],.113,9597526,0,!0),s.label(c,1.027,h+d*(m/2+.022),u*.47,.32,t.electric,d>0?0:nn)}o();for(let l of[-1,1]){s.frame(l*27.5,0,0,-l*nn/2,()=>{let c=l<0?[[-30.5,30.5]]:[[-30.5,ze.top-ze.half],[ze.top+ze.half,30.5]];s.b(0,8.856,-.43,61,11.7,.86,5589061,zt);for(let[h,u]of c)s.b((h+u)/2,1.456,-.43,u-h,3.1,.86,5589061,zt),s.b((h+u)/2,.59,.048,u-h,.151,.222,Kt);for(let h of[3.83,4.14,10.31,14.61])s.b(0,h,.048,59,.151,.222,Kt);for(let h=-5;h<=5;h++){let u=h*4.03;if(h===-4&&l===1)S0(i,e,t,n);else if(h%2===0){s.b(u,1.719,.04,3.53,3.23,.103,Qn),s.b(u,1.698,.105,3.2,2.97,.04,4277575);for(let m=0;m<15;m++)s.b(u,.29+m*.193,.136,3.21,.042,.032,6711653);s.b(u,3.43,.27,3.83,.119,.73,Kt)}else{for(let m of[-1,1])s.c(u+m*.91,7.26,.116,.108,14.5,.108,Kt);s.b(u,1.61,.127,1.39,1.657,.21,4412753),s.label(u,1.72,.24,.857,.441,t.live)}for(let m of[5.46,8.47,11.97]){s.b(u,m,.045,2.49,1.687,.203,Qn),s.b(u,m,.155,2.35,1.48,.062,r()<.095?10848355:1713713,on);for(let x of[-.58,.009,.58])s.b(u+x,m,.199,.077,1.52,.072,Kt);s.b(u,m,.201,2.39,.073,.077,Kt),s.b(u,m-.841,.156,2.59,.104,.41,7432544,ie)}}for(let h of[-14,-7,1,9,15])s.b(h,3.846,.691,.217,.15,1.49,Qn),s.b(h,3.756,1.369,.737,.23,.479,Kt),s.b(h,3.616,1.369,.635,.087,.387,l*h>0?sr:Pl,ae),n(26.129*l,3.49,l*h,3.81,l*h>0?16753998:Pl,.69)});for(let c of l===1?[-6,6,14]:[-14,-5,7,13])for(let h of[0,.23])for(let u=0;u<9;u++){let m=x=>[l*(18.43+x*1.02),6.73+h-Math.sin(x*nn/9)*1.36,c+x*.246+h];s.line(m(u),m(u+1),.036,Qn,0,!0)}for(let c=0;c<68;c++){let h=l*(18.8+r()*8.32),u=r()*35-17.42;s.b(h,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,ie,0,r()*nn)}for(let c of[-1,1]){let h=l===1?c===1?18:-24:c*19;s.label(l*22.81,2.52,h-c*.024,4.3,.79,t[l===1?"yard":"alley"],c===1?nn:0)}o()}}var Rn=Math.PI,Tt=1448219,yt=4276549,ui=9537657;var R0=15244081,Iu=16774082;function P0(i=!1){let e=i?1024:2048,t=Kn(e,e),n=sn(753);i&&t.scale(.5,.5);let r={};function s(a,l,c,h,u,m,x,d,g=!0,p=!1){if(r[a]=[(l+2)/2048,1-(c+u-2)/2048,(h-4)/2048,(u-4)/2048],t.save(),t.translate(l,c),t.fillStyle=d,t.fillRect(0,0,h,u),t.beginPath(),t.rect(0,0,h,u),t.clip(),t.strokeStyle=x,t.shadowColor=x,t.shadowBlur=g?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,h-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=x,p)for(let f=0;f<m.length;f++){t.font="bold 177px sans-serif",t.fillStyle=f===2?"#ffa359":x,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(m[f],h/2,(f+.53)*u/m.length,h*.76)}else t.font=(a==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(m,h/2,u*.542,h*.92),g&&t.fillText(m,h/2,u*.542,h*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let f=0;f<h*u/220;f++)t.fillRect(n()*h,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let o=new Tn(t.canvas);return o.anisotropy=i?1:4,{map:o,uv:r}}async function I0(i,e,t,n){let r=sn(72),s=[],o=(d,g,p,f,_,y=.6)=>s.push({x:d,y:g,z:p,size:f,color:_,strength:y}),a=new tt,l=()=>{i.add(a.mesh(e)),a=new tt},c=new tt;c.b(0,-.031,-4,27,.06,85,4540496,l0);let h=c.mesh(e);i.add(h);function u(d,g,p,f){let _=d;for(let y=1;y<=12;y++){let v=y/12,b=[d[0]+v*(g[0]-d[0]),d[1]+v*(g[1]-d[1])-p*v*(1-v)*4,d[2]+v*(g[2]-d[2])];a.line(_,b,f,1381660,0,!0),_=b}}for(let d of[-1,1]){for(let g=-19;g<15;g++)if(a.b(8.46*d,.014,g*2,3.87,.253,1.979,7827818,ie),a.b(6.51*d,.036,g*2,.24,.27,1.988,9736330,ie),g%4===0){a.b(6.15*d,.006,g*2,.43,.02,.79,Tt);for(let p=-4;p<=4;p++)a.b(6.15*d,.022,g*2+p*.08,.42,.016,.034,ui)}for(let g=0;g<270;g++){let p=(r()**.42*8.5+1)*d,f=r()*54-31,_=Math.abs(p)>6.41?.164:.018;if(g%4===0)a.b(p,_,f,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,ie,0,r()*6);else{let y=.026+r()**4*.19;a.r(p,_,f,y*1.8,y,y*1.25,r()>.4?6710886:3682092,ie,0,r()*6,r())}}for(let g of[-28,-12,10,19])if(!$i.some(p=>p.side===d&&Math.abs(g+.75-p.z)<p.size/2+1.5))for(let p=0;p<6;p++){let f=d*(8.45+r()),_=g+1.55*r(),y=.45+r()*.46;a.r(f,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),a.c(f,.19+y,_,.18,.14,.18,1776672)}}for(let[d,g]of[[1,7],[-3,-16],[3,-28]]){a.c(d,.002,g,.95,.022,.95,yt),a.ring(d,.012,g,.86,.86,.089,Tt,0,Rn/2);for(let p=-3;p<=3;p++)a.b(d+p*.086,.018,g,.03,.01,.54,Tt)}l(),await n("Raising the storefronts",55);function m(d,g,p,f,_,y,v){let b=p*3.28+4.6,S=d==="hotel"?9732461:7170661,M=y?3.45:0,C=_&&d==="pharm";if(C){let z=De+.15+2.8;a.b(0,(b+z)/2,-4.08,g,b-z,8.16,f,zt)}else v?(a.b(0,(b+4.72)/2,-4.08,g,b-4.72,8.16,f,zt),d==="shop"&&a.b(0,4.07,-.154,g,1.3,.27,f,zt)):_?y0(a,t,b,M,f):a.b(0,(b+M)/2,-4.08,g,b-M,8.16,f,zt);a.b(0,y?3.59:2,.05,g,y?.84:4.01,.21,yt,ie);for(let z of[3.97,4.25,b-.68,b-.24,b])_&&z===4.25||(a.b(0,z,.13,g+.05,.18,.53,S,ie),a.b(0,z-.135,.22,g+.07,.07,.48,Tt));let T=Math.max(2,Math.round(g/2.76)),E=g/T;for(let z=0;z<T;z++){let k=(z+.5)*E-g/2;if(!C&&(!y||Math.abs(k)-E/2>=y/2-.05)){a.b(k-E/2,2,.25,.34,4.08,.58,S,ie),a.b(k,1.74,.175,E-.38,2.84,.094,1053981,on);for(let X=-1;X<=1;X++)a.b(k+X*(E-.45)/2,1.72,.239,.065,2.91,.08,ui);if(a.b(k,2.61,.245,E-.41,.1,.08,yt),d==="garage"||d==="shop"){a.b(k,1.73,.3,E-.31,2.93,.11,4407878);for(let X=0;X<14;X++)a.b(k,.41+X*.198,.37,E-.34,.047,.044,7630967)}else if(r()>.27)for(let X=0;X<3;X++)a.b(k,.73+.61*X,.31+X*.025,E-.1,.22,.072,X===0?7819834:5849908,ie,0,0,(r()-.5)*.44)}for(let X=0;X<p;X++){if(_&&X===0&&Math.abs(k)<1.3)continue;let G=5.86+X*3.28,Q=r()<.09;a.b(k,G,.065,1.68,2.41,.17,Tt),a.b(k,G,.173,1.39,2.12,.065,Q?11961688:1054500,Q?ae:on);for(let Y of[-1,1])a.b(k+.79*Y,G,.174,.12,2.27,.19,S,ie),a.b(k,G+Y*1.173,.21,1.88,.145,.42,S,ie);if(a.b(k,G+.11,.23,1.51,.079,.102,yt),a.b(k,G,.23,.055,2.27,.08,yt),r()<.19&&X>0&&!_&&Math.abs(k)>3.3){a.b(k,G-.83,.47,1.02,.59,.69,8617589);for(let Y=-2;Y<=2;Y++)a.b(k,G-.83+Y*.084,.821,.89,.027,.015,yt)}}z%2===0&&a.b(k,b+.68,-1.5,1.9,1.26,1.5,yt)}let I=es-Qt,N=De+.15;a.b(0,N-.051,I/2,g,.102,I,5263705,ie);for(let z of[-6.89,-3.44,0,3.44,6.89])a.b(z,N+.012,I/2,.052,.029,I,ui);if(a.b(0,N+.008,I-.057,g,.023,.096,14791793),d==="hotel"||d==="theater"){a.b(0,3.56,1.49,g-.58,.88,2.75,5841956);for(let z of[3.08,3.23,3.95,4.08])a.b(0,z,1.59,g-.44,.058,2.74,16749384,ae);a.label(0,3.605,2.88,g*.62,.64,t[d==="hotel"?"laurel":"theater"]);for(let z=0;z<30;z++)a.s((z-14.5)*(g-.64)/30,3.13,2.89,.08,.08,.08,Iu,ae);if(d==="hotel"){for(let z of[7.7,12.79])a.b(0,z,1.25,.3,.17,2.42,yt);a.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let z of[-1,1])a.label(z*.247,10.45,2.27,1.38,6.39,t.hotel,z*Rn/2),a.b(z*.23,10.45,3,.054,6.45,.054,16738116,ae);a.b(0,10.45,3,.092,6.41,.052,16729381,ae)}}else{for(let k=0;k<22;k++){let X=(k+.5-11)*g/22,G=k%3===0?10326660:d==="diner"?2114634:3291461;a.b(X,3.534,1.413,g/22,1.115,2.674,G),a.b(X,3.137,2.763,g/22,.316,.147,G)}if(a.b(0,3.67,2.768,g-.41,.793,.105,2106412),_&&d==="pharm")for(let k of[-1,1])a.b(k*5.58,3.66,2.839,.53,.15,.072,7929816,ae),a.b(k*5.58,3.66,2.837,.15,.53,.068,7929816,ae);if(a.label(0,3.656,2.836,Math.min(g-.6,d==="diner"?5.6:7.9),.706,t[d]),d==="diner"){for(let k of[3.21,4.09])a.b(0,k,2.837,g-.28,.049,.061,5373951,ae);a.b(-4.95,7.96,1.53,.28,.95,2.8,Tt);for(let k of[-1,1])a.label(-4.95+k*.15,7.96,1.53,2.75,.83,t.cafe,k*Rn/2)}}a.c(g/2-.46,b/2,.32,.128,b,.128,Tt);for(let z=0;z<5;z++)a.b(g/2-.46,z*3.19+.64,.32,.187,.12,.187,yt)}for(let d of[-1,1]){let g=d>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],p=[6637378,6448235,8411467,7628901,5457992];for(let f=0;f<5;f++){let _=-32+f*14+(d>0?1:6);a.frame(d*10.35,0,_,-d*Rn/2,()=>m(g[f],14,[6,4,6,4,6][f],p[f],d===-1&&_===2||d===1&&_===11,$i.find(y=>y.side===d&&y.z===_)?.size??0,d===-1&&_>=16)),l()}}_0(i,e),o(-13.62,6.19,2,3.4,16759648,.56),o(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let d of[-1,1]){for(let p=-3;p<=3;p++){let f=p*9,_=d*(39+r()*12),y=12+r()*27;a.b(f,y/2,_,9,y,9,4275776,zt);for(let v=0;v<Math.floor(y/3.5);v++)for(let b=-1;b<=1;b++){let S=r()<.09;a.b(f+b*2.5,v*3.5+1.5,_-4.52*d,1.53,2.25,.12,S?13080418:Tt,S?ae:on)}a.b(f,y+.8,_,4,1.6,4,yt),a.c(f-2,y+2,_,.13,6,.13,Tt)}let g=d<0?-31.2:22.2;a.frame(0,0,g,d<0?0:Rn,()=>{let p=d>0?10.15:10.5;for(let f=-3;f<=3;f++){let _=Math.max(-p,f*3-1.5),y=Math.min(p,f*3+1.5);a.b((_+y)/2,.59,0,y-_-.02,1.18,.65,7762282,ie),a.b((_+y)/2,1.15,0,y-_,.18,.76,12558425),a.c(f*3,1.69,0,.09,3.5,.09,Tt);for(let v=0;v<12;v++)for(let b of[-1,1]){let S=f*3+b*(v*.25-1.5),M=Math.max(0,-p-S*b),C=Math.min(1.5,p-S*b);M<C&&a.line([S+b*M,1.23+M*2.05/1.5,0],[S+b*C,1.23+C*2.05/1.5,0],.018,yt,0,!0)}}a.b(0,3.28,0,2*p,.054,.054,yt),a.label(0,1.92,.13,3.5,1.1,t.warning);for(let f of[-6,6])a.label(f,.68,.34,2.36,.5,t.danger),a.c(f,3.5,0,.2,.32,.2,16723474,ae),o(f,3.5,g,1.9,16720905)})}l();for(let[d,[g,p]]of is.entries()){let f=Math.sign(g),_=g-f*1.02;a.c(g,3.5,p,.22,7,.22,5062711),a.c(g,.62,p,.38,1.3,.38,yt),a.b(g,6.78,p,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(a.c(g+y,6.94,p,.1,.33,.1,Tt),d+2<is.length){let[v,b]=is[d+2];u([g+y,7,p],[v+y,7,b],.9+y*.22,.033)}d%2===0&&(u([g,6.5,p],[-g,6.65,p-7],1.28,.038),u([g,6.58,p],[-g,6.71,p-7],1.54,.018)),a.line([g,5.08,p],[_,5.96,p],.079,yt),a.b(_,5.97,p,.75,.17,.48,yt),a.b(_,5.846,p,.63,.084,.39,d===0||d===5?13627647:Iu,ae),o(_,5.74,p,4.8,d===0||d===5?9293567:16757583,.74),o(_,5.79,p,1.6,16769442,.99),d%2&&(a.b(g,3.3,p,1.55,.42,.12,yt),a.label(g,3.3,p+.063,1.48,.39,t.st),a.b(g,2.26,p,.78,.78,.13,Tt),a.label(g,2.26,p+.067,.75,.75,t.stop)),a.b(g,1.3,p,.25,.31,.25,R0)}for(let d of[5.6,7.9,10.2])o(7.6,d,-2.56,5,16722702,.4);o(8,3.1,-3,8,16734742,.41),o(-8.7,3.32,2,7,1697528,.44),l();function x(d){a.b(0,.5,0,2.36-.25,.32,5.5,Tt),a.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,d),a.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,d,0,.064),a.b(0,1.33+.41,.06,2.36-.15,.91,1.84,d),a.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,on,-.34),a.b(0,1.33+.46,1.11,.04,.782,.058,Tt,0,-.34),a.b(0,1.33+.895,.087,2.36+.025,.136,1.95,d),a.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Tt,0,.12);for(let y of[-1,1])a.b(y*1.14,1.071,.02,.068,.094,2.78,ui),a.b(y*1.191,1.798,-1.25,.041,1.45,.035,yt),a.b(y*1.195,2.41,-1.86,.048,.039,1.629,ui),a.b(y*1.198,1.28,-1.86,.054,.094,1.627,yt),a.b(y*.987,1.363,1.385,.079,.061,.42,yt);a.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Tt,on,.19);for(let y of[-1,1]){a.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,d,0,!0),a.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,on),a.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,d),a.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,ui),a.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Tt),a.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,yt),a.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Tt),a.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,ae),a.b(y*.26,1.33+.16,1.184,.63,.035,.045,Tt,0,0,0,.22),a.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Iu,ae,Rn/2),a.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,ui),a.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,ae);for(let v of[-1,1]){let b=v*1.8399999999999999,S=(2.36/2-.104)*y,M=.494;a.b(S,M*1.8,b,.51,.24,M*2.37,d),a.c(S,M,b,M*2,.39,M*2,1053721,0,0,0,Rn/2),a.c(S+.201*y,M,b,M*1.21,.026,M*1.21,yt,0,0,0,Rn/2),a.ring(S+.22*y,M,b,M*1.22,M*1.22,.44,ui,0,0,Rn/2);for(let C=0;C<6;C++)a.b(S+.24*y,M+Math.cos(C*Rn/3)*M*.34,b+Math.sin(C*Rn/3)*M*.34,.035,.054,.054,Tt)}}{a.b(0,1.68,-1.85,2.36,1.84,1.76,d),a.b(0,2.58,-1.85,2.36+.04,.09,1.89,ui);for(let y of[-1,1])a.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*Rn/2),a.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,ui);a.b(0,2.398,.12,1.42,.152,.28,Tt);for(let y=-2;y<=2;y++)a.b(y*.28,2.412,.23,.24,.12,.1,13458199)}a.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Tt);for(let y=-2;y<=2;y++)a.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,ui);a.b(0,.47,2.75+.075,2.36+.072,.163,.23,yt),a.b(0,.48,-2.75-.06,2.36+.045,.14,.18,yt),a.label(0,.47,2.75+.196,.45,.174,t.plate),a.label(0,.68,-2.75-.08,.45,.174,t.plate,Rn);{for(let y of[-.59,.59])a.b(y,.89,2.75+.25,.067,.86,.109,yt);a.b(0,1.28,2.75+.249,1.24,.067,.073,yt),a.b(0,.66,2.75+.249,1.24,.067,.073,yt)}}for(let{x:d,z:g,w:p,kind:f}of ns){if(f==="divider"){a.b(d,.28,g,p,.56,.66,9209726,ie),a.b(d,.66,g,p,.399,.38,8552310,ie);for(let _ of[-1,1]){a.b(d,.687,g+_*.197,p,.26,.04,Tt);for(let y=0;y<Math.floor(p/.38);y++)a.b(d-p/2+.21+y*.38,.687,g+_*.226,.169,.287,.021,R0,0,0,0,.49)}}else if(f==="bin"){a.b(d,.72,g,1.61,1.38,3.24,2510923),a.b(d,1.46,g,1.71,.16,3.37,Tt);for(let _=-3;_<=3;_++)a.b(d,.76,g+_*.46,1.69,1.27,.057,4088920)}else{let _=f==="truck",y=f==="wreck",v=y?4471605:d>23?6255223:d>18?6567479:d>9?5398620:d>0?5466487:6960176;if(a.frame(d,Math.abs(d)>6.4?.14:0,g,_?0:y?-.056:Rn+(Math.abs(d)<6?.065:.016),()=>{_?(x(d>0?14276797:5857362),d>0&&v0(a,t)):Kr(a,v,y,t.plate)}),_&&d>0)for(let b of[-1,1])o(d+b*.89,2.43,g+.79,1.68,16754232,.67);if(_)for(let b of[-1,1])o(d+.88*b,1.11,g+3.01,3.3,16760675,.77),o(d+.88*b,1.11,g+3.03,1.4,16773044,.95)}l()}return await n("Opening the side streets",68),C0(i,e,t,o),{glows:s,floor:h,syncRecord:M0(i,e,o),syncItems:b0(i,e,t)}}function L0(i,e,t,n=!1){let r=sn(451),s={value:0},o={value:1},a=[],l=[];function c(x,d,g,p,f,_,y,v){(x===2||x===4?l:a).push([d,g,p,f,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,x,r(),r()])}for(let{x,y:d,z:g,size:p,color:f,strength:_}of t)c(0,x,d,g,p,p,f,_),_>.72&&c(0,x,d,g,p*1.4,p*.097,f,_*.5);for(let{x,z:d,kind:g}of ns)if(g==="wreck"){for(let p=0;p<(n?48:85);p++){let f=.38+r()*1.42;c(1,x+r()*1.63-.815,1.02,d+1.61+(r()-.5)*1.29,f,f*(1.2+r()),16736263,.88)}for(let p=0;p<(n?18:32);p++)c(2,x+r()-.5,2.02,d+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let p=0;p<(n?44:88);p++)c(3,x+r()*2-1,1,d+1.65,.024,.11,16757290,.98);c(0,x,2,d+2.49,9,9,16731402,.65),c(0,x,1.55,d+2.49,4,4,16736267,.8)}for(let x=0;x<(n?16:28);x++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let x of[l,a]){let d=new Wo,g=new ai(1,1);d.index=g.index,d.attributes=g.attributes;let p=new Xo(new Float32Array(x.flat()),12,1);d.setAttribute("origin",new _s(p,3,0)),d.setAttribute("size",new _s(p,2,3)),d.setAttribute("tint",new _s(p,4,5)),d.setAttribute("param",new _s(p,3,9)),d.instanceCount=x.length;let f=new Pt({transparent:!0,depthWrite:!1,blending:x===a?Ys:zi,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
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
      }`}),_=new Gt(d,f);_.frustumCulled=!1,_.renderOrder=x===a?4:3,i.add(_)}let h=[];for(let x=0;x<(n?1100:2600);x++){let d=r()*32-16,g=r()*17,p=r()*32-16;h.push(d,g,p,d,g,p)}let u=new Dt;u.setAttribute("position",new et(h,3));let m=new Ws(u,new Pt({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:o},vertexShader:`uniform float t,amount;
    varying float a;
    void main(){
      vec3 p=position;
      p.y=mod(p.y-t*12.,17.)+max(0.,cameraPosition.y-8.);
      p.xz=mod(p.xz-cameraPosition.xz+vec2(16.+t*1.48,16.),32.)-16.+cameraPosition.xz;
      float f=mod(float(gl_VertexID),2.);
      p+=vec3(-.041,.344,0.)*f;
      a=amount*(.14-.12*f)*smoothstep(.1,3.,distance(p,cameraPosition));
      bool shelter = p.x>27.48 || (abs(p.x)>9.96 && abs(p.x)<18.5) || (p.x>=18.5 && p.z<=-10. && p.z>=-24.);
      bool canopy = abs(p.x)>7.5 && abs(p.x)<10.35;
      if((shelter && p.y<7.1)||(canopy && p.y<4.21))a=0.;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return m.frustumCulled=!1,m.renderOrder=7,i.add(m),{clock:s,rain:m,rainOn:o}}var Il=class{constructor(e,t,n){K(this,"renderer");K(this,"world",new Gs);K(this,"camera",new Ht(63,1,.045,150));K(this,"mirrorCam",new Ht);K(this,"target",new Yn(512,288,{depthBuffer:!0}));K(this,"material");K(this,"street");K(this,"fx");K(this,"quality",1);K(this,"w",1);K(this,"h",1);K(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new pl({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{ei.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await mi("Painting street signs",26);let e=P0(this.compact);await mi("Creating road textures",37);let t=h0(this.compact?256:512);this.material=u0(e.map,t,this.target.texture),this.world.add(f0(t)),await mi("Building Mercer Street",47),this.street=await I0(this.world,this.material,e.uv,mi),await mi("Adding weather",71),this.fx=L0(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,o,a){let l=this.camera;l.position.set(e,t,n),l.rotation.set(s,-r,o,"YXZ"),l.fov!==a&&(l.fov=a,l.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:o}=this;this.fx.clock.value=o.uniforms.t.value=e;let a=r.position.y<-.36;this.fx.rain.visible=t&&!a,o.uniforms.wet.value=+t,o.uniforms.reflectOn.value=+(this.quality>0&&!a),this.quality>0&&!a&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,o.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,o.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var Ll=class{constructor(){K(this,"ctx");K(this,"master");K(this,"bed");K(this,"drops");K(this,"buffer");K(this,"muted",!1);K(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let o=e.createOscillator(),a=e.createGain();o.frequency.value=s,a.gain.value=s>90?.013:.036,o.connect(a).connect(this.bed),o.start()}for(let s of[310,2800]){let o=e.createBufferSource(),a=e.createBiquadFilter(),l=e.createGain();o.buffer=n,o.loop=!0,a.type="bandpass",a.frequency.value=s,a.Q.value=.43,l.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=l),o.connect(a).connect(l).connect(this.bed),o.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",o=0,a=0){let l=this.ctx;if(!l||!this.master||this.muted)return;let c=l.currentTime+o,h=l.createGain(),u=l.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,a)),h.connect(u).connect(this.master),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(r,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let m=l.createBufferSource(),x=l.createBiquadFilter();m.buffer=this.buffer,x.type="bandpass",x.frequency.setValueAtTime(e,c),x.frequency.exponentialRampToValueAtTime(t,c+n),m.connect(x).connect(h),m.start(c,Math.random()),m.stop(c+n+.01)}else{let m=l.createOscillator();m.type=s,m.frequency.setValueAtTime(e,c),m.frequency.exponentialRampToValueAtTime(t,c+n),m.connect(h),m.start(c),m.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,o=Math.hypot(r,s),a=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(o+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,a),this.note(1500,185,.145,.59,"noise",0,a),this.note(454,122,.122,.25,"triangle",.014,a),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,a);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let l=0;l<3;l++)this.note(520*2**(l/3),530*2**(l/3),.26,.136,"sine",l*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,a),this.note(360,114,.38,.2,"noise",.06,a);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,a),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,a);break;case"growl":{let l=.29/(1+o*.055);this.note(253,56,.85,l*2.6,"noise",0,a),this.note(91+Math.random()*46,44,.74,l*.41,"sawtooth",.02,a),this.note(288,59,.61,l*.67,"triangle",.07,a);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[l,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",l*.13);break}}};var Gn=i=>document.getElementById(i),Dl=class{constructor(e,t){K(this,"keys",new Set);K(this,"clicks",new Set);K(this,"touch",uo);K(this,"stickX",0);K(this,"stickY",0);K(this,"jump",!1);K(this,"reload",!1);K(this,"single",!1);K(this,"melee",!1);K(this,"duck",!1);K(this,"aim",!1);K(this,"locked",!1);K(this,"firstMotion",!1);K(this,"hooks");K(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let o=new Map;function a(_,y){o.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let l=_=>{if(!n()||this.locked)return;let y=o.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,b=_.clientY-y.y;y.moved+=Math.hypot(v,b),y.x=_.clientX,y.y=_.clientY,this.look(v,b,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||a(_,e))}),e.addEventListener("pointermove",l),e.addEventListener("pointerup",_=>{let y=o.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=Gn("stick"),h=c.querySelector("i"),u=-1,m=-1,x=-1,d=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,b=(_.clientX-y.x-y.width*.5)/v,S=(_.clientY-y.y-y.height*.5)/v,M=Math.max(1,Math.hypot(b,S));this.stickX=b/M,this.stickY=S/M,h.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,a(_,c),d(_))},c.onpointermove=d;let g=Gn("fire");g.onpointerdown=_=>{n()&&(m=_.pointerId,a(_,g),this.clicks.add(5),this.single=!0)},g.onpointermove=l;let p=Gn("meleeBtn");p.onpointerdown=_=>{n()&&(x=_.pointerId,a(_,p),this.melee=!0,this.clicks.add(6))},p.onpointermove=l;let f=_=>{_.pointerId===x&&(this.clicks.delete(6),x=-1),o.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,h.style.transform="",u=-1),_.pointerId===m&&(this.clicks.delete(5),m=-1)};p.addEventListener("lostpointercapture",f),window.addEventListener("pointercancel",f),window.addEventListener("pointerup",f),Gn("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,Gn("duckBtn").classList.remove("active")},Gn("reloadBtn").onpointerdown=()=>this.reload=!0,Gn("aimBtn").onpointerdown=()=>Gn("aimBtn").classList.toggle("active",this.aim=!this.aim),Gn("duckBtn").onpointerdown=()=>Gn("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=Vt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,Gn("duckBtn").classList.remove("active"),Gn("aimBtn").classList.remove("active"),Gn("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=df();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var Ul=class{constructor(e){K(this,"geometry",new Dt);K(this,"lines");K(this,"points",new fn(new Float32Array(384),3).setUsage(jh));K(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Ws(this.geometry,new Fr({transparent:!0,depthWrite:!1,blending:Ys})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new F((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new F(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let o=0,a=c=>this.points.setXYZ(o++,c.x,c.y,c.z),l=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let h=r;for(let u=1;u<=13;u++){let m=r.clone().lerp(s,u/13);u!==13&&m.add(new F(l(.09),l(.09),l(.09))),a(h),a(m),h=m}}for(let c=0;c<22;c++)a(s),a(s.clone().add(new F(l(.7),l(.65),l(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ce=i=>document.getElementById(i),Et=i=>document.querySelector(i),pn=(i,e)=>{Ce(i).textContent!==e&&(Ce(i).textContent=e)},Qr=i=>String(i).padStart(2,"0"),Lu=(i,e,t)=>{Ce(i).title=t,Ce(i).setAttribute("aria-label",t),Et("#"+i+" use").setAttribute("href","#"+e)},Nl=Et("#view");async function F2(){let i=new Ll,e=new ua(Et("#song"),i);await mi("Starting the 3D view",14),Nl.addEventListener("webglcontextlost",L=>{L.preventDefault();let U=document.querySelector("dialog[open]");U&&U.close(),document.exitPointerLock?.(),e?.stop(),ei.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let t=Nl.getContext("webgl2",{alpha:!1,antialias:!Ls,powerPreference:Ls?"default":"high-performance"});if(!t){ei.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}d0(Et("#title"),Ls);let n=new Il(Nl,t,Ls);await n.prepare(),await mi("Preparing the infected",78);let r=new Ml(n.world,n.material),s=new Sl(n.material),o=new Ul(n.world),a=new gr(!0);for(let[L,U]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let oe=a.add(L,U);oe.yaw=Math.atan2(-.7-L,14.6-U),oe.walk=2*oe.id}let l=new gr,c="home",h=()=>c==="play",u=0,m=0,x=0,d=0,g=0,p=0,f=!0,_=Et("#dialog"),y=Et("#blockMap"),v=-1;function b(){return $e(l.p)||![0,3,7].includes(di(l.p))}let S={quality:Ls?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},M={...S},C=uo?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(M,JSON.parse(localStorage.getItem(C)||"{}"))}catch{}th&&(M.quality=0,M.rain=!1);let T=new Dl(Nl,{active:h,game:()=>l,pause:()=>k(),summon:()=>X(),sens:()=>M.sens/100});function E(){M.quality=Number.isFinite(M.quality)?Vt(Math.round(M.quality),0,2):S.quality,n.quality!==M.quality&&(n.quality=M.quality,n.resize()),i.muted=M.muted,i.volume=M.vol/100,e.mix(M.music/100),i.levels(h(),M.rain,b());let L=M.vol===0||M.muted;Lu("mute",L?"muted":"speaker",L?"Enable sound":"Mute sound");for(let U of["quality","sens","vol","music"])Et("#"+U).value=String(M[U]);for(let U of["rain","bob","meter"])Et("#"+U).checked=M[U];Ce("fps").hidden=!M.meter;try{localStorage.setItem(C,JSON.stringify(M))}catch{}f=!0}for(let L of["quality","sens","vol","music"]){let U=Et("#"+L);U.oninput=()=>{M[L]=Number(U.value),L==="vol"&&(M.muted=!1),E()},L==="vol"&&(U.onchange=()=>{i.start(),E(),i.click()})}for(let L of["rain","bob","meter"]){let U=Et("#"+L);U.onchange=()=>{M[L]=U.checked,E()}}Ce("defaults").onclick=()=>{Object.assign(M,S),E()},Ce("mute").onclick=()=>{i.start(),M.vol?M.muted=!M.muted:(M.vol=65,M.muted=!1),E(),i.click()},Ce("fullscreen").hidden=!document.fullscreenEnabled,Ce("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ce("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let L=!!document.fullscreenElement;Lu("fullscreen",L?"shrink":"expand",L?"Exit full screen":"Full screen")});for(let L of document.querySelectorAll("[data-panel]"))L.onclick=()=>{Ce("options").hidden=L.dataset.panel!=="options",Ce("controls").hidden=L.dataset.panel!=="controls",_.showModal(),_.scrollTop=0};_.onclick=L=>{if(L.target===_){let U=_.getBoundingClientRect();(L.clientX<U.left||L.clientX>U.right||L.clientY<U.top||L.clientY>U.bottom)&&_.close()}},Ce("closeDialog").onclick=()=>_.close(),document.addEventListener("click",L=>{L.target.closest("button")&&!h()&&(i.start(),i.levels(!1,M.rain),i.click())});function I(){let L=c==="home",U=h();if(Ce("home").hidden=!L,Ce("intermission").hidden=L||U,Ce("overlay").hidden=U,Ce("hud").hidden=!U,Ce("pauseBtn").hidden=!U,Ce("mapBtn").hidden=!U,Ce("summon").hidden=l.mode!=="field",Ce("damage").style.opacity="0",U||T.release(),!U&&!L){let oe=l.mode==="field",_e=l.state==="won",ee=l.state==="lost";pn("runName",oe?"Field Test":"The Blackout"),pn("endTitle",_e?"Survived":ee?"Overrun":"Paused"),pn("results",(oe?"":"Wave "+Qr(l.wave)+"  /  ")+l.kills+" down  /  "+Math.floor(l.time/60)+":"+Qr(Math.floor(l.time%60))),Et("#continue span").textContent=_e?"Go endless":ee?"Try again":"Resume",Ce("again").hidden=ee,Et("#again span").textContent=oe?"Reset test":"Restart run"}(L||c==="end")&&e.stop(),e.setActive(U),i.levels(U,M.rain,b()),u=performance.now(),m=0,f=!0,document.activeElement?.blur()}function N(L=!1){e.stop(),l=new gr(L),o.ttl=0,z()}function z(){c="play",i.start(),I(),i.click(),T.capture()}function k(){h()&&(c="paused",I())}function X(){h()&&l.mode==="field"&&l.summon()}let G=!1;function Q(){y.open&&(y.close(),G&&c==="paused"&&!document.hidden&&z())}function Y(){if(_.open||y.open||!Ce("boot").hidden)return;G=h(),G&&k();let L=c==="home"?0:$e(l.p)?6:di(l.p),U=l.mode==="field"&&c==="paused",oe=U?P=>{l.relocate(P)&&(G=!0,o.ttl=0,Q())}:void 0,_e=Et("#floorPlan"),ee=c==="home"?cn[0]:l.p,Re=c==="home"?"search":l.task;xf(_e,ee,L,oe,Re),Ce("routeCaption").hidden=Re==="search"||$e(ee),Et("#routeCaption b").textContent=Re==="open"?"Truck 04 open":"Truck 04 \xB7 rear",_e.style.cursor=U?"pointer":"default";let St=Ce("destinations");St.replaceChildren(),cn.forEach(({name:P,color:qe},Oe)=>{let Te=document.createElement(U?"button":"div"),xe=document.createElement("b");xe.textContent=String(Oe+1),xe.style.backgroundColor=qe,Te.classList.toggle("here",Oe===L),Te.append(xe,document.createTextNode(P)),oe&&(Te.setAttribute("aria-label","Travel to "+P),Te.onclick=()=>oe(Oe)),St.append(Te)}),pn("where",c==="home"?"Start on Mercer Street":ga(l.p)??cn[L].name),Ce("drills").hidden=!U,Ce("truckTest").hidden=Re!=="carrying",Ce("truckTest").onclick=()=>{!U||!l.truckTest()||(G=!0,o.ttl=0,Q())},Ce("mapHelp").hidden=U,Ce("practice").onclick=()=>{!U||!l.practice()||(G=!0,o.ttl=0,Q())},pn("mapHelp",U?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),Et("#mapReturn span").textContent=G?"Resume":"Back",y.showModal(),y.scrollTop=0}Ce("mapReturn").onclick=Q,y.oncancel=L=>{L.preventDefault(),Q()},Ce("mapBtn").onclick=Ce("mapLink").onclick=Y,window.addEventListener("keydown",L=>{L.code!=="KeyM"||L.repeat||L.metaKey||L.altKey||L.ctrlKey||(L.preventDefault(),y.open?Q():Y())}),Ce("pauseBtn").onclick=k,Ce("start").onclick=()=>N(),Ce("field").onclick=()=>N(!0),Ce("summon").onclick=X;let le=Ce("jukebox");function ge(){!h()||!ql(l.p)||(i.click(),e.toggle(),le.blur())}le.onclick=ge,window.addEventListener("keydown",L=>{L.code==="KeyJ"&&!L.repeat&&!L.metaKey&&!L.ctrlKey&&!L.altKey&&ge()}),Ce("again").onclick=()=>N(l.mode==="field"),Ce("continue").onclick=()=>{if(l.state==="lost")return N();l.state==="won"&&(l.endless=!0,l.nextWave()),z()},Ce("mainMenu").onclick=()=>{c="home",o.ttl=0,I()};let pe=Et("#direction").getContext("2d"),Xe="";function at(){let L=l,U=L.p,oe=L.mode==="field";pn("wave",oe?"Field test":"Wave "+Qr(L.wave)),pn("left",L.remaining+" infected");let _e=$e(U)?6:di(U);_e!==v&&(v=_e,i.levels(!0,M.rain,b())),pn("area",ga(U)??cn[v].name),pn("capacity","/ "+L.capacity),Ce("job").hidden=L.task==="search";let ee=L.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";Et("#job span").textContent!==ee&&(Et("#job span").textContent=ee),Ce("job").classList.toggle("done",L.task==="open");let Re=L.climbTarget(),St=L.standing(),P=Ce("actionCue"),qe="",Oe=T.touch?"Tap":"Space";U.climb?.ride?qe=U.climb.ride.up?"Going up":"Going down":U.climb?qe="Climbing":Re?.ride?qe=(T.touch?"Ladder":Oe+" / Ladder")+(Re.ride.up?" up":" down"):Re?qe=(T.touch?"\u2191":"Space")+"  /  Climb "+Re.surface.label:Ol(U)?qe="Service door \xB7 Locked":L.notice>0?qe=L.objective:L.atTruck&&L.task==="search"?qe="Locked \xB7 Dispatch key required":L.task==="search"&&U.y>=De&&pi(U)?.side===-1?qe="Collect the key":oe&&St&&!ga(U)&&(qe=St.label),P.hidden=!qe||!!U.reload||!!U.swing,qe&&Et("#actionCue span").textContent!==qe&&(Et("#actionCue span").textContent=qe);let Te=Re?.ride?Re.ride.up?"Ladder up":"Ladder down":Re?"Climb":"Jump";Xe!==Te&&(Xe=Te,Lu("jumpBtn",Re?.ride?"ladder":Re?"climb":"jump",Te),Ce("jumpBtn").classList.toggle("available",!!Re),Ce("jumpBtn").classList.toggle("down",Re?.ride?.up===!1));let xe=Ol(U)?"serviceKey":Re?.ride||U.climb?.ride?"ladder":Re||U.climb||!L.notice&&!L.atTruck&&!pi(U)?"climb":"serviceKey",ft=Et("#actionCue use");ft.getAttribute("href")!=="#"+xe&&ft.setAttribute("href","#"+xe),Ce("meleeBtn").classList.toggle("striking",U.swing>.15),Ce("meleeBtn").classList.toggle("contact",U.impact>0),pn("hp",String(U.hp)),pn("charge",Qr(U.charge)),Et("#health div").style.width=U.hp+"%",Et("#health div").style.background=U.hp<=40?"var(--ember)":"var(--paper)",Ce("charge").style.color=U.charge<6?"var(--ember)":"var(--paper)",Ce("damage").style.opacity=String(Math.max(U.hurt*1.74,U.hp<=20?.28:0)),Ce("reticle").style.opacity=String(1-U.aim),Ce("reticle").style.transform="translate(-50%,-50%) scale("+(1+U.kick*.6+.17*U.moving)+")",Ce("hitmark").style.opacity=String(U.hit*9),Ce("hitmark").style.color=U.impact>0?"#ffbd75":U.critical?"#ff7034":"white",Ce("loadingCell").hidden=U.reload===0||!!U.swing||!!U.climb,Et("#loadingCell i").style.width=(1-U.reload/bo)*100+"%",pn("callout",L.delay>0?(L.wave===1?"Survive "+oh+" waves":"Wave "+Qr(L.wave-1)+" clear")+"  \xB7  "+Math.ceil(L.delay):"");let ye="";L.time<7&&(T.touch?ye=L.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":T.locked?ye=oe?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":ye="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let Ve=ql(U);if(le.hidden=!Ve,Ve){pn("jukeAction",e.action);let dt=Math.floor(e.time),xt=Math.floor(dt/60)+":"+Qr(dt%60);pn("jukeTitle",e.failed?"Audio unavailable":e.engaged?e.muted?"Muted":e.playing?"tronnald  \xB7  "+xt:"Loading record\u2026":"Stratospheric Dogfight"),le.classList.toggle("spinning",e.playing),Ce("jukeTime").style.transform="scaleX("+(e.duration?e.time/e.duration:0)+")"}Ce("help").hidden=!ye||Ve,pn("help",ye),pe.clearRect(0,0,360,360);for(let dt of L.mobs)if(dt.hp>0){if($e(dt)!==$e(U)&&Math.abs(dt.y-U.y)>2.2)continue;let xt=dt.x-U.x,R=dt.z-U.z,w=Math.hypot(xt,R),V=Math.atan2(xt,-R)-U.yaw;if(Math.cos(V)>.76&&w>2)continue;pe.save(),pe.translate(180,180),pe.rotate(V),pe.fillStyle=w<3?"#ff4917":w<9?"#ff8242":"#f4e7c8",pe.globalAlpha=Vt(1.1-w*.035,.42,.97),pe.beginPath(),pe.moveTo(0,-169),pe.lineTo(-10,-150),pe.lineTo(0,-155),pe.lineTo(10,-150),pe.closePath(),pe.shadowColor="black",pe.shadowBlur=5,pe.fill(),pe.restore()}}function ut(L){let U=n.material.uniforms,oe=n.w/n.h;if(n.street.syncItems(c==="home"?a:l),n.street.syncRecord(e.playing,e.time,e.pulse()),c==="home"){let _e=oe<1?.216-oe*.45:-.06;n.view(-.7,1.26,14.6,_e+.008*Math.sin(x*.23),oe<1?.134:.078,0,oe<1?72:60);for(let ee of a.mobs)ee.walk=ee.id*2+Math.sin(x*1.84+ee.id)*.24;r.update(a.mobs,x+1.5),U.flash.value=0,o.update(0),n.draw(x+.43,M.rain)}else{let _e=l,ee=_e.p,Re=M.bob?ee.moving*(1-ee.aim):0;r.update(_e.mobs,_e.time);let St=(oe<1?77:65)-ee.aim*20;n.view(ee.x,ee.y+ee.eye+Nt(ee.x)+Math.sin(2*ee.bob)*.021*Re-(M.bob?ee.land*.052:0),ee.z,ee.yaw,ee.pitch,.008*Re*Math.cos(ee.bob)+(M.bob?ee.impact*.096:0),St),U.pulse.value.set(ee.x+Math.sin(ee.yaw),ee.y+ee.eye+Nt(ee.x)-.1,ee.z-Math.cos(ee.yaw)),U.flash.value=ee.flash/.075,o.update(L);for(let P of _e.effects)i.play(P,_e),["hit","kill","impact"].includes(P.kind)&&o.fire(P,n.camera,ee.aim);_e.effects.length=0,n.draw(_e.time,M.rain),s.draw(n.renderer,_e,oe),h()&&at()}}function Ke(L){if(ei.stopped()||(requestAnimationFrame(Ke),document.hidden)||!h()&&!f&&(c!=="home"||_.open||y.open||L-d<1e3/(Ls?15:24)))return;let U=Vt((L-u)/1e3,0,.12);if(u=L,d=L,f=!1,h()){for(m+=U;m>=vo;)l.tick(T.read(vo)),m-=vo;l.state!=="running"&&(c="end",I())}else c==="home"&&(x+=U);ut(U),p++,L-g>700&&(pn("fps",Math.round(p*1e3/(L-g))+" FPS"),p=0,g=L)}if(window.addEventListener("resize",()=>{n.resize(),f=!0}),E(),I(),await mi("Lighting Mercer Street",92),ut(0),t.isContextLost())throw new Error("Lost graphics context at startup");ei.ready(),g=u=performance.now(),requestAnimationFrame(Ke)}F2().catch(i=>{console.error(i),ei.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
