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
"use strict";(()=>{var X0=Object.defineProperty;var q0=(i,e,t)=>e in i?X0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var $=(i,e,t)=>q0(i,typeof e!="symbol"?e+"":e,t);var ze={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},wt={west:10,east:26.9,north:-23.5,south:10.5},Qe=i=>i.x>=ze.edge||(i.y??0)<-1.7,$i=(i,e=0)=>Math.abs(i-ze.top)<=ze.half-e+1e-6,Xu=({x:i,z:e})=>{if(e<=ze.top+ze.half)return ze.landing*Math.max(0,Math.min(1,(i-ze.edge)/(ze.inside-ze.edge)));let t=(e-ze.top-ze.half)/(ze.end-ze.top-2*ze.half);return ze.landing+(-4.6-ze.landing)*Math.min(1,t)},Nn=i=>Qe(i)?i.x<ze.edge?-4.6:Xu(i):0,qu=i=>Qe(i)?i.x>=ze.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,Hl=i=>Qe(i)&&i.x<12.18&&Math.abs(i.z-ze.end)<1.32,or=[0,1].flatMap(i=>Array.from({length:10},(e,t)=>({x:i?24.06:12.84,z:(t<5?-22:-4.5)+(t%5+.5)*2.7,side:i,n:t+1+i*10}))),to=[2,8,14,17].map((i,e)=>({...or[i-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][e]})),no=[15.79,21.11].flatMap(i=>[-19.3,-11.2,-1.8,6.3].map(e=>({x:i,z:e,w:.71,d:.71,h:4.38,kind:"column"}))),io=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([i,e,t,n,r])=>({x:i,z:e,w:t,d:n,h:r,kind:"crate"})),so=[...no,...io,...to];function cn(i,e,t,n,r=-4.6,s=-.25){return{x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,h:s,bottom:r,kind:"wall"}}var{edge:Rs,top:Mn,end:Sn,half:ct,inside:wn,outside:Li}=ze,ii=Li-wn,ar=[{z:Mn+ct,sign:-1,y:ze.landing},{z:Sn-ct,sign:1,y:-4.6}];function Gl(i,e=0,t=!1){if(i.x<=wn)return!0;for(let n of ar){let r=i.z-n.z;if(r*n.sign<=0)continue;let s=Math.hypot(i.x-wn,r),o=ii-e;if(s>o)return t&&(i.x=wn+(i.x-wn)*o/s,i.z=n.z+r*o/s),!1}return!0}var ro=[cn(9.8,10,-23.7,10.7),cn(10,27.1,-23.7,-23.5),cn(10,27.1,10.5,10.7),cn(26.9,27.1,-23.5,Sn-ct),cn(26.9,27.1,Sn+ct,10.5)],Wl=[cn(Rs,Li+.2,Mn-ct-.2,Mn-ct,-4.6,3.54),cn(Rs,wn,Mn+ct,Mn+ct+.2,-4.6,3.54),cn(wn-.2,wn,Mn+ct,Sn-ct,-4.6,1.36),cn(Li,Li+.2,Mn-ct,Sn+ct,-4.6,1.36),cn(26.9,wn,Sn-ct-.2,Sn-ct,-4.6,-.25),cn(26.9,Li+.2,Sn+ct,Sn+ct+.2,-4.6,-.25)],Xl=cn(wt.west,wt.west+.36,Sn-1.38,Sn+1.38,-4.6,-4.6+2.68),oo=[...ro,...Wl,Xl];function ql(i,e=0){if(!Gl(i,e))return!1;let{x:t,z:n}=i;return t>=wt.west&&t<=wt.east&&n>=wt.north&&n<=wt.south||t>=Rs&&t<=Li&&$i(n)||t>=wn&&t<=Li&&n>=Mn-ct&&n<=Sn+ct||t>=wt.east&&t<=Li&&Math.abs(n-Sn)<=ct}var Yu=[];function Yl(i,e,t,n,r,s){for(let o=0;o<r;o++){let a={x:i+t*(s?(o+.5)/r:.5),z:e+n*(s?.5:(o+.5)/r)},l=Xu(a);Yu.push({...a,w:s?t/r:t,d:s?n:n/r,h:l,bottom:l-.35})}}Yl(Rs,Mn-ct,wn-Rs,2*ct,66,!0);Yl(wn,Mn-ct,2*ct,2*ct,1,!0);Yl(wn,Mn+ct,2*ct,Sn-Mn-2*ct,83,!1);var Y0=ar.flatMap(({z:i,sign:e,y:t})=>Array.from({length:32},(n,r)=>{let s=(r+.5)*Math.PI/64,o=wn+ii*Math.cos(s),a=i+e*ii*Math.sin(s);return cn(o-.073,o+.073,a-.073,a+.073,t,t+3.4)})),Zu=[...Y0,...oo,...Yu,cn(10,27.48,-23.5,10.5,-.25,0),cn(10,Li,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Mn-ct],[Mn+ct,10.5]].map(([i,e])=>cn(Rs,Rs+.15,i,e,0,3.6))];var ut={west:-27.5,east:27.5,north:-31,south:22},W={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},$t=(W.north+W.south)/2,jt=({x:i,z:e})=>i>=W.start&&i<W.end&&e>W.north&&e<W.south,cr=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],Ju={x:cr[2].x,z:cr[2].z+.55,y:cr[2].h+.03},Le={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},ao=i=>i<-10&&i>-18.5?Le.back:ut.south,Zl=[-1,1].map(i=>({kind:"hoist",x:Le.x+i*Le.post,z:Le.carZ,w:.57,d:.7,h:4.16})),Jl=[{kind:"toolwall",x:Le.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...Zl],co=[{x:Le.x,z:Le.carZ,w:2.04,d:4.62,bottom:Le.rise+.21,h:Le.rise+.96},{x:Le.x,z:Le.carZ+.17,w:1.84,d:2.51,bottom:Le.rise+.96,h:Le.rise+1.52},...[-1,1].flatMap(i=>[{x:Le.x+i*1.2,z:Le.carZ,w:1.23,d:1.95,bottom:Le.rise-.012,h:Le.rise+.23},...[-1.388,1.471].map(e=>({x:Le.x+i*.98,z:Le.carZ+e,w:.27,d:.75,bottom:Le.rise,h:Le.rise+.77}))])],ji=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],ln=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function mi({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var Ps=[];function Pt(i,e,t,n,r="brick",s=4.18){Ps.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}Pt(-27.5,-10,-31,-19,"brick",10);Pt(-27.5,-18.5,19,22,"brick",10);Pt(10,27.5,-31,-24,"concrete",9);Pt(10,27.5,18,22,"brick",9);for(let i of ji){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,o=Math.max(i.z-7,n?-19:-24),a=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){Pt(10,18.5,o,W.storeNorth,"shop"),Pt(W.back,18.5,W.storeNorth,e,"rear");for(let[l,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Pt(l,c,W.storeSouth,e,"partition");Pt(10,18.5,t,W.north,"partition"),Pt(10,18.5,W.south,a,"shop"),Pt(W.end,18.5,W.north,W.south,"rear",4.06)}else if(i.id==="auto"){for(let[l,c]of[[r,Le.x-Le.width/2],[Le.x+Le.width/2,s]])Pt(l,c,e-.29,e,"partition"),Pt(l,c,t,t+.29,"partition");for(let[l,c]of[[r,r+.36],[s-.36,s]])Pt(l,c,9.05,e,"shop"),Pt(l,c,t,Le.back,"shop",5);Pt(r,s,Le.back-.3,Le.back,"concrete",5)}else if(i.id==="rialto")Pt(r,s,o,e,"partition"),Pt(r,s,t,a,"partition");else for(let l of[!0,!1]){if(!l&&i.id==="garage")continue;let c=n===l?s-.34:r;Pt(c,c+.34,o,e,l?"shop":"rear"),Pt(c,c+.34,t,a,l?"shop":"rear")}}Pt(-18.5,-10,-5.04,-4.75,"partition");Pt(-18.5,-10,8.75,9.05,"partition");Pt(10,18.5,-10.16,-9.8,"partition");Pt(10,18.5,3.75,4.08,"partition");var Is={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},Qi=[...cr,...Jl,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},Is,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],Kl=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],zt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));function $l(i){let e=Is.x-i.x,t=Is.z-Is.d/2-i.z;return!i.climb&&i.y<.75&&t>0&&Math.hypot(e,t)<=2.36&&Math.sin(i.yaw)*e-Math.cos(i.yaw)*(t+.22)>.67*Math.hypot(e,t+.22)&&i.pitch<.69&&i.pitch>-1.33}var pa=class{constructor(e,t){$(this,"media");$(this,"sound");$(this,"mixer");$(this,"analyser");$(this,"bins",new Uint8Array(128));$(this,"serial",0);$(this,"requested",!1);$(this,"active",!1);$(this,"volume",.6);$(this,"level",0);$(this,"failed",!1);this.media=e,this.sound=t,e.onended=()=>{e.ended&&this.stop()},e.onerror=()=>{this.requested&&e.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let e=this.sound.ctx;if(!(!e||!this.sound.master||this.mixer))try{let t=e.createGain(),n=e.createAnalyser();n.fftSize=256,n.minDecibels=-68,n.maxDecibels=-8,n.smoothingTimeConstant=.42,e.createMediaElementSource(this.media).connect(n).connect(t).connect(this.sound.master),this.analyser=n,this.mixer=t}catch{}}mix(e){this.volume=e,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*e,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=e*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(e){e!==this.active&&(this.active=e,this.requested&&(e?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let e=++this.serial,t=this.media;this.sound.start(),(!t.getAttribute("src")||t.error)&&(t.src=t.dataset.track),this.connect(),this.mixer&&(t.muted=!1,t.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{t.play().catch(()=>{e===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let e=(this.bins[0]+this.bins[1]+this.bins[2])/765,t=Math.max(0,Math.min(1,(e-.41)*2.6));return this.level+=(t-this.level)*(t>this.level?.82:.32),this.level}};var De=4.06,ef=3.28,Qt=7.51,ts=10.35,Z0=9.14,es=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],fr={x:-14.22,z:2,y:De},En={x:4.35,z:-1.68};function gi(i){if(i.x>ts-.23&&i.x<=W.back&&i.z>=W.stockNorth&&(i.z<=W.north||i.z<=W.south&&i.x>=W.end))return es[1];if(-i.x>ts-.23&&-i.x<16.12&&Math.abs(i.z-es[0].z)<4.14)return es[0]}function lo(i,e,t,n,r,s,o){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:o}}var ho=[-1,1].map(i=>lo(i*(Qt+ts)/2,-4.5,ts-Qt,53,De,"awning","Awning")),eh=[lo(-13.1,2,6,8.2,De,"office",es[0].name),lo((10.1+W.back)/2,(W.stockNorth+W.south)/2,W.back-10.1,W.south-W.stockNorth,De,"office",es[1].name)],th=[{x:(10+W.back)/2,z:(W.stockNorth+W.north)/2,w:W.back-10,d:W.north-W.stockNorth,h:De},{x:(W.end+W.back)/2,z:$t,w:W.back-W.end,d:W.south-W.north,h:De}],Ku=(W.end-W.start)/W.steps,_a=Array.from({length:W.steps},(i,e)=>({x:W.start+(e+.5)*Ku,z:$t,w:Ku,d:W.south-W.north,h:De*(e+1)/W.steps})),uo=i=>Math.max(0,Math.min(De,(i-W.start)*De/(W.end-W.start))),J0=lo((W.start+W.end)/2,$t,W.end-W.start,W.south-W.north,De,"stairs","Pharmacy stairs");function tf(i){return{...J0,h:uo(i)}}var fo=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>lo(i.side*(Qt+ts)/2,i.z,ts-Qt,5.88,De+(t+1)*ef,"escape",i.name+" \xB7 L"+(t+2)))})),nf=[...ho,...eh,...fo.flatMap(i=>i.floors)],Ls=fo.flatMap(i=>{let e=ho.find(t=>t.x*i.side>0);return i.floors.map((t,n)=>{let r=n%2===0?-1:1,s=i.side*Z0,o=i.z+r*1.86,a=n===0?e:i.floors[n-1],l={x:s,z:o,w:1.26,d:1.34,h:t.h},c=o+r*.55,h=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:o,plane:c,approach:h,low:a,high:t,side:i.side,hole:l}})}),lr=new Map([[eh[1],th]]);for(let i of Ls){let{high:e,hole:t}=i,n=e.x-e.w/2,r=e.x+e.w/2,s=e.z-e.d/2,o=e.z+e.d/2,a=t.x-t.w/2,l=t.x+t.w/2,c=t.z-t.d/2,h=t.z+t.d/2,u=(m,x,p,g)=>({x:(m+x)/2,z:(p+g)/2,w:x-m,d:g-p,h:e.h});lr.set(e,[u(n,r,s,c),u(n,r,h,o),u(n,a,c,h),u(l,r,c,h)])}var sf=(i,e,t)=>Math.abs(i.x-e.x)<e.w/2+t-1e-6&&Math.abs(i.z-e.z)<e.d/2+t-1e-6;function hr(i,e,t=i.y){if(jt(i)||t<De-1e-5||Math.abs(i.x)<Qt-e)return;let n;for(let r of nf)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!lr.has(r)||lr.get(r).some(s=>sf(i,s,e)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function $u(i){let e=i.x<0?-1:1;return fo.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function ya(i){let e=qu(i);if(e)return e;if(i.x<-10&&i.x>-18.5&&i.y<De&&i.z>9.05){if(i.z<Le.parts)return"East End \xB7 Parts";if(i.z>Le.bay)return"East End \xB7 Lift bay"}if(jt(i))return"Pharmacy stairs";if(i.y<De&&i.x>10&&i.x<=W.back&&i.z>W.storeNorth&&i.z<W.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=De-.001)return gi(i)?.name??hr(i,.32)?.label}function rf(i,e){return{x:i.x,z:i.approach,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function nh(i,e){if(!i.grounded||i.climb||i.y<De-.001)return null;for(let t of Ls){let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=(i.z-t.tower.z)*t.dir;if(!(-Math.cos(e)*t.dir<.56||Math.abs(i.x-t.x)>.64||r<.28||r>2.13))return rf(t,n)}return null}var jl=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function of(i){let e=i.climb,{ladder:t}=e.ride,n=e.progress,r=jl(n/.2),s=jl((n-.8)/.2);i.x=e.from.x+(t.x-e.from.x)*r,i.z=e.from.z+(t.z-e.from.z)*r+(e.z-t.z)*s;let o=jl((n-.21)/.58);i.y=e.from.y+(e.surface.h-e.from.y)*o+.045*Math.sin(Math.PI*n)}function af(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=De||i.y<2.25)return null;let o=Qt-.32-Math.abs(i.x);if(o<-.03||o>n*e*r/s)return null;let a=i.z+Math.max(0,o+.27)*t/(e*r);return a<ut.north+.34||a>ut.south-.34?null:{x:r*(Qt+.52),z:a,surface:ho[r===1?1:0]}}var ur=[],ih=[];function Tn(i,e,t,n,r,s=3.75,o=30){ur.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:o,bottom:s})}for(let{side:i,z:e}of es){if(Tn(i,10,10.45,-31,e-1.28,3.75,De+2.8),Tn(i,10,10.45,e+1.28,22,3.75,De+2.8),Tn(i,10,18.5,-31,22,De+2.8),i===1){Tn(1,10.38,18.5,-31,W.stockNorth),Tn(1,10.38,18.5,W.south,22),Tn(1,W.back,18.5,W.stockNorth,W.south),Tn(1,10.38,W.end,W.rail,W.north,De,De+1.16),Tn(1,10.38,W.front,W.north,W.south),Tn(1,W.front,W.back,W.stockNorth,W.stockNorth+.76,De,De+2.46);continue}Tn(i,10.38,18.5,-31,e-3.96),Tn(i,10.38,18.5,e+3.96,22),Tn(i,15.87,18.5,e-3.96,e+3.96),Tn(i,14.76,15.9,e-2.31,e+2.31,De,De+1.05);for(let t of[-1,1])Tn(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,De,De+2.53)}for(let i of nf)for(let e of lr.get(i)??[i])ih.push({...e,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of Ls){ur.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let e of[-1,1])ur.push({x:i.x+e*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var ga=[...ur,...ih];function cf(i){if(i.climb?.ride)return 32;if(jt(i))return De+2.72;if(i.y<De-.001)return 1/0;if(gi(i))return De+2.72;for(let e of ih)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function lf(i,e,t,n){let r=i.x,s=i.z,o=hr(i,n),a=o?.host.kind==="escape"&&i.y-o.h<.95?o:void 0,l=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,a&&Math.abs(i.x)<Qt+n&&(i.x=Math.sign(r)*(Qt+n)),ga.some(l)&&(i.x=r),i.z=Math.max(ut.north+n,Math.min(ut.south-n,i.z+t)),a&&Math.abs(i.z-a.z)>a.d/2-n&&(i.z=a.z+Math.sign(i.z-a.z)*(a.d/2-n)),ga.some(l)&&(i.z=s)}function ju(i,e){return{x:i.x,z:i.approach,board:rf(i,e),fromY:e?i.low.h:i.high.h}}function sh(i,e){let n=e.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function K0(i,e,t){let{x:n,z:r,roof:s}=sh(e,t),o=i.grounded&&t.find(a=>i.x*e.x>0&&Math.abs(a.h-i.y)<.02&&sf(i,a,.27));if(o){let a=Math.sign(o.x);return{x:o.x+a*.51,z:o.z,fromY:o.h,board:{x:a*(Qt+.52),z:o.z,surface:ho[a>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function $0(i,e){let t=gi(i),n=gi(e),r=t??n;if(!r||t===n)return e;let s=!!t,o=r.side;return Math.abs(i.z-r.z)>.58?{x:o*(s?11.48:8.85),z:r.z}:{x:o*(s?8.85:11.48),z:r.z}}var hf={x:W.start+1,z:$t},Ql={x:(W.end+W.back)/2,z:$t},xa={x:Ql.x,z:11.7},Qu=i=>i.x>=W.end&&i.z>W.rail-.42,rh=i=>gi(i)===es[1]||jt(i)?hf:null;function j0(i,e){return Qu(i)&&e.x<W.end+.34||Qu(e)&&i.x<W.end+.34?xa:e}function ma(i,e){let t=$0(i,e);if(gi(i)===es[1])return j0(i,t);if(gi(i))return t;let n=Math.sign(i.x)*8.03;return Math.abs(t.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:t.z}:t}function uf(i,e,t){let n=e.climb??e,r=e.climb?.surface.h??e.y,s=r>=De-.001?hr({x:n.x,z:n.z,y:r},.32):void 0,o=i.y>=De-.001?hr(i,.27):void 0,a=jt(n);if(jt(i))return a?n:s&&s.x>0?Ql:{x:9.42,z:$t};if(!o)return s?rh(n)??K0(i,n,t):null;if(o===eh[1]&&(!s||s.x<0))return i.x<W.end+.34&&i.z<W.rail?xa:i.z<W.north+.46?Ql:a?n:hf;if(o===ho[1]&&a)return ma(i,xa);let l=$u(i),c=Math.round((o.h-De)/ef),h=s&&s.x*i.x>0,u=h&&s.host.kind==="escape"?$u(s):null;if(c>0&&(!h||u!==l||s.h<o.h))return ju(Ls.find(m=>m.tower===l&&m.index===c),!1);if(!h)return ma(i,{x:Math.sign(i.x)*6.26,z:5.35});if(u&&s.h>o.h){let m=ju(Ls.find(x=>x.tower===u&&x.index===c+1),!0);return c?m:ma(i,m)}return c?n:ma(i,n)}var si=window.dcStartup,po=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",oh=new URLSearchParams(location.search).get("low")==="1",Ds=po||oh;async function xi(i,e){if(si.stopped())throw new Error("Startup interrupted");if(si.status(i,e),await new Promise(t=>setTimeout(t,20)),si.stopped())throw new Error("Startup interrupted")}var Vt=(i,e,t)=>Math.max(e,Math.min(t,i)),is=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.33,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],ss=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],_i=[...is,...ss.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...Ps.map(i=>({...i,kind:"wall"})),...Qi];function hn(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var Q0={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},ns=_i.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function o(a,l,c,h){return{host:i,x:e,z:t+(a+l)*.5,w:n,d:l-a,h:c,label:h}}return s==="car"?[o(-r/2,-.87,.925,"Hood"),o(-.87,1.14,1.51,"Car roof"),o(1.14,r/2,.978,"Trunk")]:s==="truck"?[o(-r/2,-.89,2.63,"Van roof"),o(-.89,1.23,2.31,"Cab roof"),o(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:Q0[s]??""}]}),Us=[...[...oo,...no,...io].map(i=>({...i,host:i,h:i.kind==="wall"?i.h:-4.6+i.h,label:i.kind==="crate"?"Crate":""})),...to.flatMap(i=>{let e=i.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([t,n,r,s])=>({host:i,x:i.x+e*Number(t),z:i.z,w:Number(n),d:i.d,h:-4.6+Number(r),label:String(s)}))})],ep=ns.filter(i=>i.label),Fn=1e-6;function mo(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,o=(n.x+n.w/2+r-i.x)*e,a=(n.z-n.d/2-r-i.z)*t,l=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,o),Math.min(a,l));return c<=Math.min(Math.max(s,o),Math.max(a,l))?c:1/0}function zn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if(Qe(i)||Qe(e)){if(Qe(i)!==Qe(e)){let o=Qe(i)?e:i,a=Qe(i)?i:e;return o.x>=26.85&&a.x>=ze.edge&&$i(i.z,t)&&$i(e.z,t)}for(let o of Us)if(!(o.label&&n<0&&o.h<=n)&&mo(i,r,s,o,t)<=1)return!1;return!0}if(n>=De){for(let o of ur)if(o.bottom<=n+1.42&&o.h>n&&mo(i,r,s,o,t)<=1)return!1;return!0}for(let o of n>0?ns:_i)if(o.h>n&&mo(i,r,s,o,t)<=1)return!1;return!0}function go(i,e,t=1/0){if(Qe(i)){let r;for(let s of Us)s.label&&s.h<=t+Fn&&s.h>(r?.h??-4.6)&&hn(i.x,i.z,e-Fn,s)&&(r=s);return r}if(jt(i))return tf(i.x);if(t>=De&&Number.isFinite(t)){let r=hr({...i,y:t},e);if(r)return r}let n;for(let r of ep)r.h<=t+Fn&&r.h>(n?.h??0)&&hn(i.x,i.z,e-Fn,r)&&(n=r);return n}function dr(i,e){return!i.label||i.h>e+Fn}function xo(i,e,t,n){if(Qe(i)){let s=Nn(i);if(i.x+=e,i.x<ze.edge&&$i(i.z,n)&&i.y>-1.7&&s>-1.7){(i.grounded||i.y<0)&&(i.y=0),ff(i,0,t,n);return}for(let a of Us)dr(a,i.y)&&hn(i.x,i.z,n-Fn,a)&&(i.x=a.x+Math.sign(i.x-a.x)*(a.w/2+n));i.z+=t;for(let a of Us)dr(a,i.y)&&hn(i.x,i.z,n-Fn,a)&&(i.z=a.z+Math.sign(i.z-a.z)*(a.d/2+n));Gl(i,n,!0);let o=Nn(i);(i.grounded&&i.y<=s+Fn||i.y<o)&&(i.y=o,i.vy=0,i.grounded=!0);return}let r=jt(i);if(r?(i.x+=e,i.z=Vt(i.z+t,W.north+n,W.south-n)):i.y>=De?lf(i,e,t,n):ff(i,e,t,n),r||jt(i)){let s=uo(i.x);(i.grounded||i.y<=s)&&(i.y=s,i.vy=0,i.grounded=!0)}}function ff(i,e,t,n){let{north:r,east:s,west:o}=ut,a=i.x,l=i.z,c=()=>i.y>.36&&i.z>=Le.bay&&i.x<-10&&co.some(u=>i.y+1.6>u.bottom&&hn(i.x,i.z,n,u)),h=$i(i.z,n);i.x=Vt(i.x+e,o+n,h?s+.25:s-n),c()&&(i.x=a),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>Qt-n&&(i.x=Math.sign(i.x)*(Qt-n));for(let u of ns)dr(u,i.y)&&hn(i.x,i.z,n-Fn,u)&&(i.x=u.x+(i.x>u.x?1:-1)*(u.w/2+n));if(i.x>s-n){i.z=Vt(i.z+t,ze.top-ze.half+n,ze.top+ze.half-n),i.x>=s&&i.grounded&&(i.y=Nn(i));return}i.z=Vt(i.z+t,r+n,ao(i.x)-n),c()&&(i.z=l);for(let u of ns)dr(u,i.y)&&hn(i.x,i.z,n-Fn,u)&&(i.z=u.z+(i.z>u.z?1:-1)*(u.d/2+n))}function _o(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=De||jt(i))return null;let o=Qe(i)?Us:ns,a=Qe(i)?null:af(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let l=Math.hypot(e,t);if(l<.001)return null;e/=l,t/=l;let c=1/(e||1e-9),h=1/(t||1e-9),u,m=r;for(let f of o){if(!dr(f,i.y))continue;let _=mo(i,c,h,f,n-Fn);_<m&&(u=f,m=_)}if(!u?.label||u.h-i.y>s+Fn)return null;let x=u,p=(f,_,y)=>f+Vt(y-f,-Math.max(0,_/2-n-.055),Math.max(0,_/2-n-.055)),g=p(x.x,x.w,i.x+e*(m+n+.39)),d=p(x.z,x.d,i.z+t*(m+n+.39));if((g-i.x)*e+(d-i.z)*t<.48*Math.hypot(g-i.x,d-i.z)||g<ut.west+n||g>ut.east-n||d<ut.north+n||d>ut.south-n)return null;for(let f of o)if(!(f===x||!dr(f,i.y))&&mo(i,1/(g-i.x||1e-9),1/(d-i.z||1e-9),f,n-Fn)<=1)return null;return{x:g,z:d,surface:x}}function ba(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var va=i=>{let e=Vt(i,0,1);return e*e*(3-2*e)};function ah(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.leap){let r=va(n);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*va(n/.79)+.34*Math.sin(n*Math.PI)}else if(t.ride)of(i);else{let r=va((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*va(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function df(i){if(Qe(i))return Math.min(2.81,Nn(i)+3.59);let e=cf(i);if(e!==1/0)return e+zt(i.x);if(i.x>9.5&&i.x<10.58&&(i.z>=W.storeNorth&&i.z<=W.storeSouth||i.z>=W.north&&i.z<=W.south))return 2.6;let t=mi(i);if(t===4&&i.z>Le.bay){let n=3.15;for(let r of co)hn(i.x,i.z,.325,r)&&(n=Math.min(n,r.bottom+zt(i.x)-.065));return n}return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function pf(i,e){return Math.max(.89,Math.min(e,df(i)-zt(i.x)-i.y))}function Ma(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=go(i,t,n)?.h??Nn(i),o=Math.max(s,df(i)-1.58);i.y>o&&i.vy>0&&(i.y=Math.max(n,o),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var Mo=1/90,mf=24,So=1.35,uh=3;function sn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var yo=.51,vo=.153,yf=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Sa(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&mi(i)===6?.16:0))}var wa=(ut.east-ut.west)*2-1,vf=(Le.back-ut.north)*2-1,xr=wa*vf,fh=52,bf=69,pr=xr+fh*bf,Ea={x:ut.west+.5,z:ut.north+.5,w:wa,h:vf,start:0},bo={x:10,z:-23.5,w:fh,h:bf,start:xr},rs=Array.from({length:pr},(i,e)=>{let{x:t,z:n,w:r,start:s}=e<xr?Ea:bo;return{x:t+(e-s)%r*.5,z:n+Math.floor((e-s)/r)*.5,y:s?-4.6:0}}),Mf=[...so,...oo],mr=rs.map((i,e)=>e<xr?i.z<ao(i.x)&&!_i.some(t=>hn(i.x,i.z,.31,t)):ql(i,.31)&&!Mf.some(t=>hn(i.x,i.z,.31,t))),lh=new Int16Array(pr*4).fill(-1);function Ta(i,e){for(let t=i*4;t<i*4+4;t++)if(lh[t]===-1){lh[t]=e;return}throw new Error("Extra navigation edge")}for(let i=0;i<pr;i++)if(mr[i]){let{start:e,w:t}=i<xr?Ea:bo;for(let n of[i-1,i-t])n<e||!mr[n]||Math.abs(rs[n].x-rs[i].x)>.5||zn(rs[i],rs[n],.27)&&(Ta(i,n),Ta(n,i))}for(let i=-17;i<=-15.5;i+=.5){let e=(i-Ea.z)*2*wa+wa-1,t=xr+(i-bo.z)*2*fh+(ze.edge-bo.x)*2;mr[e]&&mr[t]&&$i(i,.31)&&(Ta(e,t),Ta(t,e))}function ch(i){let e=Qe(i),t=e?bo:Ea,n=Vt(Math.round((i.x-t.x)*2),0,t.w-1),r=Vt(Math.round((i.z-t.z)*2),0,t.h-1),s=t.start+n+r*t.w;if(mr[s])return s;let o=(e?so:_i).some(c=>hn(i.x,i.z,0,c)),a=1/0,l=-1;for(let c=Math.max(0,r-5);c<=Math.min(t.h-1,r+5);c++)for(let h=Math.max(0,n-5);h<=Math.min(t.w-1,n+5);h++){let u=t.start+c*t.w+h;if(!mr[u])continue;let m=rs[u],x=(i.x-m.x)**2+(i.z-m.z)**2;if(x<a){let p=x+(o||zn(i,m,0)?0:12);p<a&&(a=p,l=u)}}if(l<0)throw new Error("Position outside walkable map");return l}var hh=class{constructor(){$(this,"next",new Int16Array(pr));$(this,"queue",new Int16Array(pr));$(this,"cost",new Int16Array(pr));$(this,"from",-1);$(this,"lastLower",!1);$(this,"lastX",1/0);$(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z&&this.lastLower===Qe(e))return;this.lastLower=Qe(e),this.lastX=e.x,this.lastZ=e.z;let t=ch(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let o=s*4;o<s*4+4;o++){let a=lh[o];if(a===-1)break;this.next[a]===-1&&(this.next[a]=s,this.cost[a]=this.cost[s]+1,this.queue[n++]=a)}}}distance(e,t){return this.update(t),this.cost[ch(e)]*.5}target(e,t){if(zn(e,t,.27))return t;this.update(t);let n=ch(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!zn(e,rs[s],.26999))break;n=s}return rs[n]}};function gf(i,e,t,n,r,s){let o=(s.x-s.w/2-i.x)/(t||1e-9),a=(s.x+s.w/2-i.x)/(t||1e-9),l=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),h=((s.bottom===void 0?0:s.bottom+zt(s.x))-e)/(n||1e-9),u=(s.h+zt(s.x)-e)/(n||1e-9),m=Math.max(.01,Math.min(o,a),Math.min(l,c),Math.min(h,u));return m<=Math.min(Math.max(o,a),Math.max(l,c),Math.max(h,u))?m:1/0}var xf=ns.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),_f=[...ns,...ga,...co,..._a,...Zu,...Us.filter(i=>i.host.kind!=="wall").map(i=>({...i,bottom:-4.6}))],tp=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(i=>({...i,y:-4.6})),gr=class{constructor(e=!1){$(this,"task","search");$(this,"notice",0);$(this,"holdRail",0);$(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:mf,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});$(this,"mobs",[]);$(this,"flow",new hh);$(this,"rand",sn(606));$(this,"time",0);$(this,"kills",0);$(this,"wave",1);$(this,"pending",5);$(this,"delay",2.8);$(this,"spawnIn",0);$(this,"serial",0);$(this,"stepAt",2);$(this,"endless",!1);$(this,"mode","survival");$(this,"state","running");$(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:mf}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let e=this.p;return e.y<.7&&e.z<En.z&&Math.abs(e.x-En.x)<1.54&&En.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-fr.y)<.08&&Math.hypot(t.x-fr.x,t.z-fr.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:En.x-1.16,z:En.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t,n=0){let r={x:e,z:t,y:n,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(r),r}spawn(){let e=this.p,n=(Qe(e)?[...Kl,...tp]:Kl).filter(u=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(u.x)<10).filter(u=>Math.hypot(u.x-e.x,u.z-e.z)>10&&!this.mobs.some(m=>Math.hypot(m.x-u.x,m.z-u.z)<.8));if(!n.length)return!1;let r=e.y>=De||e.climb?.ride?rh(e)??sh(e,xf):e,s=n.map(u=>({o:u,d:this.flow.distance(u,r)})).filter(u=>u.d>0).sort((u,m)=>u.d-m.d);if(!s.length)return!1;let o=s.filter(u=>u.d<Math.max(33,s[0].d+9)).map(u=>u.o),a=o.filter(u=>(u.x-e.x)*Math.sin(e.yaw)-(u.z-e.z)*Math.cos(e.yaw)>6),l=a.length&&(this.serial<3||this.rand()<.56)?a:o,c=l[Math.floor(this.rand()*l.length)],h=this.add(c.x,c.z,c.y);return this.effect("growl",h),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=De||jt(e)||e.climb?.ride){this.spawn();return}if(Qe(e)){for(let t of[9,6,4,2]){let n={x:e.x+t*Math.sin(e.yaw),z:e.z-t*Math.cos(e.yaw),y:-4.6};if(ql(n,.32)&&zn(e,n,.32)&&!Mf.some(r=>hn(n.x,n.z,.32,r))&&!this.mobs.some(r=>Math.hypot(n.x-r.x,n.z-r.z)<.72)){this.add(n.x,n.z,Nn(n));return}}this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(!jt({x:n,z:r})&&Math.abs(n)<ut.east-.4&&r>-30.5&&r<ao(n)-.4&&zn(e,{x:n,z:r},.37,e.y)&&!_i.some(s=>hn(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!ln[e])return!1;this.holdRail=0,this.notice=0;let{x:t,z:n,yaw:r}=ln[e].arrival??ln[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:ln[e].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+zt(e.x),o=60,a,l=!1;for(let h of _f)o=Math.min(o,gf(e,s,t,r,n,h));for(let h of this.mobs)if(h.hp>0){let u=Sa(h);for(let[m,x,p]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let g=x*h.scale/(p*u),d=h.x-e.x,f=(m*u+h.y+zt(h.x)-s)*g,_=h.z-e.z,y=t*t+r*r*g*g+n*n,v=d*t+f*r*g+_*n,S=v*v-y*(d*d+f*f+_*_-(x*h.scale)**2);if(S<0)continue;let A=(v-Math.sqrt(S))/y;A>0&&A<o&&(o=A,a=h,l=m>1.4)}}let c={x:e.x+t*o,z:e.z+n*o};a?(a.hp-=l?100:34,a.pain=.15,e.hit=.16,e.critical=l,a.hp<=0?(this.kills++,this.effect("kill",c,s+r*o)):this.effect("hit",c,s+r*o)):this.effect("impact",c,s+r*o)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=nh(e,e.yaw);return t||(e.pitch>.79?null:_o(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>Nn(e)+.01?go(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,ba(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,o=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),a=Math.cos(n.yaw),l=Math.sin(n.yaw),c=(e.side*a+e.forward*l)*o,h=(e.side*l-e.forward*a)*o;this.holdRail&&(e.forward<.2||-a*this.holdRail<.56||Math.abs(e.side)>.35?this.holdRail=0:(c=0,h=0));let u=Math.hypot(c,h)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let m=nh(n,n.yaw);m?.ride&&Math.abs(n.x-m.ride.ladder.x)<.42&&(n.z-m.ride.ladder.tower.z)*m.ride.ladder.dir>.79&&this.beginClimb(m)}if(e.jump&&n.grounded&&r&&!n.climb){let m=e.forward>=-.1?this.climbTarget():null;m&&(m.ride||!u||m.surface.h-n.y>1.02||["car","truck"].includes(m.surface.host.kind))?this.beginClimb(m):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let m=_o(n,c,h,.32,n.altitude>=2.25?.64:.27);m&&m.surface.h-n.altitude>1.02&&m.surface.h-n.altitude<=(m.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(m)}else if(n.grounded&&n.y>Nn(n)+.5){let m=this.standing();if(m?.host.kind==="car"||m?.host.kind==="truck"){let x=_o(n,c,h,.32,.06,.7);x&&x.surface.host===m.host&&this.beginClimb(x)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let m=n.climb,x=Math.floor(m.progress*6);ah(n,t)?(this.holdRail=m.ride&&e.forward>.2?m.ride.ladder.dir:0,n.land=.72,this.effect("land")):m.ride&&Math.floor(m.progress*6)!==x&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let m=n.vy,x=n.x,p=n.z;Ma(n,t,.32),n.grounded&&(n.grab=0,m<-3.1&&(n.land=Math.min(1,-m*.12),this.effect("land"))),xo(n,c,h,.32);let g=Math.hypot(n.x-x,n.z-p);n.bob+=g*3.5,n.moving+=((n.grounded?Math.min(1,g/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=pf(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let l of this.mobs){if(l.hp<=0)continue;let c=l.x-e.x,h=l.z-e.z,u=Math.hypot(c,h),m=l.y+zt(l.x)-e.y-zt(e.x),x=(t*c-n*h)/Math.max(.001,u);if(u>1.83||x<.59||Math.abs(m)>1.65||Math.hypot(u,m*.72)>1.94)continue;let p=m+1.32*Sa(l)-e.eye;if(Math.abs(Math.atan2(p,u)-e.pitch)>1.16)continue;let g=u+(.98-x)*.86;if(g>=r)continue;let d=e.y+zt(e.x)+e.eye;_f.some(f=>gf(e,d,c,p,h,f)<.98)||(s=l,r=g)}if(!s)return;let o=s;o.hp-=50,o.wind=0,o.bite=Math.max(.67,o.bite),o.pain=.15,o.stagger=.35;let a=Math.max(.01,Math.hypot(o.x-e.x,o.z-e.z));o.shoveX=(o.x-e.x)/a*3.95,o.shoveZ=(o.z-e.z)/a*3.95,e.hit=.175,e.impact=.13,e.critical=!1,o.hp<=0&&this.kills++,this.effect(o.hp<=0?"finish":"strike",o,o.y+zt(o.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=yo,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>yo-vo&&n.swing<=yo-vo&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=So,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=Mo){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>Nn(n)+.15?go(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let d=s.climb;s.y<d.surface.h&&(s.x=d.from.x,s.z=d.from.z),s.climb=null}s.grounded||Ma(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&ah(s,t)&&(s.bite=.34);continue}if((s.y!==0||Qe(s))&&Ma(s,t,.27),s.stagger>0){xo(s,s.shoveX*t,s.shoveZ*t,.27);let d=Math.exp(-9*t);s.shoveX*=d,s.shoveZ*=d;continue}let o=Math.hypot(s.x-n.x,s.z-n.z),a=Math.max(n.y,s.y),l=Math.abs(s.y-n.y)<1.09,c=jt(n)||jt(s)||n.y>=De||s.y>=De||n.climb?.ride?uf(s,n,xf):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-c.fromY)<.08){let d=c.board;s.yaw=d.ride?d.ride.ladder.dir>0?0:Math.PI:Math.atan2(d.x-s.x,d.z-s.z),ba(s,d,d.ride?1.95:d.leap?1.09:1.38),this.effect("scramble",s);continue}let h=!c&&r&&s.y>Nn(s)&&go(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(h||r.h>s.y+.03)&&Qe(s)===Qe(n)&&hn(s.x,s.z,.95,r.host)){let d=_o(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(d&&d.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),ba(s,d,.58+.34*(d.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?jt(s)||s.y>=De||s.y>0&&zn(s,c,.26999,s.y)?c:this.flow.target(s,c):h||s.y>Nn(s)&&zn(s,n,.26999,s.y)?n:this.flow.target(s,n),m=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(m-s.yaw),Math.cos(m-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&o<1.6&&n.inv===0&&l&&zn(s,n,0,a)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else o<1.28&&s.bite<=0&&l&&zn(s,n,0,a)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let x=(s.pain>0?.18:s.wind?.35:1)*s.pace,p=0,g=0;(o>1.06||u!==n)&&(p=x*Math.sin(m),g=x*Math.cos(m),s.walk+=x*t*4.3);for(let d of this.mobs)if(d.hp>0&&d!==s&&Math.abs(d.y-s.y)<.8&&!c?.board){let f=s.x-d.x,_=s.z-d.z,y=Math.hypot(f,_);y<.75&&y>0&&(p+=f/y*(.75-y)*4,g+=_/y*(.75-y)*4)}if(xo(s,p*t,g*t,.27),o<.73&&l&&zn(s,n,0,a)){let d=Math.atan2(n.x-s.x,n.z-s.z);xo(s,-Math.sin(d)*(.73-o),-Math.cos(d)*(.73-o),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===uh&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var np=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function Sf(i,e,t,n,r="search"){let s=i.getContext("2d"),o=ut.east-ut.west,a=Le.back-ut.north,l=ut.south-ut.north;i.width=(o+4)*20,i.height=(a+4)*20,s.setTransform(20,0,0,20,i.width/2,(-ut.north+2)*20);function c(p,g,d,f,_,y){s.fillStyle=_,s.fillRect(p-d/2,g-f/2,d,f),y&&(s.lineWidth=.09,s.strokeStyle=y,s.strokeRect(p-d/2,g-f/2,d,f))}function h(p,g,d,f){s.beginPath(),s.arc(p,g,d,0,2*Math.PI),s.fillStyle=f,s.fill()}let u=Qe(e),m=[];if(u){let b=function(E){s.beginPath(),s.moveTo(y,v-S),s.arc(_,d.z,ii,-Math.PI/2,0),s.arc(_,f.z,ii,0,Math.PI/2),s.lineTo(wt.east,A+S),E?s.lineTo(wt.east,f.z):s.moveTo(wt.east,f.z),s.lineTo(_,f.z),s.lineTo(_,d.z),s.lineTo(y,d.z)};var x=b;let p=i.height/40,g=22.5;s.setTransform(p,0,0,p,i.width/2-g*p,i.height/2-ze.end*p),c((wt.east+wt.west)/2,ze.end,wt.east-wt.west,wt.south-wt.north,"#2c3e46");for(let{x:E,z:M}of or)c(E,M,5.1,2.66,M<ze.end?"#234f61":"#624132","#b6bab0");let[d,f]=ar,{inside:_,edge:y,top:v,half:S,end:A}=ze;b(!0),s.fillStyle="#556769",s.fill(),b(!1),s.strokeStyle="#c6cfc8",s.lineWidth=.2,s.stroke();for(let E of[...ro,Xl])c(E.x,E.z,E.w,E.d,"#c6cfc8");for(let E of so)c(E.x,E.z,E.w,E.d,E.kind==="crate"?"#926b40":E.kind==="car"?"#18272c":"#d4aa49","#c3b08d");s.font="bold 1.25px sans-serif",s.textBaseline="middle",s.textAlign="center",s.fillStyle="#c6dddf",s.fillText("P2",6.81,-21.67),s.fillText("N \u2191",6.81,-19.64),s.fillText("P1",29.3,-19.2),s.fillText("\u2190",29.5,ze.top),s.fillText("\u2191",34.37,-11.33),s.fillText("\u2192",30.31,ze.end),s.fillStyle="#ff8764",c(10,ze.end,.56,2.67,"#f35938"),s.fillText("LOCKED",6.36,ze.end),i.onclick=n?E=>{let M=i.getBoundingClientRect(),w=g+((E.clientX-M.x)/M.width-.5)*i.width/p,R=ze.end+((E.clientY-M.y)/M.height-.5)*40;Math.hypot(w-29.3,R+18)<2.4&&n(6)}:null}else{c(0,-4.5,o,l,"#34444a","#9eaeac"),c(0,-4.5,12.8,l,"#253136");for(let g=-29;g<22;g+=4)c(0,g,.126,1.93,"#869596");for(let g=-25;g<=25;g+=5)c(g,-4.5,.043,l,"#a0bec123");for(let g=-30;g<=20;g+=5)c(0,g,o,.043,"#a0bec123");for(let g of ji){let{side:d,z:f,size:_}=g,y=mi({x:d*14.25,z:f});c(d*14.25,f,8.5,["hotel","garage","diner"].includes(g.id)?13.83:_,ln[y].color+(y===t?"71":"2c"));for(let v of g.id==="garage"?[10]:[10,18.5])c(v*d,f,.32,_,ln[y].color)}c(Le.x,17.5,8.5,17,"#364349");for(let[g,d]of[[9.05,Le.parts],[Le.bay,Le.back]])c(Le.x,(g+d)/2,8.5,d-g,ln[4].color+(t===4?"66":"2b"));c(Le.x,Le.carZ,2.15,4.6,"#925f3e","#efac65"),c(Le.x,Le.carZ,1.88,2.25,"#2a3c47");let p=ln[8].color;for(let[g,d]of[[W.storeNorth,W.storeSouth],[W.north,W.south]])c(14.25,(g+d)/2,8.5,d-g,p+(t===8?"66":"2c")),c(10,(g+d)/2,.32,d-g,p);for(let g=0;g<8;g++)c(W.start+g*(W.end-W.start)/8,$t,.2,2.82,"#adcbbe");for(let g of Ps)c(g.x,g.z,g.w,g.d,"#121c21","#627075");for(let g of[...is,...Qi])c(g.x,g.z,g.w,g.d,"#152125","#8a9390");for(let[g,d]of ss)h(g,d,.247,"#a6a28f");if(c(En.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",En.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif",c(27.12,ze.top,.64,2.75,"#ffd386"),m=np.map(([g,d],f)=>{let _=ln[f].color;return Math.hypot(g-e.x,d-e.z)<3.09&&(f===0||f===3||f===7?d+=e.z>d?-4:4:g+=e.x>=g?-2.64:2.64),f===t&&h(g,d,2.02,"#fff9e3"),h(g,d,1.82,"#0a1015"),h(g,d,1.58,_),s.fillStyle="#11171a",s.fillText(String(f+1),g,d+.073),{x:g,z:d}}),r==="carrying"){let g=En.x,d=En.z-1.55;h(g,d,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(g-.49,d-.45,.47,0,Math.PI*2),s.moveTo(g-.16,d-.12),s.lineTo(g+.71,d+.75),s.lineTo(g+.98,d+.49),s.stroke()}}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),u&&s.scale(.62,.62),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),u||(i.onclick=n?p=>{let g=i.getBoundingClientRect(),d=(p.clientX-g.left)/g.width*(o+4)-o/2-2,f=(p.clientY-g.top)/g.height*(a+4)+ut.north-2,_=m.findIndex(y=>Math.hypot(y.x-d,y.z-f)<2.51);_!==-1&&n(_)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xf=0,Hh=1,qf=2;var Gh=1,Yf=2,bi=3,Bi=0,rn=1,Mi=2,Hi=0,ki=1,Zs=2,Wh=3,Xh=4,Zf=5,ms=100,Jf=101,Kf=102,$f=103,jf=104,Qf=200,ed=201,td=202,nd=203,Za=204,Ja=205,id=206,sd=207,rd=208,od=209,ad=210,cd=211,ld=212,hd=213,ud=214,Sc=0,wc=1,Tc=2,ks=3,Ec=4,Ac=5,Cc=6,Rc=7,qh=0,fd=1,dd=2,Gi=0,pd=1,md=2,gd=3,xd=4,_d=5,yd=6,vd=7;var Yh=300,Js=301,Ks=302,Pc=303,Ic=304,Jo=306,Ir=1e3,ds=1001,Ka=1002,An=1003,bd=1004;var Ko=1005;var Vn=1006,Lc=1007;var Si=1008;var wi=1009,Zh=1010,Jh=1011,Or=1012,Dc=1013,Ss=1014,Ti=1015,Br=1016,Uc=1017,Nc=1018,kr=1020,Kh=35902,$h=35899,jh=1021,Qh=1022,jn=1023,Lr=1026,Vr=1027,eu=1028,Fc=1029,tu=1030,zc=1031;var Oc=1033,$o=33776,jo=33777,Qo=33778,ea=33779,Bc=35840,kc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,Kc=37812,$c=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,cl=36495,ll=36283,hl=36284,ul=36285,fl=36286;var Ro=2300,$a=2301,Ya=2302,zh=2400,Oh=2401,Bh=2402;var Md=3200,Sd=3201;var wd=0,Td=1,Wi="",kn="srgb",Vs="srgb-linear",Po="linear",lt="srgb";var Bs=7680;var kh=519,Ed=512,Ad=513,Cd=514,nu=515,Rd=516,Pd=517,Id=518,Ld=519,ja=35044,iu=35048;var su="300 es",li=2e3,Io=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,Qa=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function ip(i,e){return(i%e+e)%e}function ph(i,e,t){return(1-t)*i+t*e}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],m=s[o+0],x=s[o+1],p=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=x,e[t+2]=p,e[t+3]=g;return}if(u!==g||l!==m||c!==x||h!==p){let d=1-a,f=l*m+c*x+h*p+u*g,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let S=Math.sqrt(y),A=Math.atan2(S,f*_);d=Math.sin(d*A)/S,a=Math.sin(a*A)/S}let v=a*_;if(l=l*d+m*v,c=c*d+x*v,h=h*d+p*v,u=u*d+g*v,d===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],m=s[o+1],x=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*x-c*m,e[t+1]=l*p+h*m+c*u-a*x,e[t+2]=c*p+h*x+a*m-l*u,e[t+3]=h*p-a*u-l*m-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),m=l(n/2),x=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=m*h*u+c*x*p,this._y=c*x*u-m*h*p,this._z=c*h*p+m*x*u,this._w=c*h*u-m*x*p;break;case"YXZ":this._x=m*h*u+c*x*p,this._y=c*x*u-m*h*p,this._z=c*h*p-m*x*u,this._w=c*h*u+m*x*p;break;case"ZXY":this._x=m*h*u-c*x*p,this._y=c*x*u+m*h*p,this._z=c*h*p+m*x*u,this._w=c*h*u-m*x*p;break;case"ZYX":this._x=m*h*u-c*x*p,this._y=c*x*u+m*h*p,this._z=c*h*p-m*x*u,this._w=c*h*u+m*x*p;break;case"YZX":this._x=m*h*u+c*x*p,this._y=c*x*u+m*h*p,this._z=c*h*p-m*x*u,this._w=c*h*u-m*x*p;break;case"XZY":this._x=m*h*u-c*x*p,this._y=c*x*u-m*h*p,this._z=c*h*p+m*x*u,this._w=c*h*u+m*x*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=n+a+u;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(h-l)*x,this._y=(s-c)*x,this._z=(o-r)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(h-l)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+c)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(s-c)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-r)/x,this._x=(s+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let x=1-t;return this._w=x*o+t*this._w,this._x=x*n+t*this._x,this._y=x*r+t*this._y,this._z=x*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,m=Math.sin(t*h)/c;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=r*u+this._y*m,this._z=s*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new z,wf=new hi,Ge=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],x=n[5],p=n[8],g=r[0],d=r[3],f=r[6],_=r[1],y=r[4],v=r[7],S=r[2],A=r[5],b=r[8];return s[0]=o*g+a*_+l*S,s[3]=o*d+a*y+l*A,s[6]=o*f+a*v+l*b,s[1]=c*g+h*_+u*S,s[4]=c*d+h*y+u*A,s[7]=c*f+h*v+u*b,s[2]=m*g+x*_+p*S,s[5]=m*d+x*y+p*A,s[8]=m*f+x*v+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,m=a*l-h*s,x=c*s-o*l,p=t*u+n*m+r*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(r*c-h*n)*g,e[2]=(a*n-r*o)*g,e[3]=m*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=x*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Ge;function ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){let i=Lo("canvas");return i.style.display="block",i}var Tf={};function Dr(i){i in Tf||(Tf[i]=!0,console.warn(i))}function Ud(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ef=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wi?Po:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Ef,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var et=sp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Lo("canvas")),_r.width=e.width,_r.height=e.height;let r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Oi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rp=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xh(r[o].image)):s.push(xh(r[o]))}else s=xh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var op=0,_h=new z,_n=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ds,r=ds,s=Vn,o=Si,a=jn,l=wi,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ps(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Yh;_n.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],x=l[5],p=l[9],g=l[2],d=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(p-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(p+d)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(x+1)/2,S=(f+1)/2,A=(h+m)/4,b=(u+g)/4,E=(p+d)/4;return y>v&&y>S?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=A/n,s=b/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=E/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=b/s,r=E/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-p)*(d-p)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(d-p)/_,this.y=(u-g)/_,this.z=(m-h)/_,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new _n(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends tc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ca.subVectors(this.max,wo),yr.subVectors(e.a,wo),vr.subVectors(e.b,wo),br.subVectors(e.c,wo),os.subVectors(vr,yr),as.subVectors(br,vr),Ns.subVectors(yr,br);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ns.z,Ns.y,os.z,0,-os.x,as.z,0,-as.x,Ns.z,0,-Ns.x,-os.y,os.x,0,-as.y,as.x,0,-Ns.y,Ns.x,0];return!yh(t,yr,vr,br,Ca)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,yr,vr,br,Ca))?!1:(Ra.crossVectors(os,as),t=[Ra.x,Ra.y,Ra.z],yh(t,yr,vr,br,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new z,new z,new z,new z,new z,new z,new z,new z],oi=new z,Aa=new gs,yr=new z,vr=new z,br=new z,os=new z,as=new z,Ns=new z,wo=new z,Ca=new z,Ra=new z,Fs=new z;function yh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fs.fromArray(i,s);let a=r.x*Math.abs(Fs.x)+r.y*Math.abs(Fs.y)+r.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ap=new gs,To=new z,vh=new z,Hs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ap.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(To,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(vh)),this.expandByPoint(To.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new z,bh=new z,Pa=new z,cs=new z,Mh=new z,Ia=new z,Sh=new z,Uo=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bh.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(bh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=cs.dot(this.direction),l=-cs.dot(Pa),c=cs.lengthSq(),h=Math.abs(1-o*o),u,m,x,p;if(h>0)if(u=o*l-a,m=o*a-l,p=s*h,u>=0)if(m>=-p)if(m<=p){let g=1/h;u*=g,m*=g,x=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;else m=-s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;else m<=-p?(u=Math.max(0,-(-o*s+a)),m=u>0?-s:Math.min(Math.max(-s,-l),s),x=-u*u+m*(m+2*l)+c):m<=p?(u=0,m=Math.min(Math.max(-s,-l),s),x=m*(m+2*l)+c):(u=Math.max(0,-(o*s+a)),m=u>0?s:Math.min(Math.max(-s,-l),s),x=-u*u+m*(m+2*l)+c);else m=o>0?-s:s,u=Math.max(0,-(o*m+a)),x=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bh).addScaledVector(Pa,m),x}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),h>=0?(s=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(s=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){Mh.subVectors(t,e),Ia.subVectors(n,e),Sh.crossVectors(Mh,Ia);let o=this.direction.dot(Sh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cs.subVectors(this.origin,e);let l=a*this.direction.dot(Ia.crossVectors(cs,Ia));if(l<0)return null;let c=a*this.direction.dot(Mh.cross(cs));if(c<0||l+c>o)return null;let h=-a*cs.dot(Sh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,m,x,p,g,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,m,x,p,g,d)}set(e,t,n,r,s,o,a,l,c,h,u,m,x,p,g,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=x,f[7]=p,f[11]=g,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),o=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let m=o*h,x=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=x+p*c,t[5]=m-g*c,t[9]=-a*l,t[2]=g-m*c,t[6]=p+x*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*h,x=l*u,p=c*h,g=c*u;t[0]=m+g*a,t[4]=p*a-x,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=x*a-p,t[6]=g+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*h,x=l*u,p=c*h,g=c*u;t[0]=m-g*a,t[4]=-o*u,t[8]=p+x*a,t[1]=x+p*a,t[5]=o*h,t[9]=g-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*h,x=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-x,t[8]=m*c+g,t[1]=l*u,t[5]=g*c+m,t[9]=x*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,x=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-m*u,t[8]=p*u+x,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=x*u+p,t[10]=m-g*u}else if(e.order==="XZY"){let m=o*l,x=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+g,t[5]=o*h,t[9]=x*u-p,t[2]=p*u-x,t[6]=a*h,t[10]=g*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,lp)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ls.crossVectors(n,On),ls.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ls.crossVectors(n,On)),ls.normalize(),La.crossVectors(On,ls),r[0]=ls.x,r[4]=La.x,r[8]=On.x,r[1]=ls.y,r[5]=La.y,r[9]=On.y,r[2]=ls.z,r[6]=La.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],x=n[13],p=n[2],g=n[6],d=n[10],f=n[14],_=n[3],y=n[7],v=n[11],S=n[15],A=r[0],b=r[4],E=r[8],M=r[12],w=r[1],R=r[5],D=r[9],U=r[13],B=r[2],X=r[6],H=r[10],K=r[14],G=r[3],se=r[7],fe=r[11],he=r[15];return s[0]=o*A+a*w+l*B+c*G,s[4]=o*b+a*R+l*X+c*se,s[8]=o*E+a*D+l*H+c*fe,s[12]=o*M+a*U+l*K+c*he,s[1]=h*A+u*w+m*B+x*G,s[5]=h*b+u*R+m*X+x*se,s[9]=h*E+u*D+m*H+x*fe,s[13]=h*M+u*U+m*K+x*he,s[2]=p*A+g*w+d*B+f*G,s[6]=p*b+g*R+d*X+f*se,s[10]=p*E+g*D+d*H+f*fe,s[14]=p*M+g*U+d*K+f*he,s[3]=_*A+y*w+v*B+S*G,s[7]=_*b+y*R+v*X+S*se,s[11]=_*E+y*D+v*H+S*fe,s[15]=_*M+y*U+v*K+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],x=e[14],p=e[3],g=e[7],d=e[11],f=e[15];return p*(+s*l*u-r*c*u-s*a*m+n*c*m+r*a*x-n*l*x)+g*(+t*l*x-t*c*m+s*o*m-r*o*x+r*c*h-s*l*h)+d*(+t*c*u-t*a*x-s*o*u+n*o*x+s*a*h-n*c*h)+f*(-r*a*h-t*l*u+t*a*m+r*o*u-n*o*m+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],x=e[11],p=e[12],g=e[13],d=e[14],f=e[15],_=u*d*c-g*m*c+g*l*x-a*d*x-u*l*f+a*m*f,y=p*m*c-h*d*c-p*l*x+o*d*x+h*l*f-o*m*f,v=h*g*c-p*u*c+p*a*x-o*g*x-h*a*f+o*u*f,S=p*u*l-h*g*l-p*a*m+o*g*m+h*a*d-o*u*d,A=t*_+n*y+r*v+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=_*b,e[1]=(g*m*s-u*d*s-g*r*x+n*d*x+u*r*f-n*m*f)*b,e[2]=(a*d*s-g*l*s+g*r*c-n*d*c-a*r*f+n*l*f)*b,e[3]=(u*l*s-a*m*s-u*r*c+n*m*c+a*r*x-n*l*x)*b,e[4]=y*b,e[5]=(h*d*s-p*m*s+p*r*x-t*d*x-h*r*f+t*m*f)*b,e[6]=(p*l*s-o*d*s-p*r*c+t*d*c+o*r*f-t*l*f)*b,e[7]=(o*m*s-h*l*s+h*r*c-t*m*c-o*r*x+t*l*x)*b,e[8]=v*b,e[9]=(p*u*s-h*g*s-p*n*x+t*g*x+h*n*f-t*u*f)*b,e[10]=(o*g*s-p*a*s+p*n*c-t*g*c-o*n*f+t*a*f)*b,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*x-t*a*x)*b,e[12]=S*b,e[13]=(h*g*r-p*u*r+p*n*m-t*g*m-h*n*d+t*u*d)*b,e[14]=(p*a*r-o*g*r-p*n*l+t*g*l+o*n*d-t*a*d)*b,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*m+t*a*m)*b,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,m=s*c,x=s*h,p=s*u,g=o*h,d=o*u,f=a*u,_=l*c,y=l*h,v=l*u,S=n.x,A=n.y,b=n.z;return r[0]=(1-(g+f))*S,r[1]=(x+v)*S,r[2]=(p-y)*S,r[3]=0,r[4]=(x-v)*A,r[5]=(1-(m+f))*A,r[6]=(d+_)*A,r[7]=0,r[8]=(p+y)*b,r[9]=(d-_)*b,r[10]=(1-(m+g))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);let c=1/s,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=li,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),m=(t+e)/(t-e),x=(n+r)/(n-r),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===li)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Io)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=li,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),m=-(t+e)/(t-e),x=-(n+r)/(n-r),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===li)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===Io)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new z,ai=new Tt,cp=new z(0,0,0),lp=new z(1,1,1),ls=new z,La=new z,On=new z,Cf=new Tt,Rf=new hi,$n=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],m=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hp=0,Pf=new z,Sr=new hi,Ni=new Tt,Da=new z,Eo=new z,up=new z,fp=new hi,If=new z(1,0,0),Lf=new z(0,1,0),Df=new z(0,0,1),Uf={type:"added"},dp={type:"removed"},wr={type:"childadded",child:null},wh={type:"childremoved",child:null},Hn=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new $n,n=new hi,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ge}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Eo,Da,this.up):Ni.lookAt(Da,Eo,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Ni),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uf),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dp),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uf),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),x=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Hn.DEFAULT_UP=new z(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new z,Fi=new z,Th=new z,zi=new z,Tr=new z,Er=new z,Nf=new z,Eh=new z,Ah=new z,Ch=new z,Rh=new Nt,Ph=new Nt,Ih=new Nt,fs=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ci.subVectors(e,t),r.cross(ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ci.subVectors(r,t),Fi.subVectors(n,t),Th.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Fi),l=ci.dot(Th),c=Fi.dot(Fi),h=Fi.dot(Th),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let m=1/u,x=(c*l-a*h)*m,p=(o*h-a*l)*m;return s.set(1-x-p,p,x)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rh,s.x),o.addScaledVector(Ph,s.y),o.addScaledVector(Ih,s.z),o}static isFrontFacing(e,t,n,r){return ci.subVectors(n,t),Fi.subVectors(e,t),ci.cross(Fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ci.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Tr.subVectors(r,n),Er.subVectors(s,n),Eh.subVectors(e,n);let l=Tr.dot(Eh),c=Er.dot(Eh);if(l<=0&&c<=0)return t.copy(n);Ah.subVectors(e,r);let h=Tr.dot(Ah),u=Er.dot(Ah);if(h>=0&&u<=h)return t.copy(r);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Tr,o);Ch.subVectors(e,s);let x=Tr.dot(Ch),p=Er.dot(Ch);if(p>=0&&x<=p)return t.copy(s);let g=x*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Er,a);let d=h*p-x*u;if(d<=0&&u-h>=0&&x-p>=0)return Nf.subVectors(s,r),a=(u-h)/(u-h+(x-p)),t.copy(r).addScaledVector(Nf,a);let f=1/(d+g+m);return o=g*f,a=m*f,t.copy(n).addScaledVector(Tr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=ip(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Lh(o,s,e+1/3),this.g=Lh(o,s,e),this.b=Lh(o,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=kn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return et.workingToColorSpace(fn.copy(this),e),Math.round(Ke(fn.r*255,0,255))*65536+Math.round(Ke(fn.g*255,0,255))*256+Math.round(Ke(fn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=kn){et.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(Ua);let n=ph(hs.h,Ua.h,t),r=ph(hs.s,Ua.s,t),s=ph(hs.l,Ua.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new st;st.NAMES=Nd;var pp=0,xs=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=ki,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new z,Na=new je,mp=0,dn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ja,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ja&&(e.usage=this.usage),e}};var Fo=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zo=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},gp=0,Jn=new Tt,Dh=new Hn,Ar=new z,Bn=new gs,Ao=new gs,en=new z,It=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?zo:Fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Bn.min,Ao.min),Bn.expandByPoint(en),en.addVectors(Bn.max,Ao.max),Bn.expandByPoint(en)):(Bn.expandByPoint(Ao.min),Bn.expandByPoint(Ao.max))}Bn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(e,c),en.add(Ar)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new z,l[E]=new z;let c=new z,h=new z,u=new z,m=new je,x=new je,p=new je,g=new z,d=new z;function f(E,M,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),m.fromBufferAttribute(s,E),x.fromBufferAttribute(s,M),p.fromBufferAttribute(s,w),h.sub(c),u.sub(c),x.sub(m),p.sub(m);let R=1/(x.x*p.y-p.x*x.y);isFinite(R)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-x.y).multiplyScalar(R),d.copy(u).multiplyScalar(x.x).addScaledVector(h,-p.x).multiplyScalar(R),a[E].add(g),a[M].add(g),a[w].add(g),l[E].add(d),l[M].add(d),l[w].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,M=_.length;E<M;++E){let w=_[E],R=w.start,D=w.count;for(let U=R,B=R+D;U<B;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new z,v=new z,S=new z,A=new z;function b(E){S.fromBufferAttribute(r,E),A.copy(S);let M=a[E];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(A,M);let R=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,R)}for(let E=0,M=_.length;E<M;++E){let w=_[E],R=w.start,D=w.count;for(let U=R,B=R+D;U<B;U+=3)b(e.getX(U+0)),b(e.getX(U+1)),b(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let m=0,x=e.count;m<x;m+=3){let p=e.getX(m+0),g=e.getX(m+1),d=e.getX(m+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,x=t.count;m<x;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),x=0,p=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?x=l[g]*a.data.stride+a.offset:x=l[g]*h;for(let f=0;f<h;f++)m[p++]=c[x++]}return new dn(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],x=e(m,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let x=c[u];h.push(x.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let m=0,x=u.length;m<x;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new Tt,zs=new Uo,Fa=new Hs,zf=new z,za=new z,Oa=new z,Ba=new z,Uh=new z,ka=new z,Of=new z,Va=new z,Gt=class extends Hn{constructor(e=new It,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ka.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Uh.fromBufferAttribute(u,e),o?ka.addScaledVector(Uh,h):ka.addScaledVector(Uh.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(Fa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Fa,zf)===null||zs.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(Ff.copy(s).invert(),zs.copy(e.ray).applyMatrix4(Ff),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,m=s.groups,x=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=m.length;p<g;p++){let d=m[p],f=o[d.materialIndex],_=Math.max(d.start,x.start),y=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let v=_,S=y;v<S;v+=3){let A=a.getX(v),b=a.getX(v+1),E=a.getX(v+2);r=Ha(this,f,e,n,c,h,u,A,b,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let p=Math.max(0,x.start),g=Math.min(a.count,x.start+x.count);for(let d=p,f=g;d<f;d+=3){let _=a.getX(d),y=a.getX(d+1),v=a.getX(d+2);r=Ha(this,o,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=m.length;p<g;p++){let d=m[p],f=o[d.materialIndex],_=Math.max(d.start,x.start),y=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let v=_,S=y;v<S;v+=3){let A=v,b=v+1,E=v+2;r=Ha(this,f,e,n,c,h,u,A,b,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let p=Math.max(0,x.start),g=Math.min(l.count,x.start+x.count);for(let d=p,f=g;d<f;d+=3){let _=d,y=d+1,v=d+2;r=Ha(this,o,e,n,c,h,u,_,y,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function xp(i,e,t,n,r,s,o,a){let l;if(e.side===rn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Bi,a),l===null)return null;Va.copy(a),Va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:i}}function Ha(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,za),i.getVertexPosition(l,Oa),i.getVertexPosition(c,Ba);let h=xp(i,e,t,n,za,Oa,Ba,Of);if(h){let u=new z;fs.getBarycoord(Of,za,Oa,Ba,u),r&&(h.uv=fs.getInterpolatedAttribute(r,a,l,c,u,new je)),s&&(h.uv1=fs.getInterpolatedAttribute(s,a,l,c,u,new je)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new z,materialIndex:0};fs.getNormal(za,Oa,Ba,m.normal),h.face=m,h.barycoord=u}return h}var _s=class i extends It{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,x=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function p(g,d,f,_,y,v,S,A,b,E,M){let w=v/b,R=S/E,D=v/2,U=S/2,B=A/2,X=b+1,H=E+1,K=0,G=0,se=new z;for(let fe=0;fe<H;fe++){let he=fe*R-U;for(let Ve=0;Ve<X;Ve++){let rt=Ve*w-D;se[g]=rt*_,se[d]=he*y,se[f]=B,c.push(se.x,se.y,se.z),se[g]=0,se[d]=0,se[f]=A>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ve/b),u.push(1-fe/E),K+=1}}for(let fe=0;fe<E;fe++)for(let he=0;he<b;he++){let Ve=m+he+X*fe,rt=m+he+X*(fe+1),at=m+(he+1)+X*(fe+1),$e=m+(he+1)+X*fe;l.push(Ve,rt,$e),l.push(rt,at,$e),G+=6}a.addGroup(x,G,M),x+=G,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let r in n)e[r]=n[r]}return e}function _p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Fd={clone:$s,merge:pn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=_p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oo=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new z,Bf=new je,kf=new je,Ht=class extends Oo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,kf),t.subVectors(kf,Bf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Rr=1,ic=class extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ht(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let s=new Ht(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let o=new Ht(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Cr,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Cr,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,m,x),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bo=class extends _n{constructor(e=[],t=Js,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _s(5,5,5),s=new Lt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Hi});s.uniforms.tEquirect.value=t;let o=new Gt(r,s),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Vn),new ic(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ft=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let d=t.getJointPose(g,n),f=this._getHandJoint(c,g);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),x=.02,p=.005;c.inputState.pinching&&m>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ws=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ja,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new z,ys=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ko=class extends _n{constructor(e=null,t=1,n=1,r,s,o,a,l,c=An,h=An,u,m){super(null,o,a,l,c,h,r,s,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nh=new z,Mp=new z,Sp=new Ge,yi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nh.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),r=this.coplanarPoint(Nh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new Hs,wp=new je(.5,.5),Ga=new z,Vo=class{constructor(e=new yi,t=new yi,n=new yi,r=new yi,s=new yi,o=new yi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],m=s[6],x=s[7],p=s[8],g=s[9],d=s[10],f=s[11],_=s[12],y=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,x-h,f-p,S-_).normalize(),r[1].setComponents(c+o,x+h,f+p,S+_).normalize(),r[2].setComponents(c+a,x+u,f+g,S+y).normalize(),r[3].setComponents(c-a,x-u,f-g,S-y).normalize(),n)r[4].setComponents(l,m,d,v).normalize(),r[5].setComponents(c-l,x-m,f-d,S-v).normalize();else if(r[4].setComponents(c-l,x-m,f-d,S-v).normalize(),t===li)r[5].setComponents(c+l,x+m,f+d,S+v).normalize();else if(t===Io)r[5].setComponents(l,m,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=wp.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ga.x=r.normal.x>0?e.max.x:e.min.x,Ga.y=r.normal.y>0?e.max.y:e.min.y,Ga.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends xs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new z,ac=new z,Vf=new Tt,Co=new Uo,Wa=new Hs,Fh=new z,Hf=new z,cc=class extends Hn{constructor(e=new It,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)oc.fromBufferAttribute(t,r-1),ac.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=oc.distanceTo(ac);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Wa.radius+=s,e.ray.intersectsSphere(Wa)===!1)return;Vf.copy(r).invert(),Co.copy(e.ray).applyMatrix4(Vf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let x=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=x,d=p-1;g<d;g+=c){let f=h.getX(g),_=h.getX(g+1),y=Xa(this,e,Co,l,f,_,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(p-1),d=h.getX(x),f=Xa(this,e,Co,l,g,d,p-1);f&&t.push(f)}}else{let x=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let g=x,d=p-1;g<d;g+=c){let f=Xa(this,e,Co,l,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){let g=Xa(this,e,Co,l,p-1,x,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xa(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(oc.fromBufferAttribute(a,r),ac.fromBufferAttribute(a,s),t.distanceSqToSegment(oc,ac,Fh,Hf)>n)return;Fh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fh);if(!(c<e.near||c>e.far))return{distance:c,point:Hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gf=new z,Wf=new z,Xs=class extends cc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Gf.fromBufferAttribute(t,r),Wf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Gf.distanceTo(Wf);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Cn=class extends _n{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ho=class extends _n{constructor(e,t,n=Ss,r,s,o,a=An,l=An,c,h=Lr,u=1){if(h!==Lr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Go=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qs=class i extends It{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],m=[],x=[],p=0,g=[],d=n/2,f=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(x,2));function _(){let v=new z,S=new z,A=0,b=(t-e)/n;for(let E=0;E<=s;E++){let M=[],w=E/s,R=w*(t-e)+e;for(let D=0;D<=r;D++){let U=D/r,B=U*l+a,X=Math.sin(B),H=Math.cos(B);S.x=R*X,S.y=-w*n+d,S.z=R*H,u.push(S.x,S.y,S.z),v.set(X,b,H).normalize(),m.push(v.x,v.y,v.z),x.push(U,1-w),M.push(p++)}g.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let w=g[M][E],R=g[M+1][E],D=g[M+1][E+1],U=g[M][E+1];(e>0||M!==0)&&(h.push(w,R,U),A+=3),(t>0||M!==s-1)&&(h.push(R,D,U),A+=3)}c.addGroup(f,A,0),f+=A}function y(v){let S=p,A=new je,b=new z,E=0,M=v===!0?e:t,w=v===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,d*w,0),m.push(0,w,0),x.push(.5,.5),p++;let R=p;for(let D=0;D<=r;D++){let B=D/r*l+a,X=Math.cos(B),H=Math.sin(B);b.x=M*H,b.y=d*w,b.z=M*X,u.push(b.x,b.y,b.z),m.push(0,w,0),A.x=X*.5+.5,A.y=H*.5*w+.5,x.push(A.x,A.y),p++}for(let D=0;D<r;D++){let U=S+D,B=R+D;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),E+=3}c.addGroup(f,E,v===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lc=class i extends It{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new z,v=new z,S=new z;for(let A=0;A<t.length;A+=3)x(t[A+0],y),x(t[A+1],v),x(t[A+2],S),l(y,v,S,_)}function l(_,y,v,S){let A=S+1,b=[];for(let E=0;E<=A;E++){b[E]=[];let M=_.clone().lerp(v,E/A),w=y.clone().lerp(v,E/A),R=A-E;for(let D=0;D<=R;D++)D===0&&E===A?b[E][D]=M:b[E][D]=M.clone().lerp(w,D/R)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let w=Math.floor(M/2);M%2===0?(m(b[E][w+1]),m(b[E+1][w]),m(b[E][w])):(m(b[E][w+1]),m(b[E+1][w+1]),m(b[E+1][w]))}}function c(_){let y=new z;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new z;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=d(_)/2/Math.PI+.5,S=f(_)/Math.PI+.5;o.push(v,1-S)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],S=o[_+4],A=Math.max(y,v,S),b=Math.min(y,v,S);A>.9&&b<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function m(_){s.push(_.x,_.y,_.z)}function x(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new z,y=new z,v=new z,S=new z,A=new je,b=new je,E=new je;for(let M=0,w=0;M<s.length;M+=9,w+=6){_.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),A.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(_).add(y).add(v).divideScalar(3);let R=d(S);g(A,w+0,_,R),g(b,w+2,y,R),g(E,w+4,v,R)}}function g(_,y,v,S){S<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Wo=class i extends lc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gn=class i extends It{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,m=t/l,x=[],p=[],g=[],d=[];for(let f=0;f<h;f++){let _=f*m-o;for(let y=0;y<c;y++){let v=y*u-s;p.push(v,-_,0),g.push(0,0,1),d.push(y/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let y=_+c*f,v=_+c*(f+1),S=_+1+c*(f+1),A=_+1+c*f;x.push(y,v,A),x.push(v,S,A)}this.setIndex(x),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xo=class i extends It{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,m=(t-e)/r,x=new z,p=new je;for(let g=0;g<=r;g++){for(let d=0;d<=n;d++){let f=s+d/n*o;x.x=u*Math.cos(f),x.y=u*Math.sin(f),l.push(x.x,x.y,x.z),c.push(0,0,1),p.x=(x.x/t+1)/2,p.y=(x.y/t+1)/2,h.push(p.x,p.y)}u+=m}for(let g=0;g<r;g++){let d=g*(n+1);for(let f=0;f<n;f++){let _=f+d,y=_,v=_+n+1,S=_+n+2,A=_+1;a.push(y,v,A),a.push(v,S,A)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zr=class i extends It{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,m=new z,x=[],p=[],g=[],d=[];for(let f=0;f<=n;f++){let _=[],y=f/n,v=0;f===0&&o===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let A=S/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),d.push(A+v,1-y),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=h[f][_+1],v=h[f][_],S=h[f+1][_],A=h[f+1][_+1];(f!==0||o>0)&&x.push(y,v,A),(f!==n-1||l<Math.PI)&&x.push(v,S,A)}this.setIndex(x),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class i extends It{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new z,u=new z,m=new z;for(let x=0;x<=n;x++)for(let p=0;p<=r;p++){let g=p/r*s,d=x/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(g),u.y=(e+t*Math.cos(d))*Math.sin(g),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(u,h).normalize(),l.push(m.x,m.y,m.z),c.push(p/r),c.push(x/n)}for(let x=1;x<=n;x++)for(let p=1;p<=r;p++){let g=(r+1)*x+p-1,d=(r+1)*(x-1)+p-1,f=(r+1)*(x-1)+p,_=(r+1)*x+p;o.push(g,d,_),o.push(d,f,_)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hc=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Ys{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:s=e,a=2*t-n;break;case Bh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=e,l=2*n-t;break;case Bh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,x=this._weightNext,p=(n-t)/(r-t),g=p*p,d=g*p,f=-m*d+2*m*g-m*p,_=(1+m)*d+(-1.5-2*m)*g+(-.5+m)*p+1,y=(-1-x)*d+(1.5+x)*g+.5*p,v=x*d-x*g;for(let S=0;S!==a;++S)s[S]=f*o[h+S]+_*o[c+S]+y*o[l+S]+v*o[u+S];return s}},dc=class extends Ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let m=0;m!==a;++m)s[m]=o[c+m]*u+o[l+m]*h;return s}},pc=class extends Ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Tp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ya,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,m=u-n,x=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[m+p]||g!==t[x+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,m=o*n;for(let x=0;x!==n;++x)t[m+x]=t[u+x]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$a;var bs=class extends Wn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ro;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};mc.prototype.ValueTypeName="color";var gc=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};gc.prototype.ValueTypeName="number";var xc=class extends Ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)hi.slerpFlat(s,0,o,c-a,o,c,l);return s}},qo=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Wn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Ro;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Wn{constructor(e,t,n,r){super(e,t,n,r)}};_c.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let x=c[u],p=c[u+1];if(x.global&&(x.lastIndex=0),x.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zd=new yc,vc=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var bc=class extends Oo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yo=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",Ep=new RegExp("["+au+"]","g"),cu="[^"+au+"]",Ap="[^"+au.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",cu),Rp=/(WCOD+)?/.source.replace("WCOD",Ap),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Lp=new RegExp("^"+Cp+Rp+Pp+Ip+"$"),Dp=["material","materials","bones","map"],Vh=class{constructor(e,t,n){let r=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(e){let t=Lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Dp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Vh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var Zo=class extends rc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function lu(i,e,t,n){let r=Up(n);switch(t){case jh:return i*e;case eu:return i*e/r.components*r.byteLength;case Fc:return i*e/r.components*r.byteLength;case tu:return i*e*2/r.components*r.byteLength;case zc:return i*e*2/r.components*r.byteLength;case Qh:return i*e*3/r.components*r.byteLength;case jn:return i*e*4/r.components*r.byteLength;case Oc:return i*e*4/r.components*r.byteLength;case $o:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Hc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case Vc:return Math.max(i,8)*Math.max(e,8)/2;case Gc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Up(i){switch(i){case wi:case Zh:return{byteLength:1,components:1};case Or:case Jh:case Br:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case Ss:case Dc:case Ti:return{byteLength:4,components:1};case Kh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function a0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Fp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),a.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((x,p)=>x.start-p.start);let m=0;for(let x=1;x<u.length;x++){let p=u[m],g=u[x];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++m,u[m]=g)}u.length=m+1;for(let x=0,p=u.length;x<p;x++){let g=u[x];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,J1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,lg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:zp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:kp,alphatest_fragment:Vp,alphatest_pars_fragment:Hp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:$p,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:cm,displacementmap_pars_vertex:lm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:vm,fog_pars_vertex:bm,fog_fragment:Mm,fog_pars_fragment:Sm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Am,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:zm,lights_fragment_end:Om,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Hm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:$m,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:l1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:y1,shadowmap_vertex:v1,shadowmask_pars_fragment:b1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:E1,specularmap_pars_fragment:A1,tonemapping_fragment:C1,tonemapping_pars_fragment:R1,transmission_fragment:P1,transmission_pars_fragment:I1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:U1,worldpos_vertex:N1,background_vert:F1,background_frag:z1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:k1,cube_frag:V1,depth_vert:H1,depth_frag:G1,distanceRGBA_vert:W1,distanceRGBA_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:Z1,linedashed_frag:J1,meshbasic_vert:K1,meshbasic_frag:$1,meshlambert_vert:j1,meshlambert_frag:Q1,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:cg,meshtoon_frag:lg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},de={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ei={basic:{uniforms:pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:pn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:pn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:pn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new st(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:pn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:pn([de.points,de.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:pn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:pn([de.common,de.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:pn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:pn([de.sprite,de.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:pn([de.common,de.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:pn([de.lights,de.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ei.physical={uniforms:pn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var dl={r:0,b:0,g:0},js=new $n,gg=new Tt;function xg(i,e,t,n,r,s,o){let a=new st(0),l=s===!0?0:1,c,h,u=null,m=0,x=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,S=p(y);S===null?f(a,l):S&&S.isColor&&(f(S,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(y,v){let S=p(v);S&&(S.isCubeTexture||S.mapping===Jo)?(h===void 0&&(h=new Gt(new _s(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:$s(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),js.copy(v.backgroundRotation),js.x*=-1,js.y*=-1,js.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(js)),h.material.toneMapped=et.getTransfer(S.colorSpace)!==lt,(u!==S||m!==S.version||x!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,m=S.version,x=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Gt(new Gn(2,2),new Lt({name:"BackgroundMaterial",uniforms:$s(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=et.getTransfer(S.colorSpace)!==lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||m!==S.version||x!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,m=S.version,x=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(dl,ou(i)),n.buffers.color.setClear(dl.r,dl.g,dl.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:g,addToRenderList:d,dispose:_}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(w,R,D,U,B){let X=!1,H=u(U,D,R);s!==H&&(s=H,c(s.object)),X=x(w,U,D,B),X&&p(w,U,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(w,R,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,R,D){let U=D.wireframe===!0,B=n[w.id];B===void 0&&(B={},n[w.id]=B);let X=B[R.id];X===void 0&&(X={},B[R.id]=X);let H=X[U];return H===void 0&&(H=m(l()),X[U]=H),H}function m(w){let R=[],D=[],U=[];for(let B=0;B<t;B++)R[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:w,attributes:{},index:null}}function x(w,R,D,U){let B=s.attributes,X=R.attributes,H=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let fe=B[G],he=X[G];if(he===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),fe===void 0||fe.attribute!==he||he&&fe.data!==he.data)return!0;H++}return s.attributesNum!==H||s.index!==U}function p(w,R,D,U){let B={},X=R.attributes,H=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let fe=X[G];fe===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor));let he={};he.attribute=fe,fe&&fe.data&&(he.data=fe.data),B[G]=he,H++}s.attributes=B,s.attributesNum=H,s.index=U}function g(){let w=s.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function d(w){f(w,0)}function f(w,R){let D=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;D[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),B[w]!==R&&(i.vertexAttribDivisor(w,R),B[w]=R)}function _(){let w=s.newAttributes,R=s.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==w[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(w,R,D,U,B,X,H){H===!0?i.vertexAttribIPointer(w,R,D,B,X):i.vertexAttribPointer(w,R,D,U,B,X)}function v(w,R,D,U){g();let B=U.attributes,X=D.getAttributes(),H=R.defaultAttributeValues;for(let K in X){let G=X[K];if(G.location>=0){let se=B[K];if(se===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){let fe=se.normalized,he=se.itemSize,Ve=e.get(se);if(Ve===void 0)continue;let rt=Ve.buffer,at=Ve.type,$e=Ve.bytesPerElement,L=at===i.INT||at===i.UNSIGNED_INT||se.gpuType===Dc;if(se.isInterleavedBufferAttribute){let N=se.data,ae=N.stride,xe=se.offset;if(N.isInstancedInterleavedBuffer){for(let ee=0;ee<G.locationSize;ee++)f(G.location+ee,N.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ee=0;ee<G.locationSize;ee++)d(G.location+ee);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ee=0;ee<G.locationSize;ee++)y(G.location+ee,he/G.locationSize,at,fe,ae*$e,(xe+he/G.locationSize*ee)*$e,L)}else{if(se.isInstancedBufferAttribute){for(let N=0;N<G.locationSize;N++)f(G.location+N,se.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let N=0;N<G.locationSize;N++)d(G.location+N);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let N=0;N<G.locationSize;N++)y(G.location+N,he/G.locationSize,at,fe,he*$e,he/G.locationSize*N*$e,L)}}else if(H!==void 0){let fe=H[K];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(G.location,fe);break;case 3:i.vertexAttrib3fv(G.location,fe);break;case 4:i.vertexAttrib4fv(G.location,fe);break;default:i.vertexAttrib1fv(G.location,fe)}}}}_()}function S(){E();for(let w in n){let R=n[w];for(let D in R){let U=R[D];for(let B in U)h(U[B].object),delete U[B];delete R[D]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let D in R){let U=R[D];for(let B in U)h(U[B].object),delete U[B];delete R[D]}delete n[w.id]}function b(w){for(let R in n){let D=n[R];if(D[w.id]===void 0)continue;let U=D[w.id];for(let B in U)h(U[B].object),delete U[B];delete D[w.id]}}function E(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:d,disableUnusedAttributes:_}}function yg(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let x=0;for(let p=0;p<u;p++)x+=h[p];t.update(x,n,1)}function l(c,h,u,m){if(u===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<c.length;p++)o(c[p],h[p],m[p]);else{x.multiDrawArraysInstancedWEBGL(n,c,0,h,0,m,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*m[g];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==wi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ti&&!E)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:S,maxSamples:A}}function bg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new yi,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let x=u.length!==0||m||n!==0||r;return r=m,n=u.length,x},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,x){let p=u.clippingPlanes,g=u.clipIntersection,d=u.clipShadows,f=i.get(u);if(!r||p===null||p.length===0||s&&!d)s?h(null):c();else{let _=s?0:n,y=_*4,v=f.clippingState||null;l.value=v,v=h(p,m,y,x);for(let S=0;S!==y;++S)v[S]=t[S];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,m,x,p){let g=u!==null?u.length:0,d=null;if(g!==0){if(d=l.value,p!==!0||d===null){let f=x+g*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,v=x;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,d}}function Mg(i){let e=new WeakMap;function t(o,a){return a===Pc?o.mapping=Js:a===Ic&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pc||a===Ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Gr=4,Od=[.125,.215,.35,.446,.526,.582],tr=20,hu=new bc,Bd=new st,uu=null,fu=0,du=0,pu=!1,er=(1+Math.sqrt(5))/2,Hr=1/er,kd=[new z(-er,Hr,0),new z(er,Hr,0),new z(-Hr,0,er),new z(Hr,0,er),new z(0,er,-Hr),new z(0,er,Hr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Sg=new z,gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Sg}=s;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Br,format:jn,colorSpace:Vs,depthBuffer:!1},r=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(s)),this._blurMaterial=Tg(s,e,t)}return r}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,n,r,s){let l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,x=u.toneMapping;u.getClearColor(Bd),u.toneMapping=Gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new Gs({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),d=new Gt(new _s,g),f=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,f=!0):(g.color.copy(Bd),f=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let S=this._cubeSize;pl(r,v*S,y>2?S:0,S,S),u.setRenderTarget(r),f&&u.render(d,l),u.render(e,l)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=x,u.autoClear=m,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Js||e.mapping===Ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=kd[(r-s-1)%kd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[r],c),m=c.uniforms,x=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*tr-1),g=s/p,d=isFinite(s)?1+Math.floor(h*g):tr;d>tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${tr}`);let f=[],_=0;for(let b=0;b<tr;++b){let E=b/g,M=Math.exp(-E*E/2);f.push(M),b===0?_+=M:b<d&&(_+=2*M)}for(let b=0;b<f.length;b++)f[b]=f[b]/_;m.envMap.value=e.texture,m.samples.value=d,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=p,m.mipInt.value=y-n;let v=this._sizeLods[r],S=3*v*(r>y-Gr?r-y+Gr:0),A=4*(this._cubeSize-v);pl(t,S,A,3*v,2*v),l.setRenderTarget(t),l.render(u,hu)}};function wg(i){let e=[],t=[],n=[],r=i,s=i-Gr+1+Od.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Gr?l=Od[o-i+Gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],x=6,p=6,g=3,d=2,f=1,_=new Float32Array(g*p*x),y=new Float32Array(d*p*x),v=new Float32Array(f*p*x);for(let A=0;A<x;A++){let b=A%3*2/3-1,E=A>2?0:-1,M=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];_.set(M,g*p*A),y.set(m,d*p*A);let w=[A,A,A,A,A,A];v.set(w,f*p*A)}let S=new It;S.setAttribute("position",new dn(_,g)),S.setAttribute("uv",new dn(y,d)),S.setAttribute("faceIndex",new dn(v,f)),e.push(S),r>Gr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new Kn(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Tg(i,e,t){let n=new Float32Array(tr),r=new z(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Hd(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Gd(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function Eg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pc||l===Ic,h=l===Js||l===Ks;if(c||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new gl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let x=a.image;return c&&x&&x.height>0||h&&x&&r(x)?(t===null&&(t=new gl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Cg(i,e,t,n){let r={},s=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete r[m.id];let x=s.get(m);x&&(e.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(u){let m=u.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function c(u){let m=[],x=u.index,p=u.attributes.position,g=0;if(x!==null){let _=x.array;g=x.version;for(let y=0,v=_.length;y<v;y+=3){let S=_[y+0],A=_[y+1],b=_[y+2];m.push(S,A,A,b,b,S)}}else if(p!==void 0){let _=p.array;g=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let S=y+0,A=y+1,b=y+2;m.push(S,A,A,b,b,S)}}else return;let d=new(ru(m)?zo:Fo)(m,1);d.version=g;let f=s.get(u);f&&e.remove(f),s.set(u,d)}function h(u){let m=s.get(u);if(m){let x=u.index;x!==null&&m.version<x.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Rg(i,e,t){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,x){i.drawElements(n,x,s,m*o),t.update(x,n,1)}function c(m,x,p){p!==0&&(i.drawElementsInstanced(n,x,s,m*o,p),t.update(x,n,p))}function h(m,x,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,s,m,0,p);let d=0;for(let f=0;f<p;f++)d+=x[f];t.update(d,n,1)}function u(m,x,p,g){if(p===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<m.length;f++)c(m[f]/o,x[f],g[f]);else{d.multiDrawElementsInstancedWEBGL(n,x,0,s,m,0,g,0,p);let f=0;for(let _=0;_<p;_++)f+=x[_]*g[_];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ig(i,e,t){let n=new WeakMap,r=new Nt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let M=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let x=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;x===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*S*4*u),b=new Do(A,v,S,u);b.type=Ti,b.needsUpdate=!0;let E=y*4;for(let w=0;w<u;w++){let R=d[w],D=f[w],U=_[w],B=v*S*4*w;for(let X=0;X<R.count;X++){let H=X*E;x===!0&&(r.fromBufferAttribute(R,X),A[B+H+0]=r.x,A[B+H+1]=r.y,A[B+H+2]=r.z,A[B+H+3]=0),p===!0&&(r.fromBufferAttribute(D,X),A[B+H+4]=r.x,A[B+H+5]=r.y,A[B+H+6]=r.z,A[B+H+7]=0),g===!0&&(r.fromBufferAttribute(U,X),A[B+H+8]=r.x,A[B+H+9]=r.y,A[B+H+10]=r.z,A[B+H+11]=U.itemSize===4?r.w:1)}}m={count:u,texture:b,size:new je(v,S)},n.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let p=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Lg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var c0=new _n,Wd=new Ho(1,1),l0=new Do,h0=new nc,u0=new Bo,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Xd[r];if(s===void 0&&(s=new Float32Array(r),Xd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _l(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Xt(t,n)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Xt(t,n)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Xt(t,n)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=nu,s=Wd):s=c0,t.setTexture2D(e||s,r)}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||h0,r)}function Kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||u0,r)}function $g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||l0,r)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return zg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}function Qg(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ox(i,e){i.uniform1iv(this.addr,e)}function ax(i,e){i.uniform2iv(this.addr,e)}function cx(i,e){i.uniform3iv(this.addr,e)}function lx(i,e){i.uniform4iv(this.addr,e)}function hx(i,e){i.uniform1uiv(this.addr,e)}function ux(i,e){i.uniform2uiv(this.addr,e)}function fx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||c0,s[o])}function mx(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||h0,s[o])}function gx(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||u0,s[o])}function xx(i,e,t){let n=this.cache,r=e.length,s=_l(t,r);Wt(n,s)||(i.uniform1iv(this.addr,s),Xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||l0,s[o])}function _x(i){switch(i){case 5126:return Qg;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Kd(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){let n=i.name,r=n.length;for(mu.lastIndex=0;;){let s=mu.exec(n),o=mu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Kd(t,c===void 0?new gu(a,i,e):new xu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _u(a),Kd(t,u)),t=u}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);yx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vx=37297,bx=0;function Mx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new Ge;function Sx(i){et._getMatrix(jd,et.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mx(i.getShaderSource(e),a)}else return s}function wx(i,e){let t=Sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tx(i,e){let t;switch(e){case pd:t="Linear";break;case md:t="Reinhard";break;case gd:t="Cineon";break;case xd:t="ACESFilmic";break;case yd:t="AgX";break;case vd:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new z;function Ex(){et.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ta(i){return i!==""}function e0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Px,Lx)}var Ix=new Map;function Lx(i,e){let t=Ye[e];if(t===void 0){let n=Ix.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(Dx,Ux)}function Ux(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function i0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Nx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Ks:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function Ox(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case dd:e="ENVMAP_BLENDING_ADD";break}return e}function Bx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nx(t),c=Fx(t),h=zx(t),u=Ox(t),m=Bx(t),x=Ax(t),p=Cx(s),g=r.createProgram(),d,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ta).join(`
`),f.length>0&&(f+=`
`)):(d=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),f=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Ex(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),o=yu(o),o=e0(o,t),o=t0(o,t),a=yu(a),a=e0(a,t),a=t0(a,t),o=n0(o),a=n0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+d+o,v=_+f+a,S=$d(r,r.VERTEX_SHADER,y),A=$d(r,r.FRAGMENT_SHADER,v);r.attachShader(g,S),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(S)||"",B=r.getShaderInfoLog(A)||"",X=D.trim(),H=U.trim(),K=B.trim(),G=!0,se=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,S,A);else{let fe=Qd(r,S,"vertex"),he=Qd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+fe+`
`+he)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||K==="")&&(se=!1);se&&(R.diagnostics={runnable:G,programLog:X,vertexShader:{log:H,prefix:d},fragmentShader:{log:K,prefix:f}})}r.deleteShader(S),r.deleteShader(A),E=new Wr(r,g),M=Rx(r,g)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(g,vx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var Vx=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Hx(i,e,t,n,r,s,o){let a=new No,l=new vu,c=new Set,h=[],u=r.logarithmicDepthBuffer,m=r.vertexTextures,x=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,w,R,D,U){let B=D.fog,X=U.geometry,H=M.isMeshStandardMaterial?D.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),G=K&&K.mapping===Jo?K.image.height:null,se=p[M.type];M.precision!==null&&(x=r.getMaxPrecision(M.precision),x!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));let fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=fe!==void 0?fe.length:0,Ve=0;X.morphAttributes.position!==void 0&&(Ve=1),X.morphAttributes.normal!==void 0&&(Ve=2),X.morphAttributes.color!==void 0&&(Ve=3);let rt,at,$e,L;if(se){let ot=Ei[se];rt=ot.vertexShader,at=ot.fragmentShader}else rt=M.vertexShader,at=M.fragmentShader,l.update(M),$e=l.getVertexShaderID(M),L=l.getFragmentShaderID(M);let N=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,ee=U.isBatchedMesh===!0,Re=!!M.map,St=!!M.matcap,I=!!K,qe=!!M.aoMap,Oe=!!M.lightMap,Te=!!M.bumpMap,_e=!!M.normalMap,dt=!!M.displacementMap,ye=!!M.emissiveMap,He=!!M.metalnessMap,pt=!!M.roughnessMap,xt=M.anisotropy>0,P=M.clearcoat>0,T=M.dispersion>0,V=M.iridescence>0,J=M.sheen>0,Q=M.transmission>0,Z=xt&&!!M.anisotropyMap,Pe=P&&!!M.clearcoatMap,le=P&&!!M.clearcoatNormalMap,we=P&&!!M.clearcoatRoughnessMap,Ee=V&&!!M.iridescenceMap,re=V&&!!M.iridescenceThicknessMap,ge=J&&!!M.sheenColorMap,Be=J&&!!M.sheenRoughnessMap,Ae=!!M.specularMap,pe=!!M.specularColorMap,Xe=!!M.specularIntensityMap,F=Q&&!!M.transmissionMap,oe=Q&&!!M.thicknessMap,ue=!!M.gradientMap,be=!!M.alphaMap,te=M.alphaTest>0,j=!!M.alphaHash,Se=!!M.extensions,We=Gi;M.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(We=i.toneMapping);let _t={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:at,defines:M.defines,customVertexShaderID:$e,customFragmentShaderID:L,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:ee,batchingColor:ee&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Vs,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:St,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:G,aoMap:qe,lightMap:Oe,bumpMap:Te,normalMap:_e,displacementMap:m&&dt,emissiveMap:ye,normalMapObjectSpace:_e&&M.normalMapType===Td,normalMapTangentSpace:_e&&M.normalMapType===wd,metalnessMap:He,roughnessMap:pt,anisotropy:xt,anisotropyMap:Z,clearcoat:P,clearcoatMap:Pe,clearcoatNormalMap:le,clearcoatRoughnessMap:we,dispersion:T,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:re,sheen:J,sheenColorMap:ge,sheenRoughnessMap:Be,specularMap:Ae,specularColorMap:pe,specularIntensityMap:Xe,transmission:Q,transmissionMap:F,thicknessMap:oe,gradientMap:ue,opaque:M.transparent===!1&&M.blending===ki&&M.alphaToCoverage===!1,alphaMap:be,alphaTest:te,alphaHash:j,combine:M.combine,mapUv:Re&&g(M.map.channel),aoMapUv:qe&&g(M.aoMap.channel),lightMapUv:Oe&&g(M.lightMap.channel),bumpMapUv:Te&&g(M.bumpMap.channel),normalMapUv:_e&&g(M.normalMap.channel),displacementMapUv:dt&&g(M.displacementMap.channel),emissiveMapUv:ye&&g(M.emissiveMap.channel),metalnessMapUv:He&&g(M.metalnessMap.channel),roughnessMapUv:pt&&g(M.roughnessMap.channel),anisotropyMapUv:Z&&g(M.anisotropyMap.channel),clearcoatMapUv:Pe&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(M.sheenRoughnessMap.channel),specularMapUv:Ae&&g(M.specularMap.channel),specularColorMapUv:pe&&g(M.specularColorMap.channel),specularIntensityMapUv:Xe&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:oe&&g(M.thicknessMap.channel),alphaMapUv:be&&g(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(_e||xt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Re||be),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ve,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Mi,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function f(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=p[M.type],R;if(w){let D=Ei[w];R=Fd.clone(D.uniforms)}else R=M.uniforms;return R}function S(M,w){let R;for(let D=0,U=h.length;D<U;D++){let B=h[D];if(B.cacheKey===w){R=B,++R.usedTimes;break}}return R===void 0&&(R=new kx(i,w,M,s),h.push(R)),R}function A(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function b(M){l.remove(M)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:v,acquireProgram:S,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:E}}function Gx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function s0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function r0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,m,x,p,g,d){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:x,groupOrder:p,renderOrder:u.renderOrder,z:g,group:d},i[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=x,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=g,f.group=d),e++,f}function a(u,m,x,p,g,d){let f=o(u,m,x,p,g,d);x.transmission>0?n.push(f):x.transparent===!0?r.push(f):t.push(f)}function l(u,m,x,p,g,d){let f=o(u,m,x,p,g,d);x.transmission>0?n.unshift(f):x.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,m){t.length>1&&t.sort(u||Wx),n.length>1&&n.sort(m||s0),r.length>1&&r.sort(m||s0)}function h(){for(let u=e,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Xx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new r0,i.set(n,[o])):r>=s.length?(o=new r0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new st};break;case"SpotLight":t={position:new z,direction:new z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zx=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new qx,t=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let r=new z,s=new Tt,o=new Tt;function a(c){let h=0,u=0,m=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let x=0,p=0,g=0,d=0,f=0,_=0,y=0,v=0,S=0,A=0,b=0;c.sort(Jx);for(let M=0,w=c.length;M<w;M++){let R=c[M],D=R.color,U=R.intensity,B=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*U,u+=D.g*U,m+=D.b*U;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],U);b++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,G=t.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[x]=G,n.directionalShadowMap[x]=X,n.directionalShadowMatrix[x]=R.shadow.matrix,_++}n.directional[x]=H,x++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=B,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[g]=H;let K=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,K.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[g]=K.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=X,v++}g++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=H,d++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let K=R.shadow,G=t.get(R);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=H,p++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(U),H.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[f]=H,f++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let E=n.hash;(E.directionalLength!==x||E.pointLength!==p||E.spotLength!==g||E.rectAreaLength!==d||E.hemiLength!==f||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==b)&&(n.directional.length=x,n.spot.length=g,n.rectArea.length=d,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,E.directionalLength=x,E.pointLength=p,E.spotLength=g,E.rectAreaLength=d,E.hemiLength=f,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=b,n.version=Zx++)}function l(c,h){let u=0,m=0,x=0,p=0,g=0,d=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let y=c[f];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),u++}else if(y.isSpotLight){let v=n.spot[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),x++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),m++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function o0(i){let e=new Kx(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function $x(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new o0(i),e.set(r,[a])):s>=o.length?(a=new o0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function e2(i,e,t){let n=new Vo,r=new je,s=new je,o=new Nt,a=new hc({depthPacking:Sd}),l=new uc,c={},h=t.maxTextureSize,u={[Bi]:rn,[rn]:Bi,[Mi]:Mi},m=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Gt(p,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let f=this.type;this.render=function(A,b,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Hi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=f!==bi&&this.type===bi,B=f===bi&&this.type!==bi;for(let X=0,H=A.length;X<H;X++){let K=A[X],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let se=G.getFrameExtents();if(r.multiply(se),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,G.mapSize.y=s.y)),G.map===null||U===!0||B===!0){let he=this.type!==bi?{minFilter:An,magFilter:An}:{};G.map!==null&&G.map.dispose(),G.map=new Kn(r.x,r.y,he),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let fe=G.getViewportCount();for(let he=0;he<fe;he++){let Ve=G.getViewport(he);o.set(s.x*Ve.x,s.y*Ve.y,s.x*Ve.z,s.y*Ve.w),D.viewport(o),G.updateMatrices(K,he),n=G.getFrustum(),v(b,E,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===bi&&_(G,E),G.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(M,w,R)};function _(A,b){let E=e.update(g);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(r.x,r.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,E,m,g,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,E,x,g,null)}function y(A,b,E,M){let w=null,R=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=w.uuid,U=b.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let X=B[U];X===void 0&&(X=w.clone(),B[U]=X,b.addEventListener("dispose",S)),w=X}if(w.visible=b.visible,w.wireframe=b.wireframe,M===bi?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=E}return w}function v(A,b,E,M,w){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let U=e.update(A),B=A.material;if(Array.isArray(B)){let X=U.groups;for(let H=0,K=X.length;H<K;H++){let G=X[H],se=B[G.materialIndex];if(se&&se.visible){let fe=y(A,se,M,w);A.onBeforeShadow(i,A,b,E,U,fe,G),i.renderBufferDirect(E,null,U,fe,A,G),A.onAfterShadow(i,A,b,E,U,fe,G)}}}else if(B.visible){let X=y(A,B,M,w);A.onBeforeShadow(i,A,b,E,U,X,null),i.renderBufferDirect(E,null,U,X,A,null),A.onAfterShadow(i,A,b,E,U,X,null)}}let D=A.children;for(let U=0,B=D.length;U<B;U++)v(D[U],b,E,M,w)}function S(A){A.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],w=A.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var t2={[Sc]:wc,[Tc]:Cc,[Ec]:Rc,[ks]:Ac,[wc]:Sc,[Cc]:Tc,[Rc]:Ec,[Ac]:ks};function n2(i,e){function t(){let F=!1,oe=new Nt,ue=null,be=new Nt(0,0,0,0);return{setMask:function(te){ue!==te&&!F&&(i.colorMask(te,te,te,te),ue=te)},setLocked:function(te){F=te},setClear:function(te,j,Se,We,_t){_t===!0&&(te*=We,j*=We,Se*=We),oe.set(te,j,Se,We),be.equals(oe)===!1&&(i.clearColor(te,j,Se,We),be.copy(oe))},reset:function(){F=!1,ue=null,be.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,ue=null,be=null,te=null;return{setReversed:function(j){if(oe!==j){let Se=e.get("EXT_clip_control");j?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=j;let We=te;te=null,this.setClear(We)}},getReversed:function(){return oe},setTest:function(j){j?N(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(j){ue!==j&&!F&&(i.depthMask(j),ue=j)},setFunc:function(j){if(oe&&(j=t2[j]),be!==j){switch(j){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=j}},setLocked:function(j){F=j},setClear:function(j){te!==j&&(oe&&(j=1-j),i.clearDepth(j),te=j)},reset:function(){F=!1,ue=null,be=null,te=null,oe=!1}}}function r(){let F=!1,oe=null,ue=null,be=null,te=null,j=null,Se=null,We=null,_t=null;return{setTest:function(ot){F||(ot?N(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(ot){oe!==ot&&!F&&(i.stencilMask(ot),oe=ot)},setFunc:function(ot,Ii,pi){(ue!==ot||be!==Ii||te!==pi)&&(i.stencilFunc(ot,Ii,pi),ue=ot,be=Ii,te=pi)},setOp:function(ot,Ii,pi){(j!==ot||Se!==Ii||We!==pi)&&(i.stencilOp(ot,Ii,pi),j=ot,Se=Ii,We=pi)},setLocked:function(ot){F=ot},setClear:function(ot){_t!==ot&&(i.clearStencil(ot),_t=ot)},reset:function(){F=!1,oe=null,ue=null,be=null,te=null,j=null,Se=null,We=null,_t=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,x=[],p=null,g=!1,d=null,f=null,_=null,y=null,v=null,S=null,A=null,b=new st(0,0,0),E=0,M=!1,w=null,R=null,D=null,U=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=K>=2);let se=null,fe={},he=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),rt=new Nt().fromArray(he),at=new Nt().fromArray(Ve);function $e(F,oe,ue,be){let te=new Uint8Array(4),j=i.createTexture();i.bindTexture(F,j),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ue;Se++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(oe+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return j}let L={};L[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(ks),Te(!1),_e(Hh),N(i.CULL_FACE),qe(Hi);function N(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ae(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function xe(F,oe){return u[F]!==oe?(i.bindFramebuffer(F,oe),u[F]=oe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function ee(F,oe){let ue=x,be=!1;if(F){ue=m.get(oe),ue===void 0&&(ue=[],m.set(oe,ue));let te=F.textures;if(ue.length!==te.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Se=te.length;j<Se;j++)ue[j]=i.COLOR_ATTACHMENT0+j;ue.length=te.length,be=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,be=!0);be&&i.drawBuffers(ue)}function Re(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let St={[ms]:i.FUNC_ADD,[Jf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};St[$f]=i.MIN,St[jf]=i.MAX;let I={[Qf]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(F,oe,ue,be,te,j,Se,We,_t,ot){if(F===Hi){g===!0&&(ae(i.BLEND),g=!1);return}if(g===!1&&(N(i.BLEND),g=!0),F!==Zf){if(F!==d||ot!==M){if((f!==ms||v!==ms)&&(i.blendEquation(i.FUNC_ADD),f=ms,v=ms),ot)switch(F){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,S=null,A=null,b.set(0,0,0),E=0,d=F,M=ot}return}te=te||oe,j=j||ue,Se=Se||be,(oe!==f||te!==v)&&(i.blendEquationSeparate(St[oe],St[te]),f=oe,v=te),(ue!==_||be!==y||j!==S||Se!==A)&&(i.blendFuncSeparate(I[ue],I[be],I[j],I[Se]),_=ue,y=be,S=j,A=Se),(We.equals(b)===!1||_t!==E)&&(i.blendColor(We.r,We.g,We.b,_t),b.copy(We),E=_t),d=F,M=!1}function Oe(F,oe){F.side===Mi?ae(i.CULL_FACE):N(i.CULL_FACE);let ue=F.side===rn;oe&&(ue=!ue),Te(ue),F.blending===ki&&F.transparent===!1?qe(Hi):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let be=F.stencilWrite;a.setTest(be),be&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(F){w!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),w=F)}function _e(F){F!==Xf?(N(i.CULL_FACE),F!==R&&(F===Hh?i.cullFace(i.BACK):F===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),R=F}function dt(F){F!==D&&(H&&i.lineWidth(F),D=F)}function ye(F,oe,ue){F?(N(i.POLYGON_OFFSET_FILL),(U!==oe||B!==ue)&&(i.polygonOffset(oe,ue),U=oe,B=ue)):ae(i.POLYGON_OFFSET_FILL)}function He(F){F?N(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function pt(F){F===void 0&&(F=i.TEXTURE0+X-1),se!==F&&(i.activeTexture(F),se=F)}function xt(F,oe,ue){ue===void 0&&(se===null?ue=i.TEXTURE0+X-1:ue=se);let be=fe[ue];be===void 0&&(be={type:void 0,texture:void 0},fe[ue]=be),(be.type!==F||be.texture!==oe)&&(se!==ue&&(i.activeTexture(ue),se=ue),i.bindTexture(F,oe||L[F]),be.type=F,be.texture=oe)}function P(){let F=fe[se];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(F){rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function Be(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function Ae(F,oe){let ue=c.get(oe);ue===void 0&&(ue=new WeakMap,c.set(oe,ue));let be=ue.get(F);be===void 0&&(be=i.getUniformBlockIndex(oe,F.name),ue.set(F,be))}function pe(F,oe){let be=c.get(oe).get(F);l.get(oe)!==be&&(i.uniformBlockBinding(oe,be,F.__bindingPointIndex),l.set(oe,be))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,fe={},u={},m=new WeakMap,x=[],p=null,g=!1,d=null,f=null,_=null,y=null,v=null,S=null,A=null,b=new st(0,0,0),E=0,M=!1,w=null,R=null,D=null,U=null,B=null,rt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:N,disable:ae,bindFramebuffer:xe,drawBuffers:ee,useProgram:Re,setBlending:qe,setMaterial:Oe,setFlipSided:Te,setCullFace:_e,setLineWidth:dt,setPolygonOffset:ye,setScissorTest:He,activeTexture:pt,bindTexture:xt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Ee,texImage3D:re,updateUBOMapping:Ae,uniformBlockBinding:pe,texStorage2D:le,texStorage3D:we,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:ge,viewport:Be,reset:Xe}}function i2(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return x?new OffscreenCanvas(P,T):Lo("canvas")}function g(P,T,V){let J=1,Q=xt(P);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(J*Q.width),Pe=Math.floor(J*Q.height);u===void 0&&(u=p(Z,Pe));let le=T?p(Z,Pe):u;return le.width=Z,le.height=Pe,le.getContext("2d").drawImage(P,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Pe+")."),le}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function d(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,T,V,J,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=T;if(T===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),T===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){let Pe=Q?Po:et.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Pe===lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(P,T){let V;return P?T===null||T===Ss||T===kr?V=i.DEPTH24_STENCIL8:T===Ti?V=i.DEPTH32F_STENCIL8:T===Or&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ss||T===kr?V=i.DEPTH_COMPONENT24:T===Ti?V=i.DEPTH_COMPONENT32F:T===Or&&(V=i.DEPTH_COMPONENT16),V}function S(P,T){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==An&&P.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=P.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T)}function b(P){let T=P.target;T.removeEventListener("dispose",b),w(T)}function E(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,J=m.get(V);if(J){let Q=J[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(P),Object.keys(J).length===0&&m.delete(V)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let V=P.source,J=m.get(V);delete J[T.__cacheKey],o.memory.textures--}function w(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Q=0;Q<T.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=P.textures;for(let J=0,Q=V.length;J<Q;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(P)}let R=0;function D(){R=0}function U(){let P=R;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),R+=1,P}function B(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function X(P,T){let V=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function H(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){L(V,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function K(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){L(V,P,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function G(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){N(V,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let se={[Ir]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},fe={[An]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[Ko]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},he={[Ed]:i.NEVER,[Ld]:i.ALWAYS,[Ad]:i.LESS,[nu]:i.LEQUAL,[Cd]:i.EQUAL,[Id]:i.GEQUAL,[Rd]:i.GREATER,[Pd]:i.NOTEQUAL};function Ve(P,T){if(T.type===Ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Lc||T.magFilter===Ko||T.magFilter===Si||T.minFilter===Vn||T.minFilter===Lc||T.minFilter===Ko||T.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,se[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,se[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,se[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===An||T.minFilter!==Ko&&T.minFilter!==Si||T.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));let J=T.source,Q=m.get(J);Q===void 0&&(Q={},m.set(J,Q));let Z=B(T);if(Z!==P.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[Z].usedTimes++;let Pe=Q[P.__cacheKey];Pe!==void 0&&(Q[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&M(T)),P.__cacheKey=Z,P.__webglTexture=Q[Z].texture}return V}function at(P,T,V){return Math.floor(Math.floor(P/V)/T)}function $e(P,T,V,J){let Z=P.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,J,T.data);else{Z.sort((re,ge)=>re.start-ge.start);let Pe=0;for(let re=1;re<Z.length;re++){let ge=Z[Pe],Be=Z[re],Ae=ge.start+ge.count,pe=at(Be.start,T.width,4),Xe=at(ge.start,T.width,4);Be.start<=Ae+1&&pe===Xe&&at(Be.start+Be.count-1,T.width,4)===pe?ge.count=Math.max(ge.count,Be.start+Be.count-ge.start):(++Pe,Z[Pe]=Be)}Z.length=Pe+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let re=0,ge=Z.length;re<ge;re++){let Be=Z[re],Ae=Math.floor(Be.start/4),pe=Math.ceil(Be.count/4),Xe=Ae%T.width,F=Math.floor(Ae/T.width),oe=pe,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Xe,F,oe,ue,V,J,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function L(P,T,V){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let Q=rt(P,T),Z=T.source;t.bindTexture(J,P.__webglTexture,i.TEXTURE0+V);let Pe=n.get(Z);if(Z.version!==Pe.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let le=et.getPrimaries(et.workingColorSpace),we=T.colorSpace===Wi?null:et.getPrimaries(T.colorSpace),Ee=T.colorSpace===Wi||le===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let re=g(T.image,!1,r.maxTextureSize);re=pt(T,re);let ge=s.convert(T.format,T.colorSpace),Be=s.convert(T.type),Ae=y(T.internalFormat,ge,Be,T.colorSpace,T.isVideoTexture);Ve(J,T);let pe,Xe=T.mipmaps,F=T.isVideoTexture!==!0,oe=Pe.__version===void 0||Q===!0,ue=Z.dataReady,be=S(T,re);if(T.isDepthTexture)Ae=v(T.format===Vr,T.type),oe&&(F?t.texStorage2D(i.TEXTURE_2D,1,Ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,ge,Be,null));else if(T.isDataTexture)if(Xe.length>0){F&&oe&&t.texStorage2D(i.TEXTURE_2D,be,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)pe=Xe[te],F?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,ge,Be,pe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,pe.width,pe.height,0,ge,Be,pe.data);T.generateMipmaps=!1}else F?(oe&&t.texStorage2D(i.TEXTURE_2D,be,Ae,re.width,re.height),ue&&$e(T,re,ge,Be)):t.texImage2D(i.TEXTURE_2D,0,Ae,re.width,re.height,0,ge,Be,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,Xe[0].width,Xe[0].height,re.depth);for(let te=0,j=Xe.length;te<j;te++)if(pe=Xe[te],T.format!==jn)if(ge!==null)if(F){if(ue)if(T.layerUpdates.size>0){let Se=lu(pe.width,pe.height,T.format,T.type);for(let We of T.layerUpdates){let _t=pe.data.subarray(We*Se/pe.data.BYTES_PER_ELEMENT,(We+1)*Se/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,We,pe.width,pe.height,1,ge,_t)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,re.depth,ge,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ae,pe.width,pe.height,re.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,re.depth,ge,Be,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ae,pe.width,pe.height,re.depth,0,ge,Be,pe.data)}else{F&&oe&&t.texStorage2D(i.TEXTURE_2D,be,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)pe=Xe[te],T.format!==jn?ge!==null?F?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ae,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,ge,Be,pe.data):t.texImage2D(i.TEXTURE_2D,te,Ae,pe.width,pe.height,0,ge,Be,pe.data)}else if(T.isDataArrayTexture)if(F){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ae,re.width,re.height,re.depth),ue)if(T.layerUpdates.size>0){let te=lu(re.width,re.height,T.format,T.type);for(let j of T.layerUpdates){let Se=re.data.subarray(j*te/re.data.BYTES_PER_ELEMENT,(j+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,re.width,re.height,1,ge,Be,Se)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Be,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,re.width,re.height,re.depth,0,ge,Be,re.data);else if(T.isData3DTexture)F?(oe&&t.texStorage3D(i.TEXTURE_3D,be,Ae,re.width,re.height,re.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Be,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,re.width,re.height,re.depth,0,ge,Be,re.data);else if(T.isFramebufferTexture){if(oe)if(F)t.texStorage2D(i.TEXTURE_2D,be,Ae,re.width,re.height);else{let te=re.width,j=re.height;for(let Se=0;Se<be;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,te,j,0,ge,Be,null),te>>=1,j>>=1}}else if(Xe.length>0){if(F&&oe){let te=xt(Xe[0]);t.texStorage2D(i.TEXTURE_2D,be,Ae,te.width,te.height)}for(let te=0,j=Xe.length;te<j;te++)pe=Xe[te],F?ue&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ge,Be,pe):t.texImage2D(i.TEXTURE_2D,te,Ae,ge,Be,pe);T.generateMipmaps=!1}else if(F){if(oe){let te=xt(re);t.texStorage2D(i.TEXTURE_2D,be,Ae,te.width,te.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Be,re)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ge,Be,re);d(T)&&f(J),Pe.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function N(P,T,V){if(T.image.length!==6)return;let J=rt(P,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Pe=et.getPrimaries(et.workingColorSpace),le=T.colorSpace===Wi?null:et.getPrimaries(T.colorSpace),we=T.colorSpace===Wi||Pe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let j=0;j<6;j++)!Ee&&!re?ge[j]=g(T.image[j],!0,r.maxCubemapSize):ge[j]=re?T.image[j].image:T.image[j],ge[j]=pt(T,ge[j]);let Be=ge[0],Ae=s.convert(T.format,T.colorSpace),pe=s.convert(T.type),Xe=y(T.internalFormat,Ae,pe,T.colorSpace),F=T.isVideoTexture!==!0,oe=Z.__version===void 0||J===!0,ue=Q.dataReady,be=S(T,Be);Ve(i.TEXTURE_CUBE_MAP,T);let te;if(Ee){F&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Xe,Be.width,Be.height);for(let j=0;j<6;j++){te=ge[j].mipmaps;for(let Se=0;Se<te.length;Se++){let We=te[Se];T.format!==jn?Ae!==null?F?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,We.width,We.height,Ae,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,We.width,We.height,Ae,pe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Xe,We.width,We.height,0,Ae,pe,We.data)}}}else{if(te=T.mipmaps,F&&oe){te.length>0&&be++;let j=xt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(re){F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ge[j].width,ge[j].height,Ae,pe,ge[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,ge[j].width,ge[j].height,0,Ae,pe,ge[j].data);for(let Se=0;Se<te.length;Se++){let _t=te[Se].image[j].image;F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,_t.width,_t.height,Ae,pe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Xe,_t.width,_t.height,0,Ae,pe,_t.data)}}else{F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,pe,ge[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Ae,pe,ge[j]);for(let Se=0;Se<te.length;Se++){let We=te[Se];F?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ae,pe,We.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Xe,Ae,pe,We.image[j])}}}d(T)&&f(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ae(P,T,V,J,Q,Z){let Pe=s.convert(V.format,V.colorSpace),le=s.convert(V.type),we=y(V.internalFormat,Pe,le,V.colorSpace),Ee=n.get(T),re=n.get(V);if(re.__renderTarget=T,!Ee.__hasExternalTextures){let ge=Math.max(1,T.width>>Z),Be=Math.max(1,T.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,we,ge,Be,T.depth,0,Pe,le,null):t.texImage2D(Q,Z,we,ge,Be,0,Pe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,re.__webglTexture,0,dt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,re.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let J=T.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(T.stencilBuffer,Q),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=dt(T);ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Z,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let J=T.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Pe=s.convert(Z.format,Z.colorSpace),le=s.convert(Z.type),we=y(Z.internalFormat,Pe,le,Z.colorSpace),Ee=dt(T);V&&ye(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,we,T.width,T.height):ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let Q=J.__webglTexture,Z=dt(T);if(T.depthTexture.format===Lr)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Vr)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Re(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=P.texture.mipmaps;J&&J.length>0?ee(T.__webglFramebuffer[0],P):ee(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[J],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(P,T,V){let J=n.get(P);T!==void 0&&ae(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Re(P)}function I(P){let T=P.texture,V=n.get(P),J=n.get(T);P.addEventListener("dispose",b);let Q=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let we=0;we<T.mipmaps.length;we++)V.__webglFramebuffer[le][we]=i.createFramebuffer()}else V.__webglFramebuffer[le]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)V.__webglFramebuffer[le]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let le=0,we=Q.length;le<we;le++){let Ee=n.get(Q[le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let we=Q[le];V.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[le]);let Ee=s.convert(we.format,we.colorSpace),re=s.convert(we.type),ge=y(we.internalFormat,Ee,re,we.colorSpace,P.isXRRenderTarget===!0),Be=dt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ge,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,V.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)ae(V.__webglFramebuffer[le][we],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,we);else ae(V.__webglFramebuffer[le],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);d(T)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let le=0,we=Q.length;le<we;le++){let Ee=Q[le],re=n.get(Ee),ge=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),Ve(ge,Ee),ae(V.__webglFramebuffer,P,Ee,i.COLOR_ATTACHMENT0+le,ge,0),d(Ee)&&f(ge)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),Ve(le,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)ae(V.__webglFramebuffer[we],P,T,i.COLOR_ATTACHMENT0,le,we);else ae(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,le,0);d(T)&&f(le),t.unbindTexture()}P.depthBuffer&&Re(P)}function qe(P){let T=P.textures;for(let V=0,J=T.length;V<J;V++){let Q=T[V];if(d(Q)){let Z=_(P),Pe=n.get(Q).__webglTexture;t.bindTexture(Z,Pe),f(Z),t.unbindTexture()}}}let Oe=[],Te=[];function _e(P){if(P.samples>0){if(ye(P)===!1){let T=P.textures,V=P.width,J=P.height,Q=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),le=T.length>1;if(le)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let we=P.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let re=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,Q,i.NEAREST),l===!0&&(Oe.length=0,Te.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ee),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Oe.push(Z),Te.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let re=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function dt(P){return Math.min(r.maxSamples,P.samples)}function ye(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function pt(P,T){let V=P.colorSpace,J=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Vs&&V!==Wi&&(et.getTransfer(V)===lt?(J!==jn||Q!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=St,this.setupRenderTarget=I,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ye}function s2(i,e){function t(n,r=Wi){let s,o=et.getTransfer(r);if(n===wi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===jn)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===eu)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===$o||n===jo||n===Qo||n===ea)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===Vc||n===Hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Bc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Wc||n===Xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Gc||n===Wc)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ol)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===hl||n===ul||n===fl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:r2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Vi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,x=null,p=null,g=typeof XRWebGLBinding<"u",d=new Mu,f={},_=t.getContextAttributes(),y=null,v=null,S=[],A=[],b=new je,E=null,M=new Ht;M.viewport=new Nt;let w=new Ht;w.viewport=new Nt;let R=[M,w],D=new Mc,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let N=S[L];return N===void 0&&(N=new Nr,S[L]=N),N.getTargetRaySpace()},this.getControllerGrip=function(L){let N=S[L];return N===void 0&&(N=new Nr,S[L]=N),N.getGripSpace()},this.getHand=function(L){let N=S[L];return N===void 0&&(N=new Nr,S[L]=N),N.getHandSpace()};function X(L){let N=A.indexOf(L.inputSource);if(N===-1)return;let ae=S[N];ae!==void 0&&(ae.update(L.inputSource,L.frame,c||o),ae.dispatchEvent({type:L.type,data:L.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",K);for(let L=0;L<S.length;L++){let N=A[L];N!==null&&(A[L]=null,S[L].disconnect(N))}U=null,B=null,d.reset();for(let L in f)delete f[L];e.setRenderTarget(y),x=null,m=null,u=null,r=null,v=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?Vr:Lr,xe=_.stencil?kr:Ss);let Re={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};u=this.getBinding(),m=u.createProjectionLayer(Re),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),v=new Kn(m.textureWidth,m.textureHeight,{format:jn,type:wi,depthTexture:new Ho(m.textureWidth,m.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new Kn(x.framebufferWidth,x.framebufferHeight,{format:jn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$e.setContext(r),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function K(L){for(let N=0;N<L.removed.length;N++){let ae=L.removed[N],xe=A.indexOf(ae);xe>=0&&(A[xe]=null,S[xe].disconnect(ae))}for(let N=0;N<L.added.length;N++){let ae=L.added[N],xe=A.indexOf(ae);if(xe===-1){for(let Re=0;Re<S.length;Re++)if(Re>=A.length){A.push(ae),xe=Re;break}else if(A[Re]===null){A[Re]=ae,xe=Re;break}if(xe===-1)break}let ee=S[xe];ee&&ee.connect(ae)}}let G=new z,se=new z;function fe(L,N,ae){G.setFromMatrixPosition(N.matrixWorld),se.setFromMatrixPosition(ae.matrixWorld);let xe=G.distanceTo(se),ee=N.projectionMatrix.elements,Re=ae.projectionMatrix.elements,St=ee[14]/(ee[10]-1),I=ee[14]/(ee[10]+1),qe=(ee[9]+1)/ee[5],Oe=(ee[9]-1)/ee[5],Te=(ee[8]-1)/ee[0],_e=(Re[8]+1)/Re[0],dt=St*Te,ye=St*_e,He=xe/(-Te+_e),pt=He*-Te;if(N.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(pt),L.translateZ(He),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),ee[10]===-1)L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let xt=St+He,P=I+He,T=dt-pt,V=ye+(xe-pt),J=qe*I/P*xt,Q=Oe*I/P*xt;L.projectionMatrix.makePerspective(T,V,J,Q,xt,P),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function he(L,N){N===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(N.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let N=L.near,ae=L.far;d.texture!==null&&(d.depthNear>0&&(N=d.depthNear),d.depthFar>0&&(ae=d.depthFar)),D.near=w.near=M.near=N,D.far=w.far=M.far=ae,(U!==D.near||B!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=L.layers.mask|6,M.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let xe=L.parent,ee=D.cameras;he(D,xe);for(let Re=0;Re<ee.length;Re++)he(ee[Re],xe);ee.length===2?fe(D,M,w):D.projectionMatrix.copy(M.projectionMatrix),Ve(L,D,xe)};function Ve(L,N,ae){ae===null?L.matrix.copy(N.matrixWorld):(L.matrix.copy(ae.matrixWorld),L.matrix.invert(),L.matrix.multiply(N.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Qa*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(m===null&&x===null))return l},this.setFoveation=function(L){l=L,m!==null&&(m.fixedFoveation=L),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=L)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(L){return f[L]};let rt=null;function at(L,N){if(h=N.getViewerPose(c||o),p=N,h!==null){let ae=h.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let xe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,xe=!0);for(let I=0;I<ae.length;I++){let qe=ae[I],Oe=null;if(x!==null)Oe=x.getViewport(qe);else{let _e=u.getViewSubImage(m,qe);Oe=_e.viewport,I===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let Te=R[I];Te===void 0&&(Te=new Ht,Te.layers.enable(I),Te.viewport=new Nt,R[I]=Te),Te.matrix.fromArray(qe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(qe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),I===0&&(D.matrix.copy(Te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xe===!0&&D.cameras.push(Te)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let I=u.getDepthInformation(ae[0]);I&&I.isValid&&I.texture&&d.init(I,r.renderState)}if(ee&&ee.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ae.length;I++){let qe=ae[I].camera;if(qe){let Oe=f[qe];Oe||(Oe=new Go,f[qe]=Oe);let Te=u.getCameraImage(qe);Oe.sourceTexture=Te}}}}for(let ae=0;ae<S.length;ae++){let xe=A[ae],ee=S[ae];xe!==null&&ee!==void 0&&ee.update(xe,N,c||o)}rt&&rt(L,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}let $e=new a0;$e.setAnimationLoop(at),this.setAnimationLoop=function(L){rt=L},this.dispose=function(){}}},Qs=new $n,a2=new Tt;function c2(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,ou(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,_,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(d,f):f.isMeshToonMaterial?(s(d,f),u(d,f)):f.isMeshPhongMaterial?(s(d,f),h(d,f)):f.isMeshStandardMaterial?(s(d,f),m(d,f),f.isMeshPhysicalMaterial&&x(d,f,v)):f.isMeshMatcapMaterial?(s(d,f),p(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),g(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,_,y):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===rn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===rn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,v=_.envMapRotation;y&&(d.envMap.value=y,Qs.copy(v),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),d.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(Qs)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,_,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*_,d.scale.value=y*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function m(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,_){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,f){f.matcap&&(d.matcap.value=f.matcap)}function g(d,f){let _=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function l2(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(p(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",d));let S=y.program;n.updateUBOMapping(_,S);let A=e.render.frame;s[_.id]!==A&&(m(_),s[_.id]=A)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let y=r[_.id],v=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,b=v.length;A<b;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,w=E.length;M<w;M++){let R=E[M];if(x(R,A,M,S)===!0){let D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],B=0;for(let X=0;X<U.length;X++){let H=U[X],K=g(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+B,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(_,y,v,S){let A=_.value,b=y+"_"+v;if(S[b]===void 0)return typeof A=="number"||typeof A=="boolean"?S[b]=A:S[b]=A.clone(),!0;{let E=S[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return S[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let b=0,E=y.length;b<E;b++){let M=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,R=M.length;w<R;w++){let D=M[w],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,X=U.length;B<X;B++){let H=U[B],K=g(H),G=v%S,se=G%K.boundary,fe=G+se;v+=se,fe!==0&&S-fe<K.storage&&(v+=S-fe),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}let A=v%S;return A>0&&(v+=S-A),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){let y=_.target;y.removeEventListener("dispose",d);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var xl=class{constructor(e={}){let{canvas:t=Dd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let p=new Uint32Array(4),g=new Int32Array(4),d=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=kn;let A=0,b=0,E=null,M=-1,w=null,R=new Nt,D=new Nt,U=null,B=new st(0),X=0,H=t.width,K=t.height,G=1,se=null,fe=null,he=new Nt(0,0,H,K),Ve=new Nt(0,0,H,K),rt=!1,at=new Vo,$e=!1,L=!1,N=new Tt,ae=new z,xe=new Nt,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function St(){return E===null?G:1}let I=n;function qe(C,O){return t.getContext(C,O)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let O="webgl2";if(I=qe(O,C),I===null)throw qe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Oe,Te,_e,dt,ye,He,pt,xt,P,T,V,J,Q,Z,Pe,le,we,Ee,re,ge,Be,Ae,pe,Xe;function F(){Oe=new Ag(I),Oe.init(),Ae=new s2(I,Oe),Te=new vg(I,Oe,e,Ae),_e=new n2(I,Oe),Te.reversedDepthBuffer&&m&&_e.buffers.depth.setReversed(!0),dt=new Pg(I),ye=new Gx,He=new i2(I,Oe,_e,ye,Te,Ae,dt),pt=new Mg(v),xt=new Eg(v),P=new Fp(I),pe=new _g(I,P),T=new Cg(I,P,dt,pe),V=new Lg(I,T,P,dt),re=new Ig(I,Te,He),le=new bg(ye),J=new Hx(v,pt,xt,Oe,Te,pe,le),Q=new c2(v,ye),Z=new Xx,Pe=new $x(Oe),Ee=new xg(v,pt,xt,_e,V,x,l),we=new e2(v,V,Te),Xe=new l2(I,dt,Te,_e),ge=new yg(I,Oe,dt),Be=new Rg(I,Oe,dt),dt.programs=J.programs,v.capabilities=Te,v.extensions=Oe,v.properties=ye,v.renderLists=Z,v.shadowMap=we,v.state=_e,v.info=dt}F();let oe=new Su(v,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=Oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(H,K,!1))},this.getSize=function(C){return C.set(H,K)},this.setSize=function(C,O,q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,K=O,t.width=Math.floor(C*G),t.height=Math.floor(O*G),q===!0&&(t.style.width=C+"px",t.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(H*G,K*G).floor()},this.setDrawingBufferSize=function(C,O,q){H=C,K=O,G=q,t.width=Math.floor(C*q),t.height=Math.floor(O*q),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,O,q,Y){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,O,q,Y),_e.viewport(R.copy(he).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Ve)},this.setScissor=function(C,O,q,Y){C.isVector4?Ve.set(C.x,C.y,C.z,C.w):Ve.set(C,O,q,Y),_e.scissor(D.copy(Ve).multiplyScalar(G).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){_e.setScissorTest(rt=C)},this.setOpaqueSort=function(C){se=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,q=!0){let Y=0;if(C){let k=!1;if(E!==null){let ne=E.texture.format;k=ne===Oc||ne===zc||ne===Fc}if(k){let ne=E.texture.type,me=ne===wi||ne===Ss||ne===Or||ne===kr||ne===Uc||ne===Nc,Me=Ee.getClearColor(),ve=Ee.getClearAlpha(),Fe=Me.r,ke=Me.g,Ue=Me.b;me?(p[0]=Fe,p[1]=ke,p[2]=Ue,p[3]=ve,I.clearBufferuiv(I.COLOR,0,p)):(g[0]=Fe,g[1]=ke,g[2]=Ue,g[3]=ve,I.clearBufferiv(I.COLOR,0,g))}else Y|=I.COLOR_BUFFER_BIT}O&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Ee.dispose(),Z.dispose(),Pe.dispose(),ye.dispose(),pt.dispose(),xt.dispose(),V.dispose(),pe.dispose(),Xe.dispose(),J.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",pi),oe.removeEventListener("sessionend",Bu),As.stop()};function ue(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=dt.autoReset,O=we.enabled,q=we.autoUpdate,Y=we.needsUpdate,k=we.type;F(),dt.autoReset=C,we.enabled=O,we.autoUpdate=q,we.needsUpdate=Y,we.type=k}function te(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function j(C){let O=C.target;O.removeEventListener("dispose",j),Se(O)}function Se(C){We(C),ye.remove(C)}function We(C){let O=ye.get(C).programs;O!==void 0&&(O.forEach(function(q){J.releaseProgram(q)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,q,Y,k,ne){O===null&&(O=ee);let me=k.isMesh&&k.matrixWorld.determinant()<0,Me=B0(C,O,q,Y,k);_e.setMaterial(Y,me);let ve=q.index,Fe=1;if(Y.wireframe===!0){if(ve=T.getWireframeAttribute(q),ve===void 0)return;Fe=2}let ke=q.drawRange,Ue=q.attributes.position,Ze=ke.start*Fe,ht=(ke.start+ke.count)*Fe;ne!==null&&(Ze=Math.max(Ze,ne.start*Fe),ht=Math.min(ht,(ne.start+ne.count)*Fe)),ve!==null?(Ze=Math.max(Ze,0),ht=Math.min(ht,ve.count)):Ue!=null&&(Ze=Math.max(Ze,0),ht=Math.min(ht,Ue.count));let Ut=ht-Ze;if(Ut<0||Ut===1/0)return;pe.setup(k,Y,Me,q,ve);let vt,mt=ge;if(ve!==null&&(vt=P.get(ve),mt=Be,mt.setIndex(vt)),k.isMesh)Y.wireframe===!0?(_e.setLineWidth(Y.wireframeLinewidth*St()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(k.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),_e.setLineWidth(Ne*St()),k.isLineSegments?mt.setMode(I.LINES):k.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else k.isPoints?mt.setMode(I.POINTS):k.isSprite&&mt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))mt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ne=k._multiDrawStarts,Ct=k._multiDrawCounts,it=k._multiDrawCount,Dn=ve?P.get(ve).bytesPerElement:1,rr=ye.get(Y).currentProgram.getUniforms();for(let Un=0;Un<it;Un++)rr.setValue(I,"_gl_DrawID",Un),mt.render(Ne[Un]/Dn,Ct[Un])}else if(k.isInstancedMesh)mt.renderInstances(Ze,Ut,k.count);else if(q.isInstancedBufferGeometry){let Ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ct=Math.min(q.instanceCount,Ne);mt.renderInstances(Ze,Ut,Ct)}else mt.render(Ze,Ut)};function _t(C,O,q){C.transparent===!0&&C.side===Mi&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,da(C,O,q),C.side=Bi,C.needsUpdate=!0,da(C,O,q),C.side=Mi):da(C,O,q)}this.compile=function(C,O,q=null){q===null&&(q=C),f=Pe.get(q),f.init(O),y.push(f),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),C!==q&&C.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();let Y=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ne=k.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){let Me=ne[me];_t(Me,q,k),Y.add(Me)}else _t(ne,q,k),Y.add(ne)}),f=y.pop(),Y},this.compileAsync=function(C,O,q=null){let Y=this.compile(C,O,q);return new Promise(k=>{function ne(){if(Y.forEach(function(me){ye.get(me).currentProgram.isReady()&&Y.delete(me)}),Y.size===0){k(C);return}setTimeout(ne,10)}Oe.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let ot=null;function Ii(C){ot&&ot(C)}function pi(){As.stop()}function Bu(){As.start()}let As=new a0;As.setAnimationLoop(Ii),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(C){ot=C,oe.setAnimationLoop(C),C===null?As.stop():As.start()},oe.addEventListener("sessionstart",pi),oe.addEventListener("sessionend",Bu),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,O,E),f=Pe.get(C,y.length),f.init(O),y.push(f),N.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),at.setFromProjectionMatrix(N,li,O.reversedDepth),L=this.localClippingEnabled,$e=le.init(this.clippingPlanes,L),d=Z.get(C,_.length),d.init(),_.push(d),oe.enabled===!0&&oe.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&kl(ne,O,-1/0,v.sortObjects)}kl(C,O,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(se,fe),Re=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Re&&Ee.addToRenderList(d,C),this.info.render.frame++,$e===!0&&le.beginShadows();let q=f.state.shadowsArray;we.render(q,C,O),$e===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=d.opaque,k=d.transmissive;if(f.setupLights(),O.isArrayCamera){let ne=O.cameras;if(k.length>0)for(let me=0,Me=ne.length;me<Me;me++){let ve=ne[me];Vu(Y,k,C,ve)}Re&&Ee.render(C);for(let me=0,Me=ne.length;me<Me;me++){let ve=ne[me];ku(d,C,ve,ve.viewport)}}else k.length>0&&Vu(Y,k,C,O),Re&&Ee.render(C),ku(d,C,O);E!==null&&b===0&&(He.updateMultisampleRenderTarget(E),He.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,O),pe.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(f=y[y.length-1],$e===!0&&le.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function kl(C,O,q,Y){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||at.intersectsSprite(C)){Y&&xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let me=V.update(C),Me=C.material;Me.visible&&d.push(C,me,Me,q,xe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||at.intersectsObject(C))){let me=V.update(C),Me=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xe.copy(C.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),xe.copy(me.boundingSphere.center)),xe.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(Me)){let ve=me.groups;for(let Fe=0,ke=ve.length;Fe<ke;Fe++){let Ue=ve[Fe],Ze=Me[Ue.materialIndex];Ze&&Ze.visible&&d.push(C,me,Ze,q,xe.z,Ue)}}else Me.visible&&d.push(C,me,Me,q,xe.z,null)}}let ne=C.children;for(let me=0,Me=ne.length;me<Me;me++)kl(ne[me],O,q,Y)}function ku(C,O,q,Y){let k=C.opaque,ne=C.transmissive,me=C.transparent;f.setupLightsView(q),$e===!0&&le.setGlobalState(v.clippingPlanes,q),Y&&_e.viewport(R.copy(Y)),k.length>0&&fa(k,O,q),ne.length>0&&fa(ne,O,q),me.length>0&&fa(me,O,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Vu(C,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Kn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Br:wi,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ne=f.state.transmissionRenderTarget[Y.id],me=Y.viewport||R;ne.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),ve=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(B),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Re&&Ee.render(q);let ke=v.toneMapping;v.toneMapping=Gi;let Ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),$e===!0&&le.setGlobalState(v.clippingPlanes,Y),fa(C,q,Y),He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ht=0,Ut=O.length;ht<Ut;ht++){let vt=O[ht],mt=vt.object,Ne=vt.geometry,Ct=vt.material,it=vt.group;if(Ct.side===Mi&&mt.layers.test(Y.layers)){let Dn=Ct.side;Ct.side=rn,Ct.needsUpdate=!0,Hu(mt,q,Y,Ne,Ct,it),Ct.side=Dn,Ct.needsUpdate=!0,Ze=!0}}Ze===!0&&(He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne))}v.setRenderTarget(Me,ve,Fe),v.setClearColor(B,X),Ue!==void 0&&(Y.viewport=Ue),v.toneMapping=ke}function fa(C,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ne=C.length;k<ne;k++){let me=C[k],Me=me.object,ve=me.geometry,Fe=me.group,ke=me.material;ke.allowOverride===!0&&Y!==null&&(ke=Y),Me.layers.test(q.layers)&&Hu(Me,O,q,ve,ke,Fe)}}function Hu(C,O,q,Y,k,ne){C.onBeforeRender(v,O,q,Y,k,ne),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,O,q,Y,C,ne),k.transparent===!0&&k.side===Mi&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,v.renderBufferDirect(q,O,Y,k,C,ne),k.side=Bi,k.needsUpdate=!0,v.renderBufferDirect(q,O,Y,k,C,ne),k.side=Mi):v.renderBufferDirect(q,O,Y,k,C,ne),C.onAfterRender(v,O,q,Y,k,ne)}function da(C,O,q){O.isScene!==!0&&(O=ee);let Y=ye.get(C),k=f.state.lights,ne=f.state.shadowsArray,me=k.state.version,Me=J.getParameters(C,k.state,ne,O,q),ve=J.getProgramCacheKey(Me),Fe=Y.programs;Y.environment=C.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(C.isMeshStandardMaterial?xt:pt).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",j),Fe=new Map,Y.programs=Fe);let ke=Fe.get(ve);if(ke!==void 0){if(Y.currentProgram===ke&&Y.lightsStateVersion===me)return Wu(C,Me),ke}else Me.uniforms=J.getUniforms(C),C.onBeforeCompile(Me,v),ke=J.acquireProgram(Me,ve),Fe.set(ve,ke),Y.uniforms=Me.uniforms;let Ue=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=le.uniform),Wu(C,Me),Y.needsLights=V0(C),Y.lightsStateVersion=me,Y.needsLights&&(Ue.ambientLightColor.value=k.state.ambient,Ue.lightProbe.value=k.state.probe,Ue.directionalLights.value=k.state.directional,Ue.directionalLightShadows.value=k.state.directionalShadow,Ue.spotLights.value=k.state.spot,Ue.spotLightShadows.value=k.state.spotShadow,Ue.rectAreaLights.value=k.state.rectArea,Ue.ltc_1.value=k.state.rectAreaLTC1,Ue.ltc_2.value=k.state.rectAreaLTC2,Ue.pointLights.value=k.state.point,Ue.pointLightShadows.value=k.state.pointShadow,Ue.hemisphereLights.value=k.state.hemi,Ue.directionalShadowMap.value=k.state.directionalShadowMap,Ue.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ue.spotShadowMap.value=k.state.spotShadowMap,Ue.spotLightMatrix.value=k.state.spotLightMatrix,Ue.spotLightMap.value=k.state.spotLightMap,Ue.pointShadowMap.value=k.state.pointShadowMap,Ue.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ke,Y.uniformsList=null,ke}function Gu(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Wr.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Wu(C,O){let q=ye.get(C);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function B0(C,O,q,Y,k){O.isScene!==!0&&(O=ee),He.resetTextureUnits();let ne=O.fog,me=Y.isMeshStandardMaterial?O.environment:null,Me=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Vs,ve=(Y.isMeshStandardMaterial?xt:pt).get(Y.envMap||me),Fe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ke=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ue=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color,Ut=Gi;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=vt!==void 0?vt.length:0,Ne=ye.get(Y),Ct=f.state.lights;if($e===!0&&(L===!0||C!==w)){let gn=C===w&&Y.id===M;le.setState(Y,C,gn)}let it=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ct.state.version||Ne.outputColorSpace!==Me||k.isBatchedMesh&&Ne.batching===!1||!k.isBatchedMesh&&Ne.batching===!0||k.isBatchedMesh&&Ne.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ne.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ne.instancing===!1||!k.isInstancedMesh&&Ne.instancing===!0||k.isSkinnedMesh&&Ne.skinning===!1||!k.isSkinnedMesh&&Ne.skinning===!0||k.isInstancedMesh&&Ne.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ne.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ne.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ne.instancingMorph===!1&&k.morphTexture!==null||Ne.envMap!==ve||Y.fog===!0&&Ne.fog!==ne||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==le.numPlanes||Ne.numIntersection!==le.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ke||Ne.morphTargets!==Ue||Ne.morphNormals!==Ze||Ne.morphColors!==ht||Ne.toneMapping!==Ut||Ne.morphTargetsCount!==mt)&&(it=!0):(it=!0,Ne.__version=Y.version);let Dn=Ne.currentProgram;it===!0&&(Dn=da(Y,O,k));let rr=!1,Un=!1,eo=!1,Rt=Dn.getUniforms(),Yn=Ne.uniforms;if(_e.useProgram(Dn.program)&&(rr=!0,Un=!0,eo=!0),Y.id!==M&&(M=Y.id,Un=!0),rr||w!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Rt.setValue(I,"projectionMatrix",C.projectionMatrix),Rt.setValue(I,"viewMatrix",C.matrixWorldInverse);let bn=Rt.map.cameraPosition;bn!==void 0&&bn.setValue(I,ae.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&Rt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Un=!0,eo=!0)}if(k.isSkinnedMesh){Rt.setOptional(I,k,"bindMatrix"),Rt.setOptional(I,k,"bindMatrixInverse");let gn=k.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Rt.setValue(I,"boneTexture",gn.boneTexture,He))}k.isBatchedMesh&&(Rt.setOptional(I,k,"batchingTexture"),Rt.setValue(I,"batchingTexture",k._matricesTexture,He),Rt.setOptional(I,k,"batchingIdTexture"),Rt.setValue(I,"batchingIdTexture",k._indirectTexture,He),Rt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Rt.setValue(I,"batchingColorTexture",k._colorsTexture,He));let Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&re.update(k,q,Dn),(Un||Ne.receiveShadow!==k.receiveShadow)&&(Ne.receiveShadow=k.receiveShadow,Rt.setValue(I,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Yn.envMap.value=ve,Yn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Yn.envMapIntensity.value=O.environmentIntensity),Un&&(Rt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&k0(Yn,eo),ne&&Y.fog===!0&&Q.refreshFogUniforms(Yn,ne),Q.refreshMaterialUniforms(Yn,Y,G,K,f.state.transmissionRenderTarget[C.id]),Wr.upload(I,Gu(Ne),Yn,He)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Wr.upload(I,Gu(Ne),Yn,He),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(I,"center",k.center),Rt.setValue(I,"modelViewMatrix",k.modelViewMatrix),Rt.setValue(I,"normalMatrix",k.normalMatrix),Rt.setValue(I,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let bn=0,Vl=gn.length;bn<Vl;bn++){let Cs=gn[bn];Xe.update(Cs,Dn),Xe.bind(Cs,Dn)}}return Dn}function k0(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function V0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,O,q){let Y=ye.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ye.get(C.texture).__webglTexture=O,ye.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let q=ye.get(C);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let H0=I.createFramebuffer();this.setRenderTarget=function(C,O=0,q=0){E=C,A=O,b=q;let Y=!0,k=null,ne=!1,me=!1;if(C){let ve=ye.get(C);if(ve.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(ve.__webglFramebuffer===void 0)He.setupRenderTarget(C);else if(ve.__hasExternalTextures)He.rebindTextures(C,ye.get(C.texture).__webglTexture,ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ue=C.depthTexture;if(ve.__boundDepthTexture!==Ue){if(Ue!==null&&ye.has(Ue)&&(C.width!==Ue.image.width||C.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);let ke=ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?k=ke[O][q]:k=ke[O],ne=!0):C.samples>0&&He.useMultisampledRTT(C)===!1?k=ye.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[q]:k=ke,R.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else R.copy(he).multiplyScalar(G).floor(),D.copy(Ve).multiplyScalar(G).floor(),U=rt;if(q!==0&&(k=H0),_e.bindFramebuffer(I.FRAMEBUFFER,k)&&Y&&_e.drawBuffers(C,k),_e.viewport(R),_e.scissor(D),_e.setScissorTest(U),ne){let ve=ye.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,q)}else if(me){let ve=O;for(let Fe=0;Fe<C.textures.length;Fe++){let ke=ye.get(C.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,q,ve)}}else if(C!==null&&q!==0){let ve=ye.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(C,O,q,Y,k,ne,me,Me=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve){_e.bindFramebuffer(I.FRAMEBUFFER,ve);try{let Fe=C.textures[Me],ke=Fe.format,Ue=Fe.type;if(!Te.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-Y&&q>=0&&q<=C.height-k&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(O,q,Y,k,Ae.convert(ke),Ae.convert(Ue),ne))}finally{let Fe=E!==null?ye.get(E).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(C,O,q,Y,k,ne,me,Me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve)if(O>=0&&O<=C.width-Y&&q>=0&&q<=C.height-k){_e.bindFramebuffer(I.FRAMEBUFFER,ve);let Fe=C.textures[Me],ke=Fe.format,Ue=Fe.type;if(!Te.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(O,q,Y,k,Ae.convert(ke),Ae.convert(Ue),0);let ht=E!==null?ye.get(E).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,ht);let Ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ud(I,Ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ze),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Ze),I.deleteSync(Ut),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,q=0){let Y=Math.pow(2,-q),k=Math.floor(C.image.width*Y),ne=Math.floor(C.image.height*Y),me=O!==null?O.x:0,Me=O!==null?O.y:0;He.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,me,Me,k,ne),_e.unbindTexture()};let G0=I.createFramebuffer(),W0=I.createFramebuffer();this.copyTextureToTexture=function(C,O,q=null,Y=null,k=0,ne=null){ne===null&&(k!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=k,k=0):ne=0);let me,Me,ve,Fe,ke,Ue,Ze,ht,Ut,vt=C.isCompressedTexture?C.mipmaps[ne]:C.image;if(q!==null)me=q.max.x-q.min.x,Me=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,ke=q.min.y,Ue=q.isBox3?q.min.z:0;else{let Zn=Math.pow(2,-k);me=Math.floor(vt.width*Zn),Me=Math.floor(vt.height*Zn),C.isDataArrayTexture?ve=vt.depth:C.isData3DTexture?ve=Math.floor(vt.depth*Zn):ve=1,Fe=0,ke=0,Ue=0}Y!==null?(Ze=Y.x,ht=Y.y,Ut=Y.z):(Ze=0,ht=0,Ut=0);let mt=Ae.convert(O.format),Ne=Ae.convert(O.type),Ct;O.isData3DTexture?(He.setTexture3D(O,0),Ct=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(He.setTexture2DArray(O,0),Ct=I.TEXTURE_2D_ARRAY):(He.setTexture2D(O,0),Ct=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let it=I.getParameter(I.UNPACK_ROW_LENGTH),Dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),rr=I.getParameter(I.UNPACK_SKIP_PIXELS),Un=I.getParameter(I.UNPACK_SKIP_ROWS),eo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue);let Rt=C.isDataArrayTexture||C.isData3DTexture,Yn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let Zn=ye.get(C),gn=ye.get(O),bn=ye.get(Zn.__renderTarget),Vl=ye.get(gn.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,bn.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vl.__webglFramebuffer);for(let Cs=0;Cs<ve;Cs++)Rt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(C).__webglTexture,k,Ue+Cs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(O).__webglTexture,ne,Ut+Cs)),I.blitFramebuffer(Fe,ke,me,Me,Ze,ht,me,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||ye.has(C)){let Zn=ye.get(C),gn=ye.get(O);_e.bindFramebuffer(I.READ_FRAMEBUFFER,G0),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,W0);for(let bn=0;bn<ve;bn++)Rt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Zn.__webglTexture,k,Ue+bn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Zn.__webglTexture,k),Yn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,ne,Ut+bn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,ne),k!==0?I.blitFramebuffer(Fe,ke,me,Me,Ze,ht,me,Me,I.COLOR_BUFFER_BIT,I.NEAREST):Yn?I.copyTexSubImage3D(Ct,ne,Ze,ht,Ut+bn,Fe,ke,me,Me):I.copyTexSubImage2D(Ct,ne,Ze,ht,Fe,ke,me,Me);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Yn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ct,ne,Ze,ht,Ut,me,Me,ve,mt,Ne,vt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,ne,Ze,ht,Ut,me,Me,ve,mt,vt.data):I.texSubImage3D(Ct,ne,Ze,ht,Ut,me,Me,ve,mt,Ne,vt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,Ze,ht,me,Me,mt,Ne,vt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,Ze,ht,vt.width,vt.height,mt,vt.data):I.texSubImage2D(I.TEXTURE_2D,ne,Ze,ht,me,Me,mt,Ne,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,it),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,rr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,eo),ne===0&&O.generateMipmaps&&I.generateMipmap(Ct),_e.unbindTexture()},this.initRenderTarget=function(C){ye.get(C).__webglFramebuffer===void 0&&He.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?He.setTextureCube(C,0):C.isData3DTexture?He.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?He.setTexture2DArray(C,0):He.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,_e.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};function Qn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var Bt=1,on=2,ie=3,m0=4,ce=5,Au=6,Ie=7,Mt=8,qr=9,f0=new _s,h2=new zr(.5,10,7),u2=new Wo(.55,0),d0=new qs(.5,.5,1,12),f2=new Gn,d2=new vs(.38,.12,7,20),p2=new z(0,1,0),qi=new z,p0=new Ge,Tu=new hi,m2=new $n,g2=new z,x2=new z,Eu=new Tt,tt=class{constructor(){$(this,"positions",[]);$(this,"normals",[]);$(this,"color",[]);$(this,"indices",[]);$(this,"uvs",[]);$(this,"root",new Tt)}frame(e,t,n,r,s){let o=this.root;this.root=o.clone().multiply(new Tt().makeRotationY(r).setPosition(e,t,n)),s(),this.root=o}shape(e,t,n,r,s,o,a,l,c=0,h=0,u=0,m=0,x){Number.isNaN(h)||Tu.setFromEuler(m2.set(h,u,m,"YXZ")),Eu.compose(g2.set(t,n,r),Tu,x2.set(s,o,a)).premultiply(this.root),p0.getNormalMatrix(Eu);let{position:p,normal:g,uv:d}=e.attributes,f=this.positions.length/3,_=(l>>16)/255,y=(l>>8&255)/255,v=(l&255)/255;for(let S=0;S<p.count;S++)qi.fromBufferAttribute(p,S).applyMatrix4(Eu),this.positions.push(qi.x,qi.y,qi.z),qi.fromBufferAttribute(g,S).applyNormalMatrix(p0),this.normals.push(qi.x,qi.y,qi.z),this.color.push(_,y,v,c),x?this.uvs.push(x[0]+d.getX(S)*x[2],x[1]+d.getY(S)*x[3]):this.uvs.push(0,0);if(e.index)for(let S=0;S<e.index.count;S++)this.indices.push(e.index.getX(S)+f);else for(let S=0;S<p.count;S++)this.indices.push(S+f)}b(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(f0,e,t,n,r,s,o,a,l,c,h,u)}s(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(h2,e,t,n,r,s,o,a,l,c,h,u)}r(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(u2,e,t,n,r,s,o,a,l,c,h,u)}c(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(d0,e,t,n,r,s,o,a,l,c,h,u)}ring(e,t,n,r,s,o,a,l=0,c=0,h=0,u=0){this.shape(d2,e,t,n,r,s,o,a,l,c,h,u)}label(e,t,n,r,s,o,a=0,l=0){this.shape(f2,e,t,n,r,s,1,16777215,Au,l,a,0,o)}line(e,t,n,r,s=0,o=!1){let a=qi.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=a.length();Tu.setFromUnitVectors(p2,a.normalize()),this.shape(o?f0:d0,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,l,n,r,s,NaN)}panel(e,t,n,r,s,o,a=0){let l=[e,t,n,r].map(u=>new z(...u).applyMatrix4(this.root)),c=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0])).normalize();c.dot(new z(...s).transformDirection(this.root))<0&&(c.negate(),l.reverse());let h=this.positions.length/3;for(let u of l)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((o>>16)/255,(o>>8&255)/255,(o&255)/255,a),this.uvs.push(0,0);this.indices.push(h,h+1,h+2,h,h+2,h+3)}mesh(e){let t=new It;return t.setAttribute("position",new Je(this.positions,3)),t.setAttribute("normal",new Je(this.normals,3)),t.setAttribute("coat",new Je(this.color,4)),t.setAttribute("uv",new Je(this.uvs,2)),t.setIndex(this.indices),new Gt(t,e)}};function g0(i=512){let e=sn(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let o=Float32Array.from({length:s*s},()=>e()-.5);for(let a=0;a<i*i;a++){let l=a%i*s/i,c=Math.floor(a/i)*s/i,h=Math.floor(l),u=Math.floor(c),m=l-h,x=c-u,p=(h+1)%s,g=(u+1)%s;n[a]+=((o[h+u*s]*(1-m)+o[p+u*s]*m)*(1-x)+(o[h+g*s]*(1-m)+o[p+g*s]*m)*x)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new ko(t,i,i);return r.wrapS=r.wrapT=Ir,r.generateMipmaps=!0,r.minFilter=Si,r.magFilter=Vn,r.needsUpdate=!0,r}function _2(){let i=Qn(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of _i)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of _i)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new Cn(i.canvas);return e.flipY=!1,e}function y2(){let i=Qn(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,o){let a=i.createRadialGradient(n,r,0,n,r,s);a.addColorStop(0,o),a.addColorStop(.43,o+"95"),a.addColorStop(1,o+"00"),i.fillStyle=a,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])e(n,6.62,4.56,"#83c5b1"),e(n,15.37,4.21,"#bd813e");for(let n of[-16.52,-12.11])e(n,10.7,4.7,"#dc9e61"),e(n,20.21,4.72,"#6f9ebc"),e(n,24.24,4.1,"#657e92");e(-14.3,7.91,2.4,"#4bacc0"),e(-14.3,7.65,1.21,"#f79841"),e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new Cn(i.canvas);return t.flipY=!1,t}var v2=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],b2=`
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
}`,M2=`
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
    ${v2.map(([i,e,t,n,r,s,o,a])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${o})${a?"*flick":""},n,v,shine);`).join(`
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
}`;function x0(i,e,t){return new Lt({vertexShader:b2,fragmentShader:M2,uniforms:{noiseMap:{value:e},ao:{value:_2()},spill:{value:y2()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new z}}})}function _0(i){let e=new Lt({side:rn,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Gt(new zr(104,32,18),e);return t.renderOrder=-1,t}var S2={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function y0(i,e=!1){let t=i.getContext("2d"),n=sn(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(a,l,c){t.save(),t.translate(1,l),t.scale(c,1),t.fillStyle="#eae8d9";for(let h of a)t.fill(new Path2D(S2[h]),"evenodd"),t.translate(h==="E"?66:h==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let a=0;a<(e?6500:35e3);a++){let l=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let h=n()**7+.15;if(t.fillRect(l,c,h,h*n()*2),a%97===0){t.fillRect(l,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(l+n()*11,c+n()*2,.9,.56)}}for(let a=0;a<26;a++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let l=n()*510,c=n()*247;t.beginPath(),t.moveTo(l,c);for(let h=0;h<6;h++)l+=n()*3-2.5,c+=n()*3,t.lineTo(l,c);t.stroke()}let s=Qn(160,160),o=s.createImageData(160,160);for(let a=0;a<o.data.length;a+=4){let l=n()*255;o.data[a]=o.data[a+1]=o.data[a+2]=l,o.data[a+3]=255}s.putImageData(o,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var Yr=2369332,yl=4674141,w2=7565927,v0=3161666,vl=1119771,T2=new z(0,1,0),Ai=i=>{let e=Vt(i,0,1);return e*e*(3-2*e)},bl=class{constructor(e,t){$(this,"root",new Ft);$(this,"bent");$(this,"open");$(this,"sleeve");$(this,"anchor",new z);$(this,"axis",new z);$(this,"side");this.side=t;let n=s=>{let o=new tt;o.s(0,0,-.023,.139,.098,.144,Yr,Ie),o.s(0,.029,-.026,.13,.072,.121,yl,Ie),o.b(0,.061,-.023,.062,.008,.05,Yr,Ie,.04),o.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let a=0;a<4;a++){let l=(a-1.5)*.031*t,c=[.88,1,.96,.81][a];if(o.s(l,.04,-.076,.036,.057,.061,vl,Ie),o.s(l,.054,-.071,.029,.032,.043,5200225,0,-.24),s)o.s(l,.009,-.091,.036,.091*c,.051,Yr,Ie,-.13),o.s(l,-.035,-.074,.035,.038,.067,yl,Ie,.45),o.b(l,.025,-.115,.026,.007,.005,w2,Ie);else{let h=.092*c;o.s(l,.031,-.052-h*.62,.034,.042,h,yl,Ie,-.12),o.s(l,.002,-.061-h,.032,.059,.037,Yr,Ie,.48),o.s(l,.043,-.059-h*.79,.029,.017,.024,vl,Ie)}}return o.s(-.057*t,-.017,-.038,.052,.069,.094,yl,Ie,.34,.19*t),o.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,Yr,Ie,.22,(s?-.81:.34)*t),o.c(0,0,.027,.126,.057,.126,vl,Ie,Math.PI/2),o.c(0,0,.01,.13,.012,.13,5792102,Ie,Math.PI/2),o.b(0,.062,.029,.079,.012,.035,2436144,Ie),o.b(.013*t,.071,.029,.029,.006,.014,15302976,ce),o.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new tt;r.c(0,.5,0,.158,1,.158,v0,Ie);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,v0,Ie,.12*t);r.c(0,.899,0,.151,.155,.151,vl,Ie),r.c(0,.856,0,.154,.03,.154,8409913,Ie),r.c(0,.99,0,.128,.05,.128,Yr,Ie),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,o,a){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,o,a,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(T2,this.axis.normalize())}},Ml=class{constructor(e,t){$(this,"arms");this.arms=[new bl(t,-1),new bl(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=Ai(r/.14)*(1-Ai((r-.8)/.2));for(let o of this.arms){let a=(e.climb.ride.up?1:-1)*r*6*Math.PI+o.side*Math.PI/2;o.pose(o.side*.215*n,-.44+(.425+.152*Math.sin(a))*s,-.37-(.14+.07*Math.cos(a))*s,!1,1.18-.25*Math.cos(a),o.side*.23,o.side*.07)}return s}for(let[s,o]of this.arms.entries()){let a=Vt((r-.077*s)/.923,0,1),l=Ai(a/.33),c=Ai((a-.35)/.65);o.pose(o.side*(.25-.066*l+.06*c)*n,-.412+.29*l-.286*c,-.298-.285*l+.35*c,!1,.24-.52*c,o.side*.16,o.side*.15)}return Ai(r/.21)*(1-Ai((r-.72)/.28))}if(e.swing>0){let r=yo-e.swing,s=Ai((r-.016)/(vo-.016)),o=Ai((r-vo-.017)/.284),a=s-o,l=Math.sin(Math.PI*a);return this.arms[0].pose((-.295+.268*a-.037*l)*n,-.366+.314*a+.11*l,-.223-.398*a+.025*l,!0,.14+.18*a,-.33+.09*a,-.52+.45*a),Ai(r/.105)*(1-Ai((r-.241)/.253))}return 0}};var Zr=Math.PI,Cu=11183243,Sl=7413526,Ru=2169114,wl=1250331;function E2(){let i=Qn(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Gt(new Gn(1.58,1.31),new Gs({map:new Cn(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-Zr/2,t}function A2(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new It,n=[],r=[],s=sn(i*742);for(let o=0;o<e.length;o++){let[a,l,c]=e[o];for(let h=0;h<20;h++){let u=h*Zr/10,m=o*20+h,x=o*20+(h+1)%20;n.push(Math.sin(u)*(l+s()*.022),a-s()*(o===0?.186:.033),Math.cos(u)*(c+s()*.021)+(a-1)*.12),o>0&&r.push(m-20,x-20,x,x,m,m-20)}}return t.setAttribute("position",new Je(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function C2(i,e){let t=new Ft,n=new Ft,r=new Ft;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],o=[6182216,6308416,3888475][e],a=[3750979,4472635,3749175][e],l=new tt,c=u=>{u.add(l.mesh(i)),l=new tt},h=sn(e*465+952);l.shape(A2(e),0,0,0,1,1,1,o,Ie),l.c(0,1.45,.119,.137,.21,.16,s,Mt,.43),l.r(0,1.259,.203,.207,.334,.068,3550761,Ie,.17);for(let u of[-1,1]){l.r(.111*u,1.294,.198,.09,.287,.083,8746858,Ie,.18,0,-u*.44),l.b(.157*u,1.173,.137,.121,.13,.047,o,Ie,.17,.58*u,.14*u),l.b(.157*u,1.221,.153,.135,.04,.042,7563099,Ie,.17,.58*u,.14*u);for(let m=0;m<5;m++)l.r(u*(.09+h()*.12),.833+h()*.36,.12,.072,h()*.16,.052,5058857,Ie,.16,.6*u,h());l.s(.19*u,1.35,.084,.204,.124,.216,o,Ie)}for(let u=0;u<19;u++)l.r((h()-.5)*.2,1.33-h()*.26,.224,.01+h()*.024,.03+h()*.104,.019,h()>.35?5250074:Sl,Ie,.21,.14,h()-.5);l.b(0,1,.167,.031,.379,.013,3550500,Ie,.11);for(let u=0;u<5;u++)l.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,Cu);if(e===2)for(let u of[-1,1])l.b(.141*u,1.26,.194,.052,.261,.02,13865273,Ie,.18,.38*u,-.06*u);c(n),l.s(0,.15,.029,.241,.288,.258,s,Mt,.12),l.r(0,.069,.069,.202,.141,.195,8416857,Mt),l.r(0,.011,.112,.143,.093,.135,5974821,Mt,.45),l.s(0,.051,.152,.153,.105,.058,Ru,Ie),l.r(0,-.004,.138,.149,.065,.091,s,Mt,.07);for(let u=-3;u<=3;u++)l.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+h()*.016,.012,Cu,Mt,.14,0,h()*.26),u!==1&&l.b(u*.014,.023,.179-.001*u*u,.012,.008+h()*.015,.011,Cu,Mt,.24,0,-h()*.31);l.r(0,.133,.16,.047,.09,.063,s,Mt,-.29),l.r(0,.104,.183,.042,.025,.022,Ru,Mt);for(let u of[-1,1]){l.r(.114*u,.13,.022,.044,.084,.047,s,Mt),l.r(.073*u,.112,.121,.073,.06,.079,s,Mt,-.11,0,u*.36),l.s(.052*u,.158,.143,.092,.07,.046,2958369,Ie,0,.23*u,.1*u),l.s(.05*u,.159,.166,.041,.028,.019,16742676,ce,0,.17*u,.18*u),l.s(.05*u,.159,.176,.016,.016,.008,16777133,ce),l.r(.055*u,.19,.137,.118,.049,.067,s,Mt,.27,.31*u,.3*u),l.r(.085*u,.058,.111,.042,.106,.051,7419690,Mt,.4,0,-.21*u);for(let m=0;m<5;m++)l.r(u*(.035+h()*.043),h()*.065,.163,.012,.047,.022,Sl,Mt,.16,0,.13)}if(l.r(-.053,.238,.123,.051,.06,.028,6760224,Mt,.6),e!==1){l.s(0,.219,-.024,.253,.182,.235,3223080,Ie,-.14);for(let u=0;u<23;u++)l.r(h()*.158-.079,.284+h()*.023,.032+h()*.03,.035,h()*.078+.018,.067,Ru,Ie,-h(),h(),h())}else l.r(.044,.243,.09,.13,.086,.091,Sl,Mt);c(r);for(let u of[-1,1]){let m=new Ft,x=new Ft;n.add(m),m.position.set(.245*u,1.305,.041),m.add(x),x.position.set(.029*u,-.321,0),l.s(.006*u,-.093,0,.18,.356,.199,o,Ie),l.c(.021*u,-.209,0,.154,.199,.15,o,Ie,0,0,u*.064);for(let d=0;d<7;d++)l.r(.02*u+.05*Math.sin(d),-.31+h()*.036,.047*Math.cos(d),.07,h()*.117,.071,o,Ie,.13);l.r(.026*u,-.31,0,.125,.102,.112,s,Mt),c(m),l.s(0,-.112,0,.115,.28,.116,s,Mt),l.c(0,-.24,0,.077,.147,.086,s,Mt),l.r(u*.019,-.143,.029,.063,.135,.042,Sl,Mt,.19),l.s(0,-.334,0,.104,.143,.069,s,Mt);for(let d=0;d<4;d++){let f=(d-1.5)*.025;l.c(f*1.2,-.41,.01,.021,.084,.023,s,Mt,-.2,0,f*4),l.c(f*1.37,-.454+h()*.024,.038,.02,.054,.022,8672072,Mt,-.89)}l.s(-u*.055,-.347,.028,.037,.099,.044,s,Mt,-.52,0,-.54*u),c(x);let p=new Ft,g=new Ft;t.add(p),p.position.set(u*.126,.852,0),p.add(g),g.position.set(0,-.42,0),l.s(0,-.159,0,.22,.556,.249,a,Ie),l.c(0,-.335,0,.176,.195,.19,a,Ie),l.r(0,-.383,.052,.16,.137,.111,e===1?6570292:a,Ie),c(p),l.c(0,-.175,0,.15,.374,.159,a,Ie),l.s(0,-.118,-.021,.17,.308,.188,a,Ie),l.b(0,-.36,.046,.177,.126,.295,2433314,Ie),l.s(0,-.357,.147,.175,.117,.19,2433314,Ie),l.b(0,-.415,.063,.18,.034,.34,wl,Ie),c(g)}return t}var Tl=class{constructor(e,t){$(this,"world");$(this,"models");$(this,"shade",E2());$(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>C2(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new Ft,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,o]=r.children,[a,l,c]=s.children,[h,,u,m]=a.children,x=Math.min(1,n.dead*2.1),p=n.walk,g=n.pain/.15,d=Math.sin(n.wind/.34*Zr),f=zt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;o.visible=!n.climb&&n.grounded,r.position.set(n.x,f,n.z),r.rotation.y=n.yaw,o.position.y=.024,o.scale.y=1+x,s.scale.set(n.scale,Sa(n),n.scale),s.position.y=(.025*Math.sin(2*p)+.012*Math.sin(4*t+n.id))*(1-x)+x*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-x*1.61+_*.29-y*.165,a.rotation.set(.105+d*.27-g*.32+.041*Math.sin(p),.15*Math.cos(p),.064*Math.cos(p)+.026),h.rotation.set(-.123+g*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(p+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,S]of[l,c].entries()){let A=p+v*Zr,b=v===0?u:m;S.rotation.x=-Math.sin(A)*.535-.055-_*(v?.33:1.07),S.children[0].rotation.x=Math.max(0,Math.cos(A))*.71+.08,b.rotation.set(-.58-.51*v+.35*Math.sin(A)-d*.6+g*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(A))*(v*2-1)),b.children[0].rotation.x=-.45+.23*Math.sin(A+1)}}}},El=class{constructor(e){$(this,"camera",new Ht(58,1,.01,4));$(this,"stage",new Ws);$(this,"rig",new Ft);$(this,"hands");$(this,"cell");$(this,"flash");$(this,"mat");this.mat=new Lt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new Ml(this.stage,this.mat);let t=new tt,n=1777962,r=4278868,s=9016732,o=13075789,a=16752424,l=6813695,c=(h,u,m,x,p=0,g=0,d=0)=>t.c(g,d,h,u,m,u,x,p,Zr/2);c(-.16,.129,.67,n),c(-.34,.109,.31,l,ce);for(let h=0;h<10;h++)c(-.45+h*.022,.134,.013,h%3===0?o:r);for(let h of[-1,1]){t.b(.062*h,.016,-.405,.018,.04,.341,s),t.b(.078*h,-.005,-.456,.013,.018,.205,l,ce),t.b(.07*h,.029,-.501,.014,.032,.068,o),t.b(.069*h,-.021,-.029,.024,.128,.285,r),t.b(.082*h,-.004,-.035,.006,.027,.257,o),t.b(.054*h,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*h,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,wl);for(let h=0;h<11;h++)t.b(0,.086,.154-h*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,o),t.b(0,.146,-.044,.004,.004,.004,16731164,ce);for(let h=0;h<5;h++)t.b(-.054,.086,.023+h*.021,.011,.005,.012,l,ce);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,wl);for(let h=0;h<4;h++)t.b(-.031+h*.02,.022,.204,.013,.022,.004,h===3?a:l,ce);for(let h of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,h,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let h of[-1,1]){let u=.061*h,m=h<0?-.197:.112;t.s(u,-.116,m,.154,.166,.207,2631466,Ie,-.32);for(let x=0;x<4;x++)t.s(u*1.26,-.064,m-.075+x*.041,.054,.117,.044,3355191,Ie,.16,0,-.26),t.b(u*1.58,-.056,m-.068+x*.041,.021,.047,.03,2434342,Ie,.09,0,.21);t.s(u*1.31,-.048,m+.041,.069,.111,.063,2369067,Ie,-.84),t.line([u,-.144,m+.032],[u*3.5,-.37,m+.316],.19,3291968,Ie),t.line([u*1.39,-.176,m+.073],[u*1.68,-.205,m+.107],.182,1514015,Ie)}this.rig.add(t.mesh(this.mat)),t=new tt,c(.009,.075,.251,n,0,-.102,.024);for(let h=0;h<7;h++)c(-.086+h*.029,.078,.016,o,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,l,ce,-.102,.024),c(.157,.036,.014,wl,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new tt;for(let h=0;h<7;h++)t.r(0,0,-.62,.053,.073,.28,h%2===0?12845055:3592191,ce,Math.sin(h*2)*.41,Math.cos(h*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,o=r.moving*(1-.84*s),a=Math.sin(r.reload/So*Zr);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let l=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(l*.109+c*(1-s)+Math.sin(r.bob)*o*.014-a*.07,-l*.49-.146-(1-s)*(n<1?.171:.084)+.007*o*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+a*.024+r.kick*.015,-.51+r.kick*.052-.018*a),this.rig.rotation.set(-l*.26+(1-s)*.066+r.kick*.09+a*.53,(1-s)*.154+a*.54,(1-s)*(-.054+o*.045*Math.sin(r.bob))-a*.54,"YXZ"),this.cell.position.set(-.062*a,0,.21*a),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var Jr=Math.PI,ei=4739418,qt=1317667,R2=14000963,ws=16757818,M0=16379592,b0=1722706,P2=8912877,S0=12074532,Pu=.15;function w0(i,e){for(let s of fo){let o=new tt,a=s.side;for(let l of Ls.filter(c=>c.tower===s)){let{high:c,low:h,hole:u,plane:m,dir:x}=l,p=c.h+Pu,g=h.h+Pu;for(let b of lr.get(c)){let{x:E,z:M,w,d:R}=b;o.b(E,p-.092,M,w,.127,R,2304304);let D=Math.ceil(R/.145);for(let U=0;U<D;U++)o.b(E,p-.016,M+(U+.5-D/2)*R/D,w,.032,.039,ei)}let{x:d,z:f,w:_,d:y}=c,v=a*(Qt+.035);o.b(v,p-.077,f,.1,.17,y,qt),o.b(v,p+.988,f,.076,.071,y,ei),o.b(v,p+.394,f,.047,.044,y,3554370);for(let b=-12;b<=12;b++){let E=b%6===0;o.b(v,p+.48,f+b*.239,E?.065:.033,.984,E?.062:.033,E?ei:3554370),E&&o.b(v,p+.084,f+b*.239,.094,.16,.084,qt)}for(let b of[-1,1]){let E=f+b*(y/2-.042);o.b(d,p-.089,E,_,.19,.093,qt),o.b(d,p+.987,E,_,.066,.071,ei),o.b(d,p+.396,E,_,.04,.04,3554370);for(let M=1;M<11;M++)o.b(a*(Qt+M*.236),p+.477,E,.042,1,.047,3554370);o.line([v,p-.138,E],[a*10.31,p-.958,E],.079,3554370,0,!0),o.b(a*10.26,p-.9,E,.129,.33,.18,qt)}let S=p-g;for(let b of[-1,1]){let E=l.x+b*.465;o.b(E,g+S*.5+.404,m,.061,S+.808,.09,ei),o.b(E,g+S*.5,m-x*.051,.049,S,.012,6844537);for(let w of[g+.13,p-.123,p+.765])o.b(E,w,m,.096,.11,.127,qt);o.b(E,p+.62,m,.071,.22,.097,9929315);let M=u.x+b*u.w*.5;o.b(M,p-.066,u.z,.054,.152,u.d,3554370),o.b(M,p+.861,u.z,.056,.059,u.d,6844537),o.b(M,p+.431,u.z,.042,.037,u.d,3554370);for(let w of[-1,1])o.b(M,p+.435,u.z+w*(u.d-.05)/2,.062,.872,.057,ei);o.line([E,p+.78,m],[M,p+.858,m],.053,ei,0,!0),o.b(M,p+.705,u.z-x*(u.d-.05)/2,.065,.122,.063,9929315)}let A=Math.round(S/.3);for(let b=1;b<=A;b++){let E=g+b*S/A;o.b(l.x,E,m,.914,.054,.073,6844537),o.b(l.x,E+.029,m,.754,.009,.07,10656905)}o.b(l.x,p-.062,u.z-x*u.d/2,u.w,.135,.055,9929315)}i.add(o.mesh(e))}}function T0(i,e,t,n,r){let s=De+Pu,o=s+2.8,a=ws,l=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,Bt),i.b(0,(o+t)/2,-4.08,14,t-o,8.16,r,Bt);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,Bt),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,Bt),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,qt),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,a,ce),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,ie),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,qt);for(let h=-4;h<=4;h++)i.b(c*2.64,s+1.5+h*.16,-.23,1.38,.11,.055,ei,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,ie),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,ie),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,ie),i.b(0,s+2.6,.108,2.62,.41,.207,qt),i.label(0,s+2.61,.226,2.39,.338,e.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,qt),i.label(0,s+2.48,-.21,1.06,.279,e.exit,Jr);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,qt);for(let u=0;u<5;u++){let m=-1.41-.775*u;i.b(c*3.48,s+1.18,m,.75,2.28,.737,u===1?3428948:5138021);for(let x of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+x,m,.036,.036,.43,qt);i.b(c*3.07,s+1.16,m+.25,.065,.25,.061,R2),i.b(c*3.088,s+1.646,m,.028,.1,.217,13354670)}let h=c===1?-4.1:-1.44;i.b(0,s+2.66,h,2.41,.096,.35,qt);for(let u of[-1,1])i.b(0,s+2.6,h+u*.083,2.21,.05,.046,M0,ce)}i.b(0,s+.5,-4.998,4.55,1,.99,l,ie),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,ie),i.b(0,s+1.93,-5.452,3.15,1.11,.11,qt),i.label(0,s+2.08,-5.389,2.71,.56,e.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,ei),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,qt),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,l);for(let h=-2;h<=2;h++)i.b(1.45*c+h*.11,s+1.31,-4.54,.061,h%2?.11:.19,.035,a,ce)}i.b(0,s+1.059,-4.76,.721,.034,.51,qt)}function E0(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,b0),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*Jr/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,ws,ce),i.b(t*1.194,.99,-.52,.079,.414,4.13,b0);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,qt)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*Jr/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?S0:ws,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,ws,ce),i.b(.63*t,2.42,1.02,.177,.062,.063,M0,ce)}i.b(0,2.345,.883,2.04,.08,.468,qt),i.b(0,2.462,.95,1.42,.138,.16,ws,ce),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,ei);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,qt),i.label(0,2.275,-2.88,1.279,.222,e.power,Jr);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,ei);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,P2,ce)}}function A0(i,e,t){let n=new tt;n.ring(0,.126,0,.303,.303,.47,ws,ce),n.b(0,-.123,0,.056,.311,.039,ws,ce);for(let o of[-.234,-.146])n.b(.047,o,0,.103,.044,.038,ws,ce);n.b(-.139,-.088,0,.161,.223,.043,S0,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,fr.z),i.add(r),n=new tt,n.b(0,0,0,1.428,.981,.061,ei);for(let o=-5;o<=5;o++)n.b(0,.083*o,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,qt),n.label(0,.04,-.11,.684,.309,t.live,Jr),n.b(0,-.179,-.112,.612,.033,.036,16737070,ce);let s=n.mesh(e);return s.position.set(En.x,1.668,En.z-.172),i.add(s),o=>{r.visible=o.task==="search",r.position.y=5.725+.062*Math.sin(o.time*2.83),r.rotation.y=Jr*.5+.7*Math.sin(o.time*1.83);let a=o.task==="open"?Math.max(0,Math.min(1,(o.notice-2.76)/.64)):1;s.scale.y=a,s.position.y=1.668+.49*(1-a),s.visible=a>.005}}var Yi=Math.PI,tn=2106666,I2=8489614,L2=1185563;function Kr(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:I2,o=t?ie:0,a=[0,0,1],l=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let h=1;h<c.length;h++){let[u,m,x]=c[h-1],[p,g,d]=c[h];i.panel([-.79,m,u],[.79,m,u],[.79,g,p],[-.79,g,p],l,e,o);for(let f of[-1,1]){let _=[f,.5,0];i.panel([.79*f,m,u],[f*x,m-.079,u],[f*d,g-.079,p],[.79*f,g,p],_,e,o),i.panel([f*x,m-.079,u],[f*x,.642,u],[f*d,.642,p],[f*d,g-.079,p],_,e,o),i.panel([f*x,.642,u],[f*x*.955,.305,u],[f*d*.955,.305,p],[f*d,.642,p],_,e,o),i.line([f*x,.648,u],[f*d,.648,p],.024,tn,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,tn),i.b(0,.547,-2.231,1.803,.494,.081,e,o),i.b(0,.507,2.234,1.696,.34,.084,e,o),i.b(0,.333,0,1.99,.116,2.071,e,o),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,on),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,on),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],l,e,o);for(let h of[-1,1]){let u=[h,0,0];i.panel([h*.946,.981,-1.552],[h*.938,.925,1.209],[h*.782,1.498,.411],[h*.787,1.512,-.807],u,r,on),i.panel([h*.964,.951,-1.578],[h*.967,.937,-1.236],[h*.796,1.515,-.634],[h*.785,1.517,-.811],u,e,o),i.line([h*.954,.918,1.232],[h*.78,1.498,.41],.068,e,0,!0),i.line([h*.958,.949,-1.57],[h*.786,1.51,-.796],.079,e,0,!0),i.line([h*.787,1.505,-.814],[h*.782,1.498,.401],.047,e,0,!0),i.line([h*.956,.945,-.345],[h*.789,1.507,-.255],.093,tn,0,!0),i.line([h*.955,.986,-1.53],[h*.955,.915,1.23],.035,s,0,!0),i.line([h*.969,.929,1.24],[h*.969,.78,2.07],.021,tn,0,!0),i.line([h*.56,.958,1.16],[h*.72,.852,1.958],.016,s,0,!0),i.line([h*.177,1.003,1.143],[h*.74,.964,1.123],.024,tn,0,!0),i.b(1.024*h,.993,.88,.188,.062,.115,tn),i.b(1.13*h,1.042,.903,.166,.115,.165,e,0,0,h*.14),i.b(1.13*h,1.046,.833,.154,.092,.032,s,on,0,h*.14);for(let m of[-.962,-.32,.935])i.line([1.025*h,.869,m],[1.024*h,.673,m],.016,tn,0,!0),i.line([1.024*h,.673,m],[.984*h,.364,m+.031],.014,tn,0,!0);for(let m of[-.765,-.15])i.b(1.028*h,.797,m,.035,.044,.191,s);for(let m of[-1.471,1.388]){i.c(1.016*h,.4,m,.858,.044,.858,790547,0,0,0,Yi/2);let x=p=>[1.046*h,.394+Math.sin(p)*.437,m+Math.cos(p)*.437];for(let p=0;p<10;p++)i.line(x(p*Yi/10),x((p+1)*Yi/10),.044,e,0,!0);i.c(.982*h,.377,m,.753,.201,.753,L2,0,0,0,Yi/2),i.c(1.088*h,.377,m,.47,.024,.47,tn,0,0,0,Yi/2),i.ring(1.104*h,.377,m,.491,.491,.178,s,0,0,Yi/2),i.c(1.127*h,.377,m,.146,.047,.146,s,0,0,0,Yi/2);for(let p=0;p<7;p++){let g=2*Yi*p/7;i.b(1.116*h,.377+.125*Math.sin(g),m+.125*Math.cos(g),.034,.042,.164,s,0,-g)}}i.b(h*.696,.675,2.193,.539,.197,.128,tn,0,0,h*.256),i.b(h*.693,.679,2.21,.525,.154,.131,t?tn:11059146,on,0,h*.256),i.b(h*.912,.68,2.145,.066,.135,.151,t?tn:12608293,0,0,h*.256),i.b(h*.731,.789,-2.222,.434,.18,.11,tn,0,0,-h*.124),i.b(h*.731,.797,-2.237,.391,.14,.127,t?tn:9381659,t?0:ce,0,-h*.124),i.b(h*.714,.818,-2.304,.242,.031,.021,t?tn:14834233,0,0,-h*.124)}i.b(0,.601,2.253,.862,.327,.091,tn);for(let h=0;h<5;h++)i.b(0,.518+h*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,o),i.b(0,.413,-2.268,1.884,.171,.146,e,o),i.b(0,.29,2.297,1.708,.073,.091,tn),i.b(0,.281,-2.248,1.645,.086,.101,tn),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],a,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,Yi))}var Al=Math.PI,Rn=15135733,yn=16761189,Iu=2562073,Cl=8730916,Ci=1185565,na=4454111,Lu=16746287,Du=16772028,ia=1,gt=2,Rl=3,D2=4,U2=5,N2=7;function F2(){let i=Qn(1024,512);i.textAlign="center",i.textBaseline="middle";function e(n,r,s,o){let a=i.createLinearGradient(0,n,0,n+r);a.addColorStop(0,o),a.addColorStop(.47,s),a.addColorStop(1,o),i.fillStyle=a,i.fillRect(0,n,1024,r)}e(0,199,"#034341","#02171d"),i.fillStyle="#e2fff2",i.shadowColor="#1dfde3",i.shadowBlur=18,i.font="italic bold 162px Georgia,serif",i.fillText("Night Owl",512,103,770),i.shadowBlur=0;for(let n of[72,952])i.fillStyle="#ffce72",i.font="74px serif",i.fillText("\u2726",n,100);e(202,152,"#fff3c7","#e29f59"),i.fillStyle="#7f231d",i.fillRect(10,213,105,130),i.fillStyle="#fff1c3",i.font="bold 62px Arial,sans-serif",i.fillText("A1",62,280),i.fillStyle="#341a19",i.font="bold 69px Arial,sans-serif",i.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),i.font="bold 38px monospace",i.fillText("T R O N N A L D    /    3 : 0 2",566,316),e(358,154,"#b73528","#641817"),i.fillStyle="#ffebb6",i.font="bold 101px Georgia,serif",i.fillText("45",512,440);let t=new Cn(i.canvas);return t.anisotropy=4,t}var z2=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,O2=`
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
}`;function C0(i,e,t){let{x:n,z:r}=Is,s=new Lt({vertexShader:z2,fragmentShader:O2,uniforms:{artwork:{value:F2()},noiseMap:e.uniforms.noiseMap,flash:e.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),o=new Ft;o.position.set(n,zt(n),r),o.rotation.y=Al,i.add(o);let a=new tt,l=new tt,c=new qs(.5,.5,1,64);function h(d,f,_,y,v,S,A,b=0){d.shape(c,f,_,y,2*v,S,2*v,A,b,Al/2)}let u=1.392;function m(d,f,_,y,v,S=!0){let A=new vs(d,_,9,54,Al);if(a.shape(A,0,u,f,1,1,1,y,v),S)for(let b of[-1,1])a.c(b*d,(u+.14)/2,f,2*_,u-.14,2*_,y,v)}function x(d,f,_,y,v,S){a.shape(new vs(_,y,8,54),0,d,f,1,1,1,v,S)}a.b(0,.74,-.045,1.092,1.304,.693,Cl,ia),h(a,0,u,-.045,.546,.692,Cl,ia),a.b(0,.057,0,1.032,.114,.747,Ci);for(let[d,f,_,y]of[[.115,1.136,.783,Rn],[.159,1.146,.808,Iu],[.197,1.118,.8,yn]])a.b(0,d,0,f,.044,_,y,y===Iu?ia:gt);a.b(0,.8,.307,1.017,1.23,.037,Ci),h(a,0,u,.303,.528,.043,Ci),m(.541,.319,.019,Rn,gt),m(.512,.332,.013,yn,gt),m(.47,.334,.039,na,Rl),m(.419,.345,.015,Rn,gt),m(.39,.344,.014,Lu,Rl),m(.366,.345,.01,yn,gt);for(let d of[-1,1]){for(let f of[.249,.275,.865,1.061,1.386])a.b(.464*d,f,.346,.194,f===.249?.072:.023,.09,Rn,gt);a.b(.465*d,.882,.344,.156,.259,.084,Cl,ia);for(let f=0;f<5;f++)a.b(.465*d,.832+f*.037,.395,.126,.014,.025,yn,gt);for(let f of[-1,1])a.b(d*.546,.766,f*.225,.015,1.101,.022,yn,gt);for(let f=0;f<7;f++)a.b(d*.547,.36+.046*f,-.077,.018,.021,.34,Ci);for(let f of[.235,.847,1.292])for(let _ of[-.27,.27])a.s(d*.549,f,_,.025,.034,.034,Rn,gt)}for(let d of[-1.23,-.74,0,.74,1.23])for(let f of[-.025,0,.025]){let _=d+f;a.b(.459*Math.sin(_),u+.459*Math.cos(_),.365,.012,.176,.058,f===0?yn:Rn,gt,0,0,-_)}for(let d=-2;d<=2;d++)a.b(d*.026,1.88,.395,.021,.137-.031*Math.abs(d),.04,yn,gt);let p=1.318;h(a,0,p,.329,.311,.027,604984),x(p,.346,.305,.013,yn,gt),x(p,.347,.284,.009,na,Rl),h(a,0,p,.345,.272,.025,Ci),h(l,0,0,0,.255,.018,Ci,U2),h(l,0,0,.012,.096,.01,14301218),h(l,0,0,.02,.082,.008,15554354);for(let d of[-1,1])for(let f=0;f<3;f++)l.b(0,d*(.045+f*.009),.027,.092-f*.015,.004,.005,Du);l.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),h(l,0,0,.034,.012,.012,yn,gt);let g=l.mesh(s);g.position.set(0,p,.369),o.add(g),h(a,.279,1.473,.373,.053,.082,Rn,gt),h(a,.279,1.473,.415,.032,.015,Iu),a.line([.279,1.473,.431],[.223,1.304,.432],.018,Rn,gt),a.line([.223,1.304,.432],[.148,1.227,.424],.018,Rn,gt),a.b(.149,1.227,.422,.044,.078,.032,Du,0,0,0,-.81),a.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),a.b(0,1.655,.359,.562,.126,.065,yn,gt),a.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let d of[-1,1])for(let f=0;f<3;f++)a.b(d*(.291-.019*f),1.608+f*.036,.39,.041-f*.009,.013,.023,Rn,gt);a.b(0,.977,.356,.823,.198,.123,Cl,ia),a.b(0,.981,.414,.789,.164,.036,yn,gt),a.label(0,.988,.437,.745,.118,[0,.315,1,.283]),a.b(0,.897,.408,.782,.058,.077,Ci);for(let d=-12;d<=12;d++)a.b(d*.03,.897,.45,.022,.03,.014,Math.abs(d)>9?Lu:na,N2);a.b(0,.808,.387,.792,.113,.15,Rn,gt),a.b(0,.822,.454,.752,.081,.056,Ci);for(let d=-8;d<=8;d++)a.b(d*.043,.823,.488,.037,.058,.072,(d+8)%5===0?11871773:Du,0,-.32);a.b(0,.482,.332,.697,.56,.02,Ci,D2);for(let d of[-1,1]){a.b(d*.348,.482,.342,.027,.579,.048,yn,gt);for(let f=-5;f<=5;f++){let _=f*.117,y=Math.max(-.273,-.335-_),v=Math.min(.273,.335-_);a.line([d*(_+y),.484+y,.356],[d*(_+v),.484+v,.356],.009,yn,gt,!0)}for(let f=0;f<2;f++)a.b(d*(.292+f*.031),.485,.374,.015,.554,.041,Rn,gt);h(a,.459*d,.703,.376,.055,.048,Rn,gt),h(a,.459*d,.703,.403,.04,.015,yn,gt),a.b(.459*d,.703,.415,.012,.056,.01,Ci)}h(a,0,.487,.369,.085,.051,Rn,gt),h(a,0,.487,.402,.072,.021,1912374),x(.487,.418,.061,.006,Lu,Rl);for(let d=-2;d<=2;d++)a.b(d*.015,.487,.421,.009,.078-Math.abs(d)*.021,.015,yn,gt);o.add(a.mesh(s));for(let d of[-1,1])t(n+d*.469,1.326,r-.419,.71,na,.19);return t(n,2.02,r-.411,.89,na,.24),(d,f,_)=>{s.uniforms.running.value=+d,s.uniforms.playhead.value=f,s.uniforms.beat.value=_,g.rotation.z=-(f*.75%1)*2*Al}}var Dt=Math.PI,Xn=3160126,ui=1383973,$r=10266533,Ri=13933880,jr=14142896,Pl=1665144,sa=10175773,Il=13236991,Ts=16767371,Uu=16730152;function B2(){let i=Qn(1024,1024),e={};function t(o,a,l,c,h,u,m,x="#ffedc3"){i.fillStyle=m,i.fillRect(l,c,h,u),i.textAlign="center",i.textBaseline="middle",i.font="900 "+Math.floor(u*.77)+"px Arial, sans-serif",i.fillStyle=x,i.fillText(a,l+h*.5,c+u*.54,h*.89),e[o]=[(l+2)/1024,1-(c+u-2)/1024,(h-4)/1024,(u-4)/1024]}let n="#124557",r="#923b1d",s="#17232c";t("down","P2   \u2193   LOWER PARKING",0,0,1024,132,s),t("turn","P2   \u2192",0,132,512,138,n),t("up","\u2190   P1",512,132,512,138,n),t("door","SERVICE   02",0,270,640,106,s),t("lock","LOCKED",640,270,384,106,"#801c14"),t("A","A",0,376,196,184,n),t("B","B",196,376,196,184,r),t("p2","P2",392,376,346,184,s),t("out","P1  \u2191",738,376,286,184,n);for(let o of or)t("n"+o.n,String(o.n).padStart(2,"0"),(o.n-1)%5*204,560+Math.floor((o.n-1)/5)*116,204,116,o.z<ze.end?n:r);return{map:new Cn(i.canvas),uv:e}}function R0(i,e,t,n){let r=B2(),s=new tt,o=new tt,{top:a,end:l,half:c,edge:h,outside:u,inside:m,landing:x}=ze,p=(m+u)/2,g=-4.6+.15;function d(b,E,M,w,R,D,U=0){s.label(b,E,M,w,R,r.uv[D],U)}function f(b,E,M,w,R,D=0){o.frame(b,E,M,D,()=>{o.b(0,.089,0,w+.23,.136,.33,Xn);for(let U of[-1,1])o.b(0,0,.087*U,w,.055,.056,R,ce)}),n(b,E-.052,M,1.98,R,.29)}o.frame(h,0,a,-Dt/2,()=>{o.b(0,3.115,0,3.46,.52,.42,ui);for(let b=0;b<4;b++)o.b(0,2.793+b*.121,.164,2*c,.104,.146,$r);o.b(0,2.706,.142,2*c,.056,.26,Ri),o.b(0,2.669,.189,2.51,.029,.09,Ts,ce);for(let b of[-1,1]){o.b(b*(c+.083),1.542,.065,.195,2.81,.28,Xn),o.b(b*(c+.125),1.526,.211,.221,2.751,.091,Ri);for(let E=0;E<9;E++)o.b(b*(c+.125),.285+.304*E,.267,.245,.117,.024,ui,0,0,0,.48*b)}for(let b=-6;b<=6;b++)o.b(b*.192,.153,.33,.106,.014,.294,Ri,0,0,-.39)}),d(h-.257,3.049,a,2.97,.413,"down",-Dt/2),n(h-.243,2.54,a,2.4,Ts,.46);let _=[[.003,1.148,.012,.074,Ri],[.091,1.3,.185,.146,Xn],[.88,1.354,.28,.065,Pl],[1.065,1.34,.045,.082,jr],[1.199,1.289,.053,.074,$r],[2.776,1.232,.071,.082,sa]];function y(b,E,M,w,R,D){let U=Math.atan2(R-w,M),B=Math.hypot(R-w,M);o.frame(b,.15+w,E,D,()=>{let X=(H,K,G,se,fe,he=0)=>{o.b(M/2,(R-w)/2+H,K,B,G,se,fe,he,0,0,U)};X(-.091,0,.171,2*c,7172209,ie),X(3.281,0,.208,2*c,3751749,ie);for(let H of[-1,1]){for(let[K,G,se,fe,he]of _)X(K,H*G,se,fe,he);for(let K=0;K<5;K++){let G=(K+.5)/5;o.b(G*M,G*(R-w)+.37,H*1.335,.158,.066,.09,Ts,ce)}}for(let H=0;H<Math.floor(B*2);H++){let K=(H+.5)/Math.floor(B*2);o.b(K*M,K*(R-w)+.002,0,.038,.013,2.06,4410705,ie,0,0,U)}})}y(h,a,m-h,0,x,0),y(p,a+c,l-a-2*c,x,-4.6,-Dt/2);for(let b of[...ro,...Wl]){let{x:E,z:M,w,d:R,h:D,bottom:U}=b;o.b(E,(U+D)/2+.15,M,w,D-U,R,5791073,ie)}o.b(p,x+.055,a,2*c,.19,2*c,6711913,ie),o.b(p,x+3.427,a,2*c,.2,2*c,Xn),o.b((u+wt.east)/2,g-.098,l,u-wt.east,.196,2*c,6841958,ie),o.b((u+wt.east)/2,g+3.392,l,u-wt.east,.204,2*c,Xn),o.b(27.03,g+3.826,l,.19,1.074,2*c,5002844,ie);let v=m-wt.east,S=(m+wt.east)/2;for(let b of[-1,1])for(let[E,M,w,R,D]of _)o.b(S,g+E,l+b*M,v,w,R,D);for(let{z:b,sign:E,y:M}of ar){let D=function(U,B,X,H,K=0,G=R,se=Dt/2,fe){let he=new Gn(1,X,Math.ceil(se*16)),{position:Ve,normal:rt,uv:at}=he.attributes;for(let L=0;L<Ve.count;L++){let N=G+(.5-at.getX(L))*se,ae=Math.sin(N),xe=Math.cos(N);Ve.setXYZ(L,U*ae,Ve.getY(L),U*xe),rt.setXYZ(L,-ae,0,-xe)}(fe?s:o).shape(he,m,w+B,b,1,1,1,H,K,0,0,0,fe?r.uv[fe]:void 0),he.dispose()};var A=D;let w=M+.15,R=Dt/2-E*Dt/4;D(ii,1.65,3.46,5791073,ie);for(let[U,B,X,H,K]of _){let G=c+B-H/2;if(U>.02&&D(G,U,X,K),U<.2){let se=new Xo(G,G+H,28,1,E<0?0:-Dt/2,Dt/2);o.shape(se,m,w+U+X/2,b,1,1,1,K,0,-Dt/2),se.dispose()}}for(let U of[-1,1]){let B=R+U*.387;D(ii-.026,1.72,.84,Xn,0,B,.702),D(ii-.043,1.72,.75,16777215,Au,B,.67,U===-1?"turn":"up")}for(let U=0;U<4;U++){let B=R+(U-1.5)*.396;D(ii-.039,.37,.073,Ts,ce,B,.063)}o.c(m,w+1.57,b,.31,3.22,.31,Xn);for(let U of[.29,.55,.81,1.07])o.c(m,w+U,b,.32,.11,.32,Ri)}f(30.02,2.02,a,1.69,Ts,Dt/2),f(p,x+3.141,a,1.83,Il),f(p,-.19,-11.37,1.67,Ts),f(p,g+3.17,l,1.63,Ts),f(28.84,g+3.15,l,1.77,Il,Dt/2),o.b(18.45,g-.1,l,16.9,.2,34,6645866,ie),o.b(18.45,-.049,l,16.93,.114,34,4277836,ie);for(let b of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let E of[12.84,24.06])o.b(E,g+.006,b,5.17,.011,.077,jr);o.b(18.45,g+.004,b,5.99,.008,.023,3422010)}for(let b of or){let E=b.side?1:-1,M=E>0?26.883:10.017,w=b.z<l?Pl:sa;o.b(M,g+1.381,b.z,.052,.903,2.707,w),o.b(M,g+1.925,b.z,.062,.073,2.71,jr),o.b(b.x+1.899*E,g+.068,b.z,.185,.14,1.58,4475725,ie);for(let R of[-1,1])o.b(b.x+1.899*E,g+.144,b.z+.48*R,.191,.021,.251,Ri);d(M-.038*E,g+1.386,b.z,1.23,.687,"n"+b.n,-E*Dt/2)}for(let b of[-1,1]){let E=l+b*16.966,M=b<0?Pl:sa;o.b(18.45,g+1.38,E,16.85,.92,.092,M),o.b(18.45,g+1.93,E,16.85,.071,.094,jr),d(18.45,g+2.27,E-b*.068,3.07,1.62,"p2",b<0?0:Dt);for(let w of[12.68,24.22]){o.b(w,g+2.39,E-.087*b,3.38,1.211,.123,Xn);for(let R=0;R<8;R++)o.b(w,g+1.92+.135*R,E-.163*b,3.21,.055,.112,ui)}for(let w=0;w<6;w++){let R=l+b*(3.28+w*2.19);o.b(18.45,g+.01,R,.09,.012,.94,Ri)}for(let w of[16.67,20.28]){let R=w<18?-1:1;o.b(w,g+.012,l+b*6,.153,.013,1.51,jr);for(let D of[-1,1])o.b(w+D*.218,g+.013,l+b*6+R*.569,.135,.015,.714,jr,0,D*R*.752)}}for(let b=0;b<6;b++){let E=-20.665+b*5.67;for(let M of[14,18.45,22.9])f(M,g+3.62,E,2.24,M===18.45||E<l?Il:Ts,Dt/2)}for(let b of[11.32,16.63,20.27,25.58]){for(let E of[-.14,.14])o.c(b+E,g+3.766,l,.14,33.95,.14,E<0?sa:Xn,0,Dt/2);for(let E=0;E<11;E++)o.b(b,g+3.671,-22+E*3.11,.54,.06,.095,$r)}for(let b of[-19.3,-11.2,-1.8,6.3]){o.b(18.45,g+4.057,b,16.93,.56,.74,5725797,ie),o.b(18.45,g+.011,b,1.64,.018,.321,ui);for(let E=-8;E<=8;E++)o.b(18.45+E*.091,g+.022,b,.033,.019,.3,Xn)}for(let{x:b,z:E,w:M}of no){let w=E<l?Pl:sa;o.b(b,g+2.09,E,M,4.18,M,9670795,ie),o.b(b,g+3.681,E,M+.38,.26,M+.38,7828849,ie),o.b(b,g+.585,E,M+.023,1.17,M+.023,ui),o.b(b,g+1.68,E,M+.02,1.036,M+.02,w);for(let R=0;R<4;R++)o.b(b,g+.23+.244*R,E,M+.038,.107,M+.038,Ri);for(let R of[-1,1])d(b,g+1.71,E+R*.375,.62,.66,E<l?"A":"B",R>0?0:Dt),d(b+R*.373,g+1.71,E,.608,.389,"p2",R*Dt/2)}for(let b of to)o.b(b.x,g+.013,b.z,4.47,.019,2.044,2435628,ie),o.frame(b.x,g+.013,b.z,b.side?-Dt/2:Dt/2,()=>Kr(o,b.paint,!1,t.plate));for(let{x:b,z:E,w:M,d:w,h:R}of io)o.frame(b,g,E,0,()=>{o.b(0,R/2,0,M,R,w,9003844,ie);for(let D of[.103,R-.097])o.b(0,D,0,M+.055,.123,w+.059,11634003);o.b(.256*M,R/2,0,.045,R+.04,w+.091,Xn);for(let D of[-1,1])o.b(D*(M*.5-.113),R*.5,0,.121,R+.025,w+.053,11370837),o.b(0,R*.5,D*(w*.5-.115),M+.059,R+.023,.121,11634268),o.line([-.38*M,.15,D*(w/2+.024)],[.38*M,R-.15,D*(w/2+.024)],.074,12094554,0,!0),o.line([D*(M/2+.024),.15,-.38*w],[D*(M/2+.024),R-.15,.38*w],.074,12094554,0,!0);o.label(0,R*.653,w*.5+.058,M*.52,.212,t.electric)});o.frame(10,g,l,Dt/2,()=>{o.b(0,1.52,.045,3.7,3.04,.099,Xn),o.b(0,1.34,.118,2.65,2.68,.087,ui);for(let b of[-1,1]){o.b(b*.608,1.27,.183,1.18,2.54,.08,4279121,ie),o.b(b*.612,1.84,.237,.723,.537,.053,ui);for(let E=-3;E<=3;E++)o.b(b*.612+.094*E,1.84,.271,.024,.526,.026,Xn);o.b(b*.619,1.111,.257,.914,.091,.121,$r),o.b(b*1.459,1.376,.12,.154,2.751,.22,Ri);for(let E=0;E<9;E++)o.b(b*1.459,.198+.28*E,.244,.161,.131,.033,ui,0,0,0,b*.52);o.line([-.52,1.15+b*.19,.323],[.52,1.15-b*.19,.323],.036,ui);for(let E=-5;E<=5;E++)o.ring(.094*E,1.15-b*.0344*E,.345,.15,.084,.124,$r,0,E%2*.9,0,-b*.35)}o.ring(0,1.154,.435,.173,.227,.16,$r),o.b(0,1.037,.451,.192,.166,.124,Ri),o.b(0,1.034,.522,.033,.069,.02,ui),o.b(1.651,1.41,.167,.218,.389,.132,ui),o.b(1.651,1.515,.244,.157,.085,.02,Uu,ce),o.b(0,3.091,.251,2.24,.085,.166,Uu,ce)}),d(10.124,g+2.817,l,2.54,.395,"door",Dt/2),d(10.258,g+1.479,l,.95,.246,"lock",Dt/2),n(10.46,g+3.04,l,2.87,Uu,.83),d(26.863,g+3.678,l,2.038,.611,"out",-Dt/2);for(let b of[-1,1])o.b(26.883,g+1.64,l+b*1.41,.099,3.27,.071,Il,ce);i.add(o.mesh(e)),i.add(s.mesh(new Lt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,atlas:{value:r.map}}})))}var Pn=Math.PI,Yt=1448735,Zt=3291457,vn=11384498,Ll=1316120,Zi=12333092,In=15181097,ti=2251662,Nu=12709375,ra=16767634,nr=13287330;function P0(i,e,t,n){let r=new tt,{x:s,carZ:o,parts:a,bay:l,rise:c}=Le,h=.15,u=h+c,[m,x,p,g]=Jl;function d(_,y,v,S,A,b=0){r.frame(_,y,v,b,()=>{r.b(0,.065,0,S+.14,.09,.29,Zt);for(let E of[-.076,.076])r.b(0,0,E,S,.052,.052,A,ce)}),n(_,y-.06,v,2.3,A,.33)}function f(_,y,v,S){r.b(_,y+.145,v,.195,.29,.155,S),r.b(_,y+.305,v,.145,.044,.116,S),r.b(_+.045,y+.347,v,.074,.04,.09,Yt),r.b(_,y+.15,v+.08,.162,.113,.011,nr),r.b(_,y+.164,v+.088,.157,.035,.007,ti)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,ie),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,ie),r.b(s,3.89,l+.04,7.8,1.61,.26,Zt);for(let _ of[-1,1]){let y=_<0,v=y?a:l,S=y?ra:Nu;r.frame(s,0,v,y?0:Pn,()=>{for(let b of[-1,1]){let E=b*(Le.width*.5+.055);r.b(E,1.69,0,.16,3.16,.32,Yt),r.b(E,1.69,.16,.119,3.12,.06,vn);for(let M=0;M<4;M++)r.b(E,.31+M*.22,.195,.12,.1,.013,In)}r.b(0,3.25,0,6.28,.5,.37,Yt);for(let b=0;b<6;b++)r.b(0,2.87+b*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,Zt),r.b(0,2.777,.196,5.77,.027,.047,S,ce),r.b(0,3.111,.24,1.77,.51,.09,Yt),r.label(0,3.111,.289,1.68,.45,y?t.parts:t.bay),r.b(0,.161,0,5.94,.01,.134,vn);for(let b=-10;b<=10;b++)r.b(b*.275,.164,-.21,.165,.014,.127,In,0,0,-.37)}),d(s+_*2.12,3.3,16,1.72,ra,Pn/2);let A=s+_*3.86;for(let[b,E]of[[11.28,4.44],[22.09,7.18]])r.b(A,.7,b,.074,1.1,E,2966091,ie),r.b(A,1.37,b,.08,.147,E,Zi),r.b(A,1.502,b,.081,.052,E,nr),r.b(A,.225,b,.12,.15,E,Yt),r.line([A-_*.067,2.69,b-E/2],[A-_*.067,2.69,b+E/2],.049,In);r.b(s+_*1.342,.163,21.87,.08,.012,6.32,In),r.b(s+_*1.69,.163,24.995,.73,.012,.08,In),r.b(s+_*2.59,4.48,22,.146,.25,7.31,Zt);for(let b of[20.06,24.19])d(s+_*2.59,4.22,b,2.43,Nu,Pn/2)}for(let _ of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,_,7.65,.002,.023,4605256,ie);for(let _ of[-2.71,2.71])r.b(s+_,.1575,17.35,.021,.003,16.59,4736322,ie);for(let[_,y,v,S]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+_,.16,y,v,.003,S,.2<v?3881010:4670530,ie,0,y);r.b(s,.161,19.29,2.09,.009,.32,Yt);for(let _=-13;_<=13;_++)r.b(s+.075*_,.169,19.29,.03,.012,.3,Zt);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,ie),r.b(s,1.99,25.65,7.74,.18,.065,Zi),r.b(s,2.146,25.65,7.74,.046,.065,nr),r.label(s,1.38,25.618,3.24,.56,t.shop,Pn),r.label(-10.436,2.084,23.08,2.015,.6,t.service,-Pn/2),d(s,4.195,19.17,3.52,Nu),d(s,3.99,25.14,2.45,ra),r.frame(m.x,0,m.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,Yt),r.b(0,1.164,0,7.68,.106,.932,9397824,ie),r.b(0,1.132,.455,7.68,.036,.041,vn),r.b(0,1.984,-.392,7.67,1.55,.12,Zt);for(let _ of[-1,1]){let y=_*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let S of[-.69,.69])r.c(y+S,.24,.322,.18,.104,.18,Ll,0,Pn/2),r.b(y+S,.69,.45,.047,.83,.04,vn);for(let S=0;S<6;S++){let A=.334+S*.136;r.b(y,A,.425,1.315,.127,.069,Zi),r.b(y,A+.024,.471,1.16,.028,.044,vn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let S=0;S<8;S++){let A=y+_*(S*.192-.678),b=.772-S*.055;r.ring(A,2.39,-.248,.115,.115,.112,vn),r.c(A,2.41,-.258,.04,.113,.04,Yt,0,Pn/2),r.b(A,2.35-b*.5,-.252,.042,b,.032,vn);for(let E of[-1,1])r.b(A+.038*E,2.34-b,-.252,.032,.098,.042,vn,0,0,0,E*.25)}let v=_*3.18;for(let S of[-.593,.593])r.b(v+S,1.455,-.065,.064,2.59,.74,Zt);for(let S=0;S<5;S++){let A=.231+.497*S;if(r.b(v,A,-.063,1.18,.062,.73,7765372),r.b(v,A,.31,1.16,.057,.028,In),S<2)r.b(v,A+.211,0,1.04,.35,.644,8414022,ie),r.b(v,A+.234,.325,.31,.11,.015,nr);else for(let b=0;b<4;b++)f(v+(b-1.5)*.256,A+.034,.112,[ti,Zi,In][(S+(b>>1))%3])}r.b(v,2.593,.234,1.14,.267,.074,Zt),r.label(v,2.593,.276,.91,.24,t.oil),r.b(_*.773,.641,.13,.075,.95,.53,Zt)}r.label(0,2.313,-.32,1.51,.421,t.service),r.b(0,1.821,-.209,1.42,.067,.202,Yt);for(let _=0;_<9;_++){let y=-.552+_*.138;r.c(y,1.93,-.182,.068,.19,.068,_%3===0?In:Zi),r.c(y,1.65,-.182,.021,.335,.021,vn)}r.c(-.432,1.267,.244,.315,.1,.315,ti),r.b(-.432,1.362,.244,.443,.138,.181,ti);for(let _ of[-.154,.139])r.b(-.432+_,1.426,.244,.104,.18,.23,ti),r.b(-.432+_,1.521,.244,.11,.038,.247,vn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,vn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,vn);for(let _=0;_<3;_++)f(1.76+_*.243,1.219,.115,_===1?In:ti);r.b(0,2.796,-.107,7.59,.116,.676,Yt)});for(let _ of[-1,1])d(s+_*1.865,2.694,9.69,3.48,ra);d(s,3.279,12.15,3.42,ra),r.b(s,4.327,o,2*Le.post+.43,.238,.363,ti),r.b(s,4.141,o,3.3,.05,.074,In);for(let _ of Zl){let{x:y,z:v}=_,S=Math.sign(y-s);r.b(y,.204,v,_.w,.105,_.d,Zt),r.b(y,2.261,v,.394,4.082,.455,ti),r.b(y-S*.19,2.132,v,.087,3.738,.261,Yt),r.c(y-S*.233,2.129,v,.085,3.698,.085,vn),r.b(y-S*.132,u+.312,v,.349,.79,.541,ti),r.b(y,1.06,v-.237,.235,1.447,.032,Yt);for(let A=0;A<6;A++)r.b(y,.479+.22*A,v-.26,.241,.112,.024,In,0,0,0,-.41);r.b(y,3.51,v-.237,.223,.735,.035,nr);for(let A of[-1,1]){r.b(y+S*.13,.469,v+A*.234,.107,.44,.091,ti),r.c(y-S*.171,u+.108,v+A*.182,.218,.235,.218,Zt);let b=s+S*.769,E=v+A*.874;r.line([y-S*.171,u+.094,v+A*.182],[b,u+.094,E],.15,In,0,!0),r.c(b,u+.17,E,.197,.16,.197,Yt)}if(r.b(s+S*.69,u+.251,v,.21,.108,2.22,Zt),S>0){r.b(y,1.585,v-.291,.278,.546,.158,10067608);for(let A of[-1,1])r.c(y,1.58+A*.106,v-.386,.093,.053,.093,A>0?8388518:Zi,A>0?ce:0,Pn/2);r.c(y+.196,1.098,v,.171,.797,.171,Yt),r.line([y+.222,1.396,v],[y+.222,4.337,v],.038,Ll)}}r.frame(s,u,o,Pn,()=>{Kr(r,12666925,!1,t.plate),r.b(0,.298,0,1.684,.122,4.321,Yt);for(let _ of[-1.471,1.388])r.line([-.98,.342,_],[.98,.342,_],.144,Zt),r.b(0,.28,_,.51,.122,.39,Zt);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,vn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,Pn/2);for(let _=-1;_<=1;_++)r.b(.192,.233,_*.48,.683,.045,.107,Zt)}),r.frame(x.x,0,x.z,Pn/2,()=>{for(let _ of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(_,1.281,y,.07,2.247,.078,ti);for(let _=0;_<4;_++){let y=.267+_*.551;r.b(0,y,0,x.d,.088,x.w,Zt),r.b(0,y,.35,x.d,.062,.018,In);for(let v=0;v<4;v++){let S=(v-1.5)*.899;if(_===2||v===3)for(let A=-1;A<2;A++)f(S+A*.252,y+.045,.193,_===1?Zi:v%2?ti:In);else r.b(S,y+.253,0,.778,.411,.626,9465680,ie),r.b(S,y+.246,.316,.091,.404,.01,11836534),r.b(S-.193,y+.29,.32,.212,.098,.012,nr)}}});for(let _=0;_<5;_++){let y=.303+_*.281;r.c(p.x,y,p.z,p.w-.027,.262,p.d-.027,Ll);for(let v of[-.069,.069])r.c(p.x,y+v,p.z,p.w-.016,.048,p.d-.016,2369065)}r.c(p.x,1.56,p.z,.66,.031,.66,Zt),r.c(p.x,1.58,p.z,.514,.019,.514,Yt),r.frame(g.x,0,g.z,Pn/2,()=>{r.c(0,.832,0,.685,1.042,.685,Zi);for(let _ of[-1,1])r.s(0,.832+_*.519,0,.68,.31,.68,Zi),r.c(0,.832+_*.375,0,.697,.049,.697,Yt),r.b(_*.21,.244,0,.093,.171,.46,Zt);r.b(0,1.498,0,.701,.075,.466,Zt),r.c(.107,1.68,0,.281,.519,.281,Yt,0,0,0,Pn/2);for(let _=0;_<5;_++)r.b(-.24,1.56+_*.067,0,.232,.042,.221,vn);r.c(0,1.392,.344,.195,.082,.195,nr,0,Pn/2),r.b(.014,1.408,.391,.014,.085,.011,Yt,0,0,0,-.55);for(let _=0;_<3;_++)r.ring(.12,.893,.315+_*.037,.539,.561,.41,Ll)}),i.add(r.mesh(e))}var kt=.15,nt=De+kt,L0=-Math.PI/2,k2=-L0,Jt=2635065,Es=8950930,Fu=12373709,I0=12831933,oa=14147020,fi=1659468,Dl=1130040,Pi=10354653,aa=15771720,ca=16763256,la=1120800;function D0(i,e,t,n){let r=sn(244),s=new tt;function o(){i.add(s.mesh(e)),s=new tt}function a(p,g,d,f,_){s.b(p,g+.061,d,f+.18,.13,.37,Jt);for(let y of[-1,1])s.b(p,g-.02,d+y*.083,f,.062,.062,_,ce);n(p,g-.08,d,2.6,_,.31)}function l(p,g,d,f,_,y,v=L0){s.b(p,g,d,.098,_+.1,f+.1,la),s.label(p+Math.sign(v)*.056,g,d,f,_,t[y],v)}function c(p,g,d,f){for(let[_,y]of[[f,.29*f],[.29*f,f]])s.b(p,g,d,.058,_,y,Pi,ce)}for(let[p,g,d,f]of[[W.storeNorth,W.storeSouth,"prescriptions",Pi],[W.north,W.south,"stairs",ca]]){let _=(p+g)/2,y=g-p;for(let v of[-1,1]){let S=_+v*(y/2+.025);s.b(10.07,1.65,S,.4,3.17,.164,Jt),s.b(9.85,1.62,S,.053,3.06,.086,Es),s.b(9.835,1.57,S-v*.049,.062,2.86,.017,f,ce);for(let A=0;A<5;A++)s.b(9.807,.39+A*.56,S,.025,.042,.04,Fu)}s.b(10.22,3.195,_,.59,.686,y+.21,Jt),s.c(10.25,3.09,_,.438,y-.056,.438,Es,0,Math.PI/2);for(let v=0;v<4;v++)s.b(9.96,2.786+v*.087,_,.127,.078,y-.08,v===0?Es:5792612);s.b(9.951,2.724,_,.22,.052,y-.05,la),s.b(10.21,2.742,_,.063,.042,y-.23,f,ce);for(let v of[-1,1])s.b(9.874,2.795,_+v*y*.36,.08,.105,.18,Jt);l(9.816,2.952,_,d==="stairs"?1.67:1.87,.334,d),s.b(10.058,.156,_,.21,.023,y-.05,Es),s.b(10.039,.17,_,.048,.012,y-.22,d==="stairs"?aa:fi)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,ie);for(let p of[-1,1])s.b(14.21,.159,11+p*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+p*1.86,8.37,.21,.104,fi);for(let p of[11.93,16.58])a(p,3.225,11,1.48,Pi);for(let[p,g]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(p,1.77,9.105,g,3.2,.071,5598567,ie),s.b(p,1.18,9.155,g,.166,.041,fi),s.b(p,.279,9.16,g,.22,.061,Jt);s.b(13.48,1.996,9.18,1.13,1.13,.083,Dl),s.b(13.48,1.996,9.232,.82,.247,.044,Pi,ce),s.b(13.48,1.996,9.234,.247,.82,.044,Pi,ce),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,ie);for(let p of[.27,1.22,2.91])s.b(14.25,p,12.815,8.45,.13,.098,p===.27?Jt:fi);s.b(14.02,2,12.79,2.88,.63,.076,Jt),s.label(14.02,2,12.74,2.71,.49,t.pharm,Math.PI),o(),s.b(14.14,.148,6.73,8.17,.015,4.69,I0,qr);for(let p of[5.48,8.41])s.b(14,.159,p,7.95,.014,.096,fi);for(let p of[11.36,15.53])a(p,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,ie),s.b(14.25,2.829,4.65,8.42,.45,.077,fi),s.label(13.64,2.825,4.698,1.58,.415,t.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,ie),l(17.819,2.86,6.71,2.12,.476,"prescriptions");let h=[4621452,14846281,13392194,8882346,4228957,6397117];function u(p,g,d,f,_,y){let v=f/_,S=.31,A=h[0];for(let b=0;b<_;b++){if(b%3===0&&(S=.182+r()*.14,A=h[Math.floor(r()*h.length)]),r()<.22)continue;let E=p+(b-(_-1)/2)*v,M=r()>.21?oa:A;b%9===3?(s.c(E,g+S*.4,d,.134,S*.8,.134,10908231),s.c(E,g+S*.85,d,.132,S*.161,.132,Fu),s.c(E,g+S*.425,d,.137,S*.345,.137,I0)):(s.b(E,g+S/2,d,v*.89,S,.183,M,ie),s.b(E,g+S*.57,d+y*.094,v*.877,S*.28,.012,M===oa?A:oa))}}for(let p of cr){let{kind:g,x:d,z:f,w:_,d:y,h:v}=p;if(g==="rxShelves"||g==="rxIsland"){let S=g==="rxShelves",A=S?5:3;s.b(d,kt+.117,f,_,.233,y,Jt),s.b(d,kt+v*.5,S?f-.237:f,_,v,.091,fi);for(let b of[-1,1])s.b(d+b*(_/2-.032),kt+v/2,f,.066,v,y,5862512);for(let b=0;b<A;b++){let E=kt+.248+b*(S?.403:.341);s.b(d,E,f,_,.047,y,13488584);for(let M of S?[1]:[-1,1])s.b(d,E,f+M*y*.5,_,.055,.022,3626582),u(d,E+.028,f+M*(y/2-.144),_-.103,S?30:10,M)}if(s.b(d,kt+v,f,_+.01,.076,y+.012,fi),S){s.b(d,kt+v-.058,f+.256,_,.021,.044,Pi,ce);for(let b=-1;b<=1;b++)s.b(d+b*_/4,kt+v/2,f,.042,v,y,6720647)}else c(d-_*.5-.024,.846,f,.489)}else if(g==="rxDrawers"){s.b(d,kt+v/2,f,_-.06,v,y,Jt);for(let S=0;S<6;S++)for(let A=0;A<6;A++){let b=.454+S*.371,E=f+(A-2.5)*.639;s.b(d-.22,b,E,.061,.345,.607,A===3&&S===2?5399907:10596775),s.b(d-.27,b+.076,E,.054,.048,.224,Jt)}}else{s.b(d,kt+(v-.06)*.5,f,_-.075,v-.06,y-.07,Dl,ie);for(let A of[-1,0,1])s.b(d-_*.5+.021,.673,f+A*.77,.04,.773,.714,fi);s.b(d,kt+v-.04,f,_,.08,y,14801341,ie),s.b(d-_*.5,kt+v-.104,f,.03,.035,y-.09,Pi,ce),c(d-_*.5-.022,.659,f,.51),s.b(d,1.228,f-.54,.429,.103,.632,la),s.c(d,1.424,f-.54,.083,.36,.083,Jt),s.b(d,1.577,f-.54,.089,.456,.678,la,0,0,0,-.15),s.b(d-.053,1.577,f-.54,.02,.399,.591,2117714,ce,0,0,-.15);for(let A=0;A<4;A++)s.b(d-.099,1.692-A*.066,f-.54,.023,.018,.469-A*.047,10213833,ce);let S=Ju;s.b(S.x,kt+S.y-.018,S.z,.498,.032,.63,Jt);for(let A of[-1,1])s.b(S.x+A*.24,kt+S.y+.021,S.z,.027,.062,.64,aa),s.b(S.x,kt+S.y+.021,S.z+A*.305,.485,.062,.027,aa)}}for(let p=0;p<10;p++)s.b(14.79+r()*.7,.17+p*.001,7.02+r()*1.56,.12,.003,.198,oa,ie,0,r()*3);o();let m=W.end-W.start;s.b(14.12,.149,$t,8.26,.02,W.south-W.north,6648429,ie),s.b(14.17,2.097,W.south+.025,8.3,4.18,.096,9016976,ie),s.b(18.292,5.615,$t,.224,2.828,W.south-W.north,10266017,ie),s.b((W.end+10.38)/2,nt+.468,(W.rail+W.north)/2,W.end-10.38,.987,W.north-W.rail,4419427,ie),s.b((W.end+10.38)/2,nt+.995,(W.rail+W.north)/2,W.end-10.38,.105,.302,Jt),s.b((W.end+10.38)/2,nt+1.05,(W.rail+W.north)/2,W.end-10.38,.032,.25,aa),s.b((W.end+10.38)/2,2.188,W.north+.023,W.end-10.38,4.08,.047,7438971,ie);for(let[p,g]of _a.entries()){let d=g.h+kt,f=g.x-g.w*.5;s.b(g.x,kt+g.h*.5,g.z,g.w,g.h,g.d,8094076,ie),s.b(g.x,d-.027,g.z,g.w+.018,.054,g.d,3489604,ie),s.b(f+.019,d+.004,g.z,.046,.014,g.d-.18,14726260),s.b(f-.006,d-.026,g.z,.018,.049,g.d-.18,12554330),s.b(f-.005,d-.151,g.z,.014,.042,g.d-.18,3621953);for(let _ of[-1,1]){let y=$t+_*(g.d*.5-.087);s.b(g.x,d+.058,y,g.w+.006,.214,.116,Dl),p%4===1&&(s.b(f-.005,d-.104,y-_*.293,.036,.082,.252,Jt),s.b(f-.029,d-.104,y-_*.293,.022,.045,.185,ca,ce))}}for(let p of[-1,1]){let g=$t+p*((W.south-W.north)/2-.185);for(let d of[W.start+.09,W.start+m*.33,W.start+m*.66,W.end-.064]){let f=kt+uo(d);s.c(d,f+.55,g,.051,.943,.051,Es),s.c(d,f+.156,g,.112,.076,.112,Jt)}s.line([W.start,kt+1.041,g],[W.end,nt+1.041,g],.081,13338433),s.line([W.start,kt+.586,g],[W.end,nt+.586,g],.035,Es)}s.b(18.14,nt+.667,$t,.091,1.316,W.south-W.north,fi),s.b(18.07,nt+1.32,$t,.061,.081,W.south-W.north,aa),l(18.079,nt+1.976,$t-.05,1.132,.96,"floorTwo"),a(16.58,6.716,15.28,1.72,ca),a(12.33,6.72,15.28,1.24,ca);for(let p of[-1,1]){let g=$t+p*1.68;s.b(10.76,3.66,g,.46,.2,.2,Jt),s.b(10.76,3.623,g,.34,.08,.234,ca,ce)}for(let p of th)s.b(p.x,nt-.26,p.z,p.w,.48,p.d,7831160,ie),s.b(p.x,nt-.009,p.z,p.w,.026,p.d,9742755,qr);s.b(14.25,nt+2.767,10.985,8.46,.096,12.03,11186855,ie),s.b(14.25,nt+1.39,4.73,8.46,2.8,1.46,7885381,Bt),s.b(14.25,nt+1.39,17.64,8.46,2.8,.72,7885381,Bt),s.b(18.309,nt+1.39,9.49,.258,2.8,8.06,11450025,ie);for(let[p,g]of[[W.stockNorth,9.72],[12.28,W.south]])s.b(10.39,nt+1.39,(p+g)/2,.159,2.8,g-p,8413528,Bt),s.b(10.489,nt+1.39,(p+g)/2,.051,2.77,g-p,7902347,ie);for(let p of[-1,1]){let g=11+p*1.288;s.b(10.278,nt+1.365,g,.378,2.78,.124,Jt),s.b(10.074,nt+1.365,g,.036,2.72,.043,Pi,ce),s.b(10.432,nt+1.365,g,.131,2.72,.043,Pi,ce)}for(let p of[8.2,13.8,16.6]){s.b(10.525,nt+1.407,p,.038,1.766,1.432,la);for(let g=0;g<9;g++)s.b(10.56,nt+.687+g*.174,p,.064,.131,1.324,Es,0,0,0,.214)}l(10.097,nt+2.569,11,2.49,.356,"stockroom"),l(10.494,nt+2.569,11,1.044,.369,"exit",k2),s.b(18.127,nt+.662,9.44,.113,1.303,8.06,fi),s.b(18.042,nt+1.313,9.47,.064,.083,8.022,Fu),l(18.041,nt+1.991,10.93,2.822,.557,"pharm"),c(17.972,nt+.864,10.93,.652);let x=W.stockNorth+.38;s.b(14.32,nt+1.17,x,7.59,2.34,.69,Dl);for(let p=0;p<6;p++){let g=11.206+1.25*p;for(let d=0;d<4;d++){let f=nt+.334+d*.563,_=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(g,f,x+.144,1.165,.481,.463,_,ie),s.b(g+.119,f,x+.383,.126,.485,.012,13219205),s.b(g-.267,f+.048,x+.386,.282,.149,.015,oa),s.b(g-.267,f+.076,x+.4,.212,.025,.017,Jt),s.b(g,f-.26,x+.275,1.239,.041,.233,Es)}s.b(g-.615,nt+1.22,x+.37,.062,2.43,.073,Jt)}s.label(12.14,nt+2.482,x+.41,1.036,.328,t.supply);for(let p of[12.29,16.16])a(p,nt+2.554,8.21,2.12,14479335),a(p,nt+2.554,11.763,2.12,Pi);o()}var nn=Math.PI,Kt=3158326,ni=1251358,Ji=11320256,an=13145933,ir=16760177,ha=9175027,sr=6305578,Ki=14010280,ua=9976622,Ul=11197183;function U0(i,e,t,n){let r=sn(122),s=new tt,o=()=>{i.add(s.mesh(e)),s=new tt};function a(l,c,h,u,m=1.6){s.b(l,c+.071,h,m+.22,.1,.37,Kt);for(let x of[-.086,.086])s.b(l,c,h+x,m,.057,.054,u,ce);n(l,c-.055,h,2.3,u,.42)}for(let{x:l,z:c,w:h,d:u,h:m,finish:x}of Ps){let p=x==="concrete"||x==="shop";s.b(l,m/2,c,h,m,u,p?6315613:x==="rear"?7557440:7426122,p?ie:Bt)}for(let l of[-1,1]){if(s.b(18.93*l,.052,-4.5,17.23,.173,53,6315611,ie),l<0)s.b(14.25*l,3.62,(Le.bay-31)/2,8.5,.36,Le.bay+31,4736837,ie);else for(let[c,h]of[[-31,W.north],[W.south,22]])s.b(14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,ie);s.b(18.49*l,8.9,-4.5,.18,10,53,6769475,Bt);for(let c of[-16,-9,-2,5,12,17])for(let h of[5.9,9.2,12.5])s.b(18.61*l,h,c,.13,1.82,1.32,ni),s.b(18.69*l,h,c,.05,1.61,1.14,r()<.13?12227427:2502713,on),s.b(18.76*l,h-.96,c,.52,.12,1.63,Kt),s.b(18.74*l,h,c,.055,.056,1.21,Kt);o()}for(let{id:l,side:c,z:h,size:u}of ji){let m=l==="garage",x=l==="diner",p=l==="hotel",g=x?ha:l==="pharm"?10483116:m?Ul:ir,d=p||l==="rialto";for(let f of m?[10]:[10,18.5]){s.b(c*f,3.31,h,.42,.62,u+.28,d?sr:Kt),s.b(c*f,2.984,h,.43,.042,u+.12,g,ce);for(let _ of[-1,1]){let y=h+_*(u/2+.056);s.b(f*c,1.58,y,.44,2.94,.16,d?an:Ji),s.b(f*c,1.64,y-_*.062,.46,2.78,.028,g,ce)}f===18.5?(s.label(c*(f+.224),3.31,h,2.67,.49,t[l==="pharm"?"pharm":p?"laurel":x?"diner":l==="auto"?"shop":"theater"],c*nn/2),s.label(c*(f-.224),3.31,h,2.08,.4,t[c>0?"yard":"alley"],-c*nn/2)):s.label(c*10.23,3.29,h,1.21,.42,t.st,c*nn/2),n(f*c,2.9,h,3,g,.35)}if(l==="pharm"){D0(i,e,t,n);continue}if(!(m||p||x)){if(l==="auto"){P0(i,e,t,n);continue}for(let f of[-1,1]){let _=h+f*(u/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,_,8.19,.095,.09,an);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,_,.13,3.19,.14,an),s.b(c*y,1.86,_-f*.081,.66,1.81,.11,8006952);for(let v of[1.12,2.61])s.b(c*y,v,_-f*.141,.67,.04,.036,an);for(let v of[-1,1])s.b(c*y+v*.105,1.87,_-f*.149,.07,.96,.026,ir,ce,0,0,v*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,_-f*.29,.12,.18,.15,Kt),s.b(c*y,3.1,_-f*.29,.095,.16,.1,g,ce)}s.b(-14.25,.148,h,8.46,.013,2.51,7481377,Ie);for(let f of[-1,1])s.b(-14.25,.158,h+f*1.12,8.46,.013,.052,an);for(let f=0;f<14;f++)for(let _ of[-1,1])s.s(-10.51-f*.57,3.18,h+_*1.14,.1,.1,.1,16768674,ce);for(let f of[12,16.5])a(c*f,3.23,h+.87,g,1.22);o()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,qr),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let l of[-4.706,8.7]){s.b(-14.25,1.68,l,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,l,7.99,.06,.095,c>2?ha:Ji,c>2?ce:0)}for(let l of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(l,1.28,c,.082,2.28,4.78,3564646);let h=l<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(l+h,u,c,.06,.046,4.78,Ji);for(let u=-2;u<=2;u++)s.b(l+h,1.87,c+u*.922,.054,.85,.85,1056547,on),s.b(l+h,3.01,c+u*.94,.068,.048,.87,ha,ce)}for(let{kind:l,x:c,z:h,w:u,d:m}of Qi)if(l==="booth"){for(let x of[-1,1]){s.b(c,.42,h+x*1.17,u,.51,.81,Kt),s.b(c,.705,h+x*1.17,u,.16,.82,ua),s.b(c,1.03,h+x*1.467,u,.73,.22,ua,0,.085*x),s.b(c,1.4,h+x*1.492,u+.01,.047,.21,Ki);for(let p=-3;p<=3;p++)s.b(c+p*.27,1.05,h+x*1.354,.021,.59,.023,7545887,0,.085*x)}s.c(c,.51,h,.135,.72,.135,Ji),s.b(c,.893,h,u*.85,.089,.97,Ji),s.b(c,.95,h,u*.84,.027,.95,Ki),s.c(c-.38,1.034,h,.143,.16,.143,Ki),s.c(c-.38,1.119,h,.117,.009,.117,sr),s.c(c+.26,1.11,h-.245,.089,.29,.089,ua),s.c(c,2.96,h,.034,.91,.034,Kt),s.s(c,2.555,h,.61,.33,.61,ua),s.c(c,2.49,h,.53,.1,.53,16770739,ce),n(c,2.41,h,1.54,ir,.53)}else if(l==="counter"){s.b(c,.714,h,u-.105,1.14,m-.12,2389624);for(let x of[.276,.38,1.01,1.105])s.b(c,x,h,u-.05,.038,m-.08,Ji);s.b(c,1.25,h,u,.132,m,Ki);for(let x of[-1,1])s.b(c+.17,1.49,h+x*1.27,.33,.36,.34,Ji);s.b(c+.14,1.58,h,.49,.49,.57,ni),s.b(c+.39,1.68,h,.02,.123,.45,ha,ce)}else if(l==="shelf"){s.b(c,1.33,h,u,2.36,m,Kt);for(let x of[.6,1.2,1.8,2.4])s.b(c,x,h+.32,u,.067,.22,Ji);for(let x=0;x<25;x++){let p=.16+r()*.29;s.c(c-3.14+x*.258,1.23+p*.5,h+.31,.121,p,.121,[ua,Ki,4358777,an][x%4])}s.label(c,2.13,h+.332,2.8,.49,t.coffee)}for(let l of[-15.93,-12.58])a(l,3.21,2,ha,2.62);o(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,qr),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Ie);for(let l of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+l*c,8.46,.012,.047,an);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+l*.91,.174,.014,.174,an,0,0,nn/4)}for(let l of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(l,1.782,c,.082,3.28,4.86,sr);let h=l<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(l+h,u,c,.08,.065,4.86,an);for(let u=-2;u<=2;u++)s.b(l+h,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(l+h*2.33,2.19,c+u*.92,.11,.59,.15,ir,ce)}for(let{kind:l,x:c,z:h,w:u,d:m}of Qi)if(l==="column"){s.b(c,1.75,h,.63,3.28,.63,7760474,ie);for(let x of[.36,3.16])s.b(c,x,h,u,.41,m,sr);for(let x of[.58,.69,2.95,2.83])s.b(c,x,h,.739,.052,.739,an);for(let x of[-1,1])s.b(c+x*.316,1.762,h,.035,1.85,.056,ir,ce)}else if(l==="desk"){s.b(c,.705,h,u-.15,1.16,m-.096,sr);for(let x=-2;x<=2;x++)s.b(c+x*.88,.748,h,.747,.72,m-.069,8671287);for(let x of[.255,1.16])s.b(c,x,h,u-.13,.052,m-.028,an);s.b(c,1.308,h,u,.152,m,11574136,ie),s.s(c-.826,1.43,h-.329,.212,.16,.212,an),s.b(c+.79,1.63,h,.724,.46,.1,ni,0,-.15),s.b(c+.79,1.45,h,.12,.2,.14,ni);for(let x=0;x<5;x++)s.b(c+r()-.62,1.397+x*.007,h+.153,.34,.007,.25,Ki,0,r()*.47)}else if(l==="mail"){s.b(c,1.54,h,u,2.77,m,sr),s.label(c,2.6,h-.288,3.23,.48,t.reception,nn);for(let x=-6;x<=6;x++)for(let p=0;p<4;p++)s.b(c+x*.39,1.139+p*.31,h-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+x*.39,1.09+p*.31,h-.301,.22,.105,.05,Ki,0,0,r()*.2),s.b(c+x*.39,1.265+p*.31,h-.305,.103,.042,.023,an)}else if(l==="sofa"){s.b(c,.46,h,u,.55,m,2242608),s.b(c,.948,h-.39,u,.74,.32,3165252);for(let x of[-1,1])s.b(c+x*1.63,.76,h,.27,.51,m,3426617);for(let x=-1;x<=1;x++)s.b(c+x,.72,h+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,an,0,nn/2),s.c(c,2.397,-9.63,1.064,.033,1.064,Ki,0,nn/2);for(let x=0;x<12;x++)s.b(c+.46*Math.sin(x*nn/6),2.397+.46*Math.cos(x*nn/6),-9.603,.036,.09,.02,ni,0,0,-x*nn/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,ni),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,ni)}else l==="table"&&(s.b(c,.443,h,u-.42,.57,m-.43,sr),s.b(c,.739,h,u,.132,m,8741195),s.b(c,.826,h,.44,.064,.31,Ki,0,.3));for(let l of[-6.65,-2.96,.73]){s.c(14.24,3.227,l,.075,.39,.075,an);for(let[c,h]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,l,h,.129,h,16768938,ce),s.c(14.24,c-.063,l,h+.04,.039,h+.04,an);n(14.24,2.653,l,3.19,ir,.64)}o(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,ie),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,ie),s.b(22.99,4.759,-10.126,9.23,.078,.29,an),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.33,2.37,-23.843,2.13,1.15,t.p1);for(let l of[12.26,15.75,19.49,23.17,26.71])s.b(l,.15,-21.22,.072,.018,5.51,12691295),l<23&&s.b(l,.151,-12.36,.072,.017,4.52,12691295);for(let l of[12.5,17.7,24.55]){s.b(l,3.234,-17,.63,.34,13.89,7632505,ie);for(let c of[-21.25,-16.88,-12.65])a(l,2.93,c,Ul,2.7)}for(let l of[-20.31,-19.82,-14.54])s.b(18.86,3.011,l,16.52,.127,.14,7946548);for(let{kind:l,x:c,z:h,w:u,d:m,h:x}of Qi)if(l==="pillar"){s.b(c,1.82,h,u,3.62,m,8618108,ie),s.b(c,.91,h,u+.044,1.53,m+.044,3158582);for(let p=0;p<4;p++)s.b(c,.42+p*.321,h,u+.058,.128,m+.058,13867828);s.b(c,1.776,h,u+.011,.158,m+.011,3306134);for(let p of[-1,1])s.label(c,2.27,h+p*.482,.718,.42,t.p1,p>0?0:nn)}else if(l==="island"){s.b(c,.355,h,u,.44,m,7698297,ie);for(let p of[-1,1]){s.b(c,1.55,h+p*1.43,2.54,1.95,2.11,3757650);for(let g of[-1,1]){for(let d=-4;d<=4;d++)s.b(c+g*1.29,1.49,h+p*1.43+d*.189,.213,1.36,.052,5862250);s.c(c+g*.72,2.81,h+p*1.43,.19,.58,.19,ni);for(let d=0;d<4;d++)s.c(c+g*.72,2.62+d*.121,h+p*1.43,.332,.054,.332,7440262);s.c(c+g*1.67,1.76,h+p*3.29,.12,3.26,.12,Ji),s.c(c+g*1.67,3.412,h+p*3.29,.117,.153,.117,16734234,ce)}for(let g of[.63,1.19,2.78])s.b(c+1.65*p,g,h,.058,.056,m-.23,Kt),s.b(c,g,h+3.3*p,u-.11,.056,.058,Kt);for(let g=0;g<29;g++)s.b(c+1.65*p,1.68,h-3.212+g*.23,.034,2.22,.034,Kt);for(let g=0;g<15;g++)s.b(c-1.61+g*.23,1.68,h+3.3*p,.036,2.22,.036,Kt);s.label(c,1.751,h+3.35*p,1.43,.764,t.live,p>0?0:nn),s.label(c+p*1.716,1.637,h,1.58,.43,t.danger,p*nn/2),n(c,3.164,h+p*1.38,3.82,4635391,.54)}}else if(l==="crate"){s.b(c,x/2+.134,h,u,x,m,7163959,ie);for(let p of[-1,1])s.b(c,.923,h+p*(m/2-.096),u+.031,x,.119,11239767),s.b(c+p*(u/2-.096),.923,h,.137,x,m+.03,10449228),s.b(c,.921+.669*p,h,u+.041,.113,m+.067,9660747),s.line([c+p*(u/2+.03),.25,h-m/2+.1],[c+p*(u/2+.03),1.563,h+m/2-.1],.113,9597526,0,!0),s.label(c,1.027,h+p*(m/2+.022),u*.47,.32,t.electric,p>0?0:nn)}o();for(let l of[-1,1]){s.frame(l*27.5,0,0,-l*nn/2,()=>{let c=l<0?[[-30.5,30.5]]:[[-30.5,ze.top-ze.half],[ze.top+ze.half,30.5]];s.b(0,8.856,-.43,61,11.7,.86,5589061,Bt);for(let[h,u]of c)s.b((h+u)/2,1.456,-.43,u-h,3.1,.86,5589061,Bt),s.b((h+u)/2,.59,.048,u-h,.151,.222,Kt);for(let h of[3.83,4.14,10.31,14.61])s.b(0,h,.048,59,.151,.222,Kt);for(let h=-5;h<=5;h++){let u=h*4.03;if(h===-4&&l===1)R0(i,e,t,n);else if(h%2===0){s.b(u,1.719,.04,3.53,3.23,.103,ni),s.b(u,1.698,.105,3.2,2.97,.04,4277575);for(let m=0;m<15;m++)s.b(u,.29+m*.193,.136,3.21,.042,.032,6711653);s.b(u,3.43,.27,3.83,.119,.73,Kt)}else{for(let m of[-1,1])s.c(u+m*.91,7.26,.116,.108,14.5,.108,Kt);s.b(u,1.61,.127,1.39,1.657,.21,4412753),s.label(u,1.72,.24,.857,.441,t.live)}for(let m of[5.46,8.47,11.97]){s.b(u,m,.045,2.49,1.687,.203,ni),s.b(u,m,.155,2.35,1.48,.062,r()<.095?10848355:1713713,on);for(let x of[-.58,.009,.58])s.b(u+x,m,.199,.077,1.52,.072,Kt);s.b(u,m,.201,2.39,.073,.077,Kt),s.b(u,m-.841,.156,2.59,.104,.41,7432544,ie)}}for(let h of[-14,-7,1,9,15])s.b(h,3.846,.691,.217,.15,1.49,ni),s.b(h,3.756,1.369,.737,.23,.479,Kt),s.b(h,3.616,1.369,.635,.087,.387,l*h>0?ir:Ul,ce),n(26.129*l,3.49,l*h,3.81,l*h>0?16753998:Ul,.69)});for(let c of l===1?[-6,6,14]:[-14,-5,7,13])for(let h of[0,.23])for(let u=0;u<9;u++){let m=x=>[l*(18.43+x*1.02),6.73+h-Math.sin(x*nn/9)*1.36,c+x*.246+h];s.line(m(u),m(u+1),.036,ni,0,!0)}for(let c=0;c<68;c++){let h=l*(18.8+r()*8.32),u=r()*35-17.42;s.b(h,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,ie,0,r()*nn)}for(let c of[-1,1]){if(l===1&&c===-1)continue;let h=l===1?18:c*19;s.label(l*22.81,2.52,h-c*.024,4.3,.79,t[l===1?"yard":"alley"],c===1?nn:0)}o()}}var Ln=Math.PI,Et=1448219,yt=4276549,di=9537657;var N0=15244081,zu=16774082;function F0(i=!1){let e=i?1024:2048,t=Qn(e,e),n=sn(753);i&&t.scale(.5,.5);let r={};function s(a,l,c,h,u,m,x,p,g=!0,d=!1){if(r[a]=[(l+2)/2048,1-(c+u-2)/2048,(h-4)/2048,(u-4)/2048],t.save(),t.translate(l,c),t.fillStyle=p,t.fillRect(0,0,h,u),t.beginPath(),t.rect(0,0,h,u),t.clip(),t.strokeStyle=x,t.shadowColor=x,t.shadowBlur=g?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,h-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=x,d)for(let f=0;f<m.length;f++){t.font="bold 177px sans-serif",t.fillStyle=f===2?"#ffa359":x,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(m[f],h/2,(f+.53)*u/m.length,h*.76)}else t.font=(a==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(m,h/2,u*.542,h*.92),g&&t.fillText(m,h/2,u*.542,h*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let f=0;f<h*u/220;f++)t.fillRect(n()*h,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let o=new Cn(t.canvas);return o.anisotropy=i?1:4,{map:o,uv:r}}async function z0(i,e,t,n){let r=sn(72),s=[],o=(p,g,d,f,_,y=.6)=>s.push({x:p,y:g,z:d,size:f,color:_,strength:y}),a=new tt,l=()=>{i.add(a.mesh(e)),a=new tt},c=new tt;c.b(0,-.031,-4,27,.06,85,4540496,m0);let h=c.mesh(e);i.add(h);function u(p,g,d,f){let _=p;for(let y=1;y<=12;y++){let v=y/12,S=[p[0]+v*(g[0]-p[0]),p[1]+v*(g[1]-p[1])-d*v*(1-v)*4,p[2]+v*(g[2]-p[2])];a.line(_,S,f,1381660,0,!0),_=S}}for(let p of[-1,1]){for(let g=-19;g<15;g++)if(a.b(8.46*p,.014,g*2,3.87,.253,1.979,7827818,ie),a.b(6.51*p,.036,g*2,.24,.27,1.988,9736330,ie),g%4===0){a.b(6.15*p,.006,g*2,.43,.02,.79,Et);for(let d=-4;d<=4;d++)a.b(6.15*p,.022,g*2+d*.08,.42,.016,.034,di)}for(let g=0;g<270;g++){let d=(r()**.42*8.5+1)*p,f=r()*54-31,_=Math.abs(d)>6.41?.164:.018;if(g%4===0)a.b(d,_,f,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,ie,0,r()*6);else{let y=.026+r()**4*.19;a.r(d,_,f,y*1.8,y,y*1.25,r()>.4?6710886:3682092,ie,0,r()*6,r())}}for(let g of[-28,-12,10,19])if(!ji.some(d=>d.side===p&&Math.abs(g+.75-d.z)<d.size/2+1.5))for(let d=0;d<6;d++){let f=p*(8.45+r()),_=g+1.55*r(),y=.45+r()*.46;a.r(f,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),a.c(f,.19+y,_,.18,.14,.18,1776672)}}for(let[p,g]of[[1,7],[-3,-16],[3,-28]]){a.c(p,.002,g,.95,.022,.95,yt),a.ring(p,.012,g,.86,.86,.089,Et,0,Ln/2);for(let d=-3;d<=3;d++)a.b(p+d*.086,.018,g,.03,.01,.54,Et)}l(),await n("Raising the storefronts",55);function m(p,g,d,f,_,y,v){let S=d*3.28+4.6,A=p==="hotel"?9732461:7170661,b=y?3.45:0,E=_&&p==="pharm";if(E){let U=De+.15+2.8;a.b(0,(S+U)/2,-4.08,g,S-U,8.16,f,Bt)}else v?(a.b(0,(S+4.72)/2,-4.08,g,S-4.72,8.16,f,Bt),p==="shop"&&a.b(0,4.07,-.154,g,1.3,.27,f,Bt)):_?T0(a,t,S,b,f):a.b(0,(S+b)/2,-4.08,g,S-b,8.16,f,Bt);a.b(0,y?3.59:2,.05,g,y?.84:4.01,.21,yt,ie);for(let U of[3.97,4.25,S-.68,S-.24,S])_&&U===4.25||(a.b(0,U,.13,g+.05,.18,.53,A,ie),a.b(0,U-.135,.22,g+.07,.07,.48,Et));let M=Math.max(2,Math.round(g/2.76)),w=g/M;for(let U=0;U<M;U++){let B=(U+.5)*w-g/2;if(!E&&(!y||Math.abs(B)-w/2>=y/2-.05)){a.b(B-w/2,2,.25,.34,4.08,.58,A,ie),a.b(B,1.74,.175,w-.38,2.84,.094,1053981,on);for(let X=-1;X<=1;X++)a.b(B+X*(w-.45)/2,1.72,.239,.065,2.91,.08,di);if(a.b(B,2.61,.245,w-.41,.1,.08,yt),p==="garage"||p==="shop"){a.b(B,1.73,.3,w-.31,2.93,.11,4407878);for(let X=0;X<14;X++)a.b(B,.41+X*.198,.37,w-.34,.047,.044,7630967)}else if(r()>.27)for(let X=0;X<3;X++)a.b(B,.73+.61*X,.31+X*.025,w-.1,.22,.072,X===0?7819834:5849908,ie,0,0,(r()-.5)*.44)}for(let X=0;X<d;X++){if(_&&X===0&&Math.abs(B)<1.3)continue;let H=5.86+X*3.28,K=r()<.09;a.b(B,H,.065,1.68,2.41,.17,Et),a.b(B,H,.173,1.39,2.12,.065,K?11961688:1054500,K?ce:on);for(let G of[-1,1])a.b(B+.79*G,H,.174,.12,2.27,.19,A,ie),a.b(B,H+G*1.173,.21,1.88,.145,.42,A,ie);if(a.b(B,H+.11,.23,1.51,.079,.102,yt),a.b(B,H,.23,.055,2.27,.08,yt),r()<.19&&X>0&&!_&&Math.abs(B)>3.3){a.b(B,H-.83,.47,1.02,.59,.69,8617589);for(let G=-2;G<=2;G++)a.b(B,H-.83+G*.084,.821,.89,.027,.015,yt)}}U%2===0&&a.b(B,S+.68,-1.5,1.9,1.26,1.5,yt)}let R=ts-Qt,D=De+.15;a.b(0,D-.051,R/2,g,.102,R,5263705,ie);for(let U of[-6.89,-3.44,0,3.44,6.89])a.b(U,D+.012,R/2,.052,.029,R,di);if(a.b(0,D+.008,R-.057,g,.023,.096,14791793),p==="hotel"||p==="theater"){a.b(0,3.56,1.49,g-.58,.88,2.75,5841956);for(let U of[3.08,3.23,3.95,4.08])a.b(0,U,1.59,g-.44,.058,2.74,16749384,ce);a.label(0,3.605,2.88,g*.62,.64,t[p==="hotel"?"laurel":"theater"]);for(let U=0;U<30;U++)a.s((U-14.5)*(g-.64)/30,3.13,2.89,.08,.08,.08,zu,ce);if(p==="hotel"){for(let U of[7.7,12.79])a.b(0,U,1.25,.3,.17,2.42,yt);a.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let U of[-1,1])a.label(U*.247,10.45,2.27,1.38,6.39,t.hotel,U*Ln/2),a.b(U*.23,10.45,3,.054,6.45,.054,16738116,ce);a.b(0,10.45,3,.092,6.41,.052,16729381,ce)}}else{for(let B=0;B<22;B++){let X=(B+.5-11)*g/22,H=B%3===0?10326660:p==="diner"?2114634:3291461;a.b(X,3.534,1.413,g/22,1.115,2.674,H),a.b(X,3.137,2.763,g/22,.316,.147,H)}if(a.b(0,3.67,2.768,g-.41,.793,.105,2106412),_&&p==="pharm")for(let B of[-1,1])a.b(B*5.58,3.66,2.839,.53,.15,.072,7929816,ce),a.b(B*5.58,3.66,2.837,.15,.53,.068,7929816,ce);if(a.label(0,3.656,2.836,Math.min(g-.6,p==="diner"?5.6:7.9),.706,t[p]),p==="diner"){for(let B of[3.21,4.09])a.b(0,B,2.837,g-.28,.049,.061,5373951,ce);a.b(-4.95,7.96,1.53,.28,.95,2.8,Et);for(let B of[-1,1])a.label(-4.95+B*.15,7.96,1.53,2.75,.83,t.cafe,B*Ln/2)}}a.c(g/2-.46,S/2,.32,.128,S,.128,Et);for(let U=0;U<5;U++)a.b(g/2-.46,U*3.19+.64,.32,.187,.12,.187,yt)}for(let p of[-1,1]){let g=p>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],d=[6637378,6448235,8411467,7628901,5457992];for(let f=0;f<5;f++){let _=-32+f*14+(p>0?1:6);a.frame(p*10.35,0,_,-p*Ln/2,()=>m(g[f],14,[6,4,6,4,6][f],d[f],p===-1&&_===2||p===1&&_===11,ji.find(y=>y.side===p&&y.z===_)?.size??0,p===-1&&_>=16)),l()}}w0(i,e),o(-13.62,6.19,2,3.4,16759648,.56),o(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let p of[-1,1]){for(let d=-3;d<=3;d++){let f=d*9,_=p*(39+r()*12),y=12+r()*27;a.b(f,y/2,_,9,y,9,4275776,Bt);for(let v=0;v<Math.floor(y/3.5);v++)for(let S=-1;S<=1;S++){let A=r()<.09;a.b(f+S*2.5,v*3.5+1.5,_-4.52*p,1.53,2.25,.12,A?13080418:Et,A?ce:on)}a.b(f,y+.8,_,4,1.6,4,yt),a.c(f-2,y+2,_,.13,6,.13,Et)}let g=p<0?-31.2:22.2;a.frame(0,0,g,p<0?0:Ln,()=>{let d=p>0?10.15:10.5;for(let f=-3;f<=3;f++){let _=Math.max(-d,f*3-1.5),y=Math.min(d,f*3+1.5);a.b((_+y)/2,.59,0,y-_-.02,1.18,.65,7762282,ie),a.b((_+y)/2,1.15,0,y-_,.18,.76,12558425),a.c(f*3,1.69,0,.09,3.5,.09,Et);for(let v=0;v<12;v++)for(let S of[-1,1]){let A=f*3+S*(v*.25-1.5),b=Math.max(0,-d-A*S),E=Math.min(1.5,d-A*S);b<E&&a.line([A+S*b,1.23+b*2.05/1.5,0],[A+S*E,1.23+E*2.05/1.5,0],.018,yt,0,!0)}}a.b(0,3.28,0,2*d,.054,.054,yt),a.label(0,1.92,.13,3.5,1.1,t.warning);for(let f of[-6,6])a.label(f,.68,.34,2.36,.5,t.danger),a.c(f,3.5,0,.2,.32,.2,16723474,ce),o(f,3.5,g,1.9,16720905)})}l();for(let[p,[g,d]]of ss.entries()){let f=Math.sign(g),_=g-f*1.02;a.c(g,3.5,d,.22,7,.22,5062711),a.c(g,.62,d,.38,1.3,.38,yt),a.b(g,6.78,d,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(a.c(g+y,6.94,d,.1,.33,.1,Et),p+2<ss.length){let[v,S]=ss[p+2];u([g+y,7,d],[v+y,7,S],.9+y*.22,.033)}p%2===0&&(u([g,6.5,d],[-g,6.65,d-7],1.28,.038),u([g,6.58,d],[-g,6.71,d-7],1.54,.018)),a.line([g,5.08,d],[_,5.96,d],.079,yt),a.b(_,5.97,d,.75,.17,.48,yt),a.b(_,5.846,d,.63,.084,.39,p===0||p===5?13627647:zu,ce),o(_,5.74,d,4.8,p===0||p===5?9293567:16757583,.74),o(_,5.79,d,1.6,16769442,.99),p%2&&(a.b(g,3.3,d,1.55,.42,.12,yt),a.label(g,3.3,d+.063,1.48,.39,t.st),a.b(g,2.26,d,.78,.78,.13,Et),a.label(g,2.26,d+.067,.75,.75,t.stop)),a.b(g,1.3,d,.25,.31,.25,N0)}for(let p of[5.6,7.9,10.2])o(7.6,p,-2.56,5,16722702,.4);o(8,3.1,-3,8,16734742,.41),o(-8.7,3.32,2,7,1697528,.44),l();function x(p){a.b(0,.5,0,2.36-.25,.32,5.5,Et),a.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,p),a.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,p,0,.064),a.b(0,1.33+.41,.06,2.36-.15,.91,1.84,p),a.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,on,-.34),a.b(0,1.33+.46,1.11,.04,.782,.058,Et,0,-.34),a.b(0,1.33+.895,.087,2.36+.025,.136,1.95,p),a.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Et,0,.12);for(let y of[-1,1])a.b(y*1.14,1.071,.02,.068,.094,2.78,di),a.b(y*1.191,1.798,-1.25,.041,1.45,.035,yt),a.b(y*1.195,2.41,-1.86,.048,.039,1.629,di),a.b(y*1.198,1.28,-1.86,.054,.094,1.627,yt),a.b(y*.987,1.363,1.385,.079,.061,.42,yt);a.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Et,on,.19);for(let y of[-1,1]){a.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,p,0,!0),a.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,on),a.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,p),a.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,di),a.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Et),a.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,yt),a.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Et),a.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,ce),a.b(y*.26,1.33+.16,1.184,.63,.035,.045,Et,0,0,0,.22),a.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,zu,ce,Ln/2),a.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,di),a.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,ce);for(let v of[-1,1]){let S=v*1.8399999999999999,A=(2.36/2-.104)*y,b=.494;a.b(A,b*1.8,S,.51,.24,b*2.37,p),a.c(A,b,S,b*2,.39,b*2,1053721,0,0,0,Ln/2),a.c(A+.201*y,b,S,b*1.21,.026,b*1.21,yt,0,0,0,Ln/2),a.ring(A+.22*y,b,S,b*1.22,b*1.22,.44,di,0,0,Ln/2);for(let E=0;E<6;E++)a.b(A+.24*y,b+Math.cos(E*Ln/3)*b*.34,S+Math.sin(E*Ln/3)*b*.34,.035,.054,.054,Et)}}{a.b(0,1.68,-1.85,2.36,1.84,1.76,p),a.b(0,2.58,-1.85,2.36+.04,.09,1.89,di);for(let y of[-1,1])a.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*Ln/2),a.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,di);a.b(0,2.398,.12,1.42,.152,.28,Et);for(let y=-2;y<=2;y++)a.b(y*.28,2.412,.23,.24,.12,.1,13458199)}a.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Et);for(let y=-2;y<=2;y++)a.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,di);a.b(0,.47,2.75+.075,2.36+.072,.163,.23,yt),a.b(0,.48,-2.75-.06,2.36+.045,.14,.18,yt),a.label(0,.47,2.75+.196,.45,.174,t.plate),a.label(0,.68,-2.75-.08,.45,.174,t.plate,Ln);{for(let y of[-.59,.59])a.b(y,.89,2.75+.25,.067,.86,.109,yt);a.b(0,1.28,2.75+.249,1.24,.067,.073,yt),a.b(0,.66,2.75+.249,1.24,.067,.073,yt)}}for(let{x:p,z:g,w:d,kind:f}of is){if(f==="divider"){a.b(p,.28,g,d,.56,.66,9209726,ie),a.b(p,.66,g,d,.399,.38,8552310,ie);for(let _ of[-1,1]){a.b(p,.687,g+_*.197,d,.26,.04,Et);for(let y=0;y<Math.floor(d/.38);y++)a.b(p-d/2+.21+y*.38,.687,g+_*.226,.169,.287,.021,N0,0,0,0,.49)}}else if(f==="bin"){a.b(p,.72,g,1.61,1.38,3.24,2510923),a.b(p,1.46,g,1.71,.16,3.37,Et);for(let _=-3;_<=3;_++)a.b(p,.76,g+_*.46,1.69,1.27,.057,4088920)}else{let _=f==="truck",y=f==="wreck",v=y?4471605:p>23?6255223:p>18?6567479:p>9?5398620:p>0?5466487:6960176;if(a.frame(p,Math.abs(p)>6.4?.14:0,g,_?0:y?-.056:Ln+(Math.abs(p)<6?.065:.016),()=>{_?(x(p>0?14276797:5857362),p>0&&E0(a,t)):Kr(a,v,y,t.plate)}),_&&p>0)for(let S of[-1,1])o(p+S*.89,2.43,g+.79,1.68,16754232,.67);if(_)for(let S of[-1,1])o(p+.88*S,1.11,g+3.01,3.3,16760675,.77),o(p+.88*S,1.11,g+3.03,1.4,16773044,.95)}l()}return await n("Opening the side streets",68),U0(i,e,t,o),{glows:s,floor:h,syncRecord:C0(i,e,o),syncItems:A0(i,e,t)}}function O0(i,e,t,n=!1){let r=sn(451),s={value:0},o={value:1},a=[],l=[];function c(x,p,g,d,f,_,y,v){(x===2||x===4?l:a).push([p,g,d,f,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,x,r(),r()])}for(let{x,y:p,z:g,size:d,color:f,strength:_}of t)c(0,x,p,g,d,d,f,_),_>.72&&c(0,x,p,g,d*1.4,d*.097,f,_*.5);for(let{x,z:p,kind:g}of is)if(g==="wreck"){for(let d=0;d<(n?48:85);d++){let f=.38+r()*1.42;c(1,x+r()*1.63-.815,1.02,p+1.61+(r()-.5)*1.29,f,f*(1.2+r()),16736263,.88)}for(let d=0;d<(n?18:32);d++)c(2,x+r()-.5,2.02,p+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let d=0;d<(n?44:88);d++)c(3,x+r()*2-1,1,p+1.65,.024,.11,16757290,.98);c(0,x,2,p+2.49,9,9,16731402,.65),c(0,x,1.55,p+2.49,4,4,16736267,.8)}for(let x=0;x<(n?16:28);x++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let x of[l,a]){let p=new Yo,g=new Gn(1,1);p.index=g.index,p.attributes=g.attributes;let d=new Zo(new Float32Array(x.flat()),12,1);p.setAttribute("origin",new ys(d,3,0)),p.setAttribute("size",new ys(d,2,3)),p.setAttribute("tint",new ys(d,4,5)),p.setAttribute("param",new ys(d,3,9)),p.instanceCount=x.length;let f=new Lt({transparent:!0,depthWrite:!1,blending:x===a?Zs:ki,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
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
      }`}),_=new Gt(p,f);_.frustumCulled=!1,_.renderOrder=x===a?4:3,i.add(_)}let h=[];for(let x=0;x<(n?1100:2600);x++){let p=r()*32-16,g=r()*17,d=r()*32-16;h.push(p,g,d,p,g,d)}let u=new It;u.setAttribute("position",new Je(h,3));let m=new Xs(u,new Lt({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:o},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return m.frustumCulled=!1,m.renderOrder=7,i.add(m),{clock:s,rain:m,rainOn:o}}var Nl=class{constructor(e,t,n){$(this,"renderer");$(this,"world",new Ws);$(this,"camera",new Ht(63,1,.045,150));$(this,"mirrorCam",new Ht);$(this,"target",new Kn(512,288,{depthBuffer:!0}));$(this,"material");$(this,"street");$(this,"fx");$(this,"quality",1);$(this,"w",1);$(this,"h",1);$(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new xl({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{si.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await xi("Painting street signs",26);let e=F0(this.compact);await xi("Creating road textures",37);let t=g0(this.compact?256:512);this.material=x0(e.map,t,this.target.texture),this.world.add(_0(t)),await xi("Building Mercer Street",47),this.street=await z0(this.world,this.material,e.uv,xi),await xi("Adding weather",71),this.fx=O0(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,o,a){let l=this.camera;l.position.set(e,t,n),l.rotation.set(s,-r,o,"YXZ"),l.fov!==a&&(l.fov=a,l.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:o}=this;this.fx.clock.value=o.uniforms.t.value=e;let a=r.position.y<-.36;this.fx.rain.visible=t&&!a,o.uniforms.wet.value=+t,o.uniforms.reflectOn.value=+(this.quality>0&&!a),this.quality>0&&!a&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,o.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,o.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var Fl=class{constructor(){$(this,"ctx");$(this,"master");$(this,"bed");$(this,"drops");$(this,"buffer");$(this,"muted",!1);$(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let o=e.createOscillator(),a=e.createGain();o.frequency.value=s,a.gain.value=s>90?.013:.036,o.connect(a).connect(this.bed),o.start()}for(let s of[310,2800]){let o=e.createBufferSource(),a=e.createBiquadFilter(),l=e.createGain();o.buffer=n,o.loop=!0,a.type="bandpass",a.frequency.value=s,a.Q.value=.43,l.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=l),o.connect(a).connect(l).connect(this.bed),o.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",o=0,a=0){let l=this.ctx;if(!l||!this.master||this.muted)return;let c=l.currentTime+o,h=l.createGain(),u=l.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,a)),h.connect(u).connect(this.master),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(r,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let m=l.createBufferSource(),x=l.createBiquadFilter();m.buffer=this.buffer,x.type="bandpass",x.frequency.setValueAtTime(e,c),x.frequency.exponentialRampToValueAtTime(t,c+n),m.connect(x).connect(h),m.start(c,Math.random()),m.stop(c+n+.01)}else{let m=l.createOscillator();m.type=s,m.frequency.setValueAtTime(e,c),m.frequency.exponentialRampToValueAtTime(t,c+n),m.connect(h),m.start(c),m.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,o=Math.hypot(r,s),a=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(o+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,a),this.note(1500,185,.145,.59,"noise",0,a),this.note(454,122,.122,.25,"triangle",.014,a),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,a);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let l=0;l<3;l++)this.note(520*2**(l/3),530*2**(l/3),.26,.136,"sine",l*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,a),this.note(360,114,.38,.2,"noise",.06,a);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,a),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,a);break;case"growl":{let l=.29/(1+o*.055);this.note(253,56,.85,l*2.6,"noise",0,a),this.note(91+Math.random()*46,44,.74,l*.41,"sawtooth",.02,a),this.note(288,59,.61,l*.67,"triangle",.07,a);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[l,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",l*.13);break}}};var qn=i=>document.getElementById(i),zl=class{constructor(e,t){$(this,"keys",new Set);$(this,"clicks",new Set);$(this,"touch",po);$(this,"stickX",0);$(this,"stickY",0);$(this,"jump",!1);$(this,"reload",!1);$(this,"single",!1);$(this,"melee",!1);$(this,"duck",!1);$(this,"aim",!1);$(this,"locked",!1);$(this,"firstMotion",!1);$(this,"hooks");$(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let o=new Map;function a(_,y){o.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let l=_=>{if(!n()||this.locked)return;let y=o.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,S=_.clientY-y.y;y.moved+=Math.hypot(v,S),y.x=_.clientX,y.y=_.clientY,this.look(v,S,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||a(_,e))}),e.addEventListener("pointermove",l),e.addEventListener("pointerup",_=>{let y=o.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=qn("stick"),h=c.querySelector("i"),u=-1,m=-1,x=-1,p=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,S=(_.clientX-y.x-y.width*.5)/v,A=(_.clientY-y.y-y.height*.5)/v,b=Math.max(1,Math.hypot(S,A));this.stickX=S/b,this.stickY=A/b,h.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,a(_,c),p(_))},c.onpointermove=p;let g=qn("fire");g.onpointerdown=_=>{n()&&(m=_.pointerId,a(_,g),this.clicks.add(5),this.single=!0)},g.onpointermove=l;let d=qn("meleeBtn");d.onpointerdown=_=>{n()&&(x=_.pointerId,a(_,d),this.melee=!0,this.clicks.add(6))},d.onpointermove=l;let f=_=>{_.pointerId===x&&(this.clicks.delete(6),x=-1),o.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,h.style.transform="",u=-1),_.pointerId===m&&(this.clicks.delete(5),m=-1)};d.addEventListener("lostpointercapture",f),window.addEventListener("pointercancel",f),window.addEventListener("pointerup",f),qn("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,qn("duckBtn").classList.remove("active")},qn("reloadBtn").onpointerdown=()=>this.reload=!0,qn("aimBtn").onpointerdown=()=>qn("aimBtn").classList.toggle("active",this.aim=!this.aim),qn("duckBtn").onpointerdown=()=>qn("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=Vt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,qn("duckBtn").classList.remove("active"),qn("aimBtn").classList.remove("active"),qn("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=yf();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var Ol=class{constructor(e){$(this,"geometry",new It);$(this,"lines");$(this,"points",new dn(new Float32Array(384),3).setUsage(iu));$(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Xs(this.geometry,new Fr({transparent:!0,depthWrite:!1,blending:Zs})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new z((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new z(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let o=0,a=c=>this.points.setXYZ(o++,c.x,c.y,c.z),l=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let h=r;for(let u=1;u<=13;u++){let m=r.clone().lerp(s,u/13);u!==13&&m.add(new z(l(.09),l(.09),l(.09))),a(h),a(m),h=m}}for(let c=0;c<22;c++)a(s),a(s.clone().add(new z(l(.7),l(.65),l(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ce=i=>document.getElementById(i),At=i=>document.querySelector(i),mn=(i,e)=>{Ce(i).textContent!==e&&(Ce(i).textContent=e)},Qr=i=>String(i).padStart(2,"0"),Ou=(i,e,t)=>{Ce(i).title=t,Ce(i).setAttribute("aria-label",t),At("#"+i+" use").setAttribute("href","#"+e)},Bl=At("#view");async function V2(){let i=new Fl,e=new pa(At("#song"),i);await xi("Starting the 3D view",14),Bl.addEventListener("webglcontextlost",L=>{L.preventDefault();let N=document.querySelector("dialog[open]");N&&N.close(),document.exitPointerLock?.(),e?.stop(),si.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let t=Bl.getContext("webgl2",{alpha:!1,antialias:!Ds,powerPreference:Ds?"default":"high-performance"});if(!t){si.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}y0(At("#title"),Ds);let n=new Nl(Bl,t,Ds);await n.prepare(),await xi("Preparing the infected",78);let r=new Tl(n.world,n.material),s=new El(n.material),o=new Ol(n.world),a=new gr(!0);for(let[L,N]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let ae=a.add(L,N);ae.yaw=Math.atan2(-.7-L,14.6-N),ae.walk=2*ae.id}let l=new gr,c="home",h=()=>c==="play",u=0,m=0,x=0,p=0,g=0,d=0,f=!0,_=At("#dialog"),y=At("#blockMap"),v=-1;function S(){return Qe(l.p)||![0,3,7].includes(mi(l.p))}let A={quality:Ds?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},b={...A},E=po?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(b,JSON.parse(localStorage.getItem(E)||"{}"))}catch{}oh&&(b.quality=0,b.rain=!1);let M=new zl(Bl,{active:h,game:()=>l,pause:()=>B(),summon:()=>X(),sens:()=>b.sens/100});function w(){b.quality=Number.isFinite(b.quality)?Vt(Math.round(b.quality),0,2):A.quality,n.quality!==b.quality&&(n.quality=b.quality,n.resize()),i.muted=b.muted,i.volume=b.vol/100,e.mix(b.music/100),i.levels(h(),b.rain,S());let L=b.vol===0||b.muted;Ou("mute",L?"muted":"speaker",L?"Enable sound":"Mute sound");for(let N of["quality","sens","vol","music"])At("#"+N).value=String(b[N]);for(let N of["rain","bob","meter"])At("#"+N).checked=b[N];Ce("fps").hidden=!b.meter;try{localStorage.setItem(E,JSON.stringify(b))}catch{}f=!0}for(let L of["quality","sens","vol","music"]){let N=At("#"+L);N.oninput=()=>{b[L]=Number(N.value),L==="vol"&&(b.muted=!1),w()},L==="vol"&&(N.onchange=()=>{i.start(),w(),i.click()})}for(let L of["rain","bob","meter"]){let N=At("#"+L);N.onchange=()=>{b[L]=N.checked,w()}}Ce("defaults").onclick=()=>{Object.assign(b,A),w()},Ce("mute").onclick=()=>{i.start(),b.vol?b.muted=!b.muted:(b.vol=65,b.muted=!1),w(),i.click()},Ce("fullscreen").hidden=!document.fullscreenEnabled,Ce("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ce("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let L=!!document.fullscreenElement;Ou("fullscreen",L?"shrink":"expand",L?"Exit full screen":"Full screen")});for(let L of document.querySelectorAll("[data-panel]"))L.onclick=()=>{Ce("options").hidden=L.dataset.panel!=="options",Ce("controls").hidden=L.dataset.panel!=="controls",_.showModal(),_.scrollTop=0};_.onclick=L=>{if(L.target===_){let N=_.getBoundingClientRect();(L.clientX<N.left||L.clientX>N.right||L.clientY<N.top||L.clientY>N.bottom)&&_.close()}},Ce("closeDialog").onclick=()=>_.close(),document.addEventListener("click",L=>{L.target.closest("button")&&!h()&&(i.start(),i.levels(!1,b.rain),i.click())});function R(){let L=c==="home",N=h();if(Ce("home").hidden=!L,Ce("intermission").hidden=L||N,Ce("overlay").hidden=N,Ce("hud").hidden=!N,Ce("pauseBtn").hidden=!N,Ce("mapBtn").hidden=!N,Ce("summon").hidden=l.mode!=="field",Ce("damage").style.opacity="0",N||M.release(),!N&&!L){let ae=l.mode==="field",xe=l.state==="won",ee=l.state==="lost";mn("runName",ae?"Field Test":"The Blackout"),mn("endTitle",xe?"Survived":ee?"Overrun":"Paused"),mn("results",(ae?"":"Wave "+Qr(l.wave)+"  /  ")+l.kills+" down  /  "+Math.floor(l.time/60)+":"+Qr(Math.floor(l.time%60))),At("#continue span").textContent=xe?"Go endless":ee?"Try again":"Resume",Ce("again").hidden=ee,At("#again span").textContent=ae?"Reset test":"Restart run"}(L||c==="end")&&e.stop(),e.setActive(N),i.levels(N,b.rain,S()),u=performance.now(),m=0,f=!0,document.activeElement?.blur()}function D(L=!1){e.stop(),l=new gr(L),o.ttl=0,U()}function U(){c="play",i.start(),R(),i.click(),M.capture()}function B(){h()&&(c="paused",R())}function X(){h()&&l.mode==="field"&&l.summon()}let H=!1;function K(){y.open&&(y.close(),H&&c==="paused"&&!document.hidden&&U())}function G(){if(_.open||y.open||!Ce("boot").hidden)return;H=h(),H&&B();let L=c==="home"?0:Qe(l.p)?6:mi(l.p),N=l.mode==="field"&&c==="paused",ae=N?I=>{l.relocate(I)&&(H=!0,o.ttl=0,K())}:void 0,xe=At("#floorPlan"),ee=c==="home"?ln[0]:l.p,Re=c==="home"?"search":l.task;Sf(xe,ee,L,ae,Re),Ce("routeCaption").hidden=Re==="search"||Qe(ee),At("#routeCaption b").textContent=Re==="open"?"Truck 04 open":"Truck 04 \xB7 rear",xe.style.cursor=N?"pointer":"default";let St=Ce("destinations");St.replaceChildren(),ln.forEach(({name:I,color:qe},Oe)=>{let Te=document.createElement(N?"button":"div"),_e=document.createElement("b");_e.textContent=String(Oe+1),_e.style.backgroundColor=qe,Te.classList.toggle("here",Oe===L),Te.append(_e,document.createTextNode(I)),ae&&(Te.setAttribute("aria-label","Travel to "+I),Te.onclick=()=>ae(Oe)),St.append(Te)}),mn("where",c==="home"?"Start on Mercer Street":ya(l.p)??ln[L].name),Ce("drills").hidden=!N,Ce("truckTest").hidden=Re!=="carrying",Ce("truckTest").onclick=()=>{!N||!l.truckTest()||(H=!0,o.ttl=0,K())},Ce("mapHelp").hidden=N,Ce("practice").onclick=()=>{!N||!l.practice()||(H=!0,o.ttl=0,K())},mn("mapHelp",N?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),At("#mapReturn span").textContent=H?"Resume":"Back",y.showModal(),y.scrollTop=0}Ce("mapReturn").onclick=K,y.oncancel=L=>{L.preventDefault(),K()},Ce("mapBtn").onclick=Ce("mapLink").onclick=G,window.addEventListener("keydown",L=>{L.code!=="KeyM"||L.repeat||L.metaKey||L.altKey||L.ctrlKey||(L.preventDefault(),y.open?K():G())}),Ce("pauseBtn").onclick=B,Ce("start").onclick=()=>D(),Ce("field").onclick=()=>D(!0),Ce("summon").onclick=X;let se=Ce("jukebox");function fe(){!h()||!$l(l.p)||(i.click(),e.toggle(),se.blur())}se.onclick=fe,window.addEventListener("keydown",L=>{L.code==="KeyJ"&&!L.repeat&&!L.metaKey&&!L.ctrlKey&&!L.altKey&&fe()}),Ce("again").onclick=()=>D(l.mode==="field"),Ce("continue").onclick=()=>{if(l.state==="lost")return D();l.state==="won"&&(l.endless=!0,l.nextWave()),U()},Ce("mainMenu").onclick=()=>{c="home",o.ttl=0,R()};let he=At("#direction").getContext("2d"),Ve="";function rt(){let L=l,N=L.p,ae=L.mode==="field";mn("wave",ae?"Field test":"Wave "+Qr(L.wave)),mn("left",L.remaining+" infected");let xe=Qe(N)?6:mi(N);xe!==v&&(v=xe,i.levels(!0,b.rain,S())),mn("area",ya(N)??ln[v].name),mn("capacity","/ "+L.capacity),Ce("job").hidden=L.task==="search";let ee=L.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";At("#job span").textContent!==ee&&(At("#job span").textContent=ee),Ce("job").classList.toggle("done",L.task==="open");let Re=L.climbTarget(),St=L.standing(),I=Ce("actionCue"),qe="",Oe=M.touch?"Tap":"Space";N.climb?.ride?qe=N.climb.ride.up?"Going up":"Going down":N.climb?qe="Climbing":Re?.ride?qe=(M.touch?"Ladder":Oe+" / Ladder")+(Re.ride.up?" up":" down"):Re?qe=(M.touch?"\u2191":"Space")+"  /  Climb "+Re.surface.label:Hl(N)?qe="Service door \xB7 Locked":L.notice>0?qe=L.objective:L.atTruck&&L.task==="search"?qe="Locked \xB7 Dispatch key required":L.task==="search"&&N.y>=De&&gi(N)?.side===-1?qe="Collect the key":ae&&St&&!ya(N)&&(qe=St.label),I.hidden=!qe||!!N.reload||!!N.swing,qe&&At("#actionCue span").textContent!==qe&&(At("#actionCue span").textContent=qe);let Te=Re?.ride?Re.ride.up?"Ladder up":"Ladder down":Re?"Climb":"Jump";Ve!==Te&&(Ve=Te,Ou("jumpBtn",Re?.ride?"ladder":Re?"climb":"jump",Te),Ce("jumpBtn").classList.toggle("available",!!Re),Ce("jumpBtn").classList.toggle("down",Re?.ride?.up===!1));let _e=Hl(N)?"serviceKey":Re?.ride||N.climb?.ride?"ladder":Re||N.climb||!L.notice&&!L.atTruck&&!gi(N)?"climb":"serviceKey",dt=At("#actionCue use");dt.getAttribute("href")!=="#"+_e&&dt.setAttribute("href","#"+_e),Ce("meleeBtn").classList.toggle("striking",N.swing>.15),Ce("meleeBtn").classList.toggle("contact",N.impact>0),mn("hp",String(N.hp)),mn("charge",Qr(N.charge)),At("#health div").style.width=N.hp+"%",At("#health div").style.background=N.hp<=40?"var(--ember)":"var(--paper)",Ce("charge").style.color=N.charge<6?"var(--ember)":"var(--paper)",Ce("damage").style.opacity=String(Math.max(N.hurt*1.74,N.hp<=20?.28:0)),Ce("reticle").style.opacity=String(1-N.aim),Ce("reticle").style.transform="translate(-50%,-50%) scale("+(1+N.kick*.6+.17*N.moving)+")",Ce("hitmark").style.opacity=String(N.hit*9),Ce("hitmark").style.color=N.impact>0?"#ffbd75":N.critical?"#ff7034":"white",Ce("loadingCell").hidden=N.reload===0||!!N.swing||!!N.climb,At("#loadingCell i").style.width=(1-N.reload/So)*100+"%",mn("callout",L.delay>0?(L.wave===1?"Survive "+uh+" waves":"Wave "+Qr(L.wave-1)+" clear")+"  \xB7  "+Math.ceil(L.delay):"");let ye="";L.time<7&&(M.touch?ye=L.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":M.locked?ye=ae?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":ye="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let He=$l(N);if(se.hidden=!He,He){mn("jukeAction",e.action);let pt=Math.floor(e.time),xt=Math.floor(pt/60)+":"+Qr(pt%60);mn("jukeTitle",e.failed?"Audio unavailable":e.engaged?e.muted?"Muted":e.playing?"tronnald  \xB7  "+xt:"Loading record\u2026":"Stratospheric Dogfight"),se.classList.toggle("spinning",e.playing),Ce("jukeTime").style.transform="scaleX("+(e.duration?e.time/e.duration:0)+")"}Ce("help").hidden=!ye||He,mn("help",ye),he.clearRect(0,0,360,360);for(let pt of L.mobs)if(pt.hp>0){if(Qe(pt)!==Qe(N)&&Math.abs(pt.y-N.y)>2.2)continue;let xt=pt.x-N.x,P=pt.z-N.z,T=Math.hypot(xt,P),V=Math.atan2(xt,-P)-N.yaw;if(Math.cos(V)>.76&&T>2)continue;he.save(),he.translate(180,180),he.rotate(V),he.fillStyle=T<3?"#ff4917":T<9?"#ff8242":"#f4e7c8",he.globalAlpha=Vt(1.1-T*.035,.42,.97),he.beginPath(),he.moveTo(0,-169),he.lineTo(-10,-150),he.lineTo(0,-155),he.lineTo(10,-150),he.closePath(),he.shadowColor="black",he.shadowBlur=5,he.fill(),he.restore()}}function at(L){let N=n.material.uniforms,ae=n.w/n.h;if(n.street.syncItems(c==="home"?a:l),n.street.syncRecord(e.playing,e.time,e.pulse()),c==="home"){let xe=ae<1?.216-ae*.45:-.06;n.view(-.7,1.26,14.6,xe+.008*Math.sin(x*.23),ae<1?.134:.078,0,ae<1?72:60);for(let ee of a.mobs)ee.walk=ee.id*2+Math.sin(x*1.84+ee.id)*.24;r.update(a.mobs,x+1.5),N.flash.value=0,o.update(0),n.draw(x+.43,b.rain)}else{let xe=l,ee=xe.p,Re=b.bob?ee.moving*(1-ee.aim):0;r.update(xe.mobs,xe.time);let St=(ae<1?77:65)-ee.aim*20;n.view(ee.x,ee.y+ee.eye+zt(ee.x)+Math.sin(2*ee.bob)*.021*Re-(b.bob?ee.land*.052:0),ee.z,ee.yaw,ee.pitch,.008*Re*Math.cos(ee.bob)+(b.bob?ee.impact*.096:0),St),N.pulse.value.set(ee.x+Math.sin(ee.yaw),ee.y+ee.eye+zt(ee.x)-.1,ee.z-Math.cos(ee.yaw)),N.flash.value=ee.flash/.075,o.update(L);for(let I of xe.effects)i.play(I,xe),["hit","kill","impact"].includes(I.kind)&&o.fire(I,n.camera,ee.aim);xe.effects.length=0,n.draw(xe.time,b.rain),s.draw(n.renderer,xe,ae),h()&&rt()}}function $e(L){if(si.stopped()||(requestAnimationFrame($e),document.hidden)||!h()&&!f&&(c!=="home"||_.open||y.open||L-p<1e3/(Ds?15:24)))return;let N=Vt((L-u)/1e3,0,.12);if(u=L,p=L,f=!1,h()){for(m+=N;m>=Mo;)l.tick(M.read(Mo)),m-=Mo;l.state!=="running"&&(c="end",R())}else c==="home"&&(x+=N);at(N),d++,L-g>700&&(mn("fps",Math.round(d*1e3/(L-g))+" FPS"),d=0,g=L)}if(window.addEventListener("resize",()=>{n.resize(),f=!0}),w(),R(),await xi("Lighting Mercer Street",92),at(0),t.isContextLost())throw new Error("Lost graphics context at startup");si.ready(),g=u=performance.now(),requestAnimationFrame($e)}V2().catch(i=>{console.error(i),si.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
