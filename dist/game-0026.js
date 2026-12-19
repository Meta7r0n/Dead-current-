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
"use strict";(()=>{var qd=Object.defineProperty;var Yd=(i,e,t)=>e in i?qd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var $=(i,e,t)=>Yd(i,typeof e!="symbol"?e+"":e,t);var ct={west:-27.5,east:27.5,north:-31,south:22},H={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},Wt=(H.north+H.south)/2,Xt=({x:i,z:e})=>i>=H.start&&i<H.end&&e>H.north&&e<H.south,Vs=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],$h={x:Vs[2].x,z:Vs[2].z+.55,y:Vs[2].h+.03},Pe={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},Cr=i=>i<-10&&i>-18.5?Pe.back:ct.south,sl=[-1,1].map(i=>({kind:"hoist",x:Pe.x+i*Pe.post,z:Pe.carZ,w:.57,d:.7,h:4.16})),rl=[{kind:"toolwall",x:Pe.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...sl],Rr=[{x:Pe.x,z:Pe.carZ,w:2.04,d:4.62,bottom:Pe.rise+.21,h:Pe.rise+.96},{x:Pe.x,z:Pe.carZ+.17,w:1.84,d:2.51,bottom:Pe.rise+.96,h:Pe.rise+1.52},...[-1,1].flatMap(i=>[{x:Pe.x+i*1.2,z:Pe.carZ,w:1.23,d:1.95,bottom:Pe.rise-.012,h:Pe.rise+.23},...[-1.388,1.471].map(e=>({x:Pe.x+i*.98,z:Pe.carZ+e,w:.27,d:.75,bottom:Pe.rise,h:Pe.rise+.77}))])],Ni=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],nn=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Arcade",short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff"},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Hn({x:i,z:e}){return Math.abs(i)<10?0:i<0?i<-18.5?3:e<-5?2:e>9?4:1:e<-10?6:i>18.5?7:e<4?5:8}var fs=[];function Et(i,e,t,n,r="brick",s=4.18){fs.push({x:(i+e)/2,z:(t+n)/2,w:e-i,d:n-t,finish:r,h:s})}Et(-27.5,-10,-31,-19,"brick",10);Et(-27.5,-18.5,19,22,"brick",10);Et(10,27.5,-31,-24,"concrete",9);Et(10,27.5,18,22,"brick",9);for(let i of Ni){let e=i.z-i.size/2,t=i.z+i.size/2,n=i.side<0,r=n?-18.5:10,s=n?-10:18.5,a=Math.max(i.z-7,n?-19:-24),o=Math.min(i.z+7,n?19:18);if(i.id==="pharm"){Et(10,18.5,a,H.storeNorth,"shop"),Et(H.back,18.5,H.storeNorth,e,"rear");for(let[h,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Et(h,c,H.storeSouth,e,"partition");Et(10,18.5,t,H.north,"partition"),Et(10,18.5,H.south,o,"shop"),Et(H.end,18.5,H.north,H.south,"rear",4.06)}else if(i.id==="auto"){for(let[h,c]of[[r,Pe.x-Pe.width/2],[Pe.x+Pe.width/2,s]])Et(h,c,e-.29,e,"partition"),Et(h,c,t,t+.29,"partition");for(let[h,c]of[[r,r+.36],[s-.36,s]])Et(h,c,9.05,e,"shop"),Et(h,c,t,Pe.back,"shop",5);Et(r,s,Pe.back-.3,Pe.back,"concrete",5)}else if(i.id==="rialto")Et(r,s,a,e,"partition"),Et(r,s,t,o,"partition");else for(let h of[!0,!1]){if(!h&&i.id==="garage")continue;let c=n===h?s-.34:r;Et(c,c+.34,a,e,h?"shop":"rear"),Et(c,c+.34,t,o,h?"shop":"rear")}}Et(-18.5,-10,-5.04,-4.75,"partition");Et(-18.5,-10,8.75,9.05,"partition");Et(10,18.5,-10.16,-9.8,"partition");Et(10,18.5,3.75,4.08,"partition");var ds={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},Fi=[...Vs,...rl,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},ds,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(i=>[-6.02,-.06].map(e=>({kind:"column",x:i,z:e,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(i=>[-21.2,-12.6].map(e=>({kind:"pillar",x:i,z:e,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],jh=[...[-8.4,0,8.4].flatMap(i=>[-30.4,21.4].map(e=>({x:i,z:e}))),...[-9.35,9.35].flatMap(i=>[-21,-6,12].map(e=>({x:i,z:e}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],Lt=i=>Math.max(0,Math.min(.15,(Math.abs(i)-6.1)*.25));function ol(i){let e=ds.x-i.x,t=ds.z-ds.d/2-i.z;return!i.climb&&i.y<.75&&t>0&&Math.hypot(e,t)<=2.36&&Math.sin(i.yaw)*e-Math.cos(i.yaw)*(t+.22)>.67*Math.hypot(e,t+.22)&&i.pitch<.69&&i.pitch>-1.33}var Po=class{constructor(e,t){$(this,"media");$(this,"sound");$(this,"mixer");$(this,"analyser");$(this,"bins",new Uint8Array(128));$(this,"serial",0);$(this,"requested",!1);$(this,"active",!1);$(this,"volume",.6);$(this,"level",0);$(this,"failed",!1);this.media=e,this.sound=t,e.onended=()=>{e.ended&&this.stop()},e.onerror=()=>{this.requested&&e.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let e=this.sound.ctx;if(!(!e||!this.sound.master||this.mixer))try{let t=e.createGain(),n=e.createAnalyser();n.fftSize=256,n.minDecibels=-68,n.maxDecibels=-8,n.smoothingTimeConstant=.42,e.createMediaElementSource(this.media).connect(n).connect(t).connect(this.sound.master),this.analyser=n,this.mixer=t}catch{}}mix(e){this.volume=e,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*e,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=e*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(e){e!==this.active&&(this.active=e,this.requested&&(e?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let e=++this.serial,t=this.media;this.sound.start(),(!t.getAttribute("src")||t.error)&&(t.src=t.dataset.track),this.connect(),this.mixer&&(t.muted=!1,t.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{t.play().catch(()=>{e===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let e=(this.bins[0]+this.bins[1]+this.bins[2])/765,t=Math.max(0,Math.min(1,(e-.41)*2.6));return this.level+=(t-this.level)*(t>this.level?.82:.32),this.level}};var Le=4.06,iu=3.28,qt=7.51,zi=10.35,Zd=9.14,Oi=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],Xs={x:-14.22,z:2,y:Le},gn={x:4.35,z:-1.68};function ei(i){if(i.x>zi-.23&&i.x<=H.back&&i.z>=H.stockNorth&&(i.z<=H.north||i.z<=H.south&&i.x>=H.end))return Oi[1];if(-i.x>zi-.23&&-i.x<16.12&&Math.abs(i.z-Oi[0].z)<4.14)return Oi[0]}function Ir(i,e,t,n,r,s,a){return{x:i,z:e,w:t,d:n,h:r,host:{x:i,z:e,w:t,d:n,h:r,kind:s},label:a}}var Pr=[-1,1].map(i=>Ir(i*(qt+zi)/2,-4.5,zi-qt,53,Le,"awning","Awning")),ll=[Ir(-13.1,2,6,8.2,Le,"office",Oi[0].name),Ir((10.1+H.back)/2,(H.stockNorth+H.south)/2,H.back-10.1,H.south-H.stockNorth,Le,"office",Oi[1].name)],hl=[{x:(10+H.back)/2,z:(H.stockNorth+H.north)/2,w:H.back-10,d:H.north-H.stockNorth,h:Le},{x:(H.end+H.back)/2,z:Wt,w:H.back-H.end,d:H.south-H.north,h:Le}],Qh=(H.end-H.start)/H.steps,No=Array.from({length:H.steps},(i,e)=>({x:H.start+(e+.5)*Qh,z:Wt,w:Qh,d:H.south-H.north,h:Le*(e+1)/H.steps})),Lr=i=>Math.max(0,Math.min(Le,(i-H.start)*Le/(H.end-H.start))),Jd=Ir((H.start+H.end)/2,Wt,H.end-H.start,H.south-H.north,Le,"stairs","Pharmacy stairs");function su(i){return{...Jd,h:Lr(i)}}var Dr=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(i=>({...i,floors:Array.from({length:i.count},(e,t)=>Ir(i.side*(qt+zi)/2,i.z,zi-qt,5.88,Le+(t+1)*iu,"escape",i.name+" \xB7 L"+(t+2)))})),ru=[...Pr,...ll,...Dr.flatMap(i=>i.floors)],ps=Dr.flatMap(i=>{let e=Pr.find(t=>t.x*i.side>0);return i.floors.map((t,n)=>{let r=n%2===0?-1:1,s=i.side*Zd,a=i.z+r*1.86,o=n===0?e:i.floors[n-1],h={x:s,z:a,w:1.26,d:1.34,h:t.h},c=a+r*.55,l=i.z+r*.77;return{tower:i,index:n+1,dir:r,x:s,z:a,plane:c,approach:l,low:o,high:t,side:i.side,hole:h}})}),Hs=new Map([[ll[1],hl]]);for(let i of ps){let{high:e,hole:t}=i,n=e.x-e.w/2,r=e.x+e.w/2,s=e.z-e.d/2,a=e.z+e.d/2,o=t.x-t.w/2,h=t.x+t.w/2,c=t.z-t.d/2,l=t.z+t.d/2,u=(g,m,p,x)=>({x:(g+m)/2,z:(p+x)/2,w:m-g,d:x-p,h:e.h});Hs.set(e,[u(n,r,s,c),u(n,r,l,a),u(n,o,c,l),u(h,r,c,l)])}var ou=(i,e,t)=>Math.abs(i.x-e.x)<e.w/2+t-1e-6&&Math.abs(i.z-e.z)<e.d/2+t-1e-6;function Gs(i,e,t=i.y){if(Xt(i)||t<Le-1e-5||Math.abs(i.x)<qt-e)return;let n;for(let r of ru)r.h<=t+1e-5&&Math.abs(i.x-r.x)<r.w*.5+e&&Math.abs(i.z-r.z)<r.d*.5+e&&(!Hs.has(r)||Hs.get(r).some(s=>ou(i,s,e)))&&(!n||n.h<r.h||r.host.kind==="office")&&(n=r);return n}function eu(i){let e=i.x<0?-1:1;return Dr.filter(t=>t.side===e).reduce((t,n)=>Math.abs(t.z-i.z)<Math.abs(n.z-i.z)?t:n)}function Fo(i){if(i.x<-10&&i.x>-18.5&&i.y<Le&&i.z>9.05){if(i.z<Pe.parts)return"East End \xB7 Parts";if(i.z>Pe.bay)return"East End \xB7 Lift bay"}if(Xt(i))return"Pharmacy stairs";if(i.y<Le&&i.x>10&&i.x<=H.back&&i.z>H.storeNorth&&i.z<H.storeSouth)return"Pharmacy";if(i.climb?.ride)return i.climb.ride.ladder.tower.name+" \xB7 Ladder";if(i.y>=Le-.001)return ei(i)?.name??Gs(i,.32)?.label}function au(i,e){return{x:i.x,z:i.approach,surface:e?i.high:i.low,ride:{ladder:i,up:e}}}function ul(i,e){if(!i.grounded||i.climb||i.y<Le-.001)return null;for(let t of ps){let n=Math.abs(i.y-t.low.h)<.01;if(!n&&Math.abs(i.y-t.high.h)>.01)continue;let r=(i.z-t.tower.z)*t.dir;if(!(-Math.cos(e)*t.dir<.56||Math.abs(i.x-t.x)>.64||r<.28||r>2.13))return au(t,n)}return null}var al=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)};function cu(i){let e=i.climb,{ladder:t}=e.ride,n=e.progress,r=al(n/.2),s=al((n-.8)/.2);i.x=e.from.x+(t.x-e.from.x)*r,i.z=e.from.z+(t.z-e.from.z)*r+(e.z-t.z)*s;let a=al((n-.21)/.58);i.y=e.from.y+(e.surface.h-e.from.y)*a+.045*Math.sin(Math.PI*n)}function lu(i,e,t,n){let r=Math.sign(i.x),s=Math.hypot(e,t);if(e*r<.32*s||!s||i.y>=Le||i.y<2.25)return null;let a=qt-.32-Math.abs(i.x);if(a<-.03||a>n*e*r/s)return null;let o=i.z+Math.max(0,a+.27)*t/(e*r);return o<ct.north+.34||o>ct.south-.34?null:{x:r*(qt+.52),z:o,surface:Pr[r===1?1:0]}}var Ws=[],fl=[];function mn(i,e,t,n,r,s=3.75,a=30){Ws.push({x:i*(e+t)*.5,z:(n+r)*.5,w:t-e,d:r-n,h:a,bottom:s})}for(let{side:i,z:e}of Oi){if(mn(i,10,10.45,-31,e-1.28,3.75,Le+2.8),mn(i,10,10.45,e+1.28,22,3.75,Le+2.8),mn(i,10,18.5,-31,22,Le+2.8),i===1){mn(1,10.38,18.5,-31,H.stockNorth),mn(1,10.38,18.5,H.south,22),mn(1,H.back,18.5,H.stockNorth,H.south),mn(1,10.38,H.end,H.rail,H.north,Le,Le+1.16),mn(1,10.38,H.front,H.north,H.south),mn(1,H.front,H.back,H.stockNorth,H.stockNorth+.76,Le,Le+2.46);continue}mn(i,10.38,18.5,-31,e-3.96),mn(i,10.38,18.5,e+3.96,22),mn(i,15.87,18.5,e-3.96,e+3.96),mn(i,14.76,15.9,e-2.31,e+2.31,Le,Le+1.05);for(let t of[-1,1])mn(i,11.36,15.28,e+t*3.53-.44,e+t*3.53+.44,Le,Le+2.53)}for(let i of ru)for(let e of Hs.get(i)??[i])fl.push({...e,bottom:i.h-(i.host.kind==="awning"?1.12:.16)});for(let i of ps){Ws.push({x:i.x,z:i.plane,w:1.06,d:.074,bottom:i.low.h,h:i.high.h+.91});for(let e of[-1,1])Ws.push({x:i.x+e*i.hole.w/2,z:i.z,w:.056,d:i.hole.d,bottom:i.high.h,h:i.high.h+.88})}var Do=[...Ws,...fl];function hu(i){if(i.climb?.ride)return 32;if(Xt(i))return Le+2.72;if(i.y<Le-.001)return 1/0;if(ei(i))return Le+2.72;for(let e of fl)if(e.h>i.y+.01&&Math.abs(e.x-i.x)<=e.w*.5+.12&&Math.abs(e.z-i.z)<=e.d*.5+.12)return e.h-.23;return 32}function uu(i,e,t,n){let r=i.x,s=i.z,a=Gs(i,n),o=a?.host.kind==="escape"&&i.y-a.h<.95?a:void 0,h=c=>i.y<c.h-1e-4&&i.y+1.56>c.bottom&&Math.abs(i.x-c.x)<c.w/2+n-1e-6&&Math.abs(i.z-c.z)<c.d/2+n-1e-6;i.x+=e,o&&Math.abs(i.x)<qt+n&&(i.x=Math.sign(r)*(qt+n)),Do.some(h)&&(i.x=r),i.z=Math.max(ct.north+n,Math.min(ct.south-n,i.z+t)),o&&Math.abs(i.z-o.z)>o.d/2-n&&(i.z=o.z+Math.sign(i.z-o.z)*(o.d/2-n)),Do.some(h)&&(i.z=s)}function tu(i,e){return{x:i.x,z:i.approach,board:au(i,e),fromY:e?i.low.h:i.high.h}}function dl(i,e){let n=e.filter(r=>r.x*i.x>0).reduce((r,s)=>Math.abs(r.z-i.z)<Math.abs(s.z-i.z)?r:s);return{x:n.x-Math.sign(n.x)*(n.w/2+.49),z:n.z,roof:n}}function Kd(i,e,t){let{x:n,z:r,roof:s}=dl(e,t),a=i.grounded&&t.find(o=>i.x*e.x>0&&Math.abs(o.h-i.y)<.02&&ou(i,o,.27));if(a){let o=Math.sign(a.x);return{x:a.x+o*.51,z:a.z,fromY:a.h,board:{x:o*(qt+.52),z:a.z,surface:Pr[o>0?1:0],leap:!0}}}return{x:n,z:r,fromY:0,board:{x:s.x,z:s.z,surface:s}}}function $d(i,e){let t=ei(i),n=ei(e),r=t??n;if(!r||t===n)return e;let s=!!t,a=r.side;return Math.abs(i.z-r.z)>.58?{x:a*(s?11.48:8.85),z:r.z}:{x:a*(s?8.85:11.48),z:r.z}}var fu={x:H.start+1,z:Wt},cl={x:(H.end+H.back)/2,z:Wt},Uo={x:cl.x,z:11.7},nu=i=>i.x>=H.end&&i.z>H.rail-.42,pl=i=>ei(i)===Oi[1]||Xt(i)?fu:null;function jd(i,e){return nu(i)&&e.x<H.end+.34||nu(e)&&i.x<H.end+.34?Uo:e}function Lo(i,e){let t=$d(i,e);if(ei(i)===Oi[1])return jd(i,t);if(ei(i))return t;let n=Math.sign(i.x)*8.03;return Math.abs(t.z-i.z)>1.02?Math.abs(i.x-n)>.18?{x:n,z:i.z}:{x:n,z:t.z}:t}function du(i,e,t){let n=e.climb??e,r=e.climb?.surface.h??e.y,s=r>=Le-.001?Gs({x:n.x,z:n.z,y:r},.32):void 0,a=i.y>=Le-.001?Gs(i,.27):void 0,o=Xt(n);if(Xt(i))return o?n:s&&s.x>0?cl:{x:9.42,z:Wt};if(!a)return s?pl(n)??Kd(i,n,t):null;if(a===ll[1]&&(!s||s.x<0))return i.x<H.end+.34&&i.z<H.rail?Uo:i.z<H.north+.46?cl:o?n:fu;if(a===Pr[1]&&o)return Lo(i,Uo);let h=eu(i),c=Math.round((a.h-Le)/iu),l=s&&s.x*i.x>0,u=l&&s.host.kind==="escape"?eu(s):null;if(c>0&&(!l||u!==h||s.h<a.h))return tu(ps.find(g=>g.tower===h&&g.index===c),!1);if(!l)return Lo(i,{x:Math.sign(i.x)*6.26,z:5.35});if(u&&s.h>a.h){let g=tu(ps.find(m=>m.tower===u&&m.index===c+1),!0);return c?g:Lo(i,g)}return c?n:Lo(i,n)}var Gn=window.dcStartup,Ur=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",ml=new URLSearchParams(location.search).get("low")==="1",ms=Ur||ml;async function ti(i,e){if(Gn.stopped())throw new Error("Startup interrupted");if(Gn.status(i,e),await new Promise(t=>setTimeout(t,20)),Gn.stopped())throw new Error("Startup interrupted")}var Yt=(i,e,t)=>Math.max(e,Math.min(t,i)),ki=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.9,z:-13.81,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Vi=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],ni=[...ki,...Vi.map(([i,e])=>({x:i,z:e,w:.4,d:.4,h:8,kind:"pole"})),...fs.map(i=>({...i,kind:"wall"})),...Fi];function Wn(i,e,t,n){return Math.abs(i-n.x)<n.w/2+t&&Math.abs(e-n.z)<n.d/2+t}var Qd={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},xi=ni.flatMap(i=>{let{x:e,z:t,w:n,d:r,kind:s}=i;function a(o,h,c,l){return{host:i,x:e,z:t+(o+h)*.5,w:n,d:h-o,h:c,label:l}}return s==="car"?[a(-r/2,-.87,.925,"Hood"),a(-.87,1.14,1.51,"Car roof"),a(1.14,r/2,.978,"Trunk")]:s==="truck"?[a(-r/2,-.89,2.63,"Van roof"),a(-.89,1.23,2.31,"Cab roof"),a(1.23,r/2,1.404,"Hood")]:[{...i,host:i,label:Qd[s]??""}]}),e0=xi.filter(i=>i.label),Bi=1e-6;function zo(i,e,t,n,r){let s=(n.x-n.w/2-r-i.x)*e,a=(n.x+n.w/2+r-i.x)*e,o=(n.z-n.d/2-r-i.z)*t,h=(n.z+n.d/2+r-i.z)*t,c=Math.max(0,Math.min(s,a),Math.min(o,h));return c<=Math.min(Math.max(s,a),Math.max(o,h))?c:1/0}function Dn(i,e,t,n=0){let r=1/(e.x-i.x||1e-9),s=1/(e.z-i.z||1e-9);if(n>=Le){for(let a of Ws)if(a.bottom<=n+1.42&&a.h>n&&zo(i,r,s,a,t)<=1)return!1;return!0}for(let a of n>0?xi:ni)if(a.h>n&&zo(i,r,s,a,t)<=1)return!1;return!0}function Nr(i,e,t=1/0){if(Xt(i))return su(i.x);if(t>=Le&&Number.isFinite(t)){let r=Gs({...i,y:t},e);if(r)return r}let n;for(let r of e0)r.h<=t+Bi&&r.h>(n?.h??0)&&Wn(i.x,i.z,e-Bi,r)&&(n=r);return n}function Bo(i,e){return!i.label||i.h>e+Bi}function Fr(i,e,t,n){let r=Xt(i);if(r?(i.x+=e,i.z=Yt(i.z+t,H.north+n,H.south-n)):i.y>=Le?uu(i,e,t,n):t0(i,e,t,n),r||Xt(i)){let s=Lr(i.x);(i.grounded||i.y<=s)&&(i.y=s,i.vy=0,i.grounded=!0)}}function t0(i,e,t,n){let{north:r,east:s,west:a}=ct,o=i.x,h=i.z,c=()=>i.y>.36&&i.z>=Pe.bay&&i.x<-10&&Rr.some(l=>i.y+1.6>l.bottom&&Wn(i.x,i.z,n,l));i.x=Yt(i.x+e,a+n,s-n),c()&&(i.x=o),i.y>1.56&&Math.abs(i.x)<10&&Math.abs(i.x)>qt-n&&(i.x=Math.sign(i.x)*(qt-n));for(let l of xi)Bo(l,i.y)&&Wn(i.x,i.z,n-Bi,l)&&(i.x=l.x+(i.x>l.x?1:-1)*(l.w/2+n));i.z=Yt(i.z+t,r+n,Cr(i.x)-n),c()&&(i.z=h);for(let l of xi)Bo(l,i.y)&&Wn(i.x,i.z,n-Bi,l)&&(i.z=l.z+(i.z>l.z?1:-1)*(l.d/2+n))}function Or(i,e,t,n=.32,r=.83,s=1.68){if(i.y>=Le||Xt(i))return null;let a=lu(i,e,t,r);if(a&&a.surface.h-i.y<=s)return a;let o=Math.hypot(e,t);if(o<.001)return null;e/=o,t/=o;let h=1/(e||1e-9),c=1/(t||1e-9),l,u=r;for(let d of xi){if(!Bo(d,i.y))continue;let f=zo(i,h,c,d,n-Bi);f<u&&(l=d,u=f)}if(!l?.label||l.h-i.y>s+Bi)return null;let g=l,m=(d,f,_)=>d+Yt(_-d,-Math.max(0,f/2-n-.055),Math.max(0,f/2-n-.055)),p=m(g.x,g.w,i.x+e*(u+n+.39)),x=m(g.z,g.d,i.z+t*(u+n+.39));if((p-i.x)*e+(x-i.z)*t<.48*Math.hypot(p-i.x,x-i.z)||p<ct.west+n||p>ct.east-n||x<ct.north+n||x>ct.south-n)return null;for(let d of xi)if(!(d===g||!Bo(d,i.y))&&zo(i,1/(p-i.x||1e-9),1/(x-i.z||1e-9),d,n-Bi)<=1)return null;return{x:p,z:x,surface:g}}function ko(i,e,t){i.climb={...e,from:{x:i.x,y:i.y,z:i.z},progress:0,duration:t},i.grounded=!1,i.vy=0}var Oo=i=>{let e=Yt(i,0,1);return e*e*(3-2*e)};function gl(i,e){let t=i.climb;t.progress=Math.min(1,t.progress+e/t.duration);let n=t.progress;if(t.leap){let r=Oo(n);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*Oo(n/.79)+.34*Math.sin(n*Math.PI)}else if(t.ride)cu(i);else{let r=Oo((n-.33)/.67);i.x=t.from.x+(t.x-t.from.x)*r,i.z=t.from.z+(t.z-t.from.z)*r,i.y=t.from.y+(t.surface.h-t.from.y)*Oo(n/.72)+.064*Math.sin(n*Math.PI)}return n<1?!1:(i.y=t.surface.h,i.climb=null,i.grounded=!0,i.vy=0,!0)}function pu(i){let e=hu(i);if(e!==1/0)return e+Lt(i.x);if(i.x>9.5&&i.x<10.58&&(i.z>=H.storeNorth&&i.z<=H.storeSouth||i.z>=H.north&&i.z<=H.south))return 2.6;let t=Hn(i);if(t===4&&i.z>Pe.bay){let n=3.15;for(let r of Rr)Wn(i.x,i.z,.325,r)&&(n=Math.min(n,r.bottom+Lt(i.x)-.065));return n}return t===6?2.82:t===5||t===1?2.62:t!==0&&t!==7&&t!==3?2.76:t===0&&Math.abs(i.x)>7.33?2.98:30}function mu(i,e){return Math.max(.89,Math.min(e,pu(i)-Lt(i.x)-i.y))}function Vo(i,e,t){let n=i.y;i.vy-=18*e,i.y+=i.vy*e;let s=Nr(i,t,n)?.h??0,a=Math.max(s,pu(i)-1.58);i.y>a&&i.vy>0&&(i.y=Math.max(n,a),i.vy=0),i.grounded=i.y<=s,i.grounded&&(i.y=s,i.vy=0)}var kr=1/90,gu=24,Vr=1.35,vl=3;function jt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var zr=.51,Br=.153,vu=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Ho(i){let e=i.climb?Math.sin(i.climb.progress*Math.PI):0;return i.scale*(1-.24*e-(i.y>1.1&&Hn(i)===6?.16:0))}var ii=(ct.east-ct.west)*2-1,_l=(Pe.back-ct.north)*2-1,qs=ii*_l,bu=ct.west+.5,Mu=ct.north+.5,Hi=Array.from({length:qs},(i,e)=>({x:e%ii*.5+bu,z:Math.floor(e/ii)*.5+Mu})),Go=Hi.map(i=>i.z<Cr(i.x)&&!ni.some(e=>Wn(i.x,i.z,.31,e))),Su=new Int16Array(qs*4).fill(-1);for(let i=0;i<qs;i++)if(Go[i]){let e=i*4;for(let t of[i-1,i+1,i-ii,i+ii])Go[t]&&Math.abs(Hi[t].x-Hi[i].x)<=.5&&Dn(Hi[i],Hi[t],.27)&&(Su[e++]=t)}function xl(i){let e=Yt(Math.round((i.x-bu)*2),0,ii-1),t=Yt(Math.round((i.z-Mu)*2),0,_l-1);if(Go[e+t*ii])return e+t*ii;let n=ni.some(a=>Wn(i.x,i.z,0,a)),r=1/0,s=-1;for(let a=Math.max(0,t-5);a<=Math.min(_l-1,t+5);a++)for(let o=Math.max(0,e-5);o<=Math.min(ii-1,e+5);o++){let h=a*ii+o;if(!Go[h])continue;let c=Hi[h],l=(i.x-c.x)**2+(i.z-c.z)**2;if(l<r){let u=l+(n||Dn(i,c,0)?0:12);u<r&&(r=u,s=h)}}if(s<0)throw new Error("Position outside walkable map");return s}var yl=class{constructor(){$(this,"next",new Int16Array(qs));$(this,"queue",new Int16Array(qs));$(this,"cost",new Int16Array(qs));$(this,"from",-1);$(this,"lastX",1/0);$(this,"lastZ",1/0)}update(e){if(this.lastX===e.x&&this.lastZ===e.z)return;this.lastX=e.x,this.lastZ=e.z;let t=xl(e);if(this.from===t)return;this.from=t,this.next.fill(-1),this.cost.fill(-1),this.next[t]=t,this.cost[t]=0,this.queue[0]=t;let n=1;for(let r=0;r<n;r++){let s=this.queue[r];for(let a=s*4;a<s*4+4;a++){let o=Su[a];if(o===-1)break;this.next[o]===-1&&(this.next[o]=s,this.cost[o]=this.cost[s]+1,this.queue[n++]=o)}}}distance(e,t){return this.update(t),this.cost[xl(e)]*.5}target(e,t){if(Dn(e,t,.27))return t;this.update(t);let n=xl(e);for(let r=0;r<7;r++){let s=this.next[n];if(s<0||s===n||!Dn(e,Hi[s],.26999))break;n=s}return Hi[n]}};function xu(i,e,t,n,r,s){let a=(s.x-s.w/2-i.x)/(t||1e-9),o=(s.x+s.w/2-i.x)/(t||1e-9),h=(s.z-s.d/2-i.z)/(r||1e-9),c=(s.z+s.d/2-i.z)/(r||1e-9),l=((s.bottom===void 0?0:s.bottom+Lt(s.x))-e)/(n||1e-9),u=(s.h+Lt(s.x)-e)/(n||1e-9),g=Math.max(.01,Math.min(a,o),Math.min(h,c),Math.min(l,u));return g<=Math.min(Math.max(a,o),Math.max(h,c),Math.max(l,u))?g:1/0}var _u=xi.filter(i=>Math.abs(i.x)<6.1&&(i.label==="Car roof"||i.label==="Van roof")),yu=[...xi,...Do,...Rr,...No],Ys=class{constructor(e=!1){$(this,"task","search");$(this,"notice",0);$(this,"holdRail",0);$(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:gu,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});$(this,"mobs",[]);$(this,"flow",new yl);$(this,"rand",jt(606));$(this,"time",0);$(this,"kills",0);$(this,"wave",1);$(this,"pending",5);$(this,"delay",2.8);$(this,"spawnIn",0);$(this,"serial",0);$(this,"stepAt",2);$(this,"endless",!1);$(this,"mode","survival");$(this,"state","running");$(this,"effects",[]);e&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}get capacity(){return this.task==="open"?36:gu}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let e=this.p;return e.y<.7&&e.z<gn.z&&Math.abs(e.x-gn.x)<1.54&&gn.z-e.z<1.94}checkKey(e){this.notice=Math.max(0,this.notice-e);let t=this.p;!t.grounded||t.climb||(this.task==="search"&&Math.abs(t.y-Xs.y)<.08&&Math.hypot(t.x-Xs.x,t.z-Xs.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",t.charge=this.capacity,t.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:gn.x-1.16,z:gn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(e=>e.hp>0).length}effect(e,t=this.p,n=0){this.effects.push({kind:e,x:t.x,y:n,z:t.z})}add(e,t){let n={x:e,z:t,y:0,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-e,this.p.z-t),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(n),n}spawn(){let e=this.p,t=jh.filter(l=>this.wave!==1||Math.abs(e.x)>9.8||Math.abs(l.x)<10).filter(l=>Math.hypot(l.x-e.x,l.z-e.z)>10&&!this.mobs.some(u=>Math.hypot(u.x-l.x,u.z-l.z)<.8));if(!t.length)return!1;let n=e.y>=Le||e.climb?.ride?pl(e)??dl(e,_u):e,r=t.map(l=>({o:l,d:this.flow.distance(l,n)})).filter(l=>l.d>0).sort((l,u)=>l.d-u.d);if(!r.length)return!1;let s=r.filter(l=>l.d<Math.max(33,r[0].d+9)).map(l=>l.o),a=s.filter(l=>(l.x-e.x)*Math.sin(e.yaw)-(l.z-e.z)*Math.cos(e.yaw)>6),o=a.length&&(this.serial<3||this.rand()<.56)?a:s,h=o[Math.floor(this.rand()*o.length)],c=this.add(h.x,h.z);return this.effect("growl",c),!0}summon(){if(this.mode!=="field"||this.remaining>=12)return;let e=this.p;if(e.y>=Le||Xt(e)||e.climb?.ride){this.spawn();return}for(let t of[9,6,4,2]){let n=e.x+t*Math.sin(e.yaw),r=e.z-t*Math.cos(e.yaw);if(!Xt({x:n,z:r})&&Math.abs(n)<ct.east-.4&&r>-30.5&&r<Cr(n)-.4&&Dn(e,{x:n,z:r},.37,e.y)&&!ni.some(s=>Wn(n,r,.32,s))&&!this.mobs.some(s=>Math.hypot(n-s.x,r-s.z)<.7)){this.add(n,r);return}}this.spawn()}relocate(e){if(this.mode!=="field"||!Number.isInteger(e)||!nn[e])return!1;this.holdRail=0,this.notice=0;let{x:t,z:n,yaw:r}=nn[e].arrival??nn[e];return Object.assign(this.p,{x:t,z:n,yaw:r,y:0,vy:0,pitch:nn[e].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let e=this.p;e.charge--,e.cool=.148,e.kick=1,e.flash=.075,this.effect("shot");let t=Math.sin(e.yaw)*Math.cos(e.pitch),n=-Math.cos(e.yaw)*Math.cos(e.pitch),r=Math.sin(e.pitch),s=e.y+e.eye+Lt(e.x),a=60,o,h=!1;for(let l of yu)a=Math.min(a,xu(e,s,t,r,n,l));for(let l of this.mobs)if(l.hp>0){let u=Ho(l);for(let[g,m,p]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let x=m*l.scale/(p*u),d=l.x-e.x,f=(g*u+l.y+Lt(l.x)-s)*x,_=l.z-e.z,y=t*t+r*r*x*x+n*n,v=d*t+f*r*x+_*n,b=v*v-y*(d*d+f*f+_*_-(m*l.scale)**2);if(b<0)continue;let T=(v-Math.sqrt(b))/y;T>0&&T<a&&(a=T,o=l,h=g>1.4)}}let c={x:e.x+t*a,z:e.z+n*a};o?(o.hp-=h?100:34,o.pain=.15,e.hit=.16,e.critical=h,o.hp<=0?(this.kills++,this.effect("kill",c,s+r*a)):this.effect("hit",c,s+r*a)):this.effect("impact",c,s+r*a)}climbTarget(){let e=this.p;if(!e.grounded||e.climb||e.swing>0)return null;let t=ul(e,e.yaw);return t||(e.pitch>.79?null:Or(e,Math.sin(e.yaw),-Math.cos(e.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let e=this.p;return e.grounded&&e.y>.01?Nr(e,.32,e.y):void 0}beginClimb(e){let t=this.p,n=e.surface.h-t.y;t.grab=0,ko(t,e,e.ride?.up?1.34:e.ride?1.14:.21+.166*n),this.effect("climb")}traverse(e,t){let n=this.p,r=!e.duck,a=(e.duck?2.2:e.aim?2.6:e.sprint&&!e.fire&&!n.swing?6.55:4.1)*t/Math.max(1,Math.hypot(e.side,e.forward)),o=Math.cos(n.yaw),h=Math.sin(n.yaw),c=(e.side*o+e.forward*h)*a,l=(e.side*h-e.forward*o)*a;this.holdRail&&(e.forward<.2||-o*this.holdRail<.56||Math.abs(e.side)>.35?this.holdRail=0:(c=0,l=0));let u=Math.hypot(c,l)>.002;if(!n.climb&&!n.swing&&n.grounded&&r&&!this.holdRail&&e.forward>.38){let g=ul(n,n.yaw);g?.ride&&Math.abs(n.x-g.ride.ladder.x)<.42&&(n.z-g.ride.ladder.tower.z)*g.ride.ladder.dir>.79&&this.beginClimb(g)}if(e.jump&&n.grounded&&r&&!n.climb){let g=e.forward>=-.1?this.climbTarget():null;g&&(g.ride||!u||g.surface.h-n.y>1.02||["car","truck"].includes(g.surface.host.kind))?this.beginClimb(g):(n.vy=6.2,n.grounded=!1,n.grab=.54,n.altitude=n.y)}if(!n.climb&&u&&r&&!n.swing){if(n.grab>0&&e.forward>.15){let g=Or(n,c,l,.32,n.altitude>=2.25?.64:.27);g&&g.surface.h-n.altitude>1.02&&g.surface.h-n.altitude<=(g.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(g)}else if(n.grounded&&n.y>.5){let g=this.standing();if(g?.host.kind==="car"||g?.host.kind==="truck"){let m=Or(n,c,l,.32,.06,.7);m&&m.surface.host===g.host&&this.beginClimb(m)}}}if(n.grab=Math.max(0,n.grab-t),n.climb){let g=n.climb,m=Math.floor(g.progress*6);gl(n,t)?(this.holdRail=g.ride&&e.forward>.2?g.ride.ladder.dir:0,n.land=.72,this.effect("land")):g.ride&&Math.floor(g.progress*6)!==m&&this.effect("rung"),n.moving*=Math.exp(-14*t)}else{let g=n.vy,m=n.x,p=n.z;Vo(n,t,.32),n.grounded&&(n.grab=0,g<-3.1&&(n.land=Math.min(1,-g*.12),this.effect("land"))),Fr(n,c,l,.32);let x=Math.hypot(n.x-m,n.z-p);n.bob+=x*3.5,n.moving+=((n.grounded?Math.min(1,x/t*.22):0)-n.moving)*t*13,n.grounded&&n.bob>this.stepAt&&(this.stepAt=n.bob+Math.PI,this.effect("step"))}n.eye=mu(n,n.eye+((e.duck?1.04:1.59)-n.eye)*t*14)}strike(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=1/0,s;for(let h of this.mobs){if(h.hp<=0)continue;let c=h.x-e.x,l=h.z-e.z,u=Math.hypot(c,l),g=h.y+Lt(h.x)-e.y-Lt(e.x),m=(t*c-n*l)/Math.max(.001,u);if(u>1.83||m<.59||Math.abs(g)>1.65||Math.hypot(u,g*.72)>1.94)continue;let p=g+1.32*Ho(h)-e.eye;if(Math.abs(Math.atan2(p,u)-e.pitch)>1.16)continue;let x=u+(.98-m)*.86;if(x>=r)continue;let d=e.y+Lt(e.x)+e.eye;yu.some(f=>xu(e,d,c,p,l,f)<.98)||(s=h,r=x)}if(!s)return;let a=s;a.hp-=50,a.wind=0,a.bite=Math.max(.67,a.bite),a.pain=.15,a.stagger=.35;let o=Math.max(.01,Math.hypot(a.x-e.x,a.z-e.z));a.shoveX=(a.x-e.x)/o*3.95,a.shoveZ=(a.z-e.z)/o*3.95,e.hit=.175,e.impact=.13,e.critical=!1,a.hp<=0&&this.kills++,this.effect(a.hp<=0?"finish":"strike",a,a.y+Lt(a.x)+1.34)}actions(e,t){let n=this.p;if(e.melee?n.punchQueue=.135:n.punchQueue=Math.max(0,n.punchQueue-t),!n.climb){if(!n.swing&&n.punchQueue>0&&(n.swing=zr,n.punchQueue=0,this.effect("swing")),n.swing>0){let r=n.swing;n.swing=Math.max(0,n.swing-t),r>zr-Br&&n.swing<=zr-Br&&this.strike();return}n.reload>0?(n.reload=Math.max(0,n.reload-t),n.reload||(n.charge=this.capacity,this.effect("ready"))):e.reload&&n.charge<this.capacity||!n.charge&&!n.cool?(n.reload=Vr,this.effect("reload")):e.fire&&!n.cool&&this.shoot()}}tick(e,t=kr){if(this.state!=="running")return;this.time+=t;let n=this.p;for(let s of["cool","hurt","inv","hit","flash","impact"])n[s]=Math.max(0,n[s]-t);n.kick*=Math.exp(-t*19),n.land*=Math.exp(-15*t),this.traverse(e,t),this.checkKey(t),this.actions(e,t),n.aim+=((e.aim&&!n.reload&&!n.swing&&!n.climb?1:0)-n.aim)*t*15,this.delay>0?(this.delay=Math.max(0,this.delay-t),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=t)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=n.climb?.surface??(n.y>.15?Nr(n,.32,n.y):void 0);for(let s of this.mobs){if(s.hp<=0){if(s.climb){let d=s.climb;s.y<d.surface.h&&(s.x=d.from.x,s.z=d.from.z),s.climb=null}s.grounded||Vo(s,t,.27),s.stagger=0,s.pain=0,s.dead+=t;continue}if(s.pain=Math.max(0,s.pain-t),s.stagger=Math.max(0,s.stagger-t),s.climb){!s.stagger&&gl(s,t)&&(s.bite=.34);continue}if(s.y>0&&Vo(s,t,.27),s.stagger>0){Fr(s,s.shoveX*t,s.shoveZ*t,.27);let d=Math.exp(-9*t);s.shoveX*=d,s.shoveZ*=d;continue}let a=Math.hypot(s.x-n.x,s.z-n.z),o=Math.max(n.y,s.y),h=Math.abs(s.y-n.y)<1.09,c=Xt(n)||Xt(s)||n.y>=Le||s.y>=Le||n.climb?.ride?du(s,n,_u):null;if(c?.board&&s.grounded&&!s.wind&&Math.hypot(s.x-c.x,s.z-c.z)<.54&&Math.abs(s.y-c.fromY)<.08){let d=c.board;s.yaw=d.ride?d.ride.ladder.dir>0?0:Math.PI:Math.atan2(d.x-s.x,d.z-s.z),ko(s,d,d.ride?1.95:d.leap?1.09:1.38),this.effect("scramble",s);continue}let l=!c&&r&&s.y>0&&Nr(s,.27,s.y)?.host===r.host;if(!c&&r&&!s.wind&&s.grounded&&(l||r.h>s.y+.03)&&Wn(s.x,s.z,.95,r.host)){let d=Or(s,n.x-s.x,n.z-s.z,.27,.65,2.68);if(d&&d.surface.host===r.host){s.yaw=Math.atan2(n.x-s.x,n.z-s.z),ko(s,d,.58+.34*(d.surface.h-s.y)),this.effect("scramble",s);continue}}let u=c?Xt(s)||s.y>=Le||s.y>0&&Dn(s,c,.26999,s.y)?c:this.flow.target(s,c):l||s.y>0&&Dn(s,n,.26999,s.y)?n:this.flow.target(s,n),g=Math.atan2(u.x-s.x,u.z-s.z);if(s.yaw+=Math.atan2(Math.sin(g-s.yaw),Math.cos(g-s.yaw))*t*11,s.bite-=t,s.wind>0){if(s.wind=Math.max(0,s.wind-t),s.wind===0&&a<1.6&&n.inv===0&&h&&Dn(s,n,0,o)&&this.mode==="survival"&&(n.hp=Math.max(0,n.hp-20),n.hurt=.52,n.inv=.64,this.effect("hurt",s),!n.hp)){this.state="lost";return}}else a<1.28&&s.bite<=0&&h&&Dn(s,n,0,o)&&(s.bite=1.45,s.wind=.34,this.effect("growl",s));let m=(s.pain>0?.18:s.wind?.35:1)*s.pace,p=0,x=0;(a>1.06||u!==n)&&(p=m*Math.sin(g),x=m*Math.cos(g),s.walk+=m*t*4.3);for(let d of this.mobs)if(d.hp>0&&d!==s&&Math.abs(d.y-s.y)<.8&&!c?.board){let f=s.x-d.x,_=s.z-d.z,y=Math.hypot(f,_);y<.75&&y>0&&(p+=f/y*(.75-y)*4,x+=_/y*(.75-y)*4)}if(Fr(s,p*t,x*t,.27),a<.73&&h&&Dn(s,n,0,o)){let d=Math.atan2(n.x-s.x,n.z-s.z);Fr(s,-Math.sin(d)*(.73-a),-Math.cos(d)*(.73-a),.27)}}this.mobs=this.mobs.filter(s=>s.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===vl&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var n0=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function wu(i,e,t,n,r="search"){let s=i.getContext("2d"),a=ct.east-ct.west,o=Pe.back-ct.north,h=ct.south-ct.north;i.width=(a+4)*20,i.height=(o+4)*20,s.setTransform(20,0,0,20,i.width/2,(-ct.north+2)*20);function c(m,p,x,d,f,_){s.fillStyle=f,s.fillRect(m-x/2,p-d/2,x,d),_&&(s.lineWidth=.09,s.strokeStyle=_,s.strokeRect(m-x/2,p-d/2,x,d))}function l(m,p,x,d){s.beginPath(),s.arc(m,p,x,0,2*Math.PI),s.fillStyle=d,s.fill()}c(0,-4.5,a,h,"#34444a","#9eaeac"),c(0,-4.5,12.8,h,"#253136");for(let m=-29;m<22;m+=4)c(0,m,.126,1.93,"#869596");for(let m=-25;m<=25;m+=5)c(m,-4.5,.043,h,"#a0bec123");for(let m=-30;m<=20;m+=5)c(0,m,a,.043,"#a0bec123");for(let m of Ni){let{side:p,z:x,size:d}=m,f=Hn({x:p*14.25,z:x});c(p*14.25,x,8.5,["hotel","garage","diner"].includes(m.id)?13.83:d,nn[f].color+(f===t?"71":"2c"));for(let _ of m.id==="garage"?[10]:[10,18.5])c(_*p,x,.32,d,nn[f].color)}c(Pe.x,17.5,8.5,17,"#364349");for(let[m,p]of[[9.05,Pe.parts],[Pe.bay,Pe.back]])c(Pe.x,(m+p)/2,8.5,p-m,nn[4].color+(t===4?"66":"2b"));c(Pe.x,Pe.carZ,2.15,4.6,"#925f3e","#efac65"),c(Pe.x,Pe.carZ,1.88,2.25,"#2a3c47");let u=nn[8].color;for(let[m,p]of[[H.storeNorth,H.storeSouth],[H.north,H.south]])c(14.25,(m+p)/2,8.5,p-m,u+(t===8?"66":"2c")),c(10,(m+p)/2,.32,p-m,u);for(let m=0;m<8;m++)c(H.start+m*(H.end-H.start)/8,Wt,.2,2.82,"#adcbbe");for(let m of fs)c(m.x,m.z,m.w,m.d,"#121c21","#627075");for(let m of[...ki,...Fi])c(m.x,m.z,m.w,m.d,"#152125","#8a9390");for(let[m,p]of Vi)l(m,p,.247,"#a6a28f");c(gn.x,1.2,2.38,5.47,r==="open"?"#3a9b84":"#ba8a37","#fff0cb"),s.fillStyle="#141d23",s.font="bold 1.49px sans-serif",s.textAlign="center",s.fillText("04",gn.x,1.61),s.fillStyle="#b6bfbe",s.textAlign="center",s.textBaseline="middle",s.font="bold 1.5px sans-serif",s.fillText("N",-23.25,-23.17),s.beginPath(),s.moveTo(-23.25,-29.32),s.lineTo(-22.23,-25.01),s.lineTo(-23.25,-25.67),s.lineTo(-24.27,-25.01),s.closePath(),s.fill(),s.font="bold 1.97px sans-serif";let g=n0.map(([m,p],x)=>{let d=nn[x].color;return Math.hypot(m-e.x,p-e.z)<3.09&&(x===0||x===3||x===7?p+=e.z>p?-4:4:m+=e.x>=m?-2.64:2.64),x===t&&l(m,p,2.02,"#fff9e3"),l(m,p,1.82,"#0a1015"),l(m,p,1.58,d),s.fillStyle="#11171a",s.fillText(String(x+1),m,p+.073),{x:m,z:p}});if(r==="carrying"){let m=gn.x,p=gn.z-1.55;l(m,p,1.47,"#141a1c"),s.lineWidth=.18,s.strokeStyle="#ffcf60",s.beginPath(),s.arc(m-.49,p-.45,.47,0,Math.PI*2),s.moveTo(m-.16,p-.12),s.lineTo(m+.71,p+.75),s.lineTo(m+.98,p+.49),s.stroke()}s.save(),s.translate(e.x,e.z),s.rotate(e.yaw),s.beginPath(),s.moveTo(0,0),s.arc(0,0,6,-2.16,-.98),s.closePath(),s.fillStyle="#ff6a2942",s.fill(),s.beginPath(),s.moveTo(0,-1.79),s.lineTo(1.21,1.25),s.lineTo(0,.73),s.lineTo(-1.21,1.25),s.closePath(),s.lineWidth=.29,s.strokeStyle="#fff5dc",s.stroke(),s.fillStyle="#ff5d21",s.fill(),s.restore(),i.onclick=n?m=>{let p=i.getBoundingClientRect(),x=(m.clientX-p.left)/p.width*(a+4)-a/2-2,d=(m.clientY-p.top)/p.height*(o+4)+ct.north-2,f=g.findIndex(_=>Math.hypot(_.x-x,_.z-d)<2.51);f!==-1&&n(f)}:null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var qu=0,Kl=1,Yu=2;var $l=1,Zu=2,oi=3,wi=0,Qt=1,ai=2,Ai=0,Ti=1,Rs=2,jl=3,Ql=4,Ju=5,ji=100,Ku=101,$u=102,ju=103,Qu=104,ef=200,tf=201,nf=202,sf=203,ua=204,fa=205,rf=206,of=207,af=208,cf=209,lf=210,hf=211,uf=212,ff=213,df=214,ka=0,Va=1,Ha=2,bs=3,Ga=4,Wa=5,Xa=6,qa=7,eh=0,pf=1,mf=2,Ci=0,gf=1,xf=2,_f=3,yf=4,vf=5,bf=6,Mf=7;var th=300,Is=301,Ps=302,Ya=303,Za=304,fo=306,ar=1e3,Ki=1001,da=1002,xn=1003,Sf=1004;var po=1005;var An=1006,Ja=1007;var ci=1008;var li=1009,nh=1010,ih=1011,pr=1012,Ka=1013,os=1014,hi=1015,mr=1016,$a=1017,ja=1018,gr=1020,sh=35902,rh=35899,oh=1021,ah=1022,zn=1023,cr=1026,xr=1027,ch=1028,Qa=1029,lh=1030,ec=1031;var tc=1033,mo=33776,go=33777,xo=33778,_o=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,yc=37818,vc=37819,bc=37820,Mc=37821,Sc=36492,wc=36494,Tc=36495,Ec=36283,Ac=36284,Cc=36285,Rc=36286;var Yr=2300,pa=2301,ha=2302,Xl=2400,ql=2401,Yl=2402;var wf=3200,Tf=3201;var Ef=0,Af=1,Ri="",En="srgb",Ms="srgb-linear",Zr="linear",st="srgb";var vs=7680;var Zl=519,Cf=512,Rf=513,If=514,hh=515,Pf=516,Lf=517,Df=518,Uf=519,ma=35044,uh=35048;var fh="300 es",Zn=2e3,Jr=2001;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,ga=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function i0(i,e){return(i%e+e)%e}function Ml(i,e,t){return(1-t)*i+t*e}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let h=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],g=s[a+0],m=s[a+1],p=s[a+2],x=s[a+3];if(o===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=g,e[t+1]=m,e[t+2]=p,e[t+3]=x;return}if(u!==x||h!==g||c!==m||l!==p){let d=1-o,f=h*g+c*m+l*p+u*x,_=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let b=Math.sqrt(y),T=Math.atan2(b,f*_);d=Math.sin(d*T)/b,o=Math.sin(o*T)/b}let v=o*_;if(h=h*d+g*v,c=c*d+m*v,l=l*d+p*v,u=u*d+x*v,d===1-o){let b=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=b,c*=b,l*=b,u*=b}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],h=n[r+1],c=n[r+2],l=n[r+3],u=s[a],g=s[a+1],m=s[a+2],p=s[a+3];return e[t]=o*p+l*u+h*m-c*g,e[t+1]=h*p+l*g+c*u-o*m,e[t+2]=c*p+l*m+o*g-h*u,e[t+3]=l*p-o*u-h*g-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(r/2),u=o(s/2),g=h(n/2),m=h(r/2),p=h(s/2);switch(a){case"XYZ":this._x=g*l*u+c*m*p,this._y=c*m*u-g*l*p,this._z=c*l*p+g*m*u,this._w=c*l*u-g*m*p;break;case"YXZ":this._x=g*l*u+c*m*p,this._y=c*m*u-g*l*p,this._z=c*l*p-g*m*u,this._w=c*l*u+g*m*p;break;case"ZXY":this._x=g*l*u-c*m*p,this._y=c*m*u+g*l*p,this._z=c*l*p+g*m*u,this._w=c*l*u-g*m*p;break;case"ZYX":this._x=g*l*u-c*m*p,this._y=c*m*u+g*l*p,this._z=c*l*p-g*m*u,this._w=c*l*u+g*m*p;break;case"YZX":this._x=g*l*u+c*m*p,this._y=c*m*u+g*l*p,this._z=c*l*p-g*m*u,this._w=c*l*u-g*m*p;break;case"XZY":this._x=g*l*u-c*m*p,this._y=c*m*u-g*l*p,this._z=c*l*p+g*m*u,this._w=c*l*u+g*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],h=t[9],c=t[2],l=t[6],u=t[10],g=n+o+u;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(l-h)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(l-h)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(h+l)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(h+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-s*h,this._y=r*l+a*h+s*o-n*c,this._z=s*l+a*c+n*h-r*o,this._w=a*l-n*o-r*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,g=Math.sin(t*l)/c;return this._w=a*u+this._w*g,this._x=n*u+this._x*g,this._y=r*u+this._y*g,this._z=s*u+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,h=e.w,c=2*(a*r-o*n),l=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+h*c+a*u-o*l,this.y=n+h*l+o*c-s*u,this.z=r+h*u+s*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,h=t.z;return this.x=r*h-s*o,this.y=s*a-n*h,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new N,Tu=new Jn,Ve=class i{constructor(e,t,n,r,s,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c)}set(e,t,n,r,s,a,o,h,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],g=n[2],m=n[5],p=n[8],x=r[0],d=r[3],f=r[6],_=r[1],y=r[4],v=r[7],b=r[2],T=r[5],S=r[8];return s[0]=a*x+o*_+h*b,s[3]=a*d+o*y+h*T,s[6]=a*f+o*v+h*S,s[1]=c*x+l*_+u*b,s[4]=c*d+l*y+u*T,s[7]=c*f+l*v+u*S,s[2]=g*x+m*_+p*b,s[5]=g*d+m*y+p*T,s[8]=g*f+m*v+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*s*l+n*o*h+r*s*c-r*a*h}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=l*a-o*c,g=o*h-l*s,m=c*s-a*h,p=t*u+n*g+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(r*c-l*n)*x,e[2]=(o*n-r*a)*x,e[3]=g*x,e[4]=(l*t-r*h)*x,e[5]=(r*s-o*t)*x,e[6]=m*x,e[7]=(n*h-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*a+c*o)+a+e,-r*c,r*h,-r*(-c*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Ve;function dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=Kr("canvas");return i.style.display="block",i}var Eu={};function lr(i){i in Eu||(Eu[i]=!0,console.warn(i))}function Ff(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Au=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s0(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Zr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var Je=s0();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=Kr("canvas")),Zs.width=e.width,Zs.height=e.height;let r=Zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r0=0,hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Tl(r[a].image)):s.push(Tl(r[a]))}else s=Tl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o0=0,El=new N,un=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,r=Ki,s=An,a=ci,o=zn,h=li,c=i.DEFAULT_ANISOTROPY,l=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=$i(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=th;un.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,h=e.elements,c=h[0],l=h[4],u=h[8],g=h[1],m=h[5],p=h[9],x=h[2],d=h[6],f=h[10];if(Math.abs(l-g)<.01&&Math.abs(u-x)<.01&&Math.abs(p-d)<.01){if(Math.abs(l+g)<.1&&Math.abs(u+x)<.1&&Math.abs(p+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(m+1)/2,b=(f+1)/2,T=(l+g)/4,S=(u+x)/4,R=(p+d)/4;return y>v&&y>b?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=S/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=R/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=S/s,r=R/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-p)*(d-p)+(u-x)*(u-x)+(g-l)*(g-l));return Math.abs(_)<.001&&(_=1),this.x=(d-p)/_,this.y=(u-x)/_,this.z=(g-l)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new un(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(s,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Xo.subVectors(this.max,Hr),Js.subVectors(e.a,Hr),Ks.subVectors(e.b,Hr),$s.subVectors(e.c,Hr),Gi.subVectors(Ks,Js),Wi.subVectors($s,Ks),gs.subVectors(Js,$s);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-gs.z,gs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,gs.z,0,-gs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-gs.y,gs.x,0];return!Al(t,Js,Ks,$s,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Js,Ks,$s,Xo))?!1:(qo.crossVectors(Gi,Wi),t=[qo.x,qo.y,qo.z],Al(t,Js,Ks,$s,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new N,new N,new N,new N,new N,new N,new N,new N],Xn=new N,Wo=new Qi,Js=new N,Ks=new N,$s=new N,Gi=new N,Wi=new N,gs=new N,Hr=new N,Xo=new N,qo=new N,xs=new N;function Al(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){xs.fromArray(i,s);let o=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),h=e.dot(xs),c=t.dot(xs),l=n.dot(xs);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var a0=new Qi,Gr=new N,Cl=new N,Ss=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):a0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Gr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Cl)),this.expandByPoint(Gr.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new N,Rl=new N,Yo=new N,Xi=new N,Il=new N,Zo=new N,Pl=new N,jr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rl.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Rl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Yo),o=Xi.dot(this.direction),h=-Xi.dot(Yo),c=Xi.lengthSq(),l=Math.abs(1-a*a),u,g,m,p;if(l>0)if(u=a*h-o,g=a*o-h,p=s*l,u>=0)if(g>=-p)if(g<=p){let x=1/l;u*=x,g*=x,m=u*(u+a*g+2*o)+g*(a*u+g+2*h)+c}else g=s,u=Math.max(0,-(a*g+o)),m=-u*u+g*(g+2*h)+c;else g=-s,u=Math.max(0,-(a*g+o)),m=-u*u+g*(g+2*h)+c;else g<=-p?(u=Math.max(0,-(-a*s+o)),g=u>0?-s:Math.min(Math.max(-s,-h),s),m=-u*u+g*(g+2*h)+c):g<=p?(u=0,g=Math.min(Math.max(-s,-h),s),m=g*(g+2*h)+c):(u=Math.max(0,-(a*s+o)),g=u>0?s:Math.min(Math.max(-s,-h),s),m=-u*u+g*(g+2*h)+c);else g=a>0?-s:s,u=Math.max(0,-(a*g+o)),m=-u*u+g*(g+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rl).addScaledVector(Yo,g),m}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),r=yi.dot(yi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,g=this.origin;return c>=0?(n=(e.min.x-g.x)*c,r=(e.max.x-g.x)*c):(n=(e.max.x-g.x)*c,r=(e.min.x-g.x)*c),l>=0?(s=(e.min.y-g.y)*l,a=(e.max.y-g.y)*l):(s=(e.max.y-g.y)*l,a=(e.min.y-g.y)*l),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-g.z)*u,h=(e.max.z-g.z)*u):(o=(e.max.z-g.z)*u,h=(e.min.z-g.z)*u),n>h||o>r)||((o>n||n!==n)&&(n=o),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,r,s){Il.subVectors(t,e),Zo.subVectors(n,e),Pl.crossVectors(Il,Zo);let a=this.direction.dot(Pl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,e);let h=o*this.direction.dot(Zo.crossVectors(Xi,Zo));if(h<0)return null;let c=o*this.direction.dot(Il.cross(Xi));if(c<0||h+c>a)return null;let l=-o*Xi.dot(Pl);return l<0?null:this.at(l/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,s,a,o,h,c,l,u,g,m,p,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,h,c,l,u,g,m,p,x,d)}set(e,t,n,r,s,a,o,h,c,l,u,g,m,p,x,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=h,f[2]=c,f[6]=l,f[10]=u,f[14]=g,f[3]=m,f[7]=p,f[11]=x,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(r),c=Math.sin(r),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let g=a*l,m=a*u,p=o*l,x=o*u;t[0]=h*l,t[4]=-h*u,t[8]=c,t[1]=m+p*c,t[5]=g-x*c,t[9]=-o*h,t[2]=x-g*c,t[6]=p+m*c,t[10]=a*h}else if(e.order==="YXZ"){let g=h*l,m=h*u,p=c*l,x=c*u;t[0]=g+x*o,t[4]=p*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=m*o-p,t[6]=x+g*o,t[10]=a*h}else if(e.order==="ZXY"){let g=h*l,m=h*u,p=c*l,x=c*u;t[0]=g-x*o,t[4]=-a*u,t[8]=p+m*o,t[1]=m+p*o,t[5]=a*l,t[9]=x-g*o,t[2]=-a*c,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let g=a*l,m=a*u,p=o*l,x=o*u;t[0]=h*l,t[4]=p*c-m,t[8]=g*c+x,t[1]=h*u,t[5]=x*c+g,t[9]=m*c-p,t[2]=-c,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let g=a*h,m=a*c,p=o*h,x=o*c;t[0]=h*l,t[4]=x-g*u,t[8]=p*u+m,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=m*u+p,t[10]=g-x*u}else if(e.order==="XZY"){let g=a*h,m=a*c,p=o*h,x=o*c;t[0]=h*l,t[4]=-u,t[8]=c*l,t[1]=g*u+x,t[5]=a*l,t[9]=m*u-p,t[2]=p*u-m,t[6]=o*l,t[10]=x*u+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,l0)}lookAt(e,t,n){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),qi.crossVectors(n,wn),qi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),qi.crossVectors(n,wn)),qi.normalize(),Jo.crossVectors(wn,qi),r[0]=qi.x,r[4]=Jo.x,r[8]=wn.x,r[1]=qi.y,r[5]=Jo.y,r[9]=wn.y,r[2]=qi.z,r[6]=Jo.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],g=n[9],m=n[13],p=n[2],x=n[6],d=n[10],f=n[14],_=n[3],y=n[7],v=n[11],b=n[15],T=r[0],S=r[4],R=r[8],w=r[12],E=r[1],P=r[5],O=r[9],z=r[13],k=r[2],q=r[6],G=r[10],ee=r[14],Y=r[3],ae=r[7],ge=r[11],pe=r[15];return s[0]=a*T+o*E+h*k+c*Y,s[4]=a*S+o*P+h*q+c*ae,s[8]=a*R+o*O+h*G+c*ge,s[12]=a*w+o*z+h*ee+c*pe,s[1]=l*T+u*E+g*k+m*Y,s[5]=l*S+u*P+g*q+m*ae,s[9]=l*R+u*O+g*G+m*ge,s[13]=l*w+u*z+g*ee+m*pe,s[2]=p*T+x*E+d*k+f*Y,s[6]=p*S+x*P+d*q+f*ae,s[10]=p*R+x*O+d*G+f*ge,s[14]=p*w+x*z+d*ee+f*pe,s[3]=_*T+y*E+v*k+b*Y,s[7]=_*S+y*P+v*q+b*ae,s[11]=_*R+y*O+v*G+b*ge,s[15]=_*w+y*z+v*ee+b*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],h=e[9],c=e[13],l=e[2],u=e[6],g=e[10],m=e[14],p=e[3],x=e[7],d=e[11],f=e[15];return p*(+s*h*u-r*c*u-s*o*g+n*c*g+r*o*m-n*h*m)+x*(+t*h*m-t*c*g+s*a*g-r*a*m+r*c*l-s*h*l)+d*(+t*c*u-t*o*m-s*a*u+n*a*m+s*o*l-n*c*l)+f*(-r*o*l-t*h*u+t*o*g+r*a*u-n*a*g+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],h=e[6],c=e[7],l=e[8],u=e[9],g=e[10],m=e[11],p=e[12],x=e[13],d=e[14],f=e[15],_=u*d*c-x*g*c+x*h*m-o*d*m-u*h*f+o*g*f,y=p*g*c-l*d*c-p*h*m+a*d*m+l*h*f-a*g*f,v=l*x*c-p*u*c+p*o*m-a*x*m-l*o*f+a*u*f,b=p*u*h-l*x*h-p*o*g+a*x*g+l*o*d-a*u*d,T=t*_+n*y+r*v+s*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=_*S,e[1]=(x*g*s-u*d*s-x*r*m+n*d*m+u*r*f-n*g*f)*S,e[2]=(o*d*s-x*h*s+x*r*c-n*d*c-o*r*f+n*h*f)*S,e[3]=(u*h*s-o*g*s-u*r*c+n*g*c+o*r*m-n*h*m)*S,e[4]=y*S,e[5]=(l*d*s-p*g*s+p*r*m-t*d*m-l*r*f+t*g*f)*S,e[6]=(p*h*s-a*d*s-p*r*c+t*d*c+a*r*f-t*h*f)*S,e[7]=(a*g*s-l*h*s+l*r*c-t*g*c-a*r*m+t*h*m)*S,e[8]=v*S,e[9]=(p*u*s-l*x*s-p*n*m+t*x*m+l*n*f-t*u*f)*S,e[10]=(a*x*s-p*o*s+p*n*c-t*x*c-a*n*f+t*o*f)*S,e[11]=(l*o*s-a*u*s-l*n*c+t*u*c+a*n*m-t*o*m)*S,e[12]=b*S,e[13]=(l*x*r-p*u*r+p*n*g-t*x*g-l*n*d+t*u*d)*S,e[14]=(p*o*r-a*x*r-p*n*h+t*x*h+a*n*d-t*o*d)*S,e[15]=(a*u*r-l*o*r+l*n*h-t*u*h-a*n*g+t*o*g)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,h=e.z,c=s*a,l=s*o;return this.set(c*a+n,c*o-r*h,c*h+r*o,0,c*o+r*h,l*o+n,l*h-r*a,0,c*h-r*o,l*h+r*a,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,h=t._w,c=s+s,l=a+a,u=o+o,g=s*c,m=s*l,p=s*u,x=a*l,d=a*u,f=o*u,_=h*c,y=h*l,v=h*u,b=n.x,T=n.y,S=n.z;return r[0]=(1-(x+f))*b,r[1]=(m+v)*b,r[2]=(p-y)*b,r[3]=0,r[4]=(m-v)*T,r[5]=(1-(g+f))*T,r[6]=(d+_)*T,r[7]=0,r[8]=(p+y)*S,r[9]=(d-_)*S,r[10]=(1-(g+x))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=js.set(r[0],r[1],r[2]).length(),a=js.set(r[4],r[5],r[6]).length(),o=js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let c=1/s,l=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=l,qn.elements[5]*=l,qn.elements[6]*=l,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Zn,h=!1){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),g=(t+e)/(t-e),m=(n+r)/(n-r),p,x;if(h)p=s/(a-s),x=a*s/(a-s);else if(o===Zn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Jr)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Zn,h=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),g=-(t+e)/(t-e),m=-(n+r)/(n-r),p,x;if(h)p=1/(a-s),x=a/(a-s);else if(o===Zn)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Jr)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new N,qn=new yt,c0=new N(0,0,0),l0=new N(1,1,1),qi=new N,Jo=new N,wn=new N,Ru=new yt,Iu=new Jn,Fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],h=r[1],c=r[5],l=r[9],u=r[2],g=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h0=0,Pu=new N,Qs=new Jn,vi=new yt,Ko=new N,Wr=new N,u0=new N,f0=new Jn,Lu=new N(1,0,0),Du=new N(0,1,0),Uu=new N(0,0,1),Nu={type:"added"},d0={type:"removed"},er={type:"childadded",child:null},Ll={type:"childremoved",child:null},Cn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Fn,n=new Jn,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Ve}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Wr,Ko,this.up):vi.lookAt(Ko,Wr,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(vi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d0),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,f0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];s(e.shapes,u)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(s(e.materials,this.material[h]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];r.animations.push(s(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),u=a(e.shapes),g=a(e.skeletons),m=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Cn.DEFAULT_UP=new N(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new N,bi=new N,Dl=new N,Mi=new N,tr=new N,nr=new N,Fu=new N,Ul=new N,Nl=new N,Fl=new N,Ol=new Ct,zl=new Ct,Bl=new Ct,Ji=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Yn.subVectors(r,t),bi.subVectors(n,t),Dl.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(bi),h=Yn.dot(Dl),c=bi.dot(bi),l=bi.dot(Dl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let g=1/u,m=(c*h-o*l)*g,p=(a*l-o*h)*g;return s.set(1-m-p,p,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,r,s,a,o,h){return this.getBarycoord(e,t,n,r,Mi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Mi.x),h.addScaledVector(a,Mi.y),h.addScaledVector(o,Mi.z),h)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ol.setScalar(0),zl.setScalar(0),Bl.setScalar(0),Ol.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ol,s.x),a.addScaledVector(zl,s.y),a.addScaledVector(Bl,s.z),a}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),bi.subVectors(e,t),Yn.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Yn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;tr.subVectors(r,n),nr.subVectors(s,n),Ul.subVectors(e,n);let h=tr.dot(Ul),c=nr.dot(Ul);if(h<=0&&c<=0)return t.copy(n);Nl.subVectors(e,r);let l=tr.dot(Nl),u=nr.dot(Nl);if(l>=0&&u<=l)return t.copy(r);let g=h*u-l*c;if(g<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector(tr,a);Fl.subVectors(e,s);let m=tr.dot(Fl),p=nr.dot(Fl);if(p>=0&&m<=p)return t.copy(s);let x=m*c-h*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nr,o);let d=l*p-m*u;if(d<=0&&u-l>=0&&m-p>=0)return Fu.subVectors(s,r),o=(u-l)/(u-l+(m-p)),t.copy(r).addScaledVector(Fu,o);let f=1/(d+x+g);return a=x*f,o=g*f,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=i0(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=kl(a,s,e+1/3),this.g=kl(a,s,e),this.b=kl(a,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=En){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return Je.workingToColorSpace(rn.copy(this),e),Math.round(Ye(rn.r*255,0,255))*65536+Math.round(Ye(rn.g*255,0,255))*256+Math.round(Ye(rn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(r-s)/u+(r<s?6:0);break;case r:h=(s-n)/u+2;break;case s:h=(n-r)/u+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=En){Je.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL($o);let n=Ml(Yi.h,$o.h,t),r=Ml(Yi.s,$o.s,t),s=Ml(Yi.l,$o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new et;et.NAMES=Of;var p0=0,es=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ti,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let h=s[o];delete h.metadata,a.push(h)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ws=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new N,jo=new Ke,m0=0,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var eo=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var to=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},g0=0,Un=new yt,Vl=new Cn,ir=new N,Tn=new Qi,Xr=new Qi,Zt=new N,Rt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?to:eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Tn.min,Xr.min),Tn.expandByPoint(Zt),Zt.addVectors(Tn.max,Xr.max),Tn.expandByPoint(Zt)):(Tn.expandByPoint(Xr.min),Tn.expandByPoint(Xr.max))}Tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Zt.fromBufferAttribute(o,c),h&&(ir.fromBufferAttribute(e,c),Zt.add(ir)),r=Math.max(r,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let R=0;R<n.count;R++)o[R]=new N,h[R]=new N;let c=new N,l=new N,u=new N,g=new Ke,m=new Ke,p=new Ke,x=new N,d=new N;function f(R,w,E){c.fromBufferAttribute(n,R),l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),g.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),p.fromBufferAttribute(s,E),l.sub(c),u.sub(c),m.sub(g),p.sub(g);let P=1/(m.x*p.y-p.x*m.y);isFinite(P)&&(x.copy(l).multiplyScalar(p.y).addScaledVector(u,-m.y).multiplyScalar(P),d.copy(u).multiplyScalar(m.x).addScaledVector(l,-p.x).multiplyScalar(P),o[R].add(x),o[w].add(x),o[E].add(x),h[R].add(d),h[w].add(d),h[E].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,w=_.length;R<w;++R){let E=_[R],P=E.start,O=E.count;for(let z=P,k=P+O;z<k;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new N,v=new N,b=new N,T=new N;function S(R){b.fromBufferAttribute(r,R),T.copy(b);let w=o[R];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(T,w);let P=v.dot(h[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,w=_.length;R<w;++R){let E=_[R],P=E.start,O=E.count;for(let z=P,k=P+O;z<k;z+=3)S(e.getX(z+0)),S(e.getX(z+1)),S(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);let r=new N,s=new N,a=new N,o=new N,h=new N,c=new N,l=new N,u=new N;if(e)for(let g=0,m=e.count;g<m;g+=3){let p=e.getX(g+0),x=e.getX(g+1),d=e.getX(g+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),o.fromBufferAttribute(n,p),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(l),h.add(l),c.add(l),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let g=0,m=t.count;g<m;g+=3)r.fromBufferAttribute(t,g+0),s.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),l.subVectors(a,s),u.subVectors(r,s),l.cross(u),n.setXYZ(g+0,l.x,l.y,l.z),n.setXYZ(g+1,l.x,l.y,l.z),n.setXYZ(g+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,h){let c=o.array,l=o.itemSize,u=o.normalized,g=new c.constructor(h.length*l),m=0,p=0;for(let x=0,d=h.length;x<d;x++){o.isInterleavedBufferAttribute?m=h[x]*o.data.stride+o.offset:m=h[x]*l;for(let f=0;f<l;f++)g[p++]=c[m++]}return new on(g,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let h=r[o],c=e(h,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let h=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let g=c[l],m=e(g,n);h.push(m)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let r={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,g=c.length;u<g;u++){let m=c[u];l.push(m.toJSON(e.data))}l.length>0&&(r[h]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let l=r[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],u=s[c];for(let g=0,m=u.length;g<m;g++)l.push(u[g].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new yt,_s=new jr,Qo=new Ss,zu=new N,ea=new N,ta=new N,na=new N,Hl=new N,ia=new N,Bu=new N,sa=new N,Ft=class extends Cn{constructor(e=new Rt,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ia.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=o[h],u=s[h];l!==0&&(Hl.fromBufferAttribute(u,e),a?ia.addScaledVector(Hl,l):ia.addScaledVector(Hl.sub(t),l))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(Qo.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Qo,zu)===null||_s.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Ou.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,g=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=g.length;p<x;p++){let d=g[p],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,b=y;v<b;v+=3){let T=o.getX(v),S=o.getX(v+1),R=o.getX(v+2);r=ra(this,f,e,n,c,l,u,T,S,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let p=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=p,f=x;d<f;d+=3){let _=o.getX(d),y=o.getX(d+1),v=o.getX(d+2);r=ra(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let p=0,x=g.length;p<x;p++){let d=g[p],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(h.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,b=y;v<b;v+=3){let T=v,S=v+1,R=v+2;r=ra(this,f,e,n,c,l,u,T,S,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let p=Math.max(0,m.start),x=Math.min(h.count,m.start+m.count);for(let d=p,f=x;d<f;d+=3){let _=d,y=d+1,v=d+2;r=ra(this,a,e,n,c,l,u,_,y,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function x0(i,e,t,n,r,s,a,o){let h;if(e.side===Qt?h=n.intersectTriangle(a,s,r,!0,o):h=n.intersectTriangle(r,s,a,e.side===wi,o),h===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,e,t,n,r,s,a,o,h,c){i.getVertexPosition(o,ea),i.getVertexPosition(h,ta),i.getVertexPosition(c,na);let l=x0(i,e,t,n,ea,ta,na,Bu);if(l){let u=new N;Ji.getBarycoord(Bu,ea,ta,na,u),r&&(l.uv=Ji.getInterpolatedAttribute(r,o,h,c,u,new Ke)),s&&(l.uv1=Ji.getInterpolatedAttribute(s,o,h,c,u,new Ke)),a&&(l.normal=Ji.getInterpolatedAttribute(a,o,h,c,u,new N),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let g={a:o,b:h,c,normal:new N,materialIndex:0};Ji.getNormal(ea,ta,na,g.normal),l.face=g,l.barycoord=u}return l}var ts=class i extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let h=[],c=[],l=[],u=[],g=0,m=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2));function p(x,d,f,_,y,v,b,T,S,R,w){let E=v/S,P=b/R,O=v/2,z=b/2,k=T/2,q=S+1,G=R+1,ee=0,Y=0,ae=new N;for(let ge=0;ge<G;ge++){let pe=ge*P-z;for(let We=0;We<q;We++){let rt=We*E-O;ae[x]=rt*_,ae[d]=pe*y,ae[f]=k,c.push(ae.x,ae.y,ae.z),ae[x]=0,ae[d]=0,ae[f]=T>0?1:-1,l.push(ae.x,ae.y,ae.z),u.push(We/S),u.push(1-ge/R),ee+=1}}for(let ge=0;ge<R;ge++)for(let pe=0;pe<S;pe++){let We=g+pe+q*ge,rt=g+pe+q*(ge+1),ht=g+(pe+1)+q*(ge+1),Ze=g+(pe+1)+q*ge;h.push(We,rt,Ze),h.push(rt,ht,Ze),Y+=6}o.addGroup(m,Y,w),m+=Y,g+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let r in n)e[r]=n[r]}return e}function _0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var zf={clone:Ls,merge:an},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},no=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new N,ku=new Ke,Vu=new Ke,Nt=class extends no{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Vu),t.subVectors(Vu,ku)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/h,t-=a.offsetY*n/c,r*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,va=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Nt(sr,rr,e,t);r.layers=this.layers,this.add(r);let s=new Nt(sr,rr,e,t);s.layers=this.layers,this.add(s);let a=new Nt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Nt(sr,rr,e,t);o.layers=this.layers,this.add(o);let h=new Nt(sr,rr,e,t);h.layers=this.layers,this.add(h);let c=new Nt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,h]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,h,c,l]=this.children,u=e.getRenderTarget(),g=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,h),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,g,m),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},io=class extends un{constructor(e=[],t=Is,n,r,s,a,o,h,c,l){super(e,t,n,r,s,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new io(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ts(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ai});s.uniforms.tEquirect.value=t;let a=new Ft(r,s),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=An),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},It=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),f=this._getHandJoint(c,x);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],g=l.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&g>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&g<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return o!==null&&(o.visible=r!==null),h!==null&&(h.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ts=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new N,ns=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var so=class extends un{constructor(e=null,t=1,n=1,r,s,a,o,h,c=xn,l=xn,u,g){super(null,a,o,h,c,l,r,s,u,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gl=new N,M0=new N,S0=new Ve,si=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gl.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S0.getNormalMatrix(e),r=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Ss,w0=new Ke(.5,.5),oa=new N,ro=class{constructor(e=new si,t=new si,n=new si,r=new si,s=new si,a=new si){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],h=s[2],c=s[3],l=s[4],u=s[5],g=s[6],m=s[7],p=s[8],x=s[9],d=s[10],f=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-a,m-l,f-p,b-_).normalize(),r[1].setComponents(c+a,m+l,f+p,b+_).normalize(),r[2].setComponents(c+o,m+u,f+x,b+y).normalize(),r[3].setComponents(c-o,m-u,f-x,b-y).normalize(),n)r[4].setComponents(h,g,d,v).normalize(),r[5].setComponents(c-h,m-g,f-d,b-v).normalize();else if(r[4].setComponents(c-h,m-g,f-d,b-v).normalize(),t===Zn)r[5].setComponents(c+h,m+g,f+d,b+v).normalize();else if(t===Jr)r[5].setComponents(h,g,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=w0.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oa.x=r.normal.x>0?e.max.x:e.min.x,oa.y=r.normal.y>0?e.max.y:e.min.y,oa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fr=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new N,wa=new N,Hu=new yt,qr=new jr,aa=new Ss,Wl=new N,Gu=new N,Ta=class extends Cn{constructor(e=new Rt,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Sa.fromBufferAttribute(t,r-1),wa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Sa.distanceTo(wa);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;Hu.copy(r).invert(),qr.copy(e.ray).applyMatrix4(Hu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,g=n.attributes.position;if(l!==null){let m=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=m,d=p-1;x<d;x+=c){let f=l.getX(x),_=l.getX(x+1),y=ca(this,e,qr,h,f,_,x);y&&t.push(y)}if(this.isLineLoop){let x=l.getX(p-1),d=l.getX(m),f=ca(this,e,qr,h,x,d,p-1);f&&t.push(f)}}else{let m=Math.max(0,a.start),p=Math.min(g.count,a.start+a.count);for(let x=m,d=p-1;x<d;x+=c){let f=ca(this,e,qr,h,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=ca(this,e,qr,h,p-1,m,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ca(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Sa.fromBufferAttribute(o,r),wa.fromBufferAttribute(o,s),t.distanceSqToSegment(Sa,wa,Wl,Gu)>n)return;Wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:Gu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wu=new N,Xu=new N,Es=class extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Wu.fromBufferAttribute(t,r),Xu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Wu.distanceTo(Xu);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var On=class extends un{constructor(e,t,n,r,s,a,o,h,c){super(e,t,n,r,s,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oo=class extends un{constructor(e,t,n=os,r,s,a,o=xn,h=xn,c,l=cr,u=1){if(l!==cr&&l!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:u};super(g,r,s,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ao=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var As=class i extends Rt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:h};let c=this;r=Math.floor(r),s=Math.floor(s);let l=[],u=[],g=[],m=[],p=0,x=[],d=n/2,f=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(m,2));function _(){let v=new N,b=new N,T=0,S=(t-e)/n;for(let R=0;R<=s;R++){let w=[],E=R/s,P=E*(t-e)+e;for(let O=0;O<=r;O++){let z=O/r,k=z*h+o,q=Math.sin(k),G=Math.cos(k);b.x=P*q,b.y=-E*n+d,b.z=P*G,u.push(b.x,b.y,b.z),v.set(q,S,G).normalize(),g.push(v.x,v.y,v.z),m.push(z,1-E),w.push(p++)}x.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let E=x[w][R],P=x[w+1][R],O=x[w+1][R+1],z=x[w][R+1];(e>0||w!==0)&&(l.push(E,P,z),T+=3),(t>0||w!==s-1)&&(l.push(P,O,z),T+=3)}c.addGroup(f,T,0),f+=T}function y(v){let b=p,T=new Ke,S=new N,R=0,w=v===!0?e:t,E=v===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,d*E,0),g.push(0,E,0),m.push(.5,.5),p++;let P=p;for(let O=0;O<=r;O++){let k=O/r*h+o,q=Math.cos(k),G=Math.sin(k);S.x=w*G,S.y=d*E,S.z=w*q,u.push(S.x,S.y,S.z),g.push(0,E,0),T.x=q*.5+.5,T.y=G*.5*E+.5,m.push(T.x,T.y),p++}for(let O=0;O<r;O++){let z=b+O,k=P+O;v===!0?l.push(k,k+1,z):l.push(k+1,k,z),R+=3}c.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ea=class i extends Rt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),l(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new N,v=new N,b=new N;for(let T=0;T<t.length;T+=3)m(t[T+0],y),m(t[T+1],v),m(t[T+2],b),h(y,v,b,_)}function h(_,y,v,b){let T=b+1,S=[];for(let R=0;R<=T;R++){S[R]=[];let w=_.clone().lerp(v,R/T),E=y.clone().lerp(v,R/T),P=T-R;for(let O=0;O<=P;O++)O===0&&R===T?S[R][O]=w:S[R][O]=w.clone().lerp(E,O/P)}for(let R=0;R<T;R++)for(let w=0;w<2*(T-R)-1;w++){let E=Math.floor(w/2);w%2===0?(g(S[R][E+1]),g(S[R+1][E]),g(S[R][E])):(g(S[R][E+1]),g(S[R+1][E+1]),g(S[R+1][E]))}}function c(_){let y=new N;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function l(){let _=new N;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=d(_)/2/Math.PI+.5,b=f(_)/Math.PI+.5;a.push(v,1-b)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],b=a[_+4],T=Math.max(y,v,b),S=Math.min(y,v,b);T>.9&&S<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function g(_){s.push(_.x,_.y,_.z)}function m(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new N,y=new N,v=new N,b=new N,T=new Ke,S=new Ke,R=new Ke;for(let w=0,E=0;w<s.length;w+=9,E+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),T.set(a[E+0],a[E+1]),S.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),b.copy(_).add(y).add(v).divideScalar(3);let P=d(b);x(T,E+0,_,P),x(S,E+2,y,P),x(R,E+4,v,P)}}function x(_,y,v,b){b<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=b/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},co=class i extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),h=Math.floor(r),c=o+1,l=h+1,u=e/o,g=t/h,m=[],p=[],x=[],d=[];for(let f=0;f<l;f++){let _=f*g-a;for(let y=0;y<c;y++){let v=y*u-s;p.push(v,-_,0),x.push(0,0,1),d.push(y/o),d.push(1-f/h)}}for(let f=0;f<h;f++)for(let _=0;_<o;_++){let y=_+c*f,v=_+c*(f+1),b=_+1+c*(f+1),T=_+1+c*f;m.push(y,v,T),m.push(v,b,T)}this.setIndex(m),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var dr=class i extends Rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new N,g=new N,m=[],p=[],x=[],d=[];for(let f=0;f<=n;f++){let _=[],y=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&h===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+y*o),p.push(u.x,u.y,u.z),g.copy(u).normalize(),x.push(g.x,g.y,g.z),d.push(T+v,1-y),_.push(c++)}l.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=l[f][_+1],v=l[f][_],b=l[f+1][_],T=l[f+1][_+1];(f!==0||a>0)&&m.push(y,v,T),(f!==n-1||h<Math.PI)&&m.push(v,b,T)}this.setIndex(m),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var is=class i extends Rt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],h=[],c=[],l=new N,u=new N,g=new N;for(let m=0;m<=n;m++)for(let p=0;p<=r;p++){let x=p/r*s,d=m/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(x),u.y=(e+t*Math.cos(d))*Math.sin(x),u.z=t*Math.sin(d),o.push(u.x,u.y,u.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),g.subVectors(u,l).normalize(),h.push(g.x,g.y,g.z),c.push(p/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=r;p++){let x=(r+1)*m+p-1,d=(r+1)*(m-1)+p-1,f=(r+1)*(m-1)+p,_=(r+1)*m+p;a.push(x,d,_),a.push(d,f,_)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Aa=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function T0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends Cs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],h=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:s=e,o=2*t-n;break;case Yl:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,h=2*n-t;break;case Yl:a=1,h=n+r[1]-r[0];break;default:a=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,g=this._weightPrev,m=this._weightNext,p=(n-t)/(r-t),x=p*p,d=x*p,f=-g*d+2*g*x-g*p,_=(1+g)*d+(-1.5-2*g)*x+(-.5+g)*p+1,y=(-1-m)*d+(1.5+m)*x+.5*p,v=m*d-m*x;for(let b=0;b!==o;++b)s[b]=f*a[l+b]+_*a[c+b]+y*a[h+b]+v*a[u+b];return s}},Ia=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,c=h-o,l=(n-t)/(r-t),u=1-l;for(let g=0;g!==o;++g)s[g]=a[c+g]*u+a[h+g]*l;return s}},Pa=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(r!==void 0&&T0(r))for(let o=0,h=r.length;o!==h;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ha,s=e.length-1,a=1;for(let o=1;o<s;++o){let h=!1,c=e[o],l=e[o+1];if(c!==l&&(o!==1||c!==e[0]))if(r)h=!0;else{let u=o*n,g=u-n,m=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[g+p]||x!==t[m+p]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let u=o*n,g=a*n;for(let m=0;m!==n;++m)t[g+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,h=a*n,c=0;c!==n;++c)t[h+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=pa;var ss=class extends Rn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Yr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};La.prototype.ValueTypeName="color";var Da=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="number";var Ua=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(r-t),c=e*o;for(let l=c+o;c!==l;c+=4)Jn.slerpFlat(s,0,a,c-o,a,c,h);return s}},lo=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Rn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Yr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Rn{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){o++,s===!1&&r.onStart!==void 0&&r.onStart(l,a,o),s=!0},this.itemEnd=function(l){a++,r.onProgress!==void 0&&r.onProgress(l,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,g=c.length;u<g;u+=2){let m=c[u],p=c[u+1];if(m.global&&(m.lastIndex=0),m.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bf=new Fa,Oa=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends no{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,h=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ho=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ba=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mh="\\[\\]\\.:\\/",E0=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",A0="[^"+mh.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",gh),R0=/(WCOD+)?/.source.replace("WCOD",A0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),L0=new RegExp("^"+C0+R0+I0+P0+"$"),D0=["material","materials","bones","map"],Jl=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=L0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);D0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Jl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var uo=class extends Ma{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function xh(i,e,t,n){let r=U0(n);switch(t){case oh:return i*e;case ch:return i*e/r.components*r.byteLength;case Qa:return i*e/r.components*r.byteLength;case lh:return i*e*2/r.components*r.byteLength;case ec:return i*e*2/r.components*r.byteLength;case ah:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case tc:return i*e*4/r.components*r.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U0(i){switch(i){case li:case nh:return{byteLength:1,components:1};case pr:case ih:case mr:return{byteLength:2,components:1};case $a:case ja:return{byteLength:2,components:4};case os:case Ka:case hi:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ld(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function F0(i){let e=new WeakMap;function t(o,h){let c=o.array,l=o.usage,u=c.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,c,l),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((m,p)=>m.start-p.start);let g=0;for(let m=1;m<u.length;m++){let p=u[g],x=u[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++g,u[g]=x)}u.length=g+1;for(let m=0,p=u.length;m<p;m++){let x=u[m];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:r,remove:s,update:a}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,Xe={alphahash_fragment:O0,alphahash_pars_fragment:z0,alphamap_fragment:B0,alphamap_pars_fragment:k0,alphatest_fragment:V0,alphatest_pars_fragment:H0,aomap_fragment:G0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:K0,bumpmap_pars_fragment:$0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:op,cube_uv_reflection_fragment:ap,defaultnormal_vertex:cp,displacementmap_pars_vertex:lp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:fp,colorspace_fragment:dp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:yp,fog_vertex:vp,fog_pars_vertex:bp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:Op,lights_fragment_end:zp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:$p,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:cm,iridescence_pars_fragment:lm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:bm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Em,specularmap_pars_fragment:Am,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Im,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Um,worldpos_vertex:Nm,background_vert:Fm,background_frag:Om,backgroundCube_vert:zm,backgroundCube_frag:Bm,cube_vert:km,cube_frag:Vm,depth_vert:Hm,depth_frag:Gm,distanceRGBA_vert:Wm,distanceRGBA_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:$m,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:cg,meshtoon_frag:lg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},he={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ui={basic:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:an([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:an([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:an([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:an([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:an([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:an([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:an([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:an([he.lights,he.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ui.physical={uniforms:an([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Ic={r:0,b:0,g:0},Ds=new Fn,gg=new yt;function xg(i,e,t,n,r,s,a){let o=new et(0),h=s===!0?0:1,c,l,u=null,g=0,m=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=p(y);b===null?f(o,h):b&&b.isColor&&(f(b,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(y,v){let b=p(v);b&&(b.isCubeTexture||b.mapping===fo)?(l===void 0&&(l=new Ft(new ts(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Ls(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Ds.copy(v.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),l.material.uniforms.envMap.value=b,l.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(Ds)),l.material.toneMapped=Je.getTransfer(b.colorSpace)!==st,(u!==b||g!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,g=b.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ft(new Kn(2,2),new Pt({name:"BackgroundMaterial",uniforms:Ls(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(b.colorSpace)!==st,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||g!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,g=b.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(Ic,ph(i)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,v,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),h=v,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,f(o,h)},render:x,addToRenderList:d,dispose:_}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),s=r,a=!1;function o(E,P,O,z,k){let q=!1,G=u(z,O,P);s!==G&&(s=G,c(s.object)),q=m(E,z,O,k),q&&p(E,z,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(E,P,O,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function h(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function l(E){return i.deleteVertexArray(E)}function u(E,P,O){let z=O.wireframe===!0,k=n[E.id];k===void 0&&(k={},n[E.id]=k);let q=k[P.id];q===void 0&&(q={},k[P.id]=q);let G=q[z];return G===void 0&&(G=g(h()),q[z]=G),G}function g(E){let P=[],O=[],z=[];for(let k=0;k<t;k++)P[k]=0,O[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:z,object:E,attributes:{},index:null}}function m(E,P,O,z){let k=s.attributes,q=P.attributes,G=0,ee=O.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ge=k[Y],pe=q[Y];if(pe===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(pe=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(pe=E.instanceColor)),ge===void 0||ge.attribute!==pe||pe&&ge.data!==pe.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function p(E,P,O,z){let k={},q=P.attributes,G=0,ee=O.getAttributes();for(let Y in ee)if(ee[Y].location>=0){let ge=q[Y];ge===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));let pe={};pe.attribute=ge,ge&&ge.data&&(pe.data=ge.data),k[Y]=pe,G++}s.attributes=k,s.attributesNum=G,s.index=z}function x(){let E=s.newAttributes;for(let P=0,O=E.length;P<O;P++)E[P]=0}function d(E){f(E,0)}function f(E,P){let O=s.newAttributes,z=s.enabledAttributes,k=s.attributeDivisors;O[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),k[E]!==P&&(i.vertexAttribDivisor(E,P),k[E]=P)}function _(){let E=s.newAttributes,P=s.enabledAttributes;for(let O=0,z=P.length;O<z;O++)P[O]!==E[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function y(E,P,O,z,k,q,G){G===!0?i.vertexAttribIPointer(E,P,O,k,q):i.vertexAttribPointer(E,P,O,z,k,q)}function v(E,P,O,z){x();let k=z.attributes,q=O.getAttributes(),G=P.defaultAttributeValues;for(let ee in q){let Y=q[ee];if(Y.location>=0){let ae=k[ee];if(ae===void 0&&(ee==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),ee==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),ae!==void 0){let ge=ae.normalized,pe=ae.itemSize,We=e.get(ae);if(We===void 0)continue;let rt=We.buffer,ht=We.type,Ze=We.bytesPerElement,L=ht===i.INT||ht===i.UNSIGNED_INT||ae.gpuType===Ka;if(ae.isInterleavedBufferAttribute){let U=ae.data,re=U.stride,_e=ae.offset;if(U.isInstancedInterleavedBuffer){for(let j=0;j<Y.locationSize;j++)f(Y.location+j,U.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let j=0;j<Y.locationSize;j++)d(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let j=0;j<Y.locationSize;j++)y(Y.location+j,pe/Y.locationSize,ht,ge,re*Ze,(_e+pe/Y.locationSize*j)*Ze,L)}else{if(ae.isInstancedBufferAttribute){for(let U=0;U<Y.locationSize;U++)f(Y.location+U,ae.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let U=0;U<Y.locationSize;U++)d(Y.location+U);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let U=0;U<Y.locationSize;U++)y(Y.location+U,pe/Y.locationSize,ht,ge,pe*Ze,pe/Y.locationSize*U*Ze,L)}}else if(G!==void 0){let ge=G[ee];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Y.location,ge);break;case 3:i.vertexAttrib3fv(Y.location,ge);break;case 4:i.vertexAttrib4fv(Y.location,ge);break;default:i.vertexAttrib1fv(Y.location,ge)}}}}_()}function b(){R();for(let E in n){let P=n[E];for(let O in P){let z=P[O];for(let k in z)l(z[k].object),delete z[k];delete P[O]}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let O in P){let z=P[O];for(let k in z)l(z[k].object),delete z[k];delete P[O]}delete n[E.id]}function S(E){for(let P in n){let O=n[P];if(O[E.id]===void 0)continue;let z=O[E.id];for(let k in z)l(z[k].object),delete z[k];delete O[E.id]}}function R(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function yg(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let m=0;for(let p=0;p<u;p++)m+=l[p];t.update(m,n,1)}function h(c,l,u,g){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)a(c[p],l[p],g[p]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,l,0,g,0,u);let p=0;for(let x=0;x<u;x++)p+=l[x]*g[x];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function vg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==zn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let R=S===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==li&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==hi&&!R)}function h(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:T}}function bg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new si,o=new Ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,g){let m=u.length!==0||g||n!==0||r;return r=g,n=u.length,m},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,g){t=l(u,g,0)},this.setState=function(u,g,m){let p=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,f=i.get(u);if(!r||p===null||p.length===0||s&&!d)s?l(null):c();else{let _=s?0:n,y=_*4,v=f.clippingState||null;h.value=v,v=l(p,g,y,m);for(let b=0;b!==y;++b)v[b]=t[b];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,g,m,p){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=h.value,p!==!0||d===null){let f=m+x*4,_=g.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,v=m;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(d,v),d[v+3]=a.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function Mg(i){let e=new WeakMap;function t(a,o){return o===Ya?a.mapping=Is:o===Za&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ya||o===Za)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new ba(h.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var yr=4,kf=[.125,.215,.35,.446,.526,.582],Fs=20,_h=new za,Vf=new et,yh=null,vh=0,bh=0,Mh=!1,Ns=(1+Math.sqrt(5))/2,_r=1/Ns,Hf=[new N(-Ns,_r,0),new N(Ns,_r,0),new N(-_r,0,Ns),new N(_r,0,Ns),new N(0,Ns,-_r),new N(0,Ns,_r),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Sg=new N,Dc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Sg}=s;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,r,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,vh,bh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:mr,format:zn,colorSpace:Ms,depthBuffer:!1},r=Gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(s)),this._blurMaterial=Tg(s,e,t)}return r}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,r,s){let h=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,g=u.autoClear,m=u.toneMapping;u.getClearColor(Vf),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ws({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),d=new Ft(new ts,x),f=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,f=!0):(x.color.copy(Vf),f=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x+l[y],s.y,s.z)):v===1?(h.up.set(0,0,c[y]),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y+l[y],s.z)):(h.up.set(0,c[y],0),h.position.set(s.x,s.y,s.z),h.lookAt(s.x,s.y,s.z+l[y]));let b=this._cubeSize;Pc(r,v*b,y>2?b:0,b,b),u.setRenderTarget(r),f&&u.render(d,h),u.render(e,h)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=m,u.autoClear=g,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Is||e.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let h=this._cubeSize;Pc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hf[(r-s-1)%Hf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Ft(this._lodPlanes[r],c),g=c.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Fs-1),x=s/p,d=isFinite(s)?1+Math.floor(l*x):Fs;d>Fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Fs}`);let f=[],_=0;for(let S=0;S<Fs;++S){let R=S/x,w=Math.exp(-R*R/2);f.push(w),S===0?_+=w:S<d&&(_+=2*w)}for(let S=0;S<f.length;S++)f[S]=f[S]/_;g.envMap.value=e.texture,g.samples.value=d,g.weights.value=f,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:y}=this;g.dTheta.value=p,g.mipInt.value=y-n;let v=this._sizeLods[r],b=3*v*(r>y-yr?r-y+yr:0),T=4*(this._cubeSize-v);Pc(t,b,T,3*v,2*v),h.setRenderTarget(t),h.render(u,_h)}};function wg(i){let e=[],t=[],n=[],r=i,s=i-yr+1+kf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let h=1/o;a>i-yr?h=kf[a-i+yr-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),l=-c,u=1+c,g=[l,l,u,l,u,u,l,l,u,u,l,u],m=6,p=6,x=3,d=2,f=1,_=new Float32Array(x*p*m),y=new Float32Array(d*p*m),v=new Float32Array(f*p*m);for(let T=0;T<m;T++){let S=T%3*2/3-1,R=T>2?0:-1,w=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];_.set(w,x*p*T),y.set(g,d*p*T);let E=[T,T,T,T,T,T];v.set(E,f*p*T)}let b=new Rt;b.setAttribute("position",new on(_,x)),b.setAttribute("uv",new on(y,d)),b.setAttribute("faceIndex",new on(v,f)),e.push(b),r>yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gf(i,e,t){let n=new Nn(i,e,t);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Tg(i,e,t){let n=new Float32Array(Fs),r=new N(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Wf(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Xf(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function Eg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===Ya||h===Za,l=h===Is||h===Ps;if(c||l){let u=e.get(o),g=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==g)return t===null&&(t=new Dc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||l&&m&&r(m)?(t===null&&(t=new Dc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let h=0,c=6;for(let l=0;l<c;l++)o[l]!==void 0&&h++;return h===c}function s(o){let h=o.target;h.removeEventListener("dispose",s);let c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ag(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Cg(i,e,t,n){let r={},s=new WeakMap;function a(u){let g=u.target;g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete r[g.id];let m=s.get(g);m&&(e.remove(m),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(u,g){return r[g.id]===!0||(g.addEventListener("dispose",a),r[g.id]=!0,t.memory.geometries++),g}function h(u){let g=u.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function c(u){let g=[],m=u.index,p=u.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],T=_[y+1],S=_[y+2];g.push(b,T,T,S,S,b)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,T=y+1,S=y+2;g.push(b,T,T,S,S,b)}}else return;let d=new(dh(g)?to:eo)(g,1);d.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,d)}function l(u){let g=s.get(u);if(g){let m=u.index;m!==null&&g.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function Rg(i,e,t){let n;function r(g){n=g}let s,a;function o(g){s=g.type,a=g.bytesPerElement}function h(g,m){i.drawElements(n,m,s,g*a),t.update(m,n,1)}function c(g,m,p){p!==0&&(i.drawElementsInstanced(n,m,s,g*a,p),t.update(m,n,p))}function l(g,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,g,0,p);let d=0;for(let f=0;f<p;f++)d+=m[f];t.update(d,n,1)}function u(g,m,p,x){if(p===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<g.length;f++)c(g[f]/a,m[f],x[f]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,g,0,x,0,p);let f=0;for(let _=0;_<p;_++)f+=m[_]*x[_];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Pg(i,e,t){let n=new WeakMap,r=new Ct;function s(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,g=n.get(o);if(g===void 0||g.count!==u){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;m===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*b*4*u),S=new $r(T,v,b,u);S.type=hi,S.needsUpdate=!0;let R=y*4;for(let E=0;E<u;E++){let P=d[E],O=f[E],z=_[E],k=v*b*4*E;for(let q=0;q<P.count;q++){let G=q*R;m===!0&&(r.fromBufferAttribute(P,q),T[k+G+0]=r.x,T[k+G+1]=r.y,T[k+G+2]=r.z,T[k+G+3]=0),p===!0&&(r.fromBufferAttribute(O,q),T[k+G+4]=r.x,T[k+G+5]=r.y,T[k+G+6]=r.z,T[k+G+7]=0),x===!0&&(r.fromBufferAttribute(z,q),T[k+G+8]=r.x,T[k+G+9]=r.y,T[k+G+10]=r.z,T[k+G+11]=z.itemSize===4?r.w:1)}}g={count:u,texture:S,size:new Ke(v,b)},n.set(o,g),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function Lg(i,e,t,n){let r=new WeakMap;function s(h){let c=n.render.frame,l=h.geometry,u=e.get(h,l);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return u}function a(){r=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var hd=new un,qf=new oo(1,1),ud=new $r,fd=new ya,dd=new io,Yf=[],Zf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),$f=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yf[r];if(s===void 0&&(s=new Float32Array(r),Yf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),zt(t,n)}}function zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Kf.set(n),i.uniformMatrix3fv(this.addr,!1,Kf),zt(t,n)}}function Bg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),zt(t,n)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(qf.compareFunction=hh,s=qf):s=hd,t.setTexture2D(e||s,r)}function Jg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||fd,r)}function Kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||dd,r)}function $g(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ud,r)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return zg;case 35676:return Bg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Hg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}function Qg(i,e){i.uniform1fv(this.addr,e)}function e1(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function t1(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function n1(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function i1(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s1(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r1(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o1(i,e){i.uniform1iv(this.addr,e)}function a1(i,e){i.uniform2iv(this.addr,e)}function c1(i,e){i.uniform3iv(this.addr,e)}function l1(i,e){i.uniform4iv(this.addr,e)}function h1(i,e){i.uniform1uiv(this.addr,e)}function u1(i,e){i.uniform2uiv(this.addr,e)}function f1(i,e){i.uniform3uiv(this.addr,e)}function d1(i,e){i.uniform4uiv(this.addr,e)}function p1(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||hd,s[a])}function m1(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fd,s[a])}function g1(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||dd,s[a])}function x1(i,e,t){let n=this.cache,r=e.length,s=Nc(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ud,s[a])}function _1(i){switch(i){case 5126:return Qg;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return h1;case 36294:return u1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_1(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function jf(i,e){i.seq.push(e),i.map[e.id]=e}function y1(i,e,t){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),a=Sh.lastIndex,o=s[1],h=s[2]==="]",c=s[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===r){jf(t,c===void 0?new wh(o,i,e):new Th(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Eh(o),jf(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);y1(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v1=37297,b1=0;function M1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ed=new Ve;function S1(i){Je._getMatrix(ed,Je.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Zr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+M1(i.getShaderSource(e),o)}else return s}function w1(i,e){let t=S1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T1(i,e){let t;switch(e){case gf:t="Linear";break;case xf:t="Reinhard";break;case _f:t="Cineon";break;case yf:t="ACESFilmic";break;case bf:t="AgX";break;case Mf:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new N;function E1(){Je.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function C1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(I1,L1)}var P1=new Map;function L1(i,e){let t=Xe[e];if(t===void 0){let n=P1.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(D1,U1)}function U1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function N1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function F1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:e="ENVMAP_TYPE_CUBE";break;case fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function z1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case pf:e="ENVMAP_BLENDING_MIX";break;case mf:e="ENVMAP_BLENDING_ADD";break}return e}function B1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function k1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,h=N1(t),c=F1(t),l=O1(t),u=z1(t),g=B1(t),m=A1(t),p=C1(s),x=r.createProgram(),d,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(yo).join(`
`),f.length>0&&(f+=`
`)):(d=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),f=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ci?T1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,w1("linearToOutputTexel",t.outputColorSpace),E1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Ah(a),a=nd(a,t),a=id(a,t),o=Ah(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=_+d+a,v=_+f+o,b=Qf(r,r.VERTEX_SHADER,y),T=Qf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(P){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(b)||"",k=r.getShaderInfoLog(T)||"",q=O.trim(),G=z.trim(),ee=k.trim(),Y=!0,ae=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,b,T);else{let ge=td(r,b,"vertex"),pe=td(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+ge+`
`+pe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||ee==="")&&(ae=!1);ae&&(P.diagnostics={runnable:Y,programLog:q,vertexShader:{log:G,prefix:d},fragmentShader:{log:ee,prefix:f}})}r.deleteShader(b),r.deleteShader(T),R=new vr(r,x),w=R1(r,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,v1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var V1=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=V1++,this.code=e,this.usedTimes=0}};function H1(i,e,t,n,r,s,a){let o=new Qr,h=new Ch,c=new Set,l=[],u=r.logarithmicDepthBuffer,g=r.vertexTextures,m=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,E,P,O,z){let k=O.fog,q=z.geometry,G=w.isMeshStandardMaterial?O.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),Y=ee&&ee.mapping===fo?ee.image.height:null,ae=p[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=ge!==void 0?ge.length:0,We=0;q.morphAttributes.position!==void 0&&(We=1),q.morphAttributes.normal!==void 0&&(We=2),q.morphAttributes.color!==void 0&&(We=3);let rt,ht,Ze,L;if(ae){let nt=ui[ae];rt=nt.vertexShader,ht=nt.fragmentShader}else rt=w.vertexShader,ht=w.fragmentShader,h.update(w),Ze=h.getVertexShaderID(w),L=h.getFragmentShaderID(w);let U=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),_e=z.isInstancedMesh===!0,j=z.isBatchedMesh===!0,ke=!!w.map,Mt=!!w.matcap,I=!!ee,ot=!!w.aoMap,Ne=!!w.lightMap,Ce=!!w.bumpMap,xe=!!w.normalMap,tt=!!w.displacementMap,ve=!!w.emissiveMap,ze=!!w.metalnessMap,St=!!w.roughnessMap,_t=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,V=w.iridescence>0,J=w.sheen>0,Q=w.transmission>0,Z=_t&&!!w.anisotropyMap,Re=C&&!!w.clearcoatMap,oe=C&&!!w.clearcoatNormalMap,we=C&&!!w.clearcoatRoughnessMap,Te=V&&!!w.iridescenceMap,ie=V&&!!w.iridescenceThicknessMap,me=J&&!!w.sheenColorMap,Oe=J&&!!w.sheenRoughnessMap,Ee=!!w.specularMap,ue=!!w.specularColorMap,Ge=!!w.specularIntensityMap,D=Q&&!!w.transmissionMap,se=Q&&!!w.thicknessMap,ce=!!w.gradientMap,be=!!w.alphaMap,te=w.alphaTest>0,K=!!w.alphaHash,Se=!!w.extensions,He=Ci;w.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(He=i.toneMapping);let dt={shaderID:ae,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:ht,defines:w.defines,customVertexShaderID:Ze,customFragmentShaderID:L,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:j,batchingColor:j&&z._colorsTexture!==null,instancing:_e,instancingColor:_e&&z.instanceColor!==null,instancingMorph:_e&&z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:ke,matcap:Mt,envMap:I,envMapMode:I&&ee.mapping,envMapCubeUVHeight:Y,aoMap:ot,lightMap:Ne,bumpMap:Ce,normalMap:xe,displacementMap:g&&tt,emissiveMap:ve,normalMapObjectSpace:xe&&w.normalMapType===Af,normalMapTangentSpace:xe&&w.normalMapType===Ef,metalnessMap:ze,roughnessMap:St,anisotropy:_t,anisotropyMap:Z,clearcoat:C,clearcoatMap:Re,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:M,iridescence:V,iridescenceMap:Te,iridescenceThicknessMap:ie,sheen:J,sheenColorMap:me,sheenRoughnessMap:Oe,specularMap:Ee,specularColorMap:ue,specularIntensityMap:Ge,transmission:Q,transmissionMap:D,thicknessMap:se,gradientMap:ce,opaque:w.transparent===!1&&w.blending===Ti&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:te,alphaHash:K,combine:w.combine,mapUv:ke&&x(w.map.channel),aoMapUv:ot&&x(w.aoMap.channel),lightMapUv:Ne&&x(w.lightMap.channel),bumpMapUv:Ce&&x(w.bumpMap.channel),normalMapUv:xe&&x(w.normalMap.channel),displacementMapUv:tt&&x(w.displacementMap.channel),emissiveMapUv:ve&&x(w.emissiveMap.channel),metalnessMapUv:ze&&x(w.metalnessMap.channel),roughnessMapUv:St&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:Re&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(w.sheenRoughnessMap.channel),specularMapUv:Ee&&x(w.specularMap.channel),specularColorMapUv:ue&&x(w.specularColorMap.channel),specularIntensityMapUv:Ge&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:se&&x(w.thicknessMap.channel),alphaMapUv:be&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(xe||_t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(ke||be),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:We,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:ke&&w.map.isVideoTexture===!0&&Je.getTransfer(w.map.colorSpace)===st,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&Je.getTransfer(w.emissiveMap.colorSpace)===st,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ai,flipSided:w.side===Qt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Se&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&w.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function f(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)E.push(P),E.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(E,w),y(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function _(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function y(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let E=p[w.type],P;if(E){let O=ui[E];P=zf.clone(O.uniforms)}else P=w.uniforms;return P}function b(w,E){let P;for(let O=0,z=l.length;O<z;O++){let k=l[O];if(k.cacheKey===E){P=k,++P.usedTimes;break}}return P===void 0&&(P=new k1(i,E,w,s),l.push(P)),P}function T(w){if(--w.usedTimes===0){let E=l.indexOf(w);l[E]=l[l.length-1],l.pop(),w.destroy()}}function S(w){h.remove(w)}function R(){h.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:v,acquireProgram:b,releaseProgram:T,releaseShaderCache:S,programs:l,dispose:R}}function G1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,h){i.get(a)[o]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function W1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,g,m,p,x,d){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:g,material:m,groupOrder:p,renderOrder:u.renderOrder,z:x,group:d},i[e]=f):(f.id=u.id,f.object=u,f.geometry=g,f.material=m,f.groupOrder=p,f.renderOrder=u.renderOrder,f.z=x,f.group=d),e++,f}function o(u,g,m,p,x,d){let f=a(u,g,m,p,x,d);m.transmission>0?n.push(f):m.transparent===!0?r.push(f):t.push(f)}function h(u,g,m,p,x,d){let f=a(u,g,m,p,x,d);m.transmission>0?n.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,g){t.length>1&&t.sort(u||W1),n.length>1&&n.sort(g||od),r.length>1&&r.sort(g||od)}function l(){for(let u=e,g=i.length;u<g;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:h,finish:l,sort:c}}function X1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ad,i.set(n,[a])):r>=s.length?(a=new ad,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new et};break;case"SpotLight":t={position:new N,direction:new N,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K1(i){let e=new q1,t=Y1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new yt,a=new yt;function o(c){let l=0,u=0,g=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,p=0,x=0,d=0,f=0,_=0,y=0,v=0,b=0,T=0,S=0;c.sort(J1);for(let w=0,E=c.length;w<E;w++){let P=c[w],O=P.color,z=P.intensity,k=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=O.r*z,u+=O.g*z,g+=O.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],z);S++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,Y=t.get(P);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=P.shadow.matrix,_++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(z),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;let ee=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,ee.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=ee.matrix,P.castShadow){let Y=t.get(P);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=q,v++}x++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(O).multiplyScalar(z),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[d]=G,d++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let ee=P.shadow,Y=t.get(P);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=G,p++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[f]=G,f++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=g;let R=n.hash;(R.directionalLength!==m||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==d||R.hemiLength!==f||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==S)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=p,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,R.directionalLength=m,R.pointLength=p,R.spotLength=x,R.rectAreaLength=d,R.hemiLength=f,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=S,n.version=Z1++)}function h(c,l){let u=0,g=0,m=0,p=0,x=0,d=l.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let y=c[f];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),u++}else if(y.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),g++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:o,setupView:h,state:n}}function cd(i){let e=new K1(i),t=[],n=[];function r(l){c.camera=l,t.length=0,n.length=0}function s(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:a}}function $1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new cd(i),e.set(r,[o])):s>=a.length?(o=new cd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function ex(i,e,t){let n=new ro,r=new Ke,s=new Ke,a=new Ct,o=new Aa({depthPacking:Tf}),h=new Ca,c={},l=t.maxTextureSize,u={[wi]:Qt,[Qt]:wi,[ai]:ai},g=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:j1,fragmentShader:Q1}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(p,g),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let f=this.type;this.render=function(T,S,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ai),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=f!==oi&&this.type===oi,k=f===oi&&this.type!==oi;for(let q=0,G=T.length;q<G;q++){let ee=T[q],Y=ee.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ae=Y.getFrameExtents();if(r.multiply(ae),s.copy(Y.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ae.x),r.x=s.x*ae.x,Y.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ae.y),r.y=s.y*ae.y,Y.mapSize.y=s.y)),Y.map===null||z===!0||k===!0){let pe=this.type!==oi?{minFilter:xn,magFilter:xn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Nn(r.x,r.y,pe),Y.map.texture.name=ee.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let ge=Y.getViewportCount();for(let pe=0;pe<ge;pe++){let We=Y.getViewport(pe);a.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),O.viewport(a),Y.updateMatrices(ee,pe),n=Y.getFrustum(),v(S,R,Y.camera,ee,this.type)}Y.isPointLightShadow!==!0&&this.type===oi&&_(Y,R),Y.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(w,E,P)};function _(T,S){let R=e.update(x);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Nn(r.x,r.y)),g.uniforms.shadow_pass.value=T.map.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,R,g,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,R,m,x,null)}function y(T,S,R,w){let E=null,P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)E=P;else if(E=R.isPointLight===!0?h:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=E.uuid,z=S.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let q=k[z];q===void 0&&(q=E.clone(),k[z]=q,S.addEventListener("dispose",b)),E=q}if(E.visible=S.visible,E.wireframe=S.wireframe,w===oi?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:u[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=R}return E}function v(T,S,R,w,E){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let z=e.update(T),k=T.material;if(Array.isArray(k)){let q=z.groups;for(let G=0,ee=q.length;G<ee;G++){let Y=q[G],ae=k[Y.materialIndex];if(ae&&ae.visible){let ge=y(T,ae,w,E);T.onBeforeShadow(i,T,S,R,z,ge,Y),i.renderBufferDirect(R,null,z,ge,T,Y),T.onAfterShadow(i,T,S,R,z,ge,Y)}}}else if(k.visible){let q=y(T,k,w,E);T.onBeforeShadow(i,T,S,R,z,q,null),i.renderBufferDirect(R,null,z,q,T,null),T.onAfterShadow(i,T,S,R,z,q,null)}}let O=T.children;for(let z=0,k=O.length;z<k;z++)v(O[z],S,R,w,E)}function b(T){T.target.removeEventListener("dispose",b);for(let R in c){let w=c[R],E=T.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var tx={[ka]:Va,[Ha]:Xa,[Ga]:qa,[bs]:Wa,[Va]:ka,[Xa]:Ha,[qa]:Ga,[Wa]:bs};function nx(i,e){function t(){let D=!1,se=new Ct,ce=null,be=new Ct(0,0,0,0);return{setMask:function(te){ce!==te&&!D&&(i.colorMask(te,te,te,te),ce=te)},setLocked:function(te){D=te},setClear:function(te,K,Se,He,dt){dt===!0&&(te*=He,K*=He,Se*=He),se.set(te,K,Se,He),be.equals(se)===!1&&(i.clearColor(te,K,Se,He),be.copy(se))},reset:function(){D=!1,ce=null,be.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,ce=null,be=null,te=null;return{setReversed:function(K){if(se!==K){let Se=e.get("EXT_clip_control");K?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),se=K;let He=te;te=null,this.setClear(He)}},getReversed:function(){return se},setTest:function(K){K?U(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(K){ce!==K&&!D&&(i.depthMask(K),ce=K)},setFunc:function(K){if(se&&(K=tx[K]),be!==K){switch(K){case ka:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=K}},setLocked:function(K){D=K},setClear:function(K){te!==K&&(se&&(K=1-K),i.clearDepth(K),te=K)},reset:function(){D=!1,ce=null,be=null,te=null,se=!1}}}function r(){let D=!1,se=null,ce=null,be=null,te=null,K=null,Se=null,He=null,dt=null;return{setTest:function(nt){D||(nt?U(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(nt){se!==nt&&!D&&(i.stencilMask(nt),se=nt)},setFunc:function(nt,gi,Qn){(ce!==nt||be!==gi||te!==Qn)&&(i.stencilFunc(nt,gi,Qn),ce=nt,be=gi,te=Qn)},setOp:function(nt,gi,Qn){(K!==nt||Se!==gi||He!==Qn)&&(i.stencilOp(nt,gi,Qn),K=nt,Se=gi,He=Qn)},setLocked:function(nt){D=nt},setClear:function(nt){dt!==nt&&(i.clearStencil(nt),dt=nt)},reset:function(){D=!1,se=null,ce=null,be=null,te=null,K=null,Se=null,He=null,dt=null}}}let s=new t,a=new n,o=new r,h=new WeakMap,c=new WeakMap,l={},u={},g=new WeakMap,m=[],p=null,x=!1,d=null,f=null,_=null,y=null,v=null,b=null,T=null,S=new et(0,0,0),R=0,w=!1,E=null,P=null,O=null,z=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=ee>=1):Y.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=ee>=2);let ae=null,ge={},pe=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),rt=new Ct().fromArray(pe),ht=new Ct().fromArray(We);function Ze(D,se,ce,be){let te=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ce;Se++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(se+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return K}let L={};L[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(bs),Ce(!1),xe(Kl),U(i.CULL_FACE),ot(Ai);function U(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function re(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function _e(D,se){return u[D]!==se?(i.bindFramebuffer(D,se),u[D]=se,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function j(D,se){let ce=m,be=!1;if(D){ce=g.get(se),ce===void 0&&(ce=[],g.set(se,ce));let te=D.textures;if(ce.length!==te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Se=te.length;K<Se;K++)ce[K]=i.COLOR_ATTACHMENT0+K;ce.length=te.length,be=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,be=!0);be&&i.drawBuffers(ce)}function ke(D){return p!==D?(i.useProgram(D),p=D,!0):!1}let Mt={[ji]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Mt[ju]=i.MIN,Mt[Qu]=i.MAX;let I={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,se,ce,be,te,K,Se,He,dt,nt){if(D===Ai){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(U(i.BLEND),x=!0),D!==Ju){if(D!==d||nt!==w){if((f!==ji||v!==ji)&&(i.blendEquation(i.FUNC_ADD),f=ji,v=ji),nt)switch(D){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,b=null,T=null,S.set(0,0,0),R=0,d=D,w=nt}return}te=te||se,K=K||ce,Se=Se||be,(se!==f||te!==v)&&(i.blendEquationSeparate(Mt[se],Mt[te]),f=se,v=te),(ce!==_||be!==y||K!==b||Se!==T)&&(i.blendFuncSeparate(I[ce],I[be],I[K],I[Se]),_=ce,y=be,b=K,T=Se),(He.equals(S)===!1||dt!==R)&&(i.blendColor(He.r,He.g,He.b,dt),S.copy(He),R=dt),d=D,w=!1}function Ne(D,se){D.side===ai?re(i.CULL_FACE):U(i.CULL_FACE);let ce=D.side===Qt;se&&(ce=!ce),Ce(ce),D.blending===Ti&&D.transparent===!1?ot(Ai):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let be=D.stencilWrite;o.setTest(be),be&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){E!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),E=D)}function xe(D){D!==qu?(U(i.CULL_FACE),D!==P&&(D===Kl?i.cullFace(i.BACK):D===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=D}function tt(D){D!==O&&(G&&i.lineWidth(D),O=D)}function ve(D,se,ce){D?(U(i.POLYGON_OFFSET_FILL),(z!==se||k!==ce)&&(i.polygonOffset(se,ce),z=se,k=ce)):re(i.POLYGON_OFFSET_FILL)}function ze(D){D?U(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function St(D){D===void 0&&(D=i.TEXTURE0+q-1),ae!==D&&(i.activeTexture(D),ae=D)}function _t(D,se,ce){ce===void 0&&(ae===null?ce=i.TEXTURE0+q-1:ce=ae);let be=ge[ce];be===void 0&&(be={type:void 0,texture:void 0},ge[ce]=be),(be.type!==D||be.texture!==se)&&(ae!==ce&&(i.activeTexture(ce),ae=ce),i.bindTexture(D,se||L[D]),be.type=D,be.texture=se)}function C(){let D=ge[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(D){rt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),rt.copy(D))}function Oe(D){ht.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ht.copy(D))}function Ee(D,se){let ce=c.get(se);ce===void 0&&(ce=new WeakMap,c.set(se,ce));let be=ce.get(D);be===void 0&&(be=i.getUniformBlockIndex(se,D.name),ce.set(D,be))}function ue(D,se){let be=c.get(se).get(D);h.get(se)!==be&&(i.uniformBlockBinding(se,be,D.__bindingPointIndex),h.set(se,be))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ae=null,ge={},u={},g=new WeakMap,m=[],p=null,x=!1,d=null,f=null,_=null,y=null,v=null,b=null,T=null,S=new et(0,0,0),R=0,w=!1,E=null,P=null,O=null,z=null,k=null,rt.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:U,disable:re,bindFramebuffer:_e,drawBuffers:j,useProgram:ke,setBlending:ot,setMaterial:Ne,setFlipSided:Ce,setCullFace:xe,setLineWidth:tt,setPolygonOffset:ve,setScissorTest:ze,activeTexture:St,bindTexture:_t,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Te,texImage3D:ie,updateUBOMapping:Ee,uniformBlockBinding:ue,texStorage2D:oe,texStorage3D:we,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Re,scissor:me,viewport:Oe,reset:Ge}}function ix(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,l=new WeakMap,u,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return m?new OffscreenCanvas(C,M):Kr("canvas")}function x(C,M,V){let J=1,Q=_t(C);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(J*Q.width),Re=Math.floor(J*Q.height);u===void 0&&(u=p(Z,Re));let oe=M?p(Z,Re):u;return oe.width=Z,oe.height=Re,oe.getContext("2d").drawImage(C,0,0,Z,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Re+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function d(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,V,J,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let Re=Q?Zr:Je.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Re===st?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,M){let V;return C?M===null||M===os||M===gr?V=i.DEPTH24_STENCIL8:M===hi?V=i.DEPTH32F_STENCIL8:M===pr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===os||M===gr?V=i.DEPTH_COMPONENT24:M===hi?V=i.DEPTH_COMPONENT32F:M===pr&&(V=i.DEPTH_COMPONENT16),V}function b(C,M){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function T(C){let M=C.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&l.delete(M)}function S(C){let M=C.target;M.removeEventListener("dispose",S),E(M)}function R(C){let M=n.get(C);if(M.__webglInit===void 0)return;let V=C.source,J=g.get(V);if(J){let Q=J[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(C),Object.keys(J).length===0&&g.delete(V)}n.remove(C)}function w(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let V=C.source,J=g.get(V);delete J[M.__cacheKey],a.memory.textures--}function E(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let Q=0;Q<M.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=C.textures;for(let J=0,Q=V.length;J<Q;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(C)}let P=0;function O(){P=0}function z(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function k(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let V=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function G(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){L(V,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function ee(C,M){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){L(V,C,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function Y(C,M){let V=n.get(C);if(C.version>0&&V.__version!==C.version){U(V,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let ae={[ar]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},ge={[xn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},pe={[Cf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[hh]:i.LEQUAL,[If]:i.EQUAL,[Df]:i.GEQUAL,[Pf]:i.GREATER,[Lf]:i.NOTEQUAL};function We(C,M){if(M.type===hi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Ja||M.magFilter===po||M.magFilter===ci||M.minFilter===An||M.minFilter===Ja||M.minFilter===po||M.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ae[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ge[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ge[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==po&&M.minFilter!==ci||M.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function rt(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,Q=g.get(J);Q===void 0&&(Q={},g.set(J,Q));let Z=k(M);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[Z].usedTimes++;let Re=Q[C.__cacheKey];Re!==void 0&&(Q[C.__cacheKey].usedTimes--,Re.usedTimes===0&&w(M)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return V}function ht(C,M,V){return Math.floor(Math.floor(C/V)/M)}function Ze(C,M,V,J){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,J,M.data);else{Z.sort((ie,me)=>ie.start-me.start);let Re=0;for(let ie=1;ie<Z.length;ie++){let me=Z[Re],Oe=Z[ie],Ee=me.start+me.count,ue=ht(Oe.start,M.width,4),Ge=ht(me.start,M.width,4);Oe.start<=Ee+1&&ue===Ge&&ht(Oe.start+Oe.count-1,M.width,4)===ue?me.count=Math.max(me.count,Oe.start+Oe.count-me.start):(++Re,Z[Re]=Oe)}Z.length=Re+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ie=0,me=Z.length;ie<me;ie++){let Oe=Z[ie],Ee=Math.floor(Oe.start/4),ue=Math.ceil(Oe.count/4),Ge=Ee%M.width,D=Math.floor(Ee/M.width),se=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ge,D,se,ce,V,J,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function L(C,M,V){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let Q=rt(C,M),Z=M.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+V);let Re=n.get(Z);if(Z.version!==Re.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let oe=Je.getPrimaries(Je.workingColorSpace),we=M.colorSpace===Ri?null:Je.getPrimaries(M.colorSpace),Te=M.colorSpace===Ri||oe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ie=x(M.image,!1,r.maxTextureSize);ie=St(M,ie);let me=s.convert(M.format,M.colorSpace),Oe=s.convert(M.type),Ee=y(M.internalFormat,me,Oe,M.colorSpace,M.isVideoTexture);We(J,M);let ue,Ge=M.mipmaps,D=M.isVideoTexture!==!0,se=Re.__version===void 0||Q===!0,ce=Z.dataReady,be=b(M,ie);if(M.isDepthTexture)Ee=v(M.format===xr,M.type),se&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ee,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ie.width,ie.height,0,me,Oe,null));else if(M.isDataTexture)if(Ge.length>0){D&&se&&t.texStorage2D(i.TEXTURE_2D,be,Ee,Ge[0].width,Ge[0].height);for(let te=0,K=Ge.length;te<K;te++)ue=Ge[te],D?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,me,Oe,ue.data);M.generateMipmaps=!1}else D?(se&&t.texStorage2D(i.TEXTURE_2D,be,Ee,ie.width,ie.height),ce&&Ze(M,ie,me,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ee,ie.width,ie.height,0,me,Oe,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ee,Ge[0].width,Ge[0].height,ie.depth);for(let te=0,K=Ge.length;te<K;te++)if(ue=Ge[te],M.format!==zn)if(me!==null)if(D){if(ce)if(M.layerUpdates.size>0){let Se=xh(ue.width,ue.height,M.format,M.type);for(let He of M.layerUpdates){let dt=ue.data.subarray(He*Se/ue.data.BYTES_PER_ELEMENT,(He+1)*Se/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,He,ue.width,ue.height,1,me,dt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,me,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ee,ue.width,ue.height,ie.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ie.depth,me,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ee,ue.width,ue.height,ie.depth,0,me,Oe,ue.data)}else{D&&se&&t.texStorage2D(i.TEXTURE_2D,be,Ee,Ge[0].width,Ge[0].height);for(let te=0,K=Ge.length;te<K;te++)ue=Ge[te],M.format!==zn?me!==null?D?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,me,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Ee,ue.width,ue.height,0,me,Oe,ue.data)}else if(M.isDataArrayTexture)if(D){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ee,ie.width,ie.height,ie.depth),ce)if(M.layerUpdates.size>0){let te=xh(ie.width,ie.height,M.format,M.type);for(let K of M.layerUpdates){let Se=ie.data.subarray(K*te/ie.data.BYTES_PER_ELEMENT,(K+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,me,Oe,Se)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,me,Oe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ie.width,ie.height,ie.depth,0,me,Oe,ie.data);else if(M.isData3DTexture)D?(se&&t.texStorage3D(i.TEXTURE_3D,be,Ee,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,me,Oe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ie.width,ie.height,ie.depth,0,me,Oe,ie.data);else if(M.isFramebufferTexture){if(se)if(D)t.texStorage2D(i.TEXTURE_2D,be,Ee,ie.width,ie.height);else{let te=ie.width,K=ie.height;for(let Se=0;Se<be;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ee,te,K,0,me,Oe,null),te>>=1,K>>=1}}else if(Ge.length>0){if(D&&se){let te=_t(Ge[0]);t.texStorage2D(i.TEXTURE_2D,be,Ee,te.width,te.height)}for(let te=0,K=Ge.length;te<K;te++)ue=Ge[te],D?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,me,Oe,ue):t.texImage2D(i.TEXTURE_2D,te,Ee,me,Oe,ue);M.generateMipmaps=!1}else if(D){if(se){let te=_t(ie);t.texStorage2D(i.TEXTURE_2D,be,Ee,te.width,te.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Oe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ee,me,Oe,ie);d(M)&&f(J),Re.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function U(C,M,V){if(M.image.length!==6)return;let J=rt(C,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let Z=n.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Re=Je.getPrimaries(Je.workingColorSpace),oe=M.colorSpace===Ri?null:Je.getPrimaries(M.colorSpace),we=M.colorSpace===Ri||Re===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,ie=M.image[0]&&M.image[0].isDataTexture,me=[];for(let K=0;K<6;K++)!Te&&!ie?me[K]=x(M.image[K],!0,r.maxCubemapSize):me[K]=ie?M.image[K].image:M.image[K],me[K]=St(M,me[K]);let Oe=me[0],Ee=s.convert(M.format,M.colorSpace),ue=s.convert(M.type),Ge=y(M.internalFormat,Ee,ue,M.colorSpace),D=M.isVideoTexture!==!0,se=Z.__version===void 0||J===!0,ce=Q.dataReady,be=b(M,Oe);We(i.TEXTURE_CUBE_MAP,M);let te;if(Te){D&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ge,Oe.width,Oe.height);for(let K=0;K<6;K++){te=me[K].mipmaps;for(let Se=0;Se<te.length;Se++){let He=te[Se];M.format!==zn?Ee!==null?D?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,He.width,He.height,Ee,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,Ge,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,He.width,He.height,Ee,ue,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,Ge,He.width,He.height,0,Ee,ue,He.data)}}}else{if(te=M.mipmaps,D&&se){te.length>0&&be++;let K=_t(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(ie){D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,me[K].width,me[K].height,Ee,ue,me[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,me[K].width,me[K].height,0,Ee,ue,me[K].data);for(let Se=0;Se<te.length;Se++){let dt=te[Se].image[K].image;D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,dt.width,dt.height,Ee,ue,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,Ge,dt.width,dt.height,0,Ee,ue,dt.data)}}else{D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ee,ue,me[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,Ee,ue,me[K]);for(let Se=0;Se<te.length;Se++){let He=te[Se];D?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,Ee,ue,He.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,Ge,Ee,ue,He.image[K])}}}d(M)&&f(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function re(C,M,V,J,Q,Z){let Re=s.convert(V.format,V.colorSpace),oe=s.convert(V.type),we=y(V.internalFormat,Re,oe,V.colorSpace),Te=n.get(M),ie=n.get(V);if(ie.__renderTarget=M,!Te.__hasExternalTextures){let me=Math.max(1,M.width>>Z),Oe=Math.max(1,M.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,we,me,Oe,M.depth,0,Re,oe,null):t.texImage2D(Q,Z,we,me,Oe,0,Re,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,ie.__webglTexture,0,tt(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(C,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=v(M.stencilBuffer,Q),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=tt(M);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Z,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,C)}else{let J=M.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Re=s.convert(Z.format,Z.colorSpace),oe=s.convert(Z.type),we=y(Z.internalFormat,Re,oe,Z.colorSpace),Te=tt(M);V&&ve(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,we,M.width,M.height):ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,we,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,we,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let Q=J.__webglTexture,Z=tt(M);if(M.depthTexture.format===cr)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(M.depthTexture.format===xr)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(C){let M=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?j(M.__webglFramebuffer[0],C):j(M.__webglFramebuffer,C)}else if(V){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),_e(M.__webglDepthbuffer[J],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),_e(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(C,M,V){let J=n.get(C);M!==void 0&&re(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ke(C)}function I(C){let M=C.texture,V=n.get(C),J=n.get(M);C.addEventListener("dispose",S);let Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[oe]=[];for(let we=0;we<M.mipmaps.length;we++)V.__webglFramebuffer[oe][we]=i.createFramebuffer()}else V.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)V.__webglFramebuffer[oe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let oe=0,we=Q.length;oe<we;oe++){let Te=n.get(Q[oe]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let we=Q[oe];V.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let Te=s.convert(we.format,we.colorSpace),ie=s.convert(we.type),me=y(we.internalFormat,Te,ie,we.colorSpace,C.isXRRenderTarget===!0),Oe=tt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,V.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)re(V.__webglFramebuffer[oe][we],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else re(V.__webglFramebuffer[oe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(M)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let oe=0,we=Q.length;oe<we;oe++){let Te=Q[oe],ie=n.get(Te),me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ie.__webglTexture),We(me,Te),re(V.__webglFramebuffer,C,Te,i.COLOR_ATTACHMENT0+oe,me,0),d(Te)&&f(me)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),We(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let we=0;we<M.mipmaps.length;we++)re(V.__webglFramebuffer[we],C,M,i.COLOR_ATTACHMENT0,oe,we);else re(V.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,oe,0);d(M)&&f(oe),t.unbindTexture()}C.depthBuffer&&ke(C)}function ot(C){let M=C.textures;for(let V=0,J=M.length;V<J;V++){let Q=M[V];if(d(Q)){let Z=_(C),Re=n.get(Q).__webglTexture;t.bindTexture(Z,Re),f(Z),t.unbindTexture()}}}let Ne=[],Ce=[];function xe(C){if(C.samples>0){if(ve(C)===!1){let M=C.textures,V=C.width,J=C.height,Q=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),oe=M.length>1;if(oe)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ie=n.get(M[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,Q,i.NEAREST),h===!0&&(Ne.length=0,Ce.length=0,Ne.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(Z),Ce.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ie=n.get(M[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function tt(C){return Math.min(r.maxSamples,C.samples)}function ve(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ze(C){let M=a.render.frame;l.get(C)!==M&&(l.set(C,M),C.update())}function St(C,M){let V=C.colorSpace,J=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ms&&V!==Ri&&(Je.getTransfer(V)===st?(J!==zn||Q!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=Y,this.rebindTextures=Mt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ve}function sx(i,e){function t(n,r=Ri){let s,a=Je.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===mr)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===zn)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===lh)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===oc||n===ac)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===cc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===bc||n===Mc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===wc||n===Tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sc)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Ac||n===Cc||n===Rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Ei{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,g=null,m=null,p=null,x=typeof XRWebGLBinding<"u",d=new Ih,f={},_=t.getContextAttributes(),y=null,v=null,b=[],T=[],S=new Ke,R=null,w=new Nt;w.viewport=new Ct;let E=new Nt;E.viewport=new Ct;let P=[w,E],O=new Ba,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let U=b[L];return U===void 0&&(U=new ur,b[L]=U),U.getTargetRaySpace()},this.getControllerGrip=function(L){let U=b[L];return U===void 0&&(U=new ur,b[L]=U),U.getGripSpace()},this.getHand=function(L){let U=b[L];return U===void 0&&(U=new ur,b[L]=U),U.getHandSpace()};function q(L){let U=T.indexOf(L.inputSource);if(U===-1)return;let re=b[U];re!==void 0&&(re.update(L.inputSource,L.frame,c||a),re.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let L=0;L<b.length;L++){let U=T[L];U!==null&&(T[L]=null,b[L].disconnect(U))}z=null,k=null,d.reset();for(let L in f)delete f[L];e.setRenderTarget(y),m=null,g=null,u=null,r=null,v=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,_e=null,j=null;_.depth&&(j=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?xr:cr,_e=_.stencil?gr:os);let ke={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};u=this.getBinding(),g=u.createProjectionLayer(ke),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),v=new Nn(g.textureWidth,g.textureHeight,{format:zn,type:li,depthTexture:new oo(g.textureWidth,g.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Nn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ee(L){for(let U=0;U<L.removed.length;U++){let re=L.removed[U],_e=T.indexOf(re);_e>=0&&(T[_e]=null,b[_e].disconnect(re))}for(let U=0;U<L.added.length;U++){let re=L.added[U],_e=T.indexOf(re);if(_e===-1){for(let ke=0;ke<b.length;ke++)if(ke>=T.length){T.push(re),_e=ke;break}else if(T[ke]===null){T[ke]=re,_e=ke;break}if(_e===-1)break}let j=b[_e];j&&j.connect(re)}}let Y=new N,ae=new N;function ge(L,U,re){Y.setFromMatrixPosition(U.matrixWorld),ae.setFromMatrixPosition(re.matrixWorld);let _e=Y.distanceTo(ae),j=U.projectionMatrix.elements,ke=re.projectionMatrix.elements,Mt=j[14]/(j[10]-1),I=j[14]/(j[10]+1),ot=(j[9]+1)/j[5],Ne=(j[9]-1)/j[5],Ce=(j[8]-1)/j[0],xe=(ke[8]+1)/ke[0],tt=Mt*Ce,ve=Mt*xe,ze=_e/(-Ce+xe),St=ze*-Ce;if(U.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(St),L.translateZ(ze),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),j[10]===-1)L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let _t=Mt+ze,C=I+ze,M=tt-St,V=ve+(_e-St),J=ot*I/C*_t,Q=Ne*I/C*_t;L.projectionMatrix.makePerspective(M,V,J,Q,_t,C),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function pe(L,U){U===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(U.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let U=L.near,re=L.far;d.texture!==null&&(d.depthNear>0&&(U=d.depthNear),d.depthFar>0&&(re=d.depthFar)),O.near=E.near=w.near=U,O.far=E.far=w.far=re,(z!==O.near||k!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,k=O.far),O.layers.mask=L.layers.mask|6,w.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;let _e=L.parent,j=O.cameras;pe(O,_e);for(let ke=0;ke<j.length;ke++)pe(j[ke],_e);j.length===2?ge(O,w,E):O.projectionMatrix.copy(w.projectionMatrix),We(L,O,_e)};function We(L,U,re){re===null?L.matrix.copy(U.matrixWorld):(L.matrix.copy(re.matrixWorld),L.matrix.invert(),L.matrix.multiply(U.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=ga*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(g===null&&m===null))return h},this.setFoveation=function(L){h=L,g!==null&&(g.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function(L){return f[L]};let rt=null;function ht(L,U){if(l=U.getViewerPose(c||a),p=U,l!==null){let re=l.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let _e=!1;re.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let I=0;I<re.length;I++){let ot=re[I],Ne=null;if(m!==null)Ne=m.getViewport(ot);else{let xe=u.getViewSubImage(g,ot);Ne=xe.viewport,I===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let Ce=P[I];Ce===void 0&&(Ce=new Nt,Ce.layers.enable(I),Ce.viewport=new Ct,P[I]=Ce),Ce.matrix.fromArray(ot.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(ot.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),I===0&&(O.matrix.copy(Ce.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(Ce)}let j=r.enabledFeatures;if(j&&j.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(re[0]);I&&I.isValid&&I.texture&&d.init(I,r.renderState)}if(j&&j.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<re.length;I++){let ot=re[I].camera;if(ot){let Ne=f[ot];Ne||(Ne=new ao,f[ot]=Ne);let Ce=u.getCameraImage(ot);Ne.sourceTexture=Ce}}}}for(let re=0;re<b.length;re++){let _e=T[re],j=b[re];_e!==null&&j!==void 0&&j.update(_e,U,c||a)}rt&&rt(L,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),p=null}let Ze=new ld;Ze.setAnimationLoop(ht),this.setAnimationLoop=function(L){rt=L},this.dispose=function(){}}},Us=new Fn,ax=new yt;function cx(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,ph(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,_,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(d,f):f.isMeshToonMaterial?(s(d,f),u(d,f)):f.isMeshPhongMaterial?(s(d,f),l(d,f)):f.isMeshStandardMaterial?(s(d,f),g(d,f),f.isMeshPhysicalMaterial&&m(d,f,v)):f.isMeshMatcapMaterial?(s(d,f),p(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),x(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?h(d,f,_,y):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Qt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Qt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,v=_.envMapRotation;y&&(d.envMap.value=y,Us.copy(v),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),d.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Us)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function h(d,f,_,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*_,d.scale.value=y*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function g(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,_){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,f){f.matcap&&(d.matcap.value=f.matcap)}function x(d,f){let _=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=r[_.id];v===void 0&&(p(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",d));let b=y.program;n.updateUBOMapping(_,b);let T=e.render.frame;s[_.id]!==T&&(g(_),s[_.id]=T)}function l(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(_){let y=r[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,S=v.length;T<S;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,E=R.length;w<E;w++){let P=R[w];if(m(P,T,w,b)===!0){let O=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],k=0;for(let q=0;q<z.length;q++){let G=z[q],ee=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+k,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,k),k+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,y,v,b){let T=_.value,S=y+"_"+v;if(b[S]===void 0)return typeof T=="number"||typeof T=="boolean"?b[S]=T:b[S]=T.clone(),!0;{let R=b[S];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[S]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(_){let y=_.uniforms,v=0,b=16;for(let S=0,R=y.length;S<R;S++){let w=Array.isArray(y[S])?y[S]:[y[S]];for(let E=0,P=w.length;E<P;E++){let O=w[E],z=Array.isArray(O.value)?O.value:[O.value];for(let k=0,q=z.length;k<q;k++){let G=z[k],ee=x(G),Y=v%b,ae=Y%ee.boundary,ge=Y+ae;v+=ae,ge!==0&&b-ge<ee.storage&&(v+=b-ge),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=ee.storage}}}let T=v%b;return T>0&&(v+=b-T),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){let y=_.target;y.removeEventListener("dispose",d);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:h,update:c,dispose:f}}var Uc=class{constructor(e={}){let{canvas:t=Nf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let p=new Uint32Array(4),x=new Int32Array(4),d=null,f=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=En;let T=0,S=0,R=null,w=-1,E=null,P=new Ct,O=new Ct,z=null,k=new et(0),q=0,G=t.width,ee=t.height,Y=1,ae=null,ge=null,pe=new Ct(0,0,G,ee),We=new Ct(0,0,G,ee),rt=!1,ht=new ro,Ze=!1,L=!1,U=new yt,re=new N,_e=new Ct,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Mt(){return R===null?Y:1}let I=n;function ot(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){let F="webgl2";if(I=ot(F,A),I===null)throw ot(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ne,Ce,xe,tt,ve,ze,St,_t,C,M,V,J,Q,Z,Re,oe,we,Te,ie,me,Oe,Ee,ue,Ge;function D(){Ne=new Ag(I),Ne.init(),Ee=new sx(I,Ne),Ce=new vg(I,Ne,e,Ee),xe=new nx(I,Ne),Ce.reversedDepthBuffer&&g&&xe.buffers.depth.setReversed(!0),tt=new Ig(I),ve=new G1,ze=new ix(I,Ne,xe,ve,Ce,Ee,tt),St=new Mg(v),_t=new Eg(v),C=new F0(I),ue=new _g(I,C),M=new Cg(I,C,tt,ue),V=new Lg(I,M,C,tt),ie=new Pg(I,Ce,ze),oe=new bg(ve),J=new H1(v,St,_t,Ne,Ce,ue,oe),Q=new cx(v,ve),Z=new X1,Re=new $1(Ne),Te=new xg(v,St,_t,xe,V,m,h),we=new ex(v,V,Ce),Ge=new lx(I,tt,Ce,xe),me=new yg(I,Ne,tt),Oe=new Rg(I,Ne,tt),tt.programs=J.programs,v.capabilities=Ce,v.extensions=Ne,v.properties=ve,v.renderLists=Z,v.shadowMap=we,v.state=xe,v.info=tt}D();let se=new Ph(v,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(G,ee,!1))},this.getSize=function(A){return A.set(G,ee)},this.setSize=function(A,F,W=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,ee=F,t.width=Math.floor(A*Y),t.height=Math.floor(F*Y),W===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(G*Y,ee*Y).floor()},this.setDrawingBufferSize=function(A,F,W){G=A,ee=F,Y=W,t.width=Math.floor(A*W),t.height=Math.floor(F*W),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,F,W,X){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,F,W,X),xe.viewport(P.copy(pe).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,F,W,X){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,F,W,X),xe.scissor(O.copy(We).multiplyScalar(Y).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){xe.setScissorTest(rt=A)},this.setOpaqueSort=function(A){ae=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,W=!0){let X=0;if(A){let B=!1;if(R!==null){let ne=R.texture.format;B=ne===tc||ne===ec||ne===Qa}if(B){let ne=R.texture.type,fe=ne===li||ne===os||ne===pr||ne===gr||ne===$a||ne===ja,Me=Te.getClearColor(),ye=Te.getClearAlpha(),Fe=Me.r,Be=Me.g,De=Me.b;fe?(p[0]=Fe,p[1]=Be,p[2]=De,p[3]=ye,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=Fe,x[1]=Be,x[2]=De,x[3]=ye,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),Z.dispose(),Re.dispose(),ve.dispose(),St.dispose(),_t.dispose(),V.dispose(),ue.dispose(),Ge.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",Qn),se.removeEventListener("sessionend",Xh),hs.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=tt.autoReset,F=we.enabled,W=we.autoUpdate,X=we.needsUpdate,B=we.type;D(),tt.autoReset=A,we.enabled=F,we.autoUpdate=W,we.needsUpdate=X,we.type=B}function te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){let F=A.target;F.removeEventListener("dispose",K),Se(F)}function Se(A){He(A),ve.remove(A)}function He(A){let F=ve.get(A).programs;F!==void 0&&(F.forEach(function(W){J.releaseProgram(W)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,W,X,B,ne){F===null&&(F=j);let fe=B.isMesh&&B.matrixWorld.determinant()<0,Me=kd(A,F,W,X,B);xe.setMaterial(X,fe);let ye=W.index,Fe=1;if(X.wireframe===!0){if(ye=M.getWireframeAttribute(W),ye===void 0)return;Fe=2}let Be=W.drawRange,De=W.attributes.position,qe=Be.start*Fe,at=(Be.start+Be.count)*Fe;ne!==null&&(qe=Math.max(qe,ne.start*Fe),at=Math.min(at,(ne.start+ne.count)*Fe)),ye!==null?(qe=Math.max(qe,0),at=Math.min(at,ye.count)):De!=null&&(qe=Math.max(qe,0),at=Math.min(at,De.count));let At=at-qe;if(At<0||At===1/0)return;ue.setup(B,X,Me,W,ye);let mt,ut=me;if(ye!==null&&(mt=C.get(ye),ut=Oe,ut.setIndex(mt)),B.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*Mt()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(B.isLine){let Ue=X.linewidth;Ue===void 0&&(Ue=1),xe.setLineWidth(Ue*Mt()),B.isLineSegments?ut.setMode(I.LINES):B.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else B.isPoints?ut.setMode(I.POINTS):B.isSprite&&ut.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ue=B._multiDrawStarts,wt=B._multiDrawCounts,Qe=B._multiDrawCount,Mn=ye?C.get(ye).bytesPerElement:1,ks=ve.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<Qe;Sn++)ks.setValue(I,"_gl_DrawID",Sn),ut.render(Ue[Sn]/Mn,wt[Sn])}else if(B.isInstancedMesh)ut.renderInstances(qe,At,B.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,Ue);ut.renderInstances(qe,At,wt)}else ut.render(qe,At)};function dt(A,F,W){A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,Io(A,F,W),A.side=wi,A.needsUpdate=!0,Io(A,F,W),A.side=ai):Io(A,F,W)}this.compile=function(A,F,W=null){W===null&&(W=A),f=Re.get(W),f.init(F),y.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){let Me=ne[fe];dt(Me,W,B),X.add(Me)}else dt(ne,W,B),X.add(ne)}),f=y.pop(),X},this.compileAsync=function(A,F,W=null){let X=this.compile(A,F,W);return new Promise(B=>{function ne(){if(X.forEach(function(fe){ve.get(fe).currentProgram.isReady()&&X.delete(fe)}),X.size===0){B(A);return}setTimeout(ne,10)}Ne.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let nt=null;function gi(A){nt&&nt(A)}function Qn(){hs.stop()}function Xh(){hs.start()}let hs=new ld;hs.setAnimationLoop(gi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){nt=A,se.setAnimationLoop(A),A===null?hs.stop():hs.start()},se.addEventListener("sessionstart",Qn),se.addEventListener("sessionend",Xh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),f=Re.get(A,y.length),f.init(F),y.push(f),U.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ht.setFromProjectionMatrix(U,Zn,F.reversedDepth),L=this.localClippingEnabled,Ze=oe.init(this.clippingPlanes,L),d=Z.get(A,_.length),d.init(),_.push(d),se.enabled===!0&&se.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&nl(ne,F,-1/0,v.sortObjects)}nl(A,F,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(ae,ge),ke=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ke&&Te.addToRenderList(d,A),this.info.render.frame++,Ze===!0&&oe.beginShadows();let W=f.state.shadowsArray;we.render(W,A,F),Ze===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=d.opaque,B=d.transmissive;if(f.setupLights(),F.isArrayCamera){let ne=F.cameras;if(B.length>0)for(let fe=0,Me=ne.length;fe<Me;fe++){let ye=ne[fe];Yh(X,B,A,ye)}ke&&Te.render(A);for(let fe=0,Me=ne.length;fe<Me;fe++){let ye=ne[fe];qh(d,A,ye,ye.viewport)}}else B.length>0&&Yh(X,B,A,F),ke&&Te.render(A),qh(d,A,F);R!==null&&S===0&&(ze.updateMultisampleRenderTarget(R),ze.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),ue.resetDefaultState(),w=-1,E=null,y.pop(),y.length>0?(f=y[y.length-1],Ze===!0&&oe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function nl(A,F,W,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ht.intersectsSprite(A)){X&&_e.setFromMatrixPosition(A.matrixWorld).applyMatrix4(U);let fe=V.update(A),Me=A.material;Me.visible&&d.push(A,fe,Me,W,_e.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ht.intersectsObject(A))){let fe=V.update(A),Me=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_e.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),_e.copy(fe.boundingSphere.center)),_e.applyMatrix4(A.matrixWorld).applyMatrix4(U)),Array.isArray(Me)){let ye=fe.groups;for(let Fe=0,Be=ye.length;Fe<Be;Fe++){let De=ye[Fe],qe=Me[De.materialIndex];qe&&qe.visible&&d.push(A,fe,qe,W,_e.z,De)}}else Me.visible&&d.push(A,fe,Me,W,_e.z,null)}}let ne=A.children;for(let fe=0,Me=ne.length;fe<Me;fe++)nl(ne[fe],F,W,X)}function qh(A,F,W,X){let B=A.opaque,ne=A.transmissive,fe=A.transparent;f.setupLightsView(W),Ze===!0&&oe.setGlobalState(v.clippingPlanes,W),X&&xe.viewport(P.copy(X)),B.length>0&&Ro(B,F,W),ne.length>0&&Ro(ne,F,W),fe.length>0&&Ro(fe,F,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Yh(A,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?mr:li,minFilter:ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ne=f.state.transmissionRenderTarget[X.id],fe=X.viewport||P;ne.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),ye=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ne),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Te.render(W);let Be=v.toneMapping;v.toneMapping=Ci;let De=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Ze===!0&&oe.setGlobalState(v.clippingPlanes,X),Ro(A,W,X),ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let at=0,At=F.length;at<At;at++){let mt=F[at],ut=mt.object,Ue=mt.geometry,wt=mt.material,Qe=mt.group;if(wt.side===ai&&ut.layers.test(X.layers)){let Mn=wt.side;wt.side=Qt,wt.needsUpdate=!0,Zh(ut,W,X,Ue,wt,Qe),wt.side=Mn,wt.needsUpdate=!0,qe=!0}}qe===!0&&(ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne))}v.setRenderTarget(Me,ye,Fe),v.setClearColor(k,q),De!==void 0&&(X.viewport=De),v.toneMapping=Be}function Ro(A,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ne=A.length;B<ne;B++){let fe=A[B],Me=fe.object,ye=fe.geometry,Fe=fe.group,Be=fe.material;Be.allowOverride===!0&&X!==null&&(Be=X),Me.layers.test(W.layers)&&Zh(Me,F,W,ye,Be,Fe)}}function Zh(A,F,W,X,B,ne){A.onBeforeRender(v,F,W,X,B,ne),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,F,W,X,A,ne),B.transparent===!0&&B.side===ai&&B.forceSinglePass===!1?(B.side=Qt,B.needsUpdate=!0,v.renderBufferDirect(W,F,X,B,A,ne),B.side=wi,B.needsUpdate=!0,v.renderBufferDirect(W,F,X,B,A,ne),B.side=ai):v.renderBufferDirect(W,F,X,B,A,ne),A.onAfterRender(v,F,W,X,B,ne)}function Io(A,F,W){F.isScene!==!0&&(F=j);let X=ve.get(A),B=f.state.lights,ne=f.state.shadowsArray,fe=B.state.version,Me=J.getParameters(A,B.state,ne,F,W),ye=J.getProgramCacheKey(Me),Fe=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?_t:St).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",K),Fe=new Map,X.programs=Fe);let Be=Fe.get(ye);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===fe)return Kh(A,Me),Be}else Me.uniforms=J.getUniforms(A),A.onBeforeCompile(Me,v),Be=J.acquireProgram(Me,ye),Fe.set(ye,Be),X.uniforms=Me.uniforms;let De=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=oe.uniform),Kh(A,Me),X.needsLights=Hd(A),X.lightsStateVersion=fe,X.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Be,X.uniformsList=null,Be}function Jh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Kh(A,F){let W=ve.get(A);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function kd(A,F,W,X,B){F.isScene!==!0&&(F=j),ze.resetTextureUnits();let ne=F.fog,fe=X.isMeshStandardMaterial?F.environment:null,Me=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ms,ye=(X.isMeshStandardMaterial?_t:St).get(X.envMap||fe),Fe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Be=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,at=!!W.morphAttributes.color,At=Ci;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(At=v.toneMapping);let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=mt!==void 0?mt.length:0,Ue=ve.get(X),wt=f.state.lights;if(Ze===!0&&(L===!0||A!==E)){let ln=A===E&&X.id===w;oe.setState(X,A,ln)}let Qe=!1;X.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==wt.state.version||Ue.outputColorSpace!==Me||B.isBatchedMesh&&Ue.batching===!1||!B.isBatchedMesh&&Ue.batching===!0||B.isBatchedMesh&&Ue.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ue.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ue.instancing===!1||!B.isInstancedMesh&&Ue.instancing===!0||B.isSkinnedMesh&&Ue.skinning===!1||!B.isSkinnedMesh&&Ue.skinning===!0||B.isInstancedMesh&&Ue.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ue.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ue.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ue.instancingMorph===!1&&B.morphTexture!==null||Ue.envMap!==ye||X.fog===!0&&Ue.fog!==ne||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==oe.numPlanes||Ue.numIntersection!==oe.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Be||Ue.morphTargets!==De||Ue.morphNormals!==qe||Ue.morphColors!==at||Ue.toneMapping!==At||Ue.morphTargetsCount!==ut)&&(Qe=!0):(Qe=!0,Ue.__version=X.version);let Mn=Ue.currentProgram;Qe===!0&&(Mn=Io(X,F,B));let ks=!1,Sn=!1,Ar=!1,Tt=Mn.getUniforms(),Pn=Ue.uniforms;if(xe.useProgram(Mn.program)&&(ks=!0,Sn=!0,Ar=!0),X.id!==w&&(w=X.id,Sn=!0),ks||E!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",A.projectionMatrix),Tt.setValue(I,"viewMatrix",A.matrixWorldInverse);let pn=Tt.map.cameraPosition;pn!==void 0&&pn.setValue(I,re.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),E!==A&&(E=A,Sn=!0,Ar=!0)}if(B.isSkinnedMesh){Tt.setOptional(I,B,"bindMatrix"),Tt.setOptional(I,B,"bindMatrixInverse");let ln=B.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Tt.setValue(I,"boneTexture",ln.boneTexture,ze))}B.isBatchedMesh&&(Tt.setOptional(I,B,"batchingTexture"),Tt.setValue(I,"batchingTexture",B._matricesTexture,ze),Tt.setOptional(I,B,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",B._indirectTexture,ze),Tt.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",B._colorsTexture,ze));let Ln=W.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ie.update(B,W,Mn),(Sn||Ue.receiveShadow!==B.receiveShadow)&&(Ue.receiveShadow=B.receiveShadow,Tt.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=ye,Pn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),Sn&&(Tt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Vd(Pn,Ar),ne&&X.fog===!0&&Q.refreshFogUniforms(Pn,ne),Q.refreshMaterialUniforms(Pn,X,Y,ee,f.state.transmissionRenderTarget[A.id]),vr.upload(I,Jh(Ue),Pn,ze)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(vr.upload(I,Jh(Ue),Pn,ze),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(I,"center",B.center),Tt.setValue(I,"modelViewMatrix",B.modelViewMatrix),Tt.setValue(I,"normalMatrix",B.normalMatrix),Tt.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let ln=X.uniformsGroups;for(let pn=0,il=ln.length;pn<il;pn++){let us=ln[pn];Ge.update(us,Mn),Ge.bind(us,Mn)}}return Mn}function Vd(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Hd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,W){let X=ve.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ve.get(A.texture).__webglTexture=F,ve.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let W=ve.get(A);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let Gd=I.createFramebuffer();this.setRenderTarget=function(A,F=0,W=0){R=A,T=F,S=W;let X=!0,B=null,ne=!1,fe=!1;if(A){let ye=ve.get(A);if(ye.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(ye.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(ye.__hasExternalTextures)ze.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let De=A.depthTexture;if(ye.__boundDepthTexture!==De){if(De!==null&&ve.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);let Be=ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?B=Be[F][W]:B=Be[F],ne=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?B=ve.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[W]:B=Be,P.copy(A.viewport),O.copy(A.scissor),z=A.scissorTest}else P.copy(pe).multiplyScalar(Y).floor(),O.copy(We).multiplyScalar(Y).floor(),z=rt;if(W!==0&&(B=Gd),xe.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&xe.drawBuffers(A,B),xe.viewport(P),xe.scissor(O),xe.setScissorTest(z),ne){let ye=ve.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,W)}else if(fe){let ye=F;for(let Fe=0;Fe<A.textures.length;Fe++){let Be=ve.get(A.textures[Fe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,W,ye)}}else if(A!==null&&W!==0){let ye=ve.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(A,F,W,X,B,ne,fe,Me=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){xe.bindFramebuffer(I.FRAMEBUFFER,ye);try{let Fe=A.textures[Me],Be=Fe.format,De=Fe.type;if(!Ce.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&W>=0&&W<=A.height-B&&(A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(F,W,X,B,Ee.convert(Be),Ee.convert(De),ne))}finally{let Fe=R!==null?ve.get(R).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,F,W,X,B,ne,fe,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye)if(F>=0&&F<=A.width-X&&W>=0&&W<=A.height-B){xe.bindFramebuffer(I.FRAMEBUFFER,ye);let Fe=A.textures[Me],Be=Fe.format,De=Fe.type;if(!Ce.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me),I.readPixels(F,W,X,B,Ee.convert(Be),Ee.convert(De),0);let at=R!==null?ve.get(R).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,at);let At=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ff(I,At,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(qe),I.deleteSync(At),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,W=0){let X=Math.pow(2,-W),B=Math.floor(A.image.width*X),ne=Math.floor(A.image.height*X),fe=F!==null?F.x:0,Me=F!==null?F.y:0;ze.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,fe,Me,B,ne),xe.unbindTexture()};let Wd=I.createFramebuffer(),Xd=I.createFramebuffer();this.copyTextureToTexture=function(A,F,W=null,X=null,B=0,ne=null){ne===null&&(B!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=B,B=0):ne=0);let fe,Me,ye,Fe,Be,De,qe,at,At,mt=A.isCompressedTexture?A.mipmaps[ne]:A.image;if(W!==null)fe=W.max.x-W.min.x,Me=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Be=W.min.y,De=W.isBox3?W.min.z:0;else{let Ln=Math.pow(2,-B);fe=Math.floor(mt.width*Ln),Me=Math.floor(mt.height*Ln),A.isDataArrayTexture?ye=mt.depth:A.isData3DTexture?ye=Math.floor(mt.depth*Ln):ye=1,Fe=0,Be=0,De=0}X!==null?(qe=X.x,at=X.y,At=X.z):(qe=0,at=0,At=0);let ut=Ee.convert(F.format),Ue=Ee.convert(F.type),wt;F.isData3DTexture?(ze.setTexture3D(F,0),wt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),wt=I.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Qe=I.getParameter(I.UNPACK_ROW_LENGTH),Mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ks=I.getParameter(I.UNPACK_SKIP_PIXELS),Sn=I.getParameter(I.UNPACK_SKIP_ROWS),Ar=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);let Tt=A.isDataArrayTexture||A.isData3DTexture,Pn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let Ln=ve.get(A),ln=ve.get(F),pn=ve.get(Ln.__renderTarget),il=ve.get(ln.__renderTarget);xe.bindFramebuffer(I.READ_FRAMEBUFFER,pn.__webglFramebuffer),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let us=0;us<ye;us++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(A).__webglTexture,B,De+us),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.get(F).__webglTexture,ne,At+us)),I.blitFramebuffer(Fe,Be,fe,Me,qe,at,fe,Me,I.DEPTH_BUFFER_BIT,I.NEAREST);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ve.has(A)){let Ln=ve.get(A),ln=ve.get(F);xe.bindFramebuffer(I.READ_FRAMEBUFFER,Wd),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xd);for(let pn=0;pn<ye;pn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ln.__webglTexture,B,De+pn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ln.__webglTexture,B),Pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ln.__webglTexture,ne,At+pn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ln.__webglTexture,ne),B!==0?I.blitFramebuffer(Fe,Be,fe,Me,qe,at,fe,Me,I.COLOR_BUFFER_BIT,I.NEAREST):Pn?I.copyTexSubImage3D(wt,ne,qe,at,At+pn,Fe,Be,fe,Me):I.copyTexSubImage2D(wt,ne,qe,at,Fe,Be,fe,Me);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pn?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(wt,ne,qe,at,At,fe,Me,ye,ut,Ue,mt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,ne,qe,at,At,fe,Me,ye,ut,mt.data):I.texSubImage3D(wt,ne,qe,at,At,fe,Me,ye,ut,Ue,mt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,qe,at,fe,Me,ut,Ue,mt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,qe,at,mt.width,mt.height,ut,mt.data):I.texSubImage2D(I.TEXTURE_2D,ne,qe,at,fe,Me,ut,Ue,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ks),I.pixelStorei(I.UNPACK_SKIP_ROWS,Sn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ar),ne===0&&F.generateMipmaps&&I.generateMipmap(wt),xe.unbindTexture()},this.initRenderTarget=function(A){ve.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){T=0,S=0,R=null,xe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function fi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}var Bt=1,en=2,de=3,xd=4,le=5,hx=6,Ie=7,xt=8,Mr=9,pd=new ts,ux=new dr(.5,10,7),fx=new co(.55,0),md=new As(.5,.5,1,12),dx=new Kn,px=new is(.38,.12,7,20),mx=new N(0,1,0),Ii=new N,gd=new Ve,Dh=new Jn,gx=new Fn,xx=new N,_x=new N,Uh=new yt,it=class{constructor(){$(this,"positions",[]);$(this,"normals",[]);$(this,"color",[]);$(this,"indices",[]);$(this,"uvs",[]);$(this,"root",new yt)}frame(e,t,n,r,s){let a=this.root;this.root=a.clone().multiply(new yt().makeRotationY(r).setPosition(e,t,n)),s(),this.root=a}shape(e,t,n,r,s,a,o,h,c=0,l=0,u=0,g=0,m){Number.isNaN(l)||Dh.setFromEuler(gx.set(l,u,g,"YXZ")),Uh.compose(xx.set(t,n,r),Dh,_x.set(s,a,o)).premultiply(this.root),gd.getNormalMatrix(Uh);let{position:p,normal:x,uv:d}=e.attributes,f=this.positions.length/3,_=(h>>16)/255,y=(h>>8&255)/255,v=(h&255)/255;for(let b=0;b<p.count;b++)Ii.fromBufferAttribute(p,b).applyMatrix4(Uh),this.positions.push(Ii.x,Ii.y,Ii.z),Ii.fromBufferAttribute(x,b).applyNormalMatrix(gd),this.normals.push(Ii.x,Ii.y,Ii.z),this.color.push(_,y,v,c),m?this.uvs.push(m[0]+d.getX(b)*m[2],m[1]+d.getY(b)*m[3]):this.uvs.push(0,0);if(e.index)for(let b=0;b<e.index.count;b++)this.indices.push(e.index.getX(b)+f);else for(let b=0;b<p.count;b++)this.indices.push(b+f)}b(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(pd,e,t,n,r,s,a,o,h,c,l,u)}s(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(ux,e,t,n,r,s,a,o,h,c,l,u)}r(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(fx,e,t,n,r,s,a,o,h,c,l,u)}c(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(md,e,t,n,r,s,a,o,h,c,l,u)}ring(e,t,n,r,s,a,o,h=0,c=0,l=0,u=0){this.shape(px,e,t,n,r,s,a,o,h,c,l,u)}label(e,t,n,r,s,a,o=0,h=0){this.shape(dx,e,t,n,r,s,1,16777215,hx,h,o,0,a)}line(e,t,n,r,s=0,a=!1){let o=Ii.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),h=o.length();Dh.setFromUnitVectors(mx,o.normalize()),this.shape(a?pd:md,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,n,h,n,r,s,NaN)}panel(e,t,n,r,s,a,o=0){let h=[e,t,n,r].map(u=>new N(...u).applyMatrix4(this.root)),c=h[1].clone().sub(h[0]).cross(h[2].clone().sub(h[0])).normalize();c.dot(new N(...s).transformDirection(this.root))<0&&(c.negate(),h.reverse());let l=this.positions.length/3;for(let u of h)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((a>>16)/255,(a>>8&255)/255,(a&255)/255,o),this.uvs.push(0,0);this.indices.push(l,l+1,l+2,l,l+2,l+3)}mesh(e){let t=new Rt;return t.setAttribute("position",new $e(this.positions,3)),t.setAttribute("normal",new $e(this.normals,3)),t.setAttribute("coat",new $e(this.color,4)),t.setAttribute("uv",new $e(this.uvs,2)),t.setIndex(this.indices),new Ft(t,e)}};function _d(i=512){let e=jt(714),t=new Uint8Array(i*i*4),n=new Float32Array(i*i);for(let s=4;s<=i;s*=2){let a=Float32Array.from({length:s*s},()=>e()-.5);for(let o=0;o<i*i;o++){let h=o%i*s/i,c=Math.floor(o/i)*s/i,l=Math.floor(h),u=Math.floor(c),g=h-l,m=c-u,p=(l+1)%s,x=(u+1)%s;n[o]+=((a[l+u*s]*(1-g)+a[p+u*s]*g)*(1-m)+(a[l+x*s]*(1-g)+a[p+x*s]*g)*m)*Math.pow(4/s,.44)}}for(let s=0;s<i*i;s++)t[s*4]=Math.max(0,Math.min(255,128+n[s]*154)),t[s*4+1]=e()*255,t[s*4+2]=e()*255,t[s*4+3]=255;let r=new so(t,i,i);return r.wrapS=r.wrapT=ar,r.generateMipmaps=!0,r.minFilter=ci,r.magFilter=An,r.needsUpdate=!0,r}function yx(){let i=fi(1024,1024);i.fillStyle="white",i.fillRect(0,0,1024,1024),i.scale(16,16),i.translate(32,36),i.shadowColor="black",i.shadowBlur=18,i.fillStyle="#111";for(let t of ni)i.fillRect(t.x-t.w*.48,t.z-t.d*.48,t.w*.96,t.d*.96);i.shadowBlur=8;for(let t of ni)i.fillRect(t.x-t.w*.44,t.z-t.d*.44,t.w*.88,t.d*.88);let e=new On(i.canvas);return e.flipY=!1,e}function vx(){let i=fi(512,512);i.fillStyle="#000",i.fillRect(0,0,512,512),i.scale(8,8),i.translate(32,36),i.globalCompositeOperation="lighter";function e(n,r,s,a){let o=i.createRadialGradient(n,r,0,n,r,s);o.addColorStop(0,a),o.addColorStop(.43,a+"95"),o.addColorStop(1,a+"00"),i.fillStyle=o,i.fillRect(n-s,r-s,s*2,s*2)}for(let n of[-17.03,-11.57])for(let r of[-2,6.15])e(n,r,4.9,"#ca7e48");for(let n of[-18.5,-14.25,-10])e(n,2,4.2,"#24b7b1");for(let n of[-6.65,-2.96,.73])e(14.24,n,5.95,"#c58540");for(let n of[-21.25,-16.88,-12.65])for(let r of[12.5,17.7,24.55])e(r,n,5.25,"#5383a3");for(let n of[10.8,14.25,17.7])e(-n,-12,4.3,"#d77443"),e(-n,16,4.1,"#d89e46"),e(n,11,4.1,"#49a573");for(let n of[-1,1]){for(let r of[-14,-7,1,9,15])e(26*n,r,5.1,r>0?"#c5843e":"#406281");e(22.74,-3.2+1.44*n,4.8,"#175388")}for(let n of[11.5,15.9])e(n,6.62,4.56,"#83c5b1"),e(n,15.37,4.21,"#bd813e");for(let n of[-16.52,-12.11])e(n,10.7,4.7,"#dc9e61"),e(n,20.21,4.72,"#6f9ebc"),e(n,24.24,4.1,"#657e92");e(-14.3,7.91,2.4,"#4bacc0"),e(-14.3,7.65,1.21,"#f79841"),e(4.4,5.2,3.25,"#d39e53"),e(-4.9,-21.3,3,"#ab8042");let t=new On(i.canvas);return t.flipY=!1,t}var bx=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],Mx=`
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
}`,Sx=`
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
    ${bx.map(([i,e,t,n,r,s,a,o])=>`light+=lamp(vec3(${i},${e},${t}),${n}.0,vec3(${r},${s},${a})${o?"*flick":""},n,v,shine);`).join(`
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
}`;function yd(i,e,t){return new Pt({vertexShader:Mx,fragmentShader:Sx,uniforms:{noiseMap:{value:e},ao:{value:yx()},spill:{value:vx()},atlas:{value:i},mirror:{value:t},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new N}}})}function vd(i){let e=new Pt({side:Qt,depthWrite:!1,uniforms:{noiseMap:{value:i}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),t=new Ft(new dr(104,32,18),e);return t.renderOrder=-1,t}var wx={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function bd(i,e=!1){let t=i.getContext("2d"),n=jt(344);i.width=e?780:1560,i.height=e?403:806,t.scale(e?1.5:3,e?1.5:3);function r(o,h,c){t.save(),t.translate(1,h),t.scale(c,1),t.fillStyle="#eae8d9";for(let l of o)t.fill(new Path2D(wx[l]),"evenodd"),t.translate(l==="E"?66:l==="A"?77:73,0);t.restore()}r("DEAD",6,1.08),r("CURRENT",137,1.032),t.fillStyle="#ff632e",t.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),t.globalCompositeOperation="destination-out";for(let o=0;o<(e?6500:35e3);o++){let h=n()*520,c=n()*262;t.fillStyle="rgba(0,0,0,"+(.09+n()**3*.82)+")";let l=n()**7+.15;if(t.fillRect(h,c,l,l*n()*2),o%97===0){t.fillRect(h,c,n()*29,.34);for(let u=0;u<19;u++)t.fillRect(h+n()*11,c+n()*2,.9,.56)}}for(let o=0;o<26;o++){t.strokeStyle="rgba(0,0,0,.68)",t.lineWidth=.4+n()*.7;let h=n()*510,c=n()*247;t.beginPath(),t.moveTo(h,c);for(let l=0;l<6;l++)h+=n()*3-2.5,c+=n()*3,t.lineTo(h,c);t.stroke()}let s=fi(160,160),a=s.createImageData(160,160);for(let o=0;o<a.data.length;o+=4){let h=n()*255;a.data[o]=a.data[o+1]=a.data[o+2]=h,a.data[o+3]=255}s.putImageData(a,0,0),document.documentElement.style.setProperty("--grit","url("+s.canvas.toDataURL()+")")}var Sr=2369332,Fc=4674141,Tx=7565927,Md=3161666,Oc=1119771,Ex=new N(0,1,0),di=i=>{let e=Yt(i,0,1);return e*e*(3-2*e)},zc=class{constructor(e,t){$(this,"root",new It);$(this,"bent");$(this,"open");$(this,"sleeve");$(this,"anchor",new N);$(this,"axis",new N);$(this,"side");this.side=t;let n=s=>{let a=new it;a.s(0,0,-.023,.139,.098,.144,Sr,Ie),a.s(0,.029,-.026,.13,.072,.121,Fc,Ie),a.b(0,.061,-.023,.062,.008,.05,Sr,Ie,.04),a.b(-.004*t,.066,-.025,.027,.005,.01,13996864);for(let o=0;o<4;o++){let h=(o-1.5)*.031*t,c=[.88,1,.96,.81][o];if(a.s(h,.04,-.076,.036,.057,.061,Oc,Ie),a.s(h,.054,-.071,.029,.032,.043,5200225,0,-.24),s)a.s(h,.009,-.091,.036,.091*c,.051,Sr,Ie,-.13),a.s(h,-.035,-.074,.035,.038,.067,Fc,Ie,.45),a.b(h,.025,-.115,.026,.007,.005,Tx,Ie);else{let l=.092*c;a.s(h,.031,-.052-l*.62,.034,.042,l,Fc,Ie,-.12),a.s(h,.002,-.061-l,.032,.059,.037,Sr,Ie,.48),a.s(h,.043,-.059-l*.79,.029,.017,.024,Oc,Ie)}}return a.s(-.057*t,-.017,-.038,.052,.069,.094,Fc,Ie,.34,.19*t),a.s((s?-.04:-.079)*t,-.039,-.067,.044,.046,.073,Sr,Ie,.22,(s?-.81:.34)*t),a.c(0,0,.027,.126,.057,.126,Oc,Ie,Math.PI/2),a.c(0,0,.01,.13,.012,.13,5792102,Ie,Math.PI/2),a.b(0,.062,.029,.079,.012,.035,2436144,Ie),a.b(.013*t,.071,.029,.029,.006,.014,15302976,le),a.mesh(e)};this.bent=n(!0),this.open=n(!1),this.root.add(this.bent,this.open);let r=new it;r.c(0,.5,0,.158,1,.158,Md,Ie);for(let s of[.07,.14,.39,.55,.77])r.s(0,s,0,.176,.094,.173,Md,Ie,.12*t);r.c(0,.899,0,.151,.155,.151,Oc,Ie),r.c(0,.856,0,.154,.03,.154,8409913,Ie),r.c(0,.99,0,.128,.05,.128,Sr,Ie),this.sleeve=r.mesh(e),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(e,t,n,r,s,a,o){this.root.visible=this.sleeve.visible=!0,this.bent.visible=r,this.open.visible=!r,this.root.position.set(e,t,n),this.root.rotation.set(s,a,o,"YXZ"),this.anchor.set(this.side*(r?.237:.281),r?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(Ex,this.axis.normalize())}},Bc=class{constructor(e,t){$(this,"arms");this.arms=[new zc(t,-1),new zc(t,1)];for(let n of this.arms)e.add(n.root,n.sleeve)}pose(e,t){for(let r of this.arms)r.hide();let n=Math.min(1,t*1.34);if(e.climb){let r=e.climb.progress;if(e.climb.ride){let s=di(r/.14)*(1-di((r-.8)/.2));for(let a of this.arms){let o=(e.climb.ride.up?1:-1)*r*6*Math.PI+a.side*Math.PI/2;a.pose(a.side*.215*n,-.44+(.425+.152*Math.sin(o))*s,-.37-(.14+.07*Math.cos(o))*s,!1,1.18-.25*Math.cos(o),a.side*.23,a.side*.07)}return s}for(let[s,a]of this.arms.entries()){let o=Yt((r-.077*s)/.923,0,1),h=di(o/.33),c=di((o-.35)/.65);a.pose(a.side*(.25-.066*h+.06*c)*n,-.412+.29*h-.286*c,-.298-.285*h+.35*c,!1,.24-.52*c,a.side*.16,a.side*.15)}return di(r/.21)*(1-di((r-.72)/.28))}if(e.swing>0){let r=zr-e.swing,s=di((r-.016)/(Br-.016)),a=di((r-Br-.017)/.284),o=s-a,h=Math.sin(Math.PI*o);return this.arms[0].pose((-.295+.268*o-.037*h)*n,-.366+.314*o+.11*h,-.223-.398*o+.025*h,!0,.14+.18*o,-.33+.09*o,-.52+.45*o),di(r/.105)*(1-di((r-.241)/.253))}return 0}};var wr=Math.PI,Nh=11183243,kc=7413526,Fh=2169114,Vc=1250331;function Ax(){let i=fi(64,64),e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#000000e8"),e.addColorStop(.5,"#0000007f"),e.addColorStop(1,"#00000000"),i.fillStyle=e,i.fillRect(0,0,64,64);let t=new Ft(new Kn(1.58,1.31),new ws({map:new On(i.canvas),transparent:!0,depthWrite:!1}));return t.rotation.x=-wr/2,t}function Cx(i){let e=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],t=new Rt,n=[],r=[],s=jt(i*742);for(let a=0;a<e.length;a++){let[o,h,c]=e[a];for(let l=0;l<20;l++){let u=l*wr/10,g=a*20+l,m=a*20+(l+1)%20;n.push(Math.sin(u)*(h+s()*.022),o-s()*(a===0?.186:.033),Math.cos(u)*(c+s()*.021)+(o-1)*.12),a>0&&r.push(g-20,m-20,m,m,g,g-20)}}return t.setAttribute("position",new $e(n,3)),t.setIndex(r),t.computeVertexNormals(),t}function Rx(i,e){let t=new It,n=new It,r=new It;t.add(n),n.add(r),r.position.set(0,1.475,.11);let s=[11575171,10592387,10061952][e],a=[6182216,6308416,3888475][e],o=[3750979,4472635,3749175][e],h=new it,c=u=>{u.add(h.mesh(i)),h=new it},l=jt(e*465+952);h.shape(Cx(e),0,0,0,1,1,1,a,Ie),h.c(0,1.45,.119,.137,.21,.16,s,xt,.43),h.r(0,1.259,.203,.207,.334,.068,3550761,Ie,.17);for(let u of[-1,1]){h.r(.111*u,1.294,.198,.09,.287,.083,8746858,Ie,.18,0,-u*.44),h.b(.157*u,1.173,.137,.121,.13,.047,a,Ie,.17,.58*u,.14*u),h.b(.157*u,1.221,.153,.135,.04,.042,7563099,Ie,.17,.58*u,.14*u);for(let g=0;g<5;g++)h.r(u*(.09+l()*.12),.833+l()*.36,.12,.072,l()*.16,.052,5058857,Ie,.16,.6*u,l());h.s(.19*u,1.35,.084,.204,.124,.216,a,Ie)}for(let u=0;u<19;u++)h.r((l()-.5)*.2,1.33-l()*.26,.224,.01+l()*.024,.03+l()*.104,.019,l()>.35?5250074:kc,Ie,.21,.14,l()-.5);h.b(0,1,.167,.031,.379,.013,3550500,Ie,.11);for(let u=0;u<5;u++)h.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,Nh);if(e===2)for(let u of[-1,1])h.b(.141*u,1.26,.194,.052,.261,.02,13865273,Ie,.18,.38*u,-.06*u);c(n),h.s(0,.15,.029,.241,.288,.258,s,xt,.12),h.r(0,.069,.069,.202,.141,.195,8416857,xt),h.r(0,.011,.112,.143,.093,.135,5974821,xt,.45),h.s(0,.051,.152,.153,.105,.058,Fh,Ie),h.r(0,-.004,.138,.149,.065,.091,s,xt,.07);for(let u=-3;u<=3;u++)h.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+l()*.016,.012,Nh,xt,.14,0,l()*.26),u!==1&&h.b(u*.014,.023,.179-.001*u*u,.012,.008+l()*.015,.011,Nh,xt,.24,0,-l()*.31);h.r(0,.133,.16,.047,.09,.063,s,xt,-.29),h.r(0,.104,.183,.042,.025,.022,Fh,xt);for(let u of[-1,1]){h.r(.114*u,.13,.022,.044,.084,.047,s,xt),h.r(.073*u,.112,.121,.073,.06,.079,s,xt,-.11,0,u*.36),h.s(.052*u,.158,.143,.092,.07,.046,2958369,Ie,0,.23*u,.1*u),h.s(.05*u,.159,.166,.041,.028,.019,16742676,le,0,.17*u,.18*u),h.s(.05*u,.159,.176,.016,.016,.008,16777133,le),h.r(.055*u,.19,.137,.118,.049,.067,s,xt,.27,.31*u,.3*u),h.r(.085*u,.058,.111,.042,.106,.051,7419690,xt,.4,0,-.21*u);for(let g=0;g<5;g++)h.r(u*(.035+l()*.043),l()*.065,.163,.012,.047,.022,kc,xt,.16,0,.13)}if(h.r(-.053,.238,.123,.051,.06,.028,6760224,xt,.6),e!==1){h.s(0,.219,-.024,.253,.182,.235,3223080,Ie,-.14);for(let u=0;u<23;u++)h.r(l()*.158-.079,.284+l()*.023,.032+l()*.03,.035,l()*.078+.018,.067,Fh,Ie,-l(),l(),l())}else h.r(.044,.243,.09,.13,.086,.091,kc,xt);c(r);for(let u of[-1,1]){let g=new It,m=new It;n.add(g),g.position.set(.245*u,1.305,.041),g.add(m),m.position.set(.029*u,-.321,0),h.s(.006*u,-.093,0,.18,.356,.199,a,Ie),h.c(.021*u,-.209,0,.154,.199,.15,a,Ie,0,0,u*.064);for(let d=0;d<7;d++)h.r(.02*u+.05*Math.sin(d),-.31+l()*.036,.047*Math.cos(d),.07,l()*.117,.071,a,Ie,.13);h.r(.026*u,-.31,0,.125,.102,.112,s,xt),c(g),h.s(0,-.112,0,.115,.28,.116,s,xt),h.c(0,-.24,0,.077,.147,.086,s,xt),h.r(u*.019,-.143,.029,.063,.135,.042,kc,xt,.19),h.s(0,-.334,0,.104,.143,.069,s,xt);for(let d=0;d<4;d++){let f=(d-1.5)*.025;h.c(f*1.2,-.41,.01,.021,.084,.023,s,xt,-.2,0,f*4),h.c(f*1.37,-.454+l()*.024,.038,.02,.054,.022,8672072,xt,-.89)}h.s(-u*.055,-.347,.028,.037,.099,.044,s,xt,-.52,0,-.54*u),c(m);let p=new It,x=new It;t.add(p),p.position.set(u*.126,.852,0),p.add(x),x.position.set(0,-.42,0),h.s(0,-.159,0,.22,.556,.249,o,Ie),h.c(0,-.335,0,.176,.195,.19,o,Ie),h.r(0,-.383,.052,.16,.137,.111,e===1?6570292:o,Ie),c(p),h.c(0,-.175,0,.15,.374,.159,o,Ie),h.s(0,-.118,-.021,.17,.308,.188,o,Ie),h.b(0,-.36,.046,.177,.126,.295,2433314,Ie),h.s(0,-.357,.147,.175,.117,.19,2433314,Ie),h.b(0,-.415,.063,.18,.034,.34,Vc,Ie),c(x)}return t}var Hc=class{constructor(e,t){$(this,"world");$(this,"models");$(this,"shade",Ax());$(this,"active",new Map);this.world=e,this.models=[0,1,2].map(n=>Rx(t,n))}update(e,t){for(let[n,r]of this.active)e.some(s=>s.id===n)||(this.world.remove(r),this.active.delete(n));for(let n of e){let r=this.active.get(n.id);r||(r=new It,r.add(this.models[(n.id-1)%3].clone(),this.shade.clone()),this.active.set(n.id,r),this.world.add(r));let[s,a]=r.children,[o,h,c]=s.children,[l,,u,g]=o.children,m=Math.min(1,n.dead*2.1),p=n.walk,x=n.pain/.15,d=Math.sin(n.wind/.34*wr),f=Lt(n.x)+.004+n.y,_=n.climb?Math.sin(n.climb.progress*Math.PI):0,y=n.stagger/.35;a.visible=!n.climb&&n.grounded,r.position.set(n.x,f,n.z),r.rotation.y=n.yaw,a.position.y=.024,a.scale.y=1+m,s.scale.set(n.scale,Ho(n),n.scale),s.position.y=(.025*Math.sin(2*p)+.012*Math.sin(4*t+n.id))*(1-m)+m*.204-Math.max(0,n.dead-1.8)*.64,s.rotation.x=-m*1.61+_*.29-y*.165,o.rotation.set(.105+d*.27-x*.32+.041*Math.sin(p),.15*Math.cos(p),.064*Math.cos(p)+.026),l.rotation.set(-.123+x*.27+.067*Math.sin(t*3+n.id),.16*Math.sin(p+.5),.19*Math.sin(t*1.37+n.id)-.126+y*.28);for(let[v,b]of[h,c].entries()){let T=p+v*wr,S=v===0?u:g;b.rotation.x=-Math.sin(T)*.535-.055-_*(v?.33:1.07),b.children[0].rotation.x=Math.max(0,Math.cos(T))*.71+.08,S.rotation.set(-.58-.51*v+.35*Math.sin(T)-d*.6+x*.23-_*(1.5-.28*v),.13*(1-v*2),(.23+.22*Math.sin(T))*(v*2-1)),S.children[0].rotation.x=-.45+.23*Math.sin(T+1)}}}},Gc=class{constructor(e){$(this,"camera",new Nt(58,1,.01,4));$(this,"stage",new Ts);$(this,"rig",new It);$(this,"hands");$(this,"cell");$(this,"flash");$(this,"mat");this.mat=new Pt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,uniforms:{...e.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new Bc(this.stage,this.mat);let t=new it,n=1777962,r=4278868,s=9016732,a=13075789,o=16752424,h=6813695,c=(l,u,g,m,p=0,x=0,d=0)=>t.c(x,d,l,u,g,u,m,p,wr/2);c(-.16,.129,.67,n),c(-.34,.109,.31,h,le);for(let l=0;l<10;l++)c(-.45+l*.022,.134,.013,l%3===0?a:r);for(let l of[-1,1]){t.b(.062*l,.016,-.405,.018,.04,.341,s),t.b(.078*l,-.005,-.456,.013,.018,.205,h,le),t.b(.07*l,.029,-.501,.014,.032,.068,a),t.b(.069*l,-.021,-.029,.024,.128,.285,r),t.b(.082*l,-.004,-.035,.006,.027,.257,a),t.b(.054*l,.071,.009,.018,.021,.264,s);for(let u=0;u<8;u++)t.b(.081*l,.035,.088-u*.026,.015,.033,.014,n,0,.28)}c(-.52,.152,.046,n),c(-.541,.144,.011,s),t.b(0,-.04,.012,.141,.118,.32,n),t.b(0,.046,-.008,.139,.062,.334,r),t.b(0,.078,.031,.077,.016,.262,Vc);for(let l=0;l<11;l++)t.b(0,.086,.154-l*.024,.084,.013,.013,r);t.b(0,.095,-.022,.093,.019,.093,s),t.ring(0,.146,-.036,.121,.12,.155,n),t.ring(0,.146,-.012,.113,.11,.113,s),t.ring(0,.146,-.004,.091,.091,.039,r),t.b(.058,.145,-.029,.027,.032,.035,a),t.b(0,.146,-.044,.004,.004,.004,16731164,le);for(let l=0;l<5;l++)t.b(-.054,.086,.023+l*.021,.011,.005,.012,h,le);t.b(0,.018,.167,.137,.122,.031,n),t.b(0,.02,.187,.109,.084,.019,r),t.b(0,.021,.198,.087,.051,.009,Vc);for(let l=0;l<4;l++)t.b(-.031+l*.02,.022,.204,.013,.022,.004,l===3?o:h,le);for(let l of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,s,0,l,u);t.b(0,-.096,.239,.124,.18,.196,n,0,-.22);for(let l of[-1,1]){let u=.061*l,g=l<0?-.197:.112;t.s(u,-.116,g,.154,.166,.207,2631466,Ie,-.32);for(let m=0;m<4;m++)t.s(u*1.26,-.064,g-.075+m*.041,.054,.117,.044,3355191,Ie,.16,0,-.26),t.b(u*1.58,-.056,g-.068+m*.041,.021,.047,.03,2434342,Ie,.09,0,.21);t.s(u*1.31,-.048,g+.041,.069,.111,.063,2369067,Ie,-.84),t.line([u,-.144,g+.032],[u*3.5,-.37,g+.316],.19,3291968,Ie),t.line([u*1.39,-.176,g+.073],[u*1.68,-.205,g+.107],.182,1514015,Ie)}this.rig.add(t.mesh(this.mat)),t=new it,c(.009,.075,.251,n,0,-.102,.024);for(let l=0;l<7;l++)c(-.086+l*.029,.078,.016,a,0,-.102,.024);c(.128,.079,.035,r,0,-.102,.024),c(.149,.053,.011,h,le,-.102,.024),c(.157,.036,.014,Vc,0,-.102,.024),this.cell=t.mesh(this.mat),this.rig.add(this.cell),t=new it;for(let l=0;l<7;l++)t.r(0,0,-.62,.053,.073,.28,l%2===0?12845055:3592191,le,Math.sin(l*2)*.41,Math.cos(l*2)*.41);this.flash=t.mesh(this.mat),this.rig.add(this.flash)}draw(e,t,n){let r=t.p,s=r.aim,a=r.moving*(1-.84*s),o=Math.sin(r.reload/Vr*wr);this.camera.aspect=n,this.camera.fov=n<1?72:58,this.camera.updateProjectionMatrix();let h=this.hands.pose(r,n),c=Math.min(.194,n*.217);this.rig.position.set(h*.109+c*(1-s)+Math.sin(r.bob)*a*.014-o*.07,-h*.49-.146-(1-s)*(n<1?.171:.084)+.007*a*Math.cos(2*r.bob)+Math.sin(t.time*2.3)*.002+o*.024+r.kick*.015,-.51+r.kick*.052-.018*o),this.rig.rotation.set(-h*.26+(1-s)*.066+r.kick*.09+o*.53,(1-s)*.154+o*.54,(1-s)*(-.054+a*.045*Math.sin(r.bob))-o*.54,"YXZ"),this.cell.position.set(-.062*o,0,.21*o),this.flash.visible=r.flash>.022,this.flash.rotation.z=t.time*90,e.clearDepth(),e.render(this.stage,this.camera)}};var Tr=Math.PI,Bn=4739418,kt=1317667,Ix=14000963,cs=16757818,wd=16379592,Sd=1722706,Px=8912877,Td=12074532,Oh=.15;function Ed(i,e){for(let s of Dr){let a=new it,o=s.side;for(let h of ps.filter(c=>c.tower===s)){let{high:c,low:l,hole:u,plane:g,dir:m}=h,p=c.h+Oh,x=l.h+Oh;for(let S of Hs.get(c)){let{x:R,z:w,w:E,d:P}=S;a.b(R,p-.092,w,E,.127,P,2304304);let O=Math.ceil(P/.145);for(let z=0;z<O;z++)a.b(R,p-.016,w+(z+.5-O/2)*P/O,E,.032,.039,Bn)}let{x:d,z:f,w:_,d:y}=c,v=o*(qt+.035);a.b(v,p-.077,f,.1,.17,y,kt),a.b(v,p+.988,f,.076,.071,y,Bn),a.b(v,p+.394,f,.047,.044,y,3554370);for(let S=-12;S<=12;S++){let R=S%6===0;a.b(v,p+.48,f+S*.239,R?.065:.033,.984,R?.062:.033,R?Bn:3554370),R&&a.b(v,p+.084,f+S*.239,.094,.16,.084,kt)}for(let S of[-1,1]){let R=f+S*(y/2-.042);a.b(d,p-.089,R,_,.19,.093,kt),a.b(d,p+.987,R,_,.066,.071,Bn),a.b(d,p+.396,R,_,.04,.04,3554370);for(let w=1;w<11;w++)a.b(o*(qt+w*.236),p+.477,R,.042,1,.047,3554370);a.line([v,p-.138,R],[o*10.31,p-.958,R],.079,3554370,0,!0),a.b(o*10.26,p-.9,R,.129,.33,.18,kt)}let b=p-x;for(let S of[-1,1]){let R=h.x+S*.465;a.b(R,x+b*.5+.404,g,.061,b+.808,.09,Bn),a.b(R,x+b*.5,g-m*.051,.049,b,.012,6844537);for(let E of[x+.13,p-.123,p+.765])a.b(R,E,g,.096,.11,.127,kt);a.b(R,p+.62,g,.071,.22,.097,9929315);let w=u.x+S*u.w*.5;a.b(w,p-.066,u.z,.054,.152,u.d,3554370),a.b(w,p+.861,u.z,.056,.059,u.d,6844537),a.b(w,p+.431,u.z,.042,.037,u.d,3554370);for(let E of[-1,1])a.b(w,p+.435,u.z+E*(u.d-.05)/2,.062,.872,.057,Bn);a.line([R,p+.78,g],[w,p+.858,g],.053,Bn,0,!0),a.b(w,p+.705,u.z-m*(u.d-.05)/2,.065,.122,.063,9929315)}let T=Math.round(b/.3);for(let S=1;S<=T;S++){let R=x+S*b/T;a.b(h.x,R,g,.914,.054,.073,6844537),a.b(h.x,R+.029,g,.754,.009,.07,10656905)}a.b(h.x,p-.062,u.z-m*u.d/2,u.w,.135,.055,9929315)}i.add(a.mesh(e))}}function Ad(i,e,t,n,r){let s=Le+Oh,a=s+2.8,o=cs,h=8869425;i.b(0,(n+s)/2,-4.08,14,s-n,8.16,r,Bt),i.b(0,(a+t)/2,-4.08,14,t-a,8.16,r,Bt);for(let c of[-1,1]){i.b(c*5.48,s+1.4,-4.08,3.04,2.8,8.16,r,Bt),i.b(c*2.62,s+1.4,-.06,2.69,2.8,.14,r,Bt),i.b(c*1.28,s+1.39,.055,.117,2.78,.29,kt),i.b(c*1.25,s+1.39,.214,.048,2.78,.037,o,le),i.b(c*2.64,s+1.4,-.142,2.66,2.8,.06,6776930,de),i.b(c*2.64,s+1.41,-.18,1.44,1.59,.075,kt);for(let l=-4;l<=4;l++)i.b(c*2.64,s+1.5+l*.16,-.23,1.38,.11,.055,Bn,0,.38)}i.b(0,s+1.4,-6.82,8,2.8,2.61,4409669,de),i.b(0,s-.017,-2.66,7.96,.038,5.62,6309685,de),i.b(0,s+2.77,-2.66,7.96,.09,5.65,8291199,de),i.b(0,s+2.6,.108,2.62,.41,.207,kt),i.label(0,s+2.61,.226,2.39,.338,e.dispatch),i.b(0,s+2.48,-.128,1.2,.36,.14,kt),i.label(0,s+2.48,-.21,1.06,.279,e.exit,Tr);for(let c of[-1,1]){i.b(c*3.526,s+1.18,-2.98,.818,2.36,3.92,kt);for(let u=0;u<5;u++){let g=-1.41-.775*u;i.b(c*3.48,s+1.18,g,.75,2.28,.737,u===1?3428948:5138021);for(let m of[1.88,1.98,2.08,.26,.36])i.b(c*3.087,s+m,g,.036,.036,.43,kt);i.b(c*3.07,s+1.16,g+.25,.065,.25,.061,Ix),i.b(c*3.088,s+1.646,g,.028,.1,.217,13354670)}let l=c===1?-4.1:-1.44;i.b(0,s+2.66,l,2.41,.096,.35,kt);for(let u of[-1,1])i.b(0,s+2.6,l+u*.083,2.21,.05,.046,wd,le)}i.b(0,s+.5,-4.998,4.55,1,.99,h,de),i.b(0,s+1,-4.98,4.69,.091,1.11,12430733,de),i.b(0,s+1.93,-5.452,3.15,1.11,.11,kt),i.label(0,s+2.08,-5.389,2.71,.56,e.power);for(let c=-3;c<=3;c++)i.b(c*.608,s+.51,-4.486,.58,.78,.041,Bn),i.b(c*.608,s+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){i.b(1.45*c,s+1.31,-4.931,.91,.51,.68,kt),i.b(1.45*c,s+1.32,-4.576,.72,.29,.055,h);for(let l=-2;l<=2;l++)i.b(1.45*c+l*.11,s+1.31,-4.54,.061,l%2?.11:.19,.035,o,le)}i.b(0,s+1.059,-4.76,.721,.034,.51,kt)}function Cd(i,e){for(let t of[-1,1]){i.b(1.193*t,1.895,-1.845,.059,.89,1.74,Sd),i.label(t*1.228,1.99,-1.845,1.69,.426,e.power,t*Tr/2),i.b(t*1.231,1.615,-1.845,.025,.066,1.69,cs,le),i.b(t*1.194,.99,-.52,.079,.414,4.13,Sd);for(let n=0;n<3;n++){let r=-2.416+n*.592;i.b(t*1.237,1.196,r,.069,.483,.555,11974310),i.b(t*1.28,1.297,r,.024,.07,.18,kt)}i.label(t*1.225,1.062,.49,.58,.36,e.unit,t*Tr/2);for(let n=0;n<4;n++)i.b(t*(.15+n*.259),1.113,-2.791,.184,.62,.04,n%2?Td:cs,0,0,0,t*.57);i.b(.89*t,2.428,.77,.23,.174,.324,cs,le),i.b(.63*t,2.42,1.02,.177,.062,.063,wd,le)}i.b(0,2.345,.883,2.04,.08,.468,kt),i.b(0,2.462,.95,1.42,.138,.16,cs,le),i.label(0,1.522,1.275,.93,.237,e.power);for(let t of[-2.38,-1.11,.43])i.b(0,2.666,t,2.21,.067,.081,Bn);for(let t of[-1,1])i.b(.834+.23*t,2.726,-.938,.072,.122,3.722,12742691);for(let t=0;t<12;t++)i.b(.834,2.726,-2.61+.3*t,.453,.048,.055,12174008);i.b(0,1.756,-2.804,1.58,1.36,.132,kt),i.label(0,2.275,-2.88,1.279,.222,e.power,Tr);for(let t=-2;t<=2;t++){i.c(t*.234,1.664,-2.883,.174,.657,.173,Bn);for(let n of[1.47,1.86])i.c(t*.234,n,-2.883,.176,.093,.176,Px,le)}}function Rd(i,e,t){let n=new it;n.ring(0,.126,0,.303,.303,.47,cs,le),n.b(0,-.123,0,.056,.311,.039,cs,le);for(let a of[-.234,-.146])n.b(.047,a,0,.103,.044,.038,cs,le);n.b(-.139,-.088,0,.161,.223,.043,Td,0,0,0,-.28);let r=n.mesh(e);r.position.set(-14.92,5.714,Xs.z),i.add(r),n=new it,n.b(0,0,0,1.428,.981,.061,Bn);for(let a=-5;a<=5;a++)n.b(0,.083*a,-.037,1.392,.021,.034,8486770);n.b(0,0,-.078,.78,.44,.05,kt),n.label(0,.04,-.11,.684,.309,t.live,Tr),n.b(0,-.179,-.112,.612,.033,.036,16737070,le);let s=n.mesh(e);return s.position.set(gn.x,1.668,gn.z-.172),i.add(s),a=>{r.visible=a.task==="search",r.position.y=5.725+.062*Math.sin(a.time*2.83),r.rotation.y=Tr*.5+.7*Math.sin(a.time*1.83);let o=a.task==="open"?Math.max(0,Math.min(1,(a.notice-2.76)/.64)):1;s.scale.y=o,s.position.y=1.668+.49*(1-o),s.visible=o>.005}}var Pi=Math.PI,Jt=2106666,Lx=8489614,Dx=1185563;function Wc(i,e,t,n){let r=t?1252127:1517107,s=t?5524809:Lx,a=t?de:0,o=[0,0,1],h=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let l=1;l<c.length;l++){let[u,g,m]=c[l-1],[p,x,d]=c[l];i.panel([-.79,g,u],[.79,g,u],[.79,x,p],[-.79,x,p],h,e,a);for(let f of[-1,1]){let _=[f,.5,0];i.panel([.79*f,g,u],[f*m,g-.079,u],[f*d,x-.079,p],[.79*f,x,p],_,e,a),i.panel([f*m,g-.079,u],[f*m,.642,u],[f*d,.642,p],[f*d,x-.079,p],_,e,a),i.panel([f*m,.642,u],[f*m*.955,.305,u],[f*d*.955,.305,p],[f*d,.642,p],_,e,a),i.line([f*m,.648,u],[f*d,.648,p],.024,Jt,0,!0)}}i.b(0,.44,0,1.74,.43,4.44,Jt),i.b(0,.547,-2.231,1.803,.494,.081,e,a),i.b(0,.507,2.234,1.696,.34,.084,e,a),i.b(0,.333,0,1.99,.116,2.071,e,a),i.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],r,en),i.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],r,en),i.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],h,e,a);for(let l of[-1,1]){let u=[l,0,0];i.panel([l*.946,.981,-1.552],[l*.938,.925,1.209],[l*.782,1.498,.411],[l*.787,1.512,-.807],u,r,en),i.panel([l*.964,.951,-1.578],[l*.967,.937,-1.236],[l*.796,1.515,-.634],[l*.785,1.517,-.811],u,e,a),i.line([l*.954,.918,1.232],[l*.78,1.498,.41],.068,e,0,!0),i.line([l*.958,.949,-1.57],[l*.786,1.51,-.796],.079,e,0,!0),i.line([l*.787,1.505,-.814],[l*.782,1.498,.401],.047,e,0,!0),i.line([l*.956,.945,-.345],[l*.789,1.507,-.255],.093,Jt,0,!0),i.line([l*.955,.986,-1.53],[l*.955,.915,1.23],.035,s,0,!0),i.line([l*.969,.929,1.24],[l*.969,.78,2.07],.021,Jt,0,!0),i.line([l*.56,.958,1.16],[l*.72,.852,1.958],.016,s,0,!0),i.line([l*.177,1.003,1.143],[l*.74,.964,1.123],.024,Jt,0,!0),i.b(1.024*l,.993,.88,.188,.062,.115,Jt),i.b(1.13*l,1.042,.903,.166,.115,.165,e,0,0,l*.14),i.b(1.13*l,1.046,.833,.154,.092,.032,s,en,0,l*.14);for(let g of[-.962,-.32,.935])i.line([1.025*l,.869,g],[1.024*l,.673,g],.016,Jt,0,!0),i.line([1.024*l,.673,g],[.984*l,.364,g+.031],.014,Jt,0,!0);for(let g of[-.765,-.15])i.b(1.028*l,.797,g,.035,.044,.191,s);for(let g of[-1.471,1.388]){i.c(1.016*l,.4,g,.858,.044,.858,790547,0,0,0,Pi/2);let m=p=>[1.046*l,.394+Math.sin(p)*.437,g+Math.cos(p)*.437];for(let p=0;p<10;p++)i.line(m(p*Pi/10),m((p+1)*Pi/10),.044,e,0,!0);i.c(.982*l,.377,g,.753,.201,.753,Dx,0,0,0,Pi/2),i.c(1.088*l,.377,g,.47,.024,.47,Jt,0,0,0,Pi/2),i.ring(1.104*l,.377,g,.491,.491,.178,s,0,0,Pi/2),i.c(1.127*l,.377,g,.146,.047,.146,s,0,0,0,Pi/2);for(let p=0;p<7;p++){let x=2*Pi*p/7;i.b(1.116*l,.377+.125*Math.sin(x),g+.125*Math.cos(x),.034,.042,.164,s,0,-x)}}i.b(l*.696,.675,2.193,.539,.197,.128,Jt,0,0,l*.256),i.b(l*.693,.679,2.21,.525,.154,.131,t?Jt:11059146,en,0,l*.256),i.b(l*.912,.68,2.145,.066,.135,.151,t?Jt:12608293,0,0,l*.256),i.b(l*.731,.789,-2.222,.434,.18,.11,Jt,0,0,-l*.124),i.b(l*.731,.797,-2.237,.391,.14,.127,t?Jt:9381659,t?0:le,0,-l*.124),i.b(l*.714,.818,-2.304,.242,.031,.021,t?Jt:14834233,0,0,-l*.124)}i.b(0,.601,2.253,.862,.327,.091,Jt);for(let l=0;l<5;l++)i.b(0,.518+l*.051,2.301,.838,.019,.031,s);i.b(0,.38,2.262,1.79,.176,.161,e,a),i.b(0,.413,-2.268,1.884,.171,.146,e,a),i.b(0,.29,2.297,1.708,.073,.091,Jt),i.b(0,.281,-2.248,1.645,.086,.101,Jt),i.b(0,.763,-2.279,.974,.045,.03,s),t?i.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],o,790807):(i.label(0,.426,2.349,.407,.152,n),i.label(0,.612,-2.282,.438,.16,n,Pi))}var Xc=Math.PI,_n=15135733,fn=16761189,zh=2562073,qc=8730916,pi=1185565,vo=4454111,Bh=16746287,kh=16772028,bo=1,ft=2,Yc=3,Ux=4,Nx=5,Fx=7;function Ox(){let i=fi(1024,512);i.textAlign="center",i.textBaseline="middle";function e(n,r,s,a){let o=i.createLinearGradient(0,n,0,n+r);o.addColorStop(0,a),o.addColorStop(.47,s),o.addColorStop(1,a),i.fillStyle=o,i.fillRect(0,n,1024,r)}e(0,199,"#034341","#02171d"),i.fillStyle="#e2fff2",i.shadowColor="#1dfde3",i.shadowBlur=18,i.font="italic bold 162px Georgia,serif",i.fillText("Night Owl",512,103,770),i.shadowBlur=0;for(let n of[72,952])i.fillStyle="#ffce72",i.font="74px serif",i.fillText("\u2726",n,100);e(202,152,"#fff3c7","#e29f59"),i.fillStyle="#7f231d",i.fillRect(10,213,105,130),i.fillStyle="#fff1c3",i.font="bold 62px Arial,sans-serif",i.fillText("A1",62,280),i.fillStyle="#341a19",i.font="bold 69px Arial,sans-serif",i.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),i.font="bold 38px monospace",i.fillText("T R O N N A L D    /    3 : 0 2",566,316),e(358,154,"#b73528","#641817"),i.fillStyle="#ffebb6",i.font="bold 101px Georgia,serif",i.fillText("45",512,440);let t=new On(i.canvas);return t.anisotropy=4,t}var zx=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,Bx=`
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
}`;function Id(i,e,t){let{x:n,z:r}=ds,s=new Pt({vertexShader:zx,fragmentShader:Bx,uniforms:{artwork:{value:Ox()},noiseMap:e.uniforms.noiseMap,flash:e.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),a=new It;a.position.set(n,Lt(n),r),a.rotation.y=Xc,i.add(a);let o=new it,h=new it,c=new As(.5,.5,1,64);function l(d,f,_,y,v,b,T,S=0){d.shape(c,f,_,y,2*v,b,2*v,T,S,Xc/2)}let u=1.392;function g(d,f,_,y,v,b=!0){let T=new is(d,_,9,54,Xc);if(o.shape(T,0,u,f,1,1,1,y,v),b)for(let S of[-1,1])o.c(S*d,(u+.14)/2,f,2*_,u-.14,2*_,y,v)}function m(d,f,_,y,v,b){o.shape(new is(_,y,8,54),0,d,f,1,1,1,v,b)}o.b(0,.74,-.045,1.092,1.304,.693,qc,bo),l(o,0,u,-.045,.546,.692,qc,bo),o.b(0,.057,0,1.032,.114,.747,pi);for(let[d,f,_,y]of[[.115,1.136,.783,_n],[.159,1.146,.808,zh],[.197,1.118,.8,fn]])o.b(0,d,0,f,.044,_,y,y===zh?bo:ft);o.b(0,.8,.307,1.017,1.23,.037,pi),l(o,0,u,.303,.528,.043,pi),g(.541,.319,.019,_n,ft),g(.512,.332,.013,fn,ft),g(.47,.334,.039,vo,Yc),g(.419,.345,.015,_n,ft),g(.39,.344,.014,Bh,Yc),g(.366,.345,.01,fn,ft);for(let d of[-1,1]){for(let f of[.249,.275,.865,1.061,1.386])o.b(.464*d,f,.346,.194,f===.249?.072:.023,.09,_n,ft);o.b(.465*d,.882,.344,.156,.259,.084,qc,bo);for(let f=0;f<5;f++)o.b(.465*d,.832+f*.037,.395,.126,.014,.025,fn,ft);for(let f of[-1,1])o.b(d*.546,.766,f*.225,.015,1.101,.022,fn,ft);for(let f=0;f<7;f++)o.b(d*.547,.36+.046*f,-.077,.018,.021,.34,pi);for(let f of[.235,.847,1.292])for(let _ of[-.27,.27])o.s(d*.549,f,_,.025,.034,.034,_n,ft)}for(let d of[-1.23,-.74,0,.74,1.23])for(let f of[-.025,0,.025]){let _=d+f;o.b(.459*Math.sin(_),u+.459*Math.cos(_),.365,.012,.176,.058,f===0?fn:_n,ft,0,0,-_)}for(let d=-2;d<=2;d++)o.b(d*.026,1.88,.395,.021,.137-.031*Math.abs(d),.04,fn,ft);let p=1.318;l(o,0,p,.329,.311,.027,604984),m(p,.346,.305,.013,fn,ft),m(p,.347,.284,.009,vo,Yc),l(o,0,p,.345,.272,.025,pi),l(h,0,0,0,.255,.018,pi,Nx),l(h,0,0,.012,.096,.01,14301218),l(h,0,0,.02,.082,.008,15554354);for(let d of[-1,1])for(let f=0;f<3;f++)h.b(0,d*(.045+f*.009),.027,.092-f*.015,.004,.005,kh);h.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),l(h,0,0,.034,.012,.012,fn,ft);let x=h.mesh(s);x.position.set(0,p,.369),a.add(x),l(o,.279,1.473,.373,.053,.082,_n,ft),l(o,.279,1.473,.415,.032,.015,zh),o.line([.279,1.473,.431],[.223,1.304,.432],.018,_n,ft),o.line([.223,1.304,.432],[.148,1.227,.424],.018,_n,ft),o.b(.149,1.227,.422,.044,.078,.032,kh,0,0,0,-.81),o.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),o.b(0,1.655,.359,.562,.126,.065,fn,ft),o.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let d of[-1,1])for(let f=0;f<3;f++)o.b(d*(.291-.019*f),1.608+f*.036,.39,.041-f*.009,.013,.023,_n,ft);o.b(0,.977,.356,.823,.198,.123,qc,bo),o.b(0,.981,.414,.789,.164,.036,fn,ft),o.label(0,.988,.437,.745,.118,[0,.315,1,.283]),o.b(0,.897,.408,.782,.058,.077,pi);for(let d=-12;d<=12;d++)o.b(d*.03,.897,.45,.022,.03,.014,Math.abs(d)>9?Bh:vo,Fx);o.b(0,.808,.387,.792,.113,.15,_n,ft),o.b(0,.822,.454,.752,.081,.056,pi);for(let d=-8;d<=8;d++)o.b(d*.043,.823,.488,.037,.058,.072,(d+8)%5===0?11871773:kh,0,-.32);o.b(0,.482,.332,.697,.56,.02,pi,Ux);for(let d of[-1,1]){o.b(d*.348,.482,.342,.027,.579,.048,fn,ft);for(let f=-5;f<=5;f++){let _=f*.117,y=Math.max(-.273,-.335-_),v=Math.min(.273,.335-_);o.line([d*(_+y),.484+y,.356],[d*(_+v),.484+v,.356],.009,fn,ft,!0)}for(let f=0;f<2;f++)o.b(d*(.292+f*.031),.485,.374,.015,.554,.041,_n,ft);l(o,.459*d,.703,.376,.055,.048,_n,ft),l(o,.459*d,.703,.403,.04,.015,fn,ft),o.b(.459*d,.703,.415,.012,.056,.01,pi)}l(o,0,.487,.369,.085,.051,_n,ft),l(o,0,.487,.402,.072,.021,1912374),m(.487,.418,.061,.006,Bh,Yc);for(let d=-2;d<=2;d++)o.b(d*.015,.487,.421,.009,.078-Math.abs(d)*.021,.015,fn,ft);a.add(o.mesh(s));for(let d of[-1,1])t(n+d*.469,1.326,r-.419,.71,vo,.19);return t(n,2.02,r-.411,.89,vo,.24),(d,f,_)=>{s.uniforms.running.value=+d,s.uniforms.playhead.value=f,s.uniforms.beat.value=_,x.rotation.z=-(f*.75%1)*2*Xc}}var yn=Math.PI,Vt=1448735,Ht=3291457,dn=11384498,Zc=1316120,Li=12333092,vn=15181097,kn=2251662,Vh=12709375,Mo=16767634,Os=13287330;function Pd(i,e,t,n){let r=new it,{x:s,carZ:a,parts:o,bay:h,rise:c}=Pe,l=.15,u=l+c,[g,m,p,x]=rl;function d(_,y,v,b,T,S=0){r.frame(_,y,v,S,()=>{r.b(0,.065,0,b+.14,.09,.29,Ht);for(let R of[-.076,.076])r.b(0,0,R,b,.052,.052,T,le)}),n(_,y-.06,v,2.3,T,.33)}function f(_,y,v,b){r.b(_,y+.145,v,.195,.29,.155,b),r.b(_,y+.305,v,.145,.044,.116,b),r.b(_+.045,y+.347,v,.074,.04,.09,Vt),r.b(_,y+.15,v+.08,.162,.113,.011,Os),r.b(_,y+.164,v+.088,.157,.035,.007,kn)}r.b(s,.144,17.375,7.78,.024,16.65,7566452,de),r.b(s,4.692,22.12,8.48,.18,7.66,4804436,de),r.b(s,3.89,h+.04,7.8,1.61,.26,Ht);for(let _ of[-1,1]){let y=_<0,v=y?o:h,b=y?Mo:Vh;r.frame(s,0,v,y?0:yn,()=>{for(let S of[-1,1]){let R=S*(Pe.width*.5+.055);r.b(R,1.69,0,.16,3.16,.32,Vt),r.b(R,1.69,.16,.119,3.12,.06,dn);for(let w=0;w<4;w++)r.b(R,.31+w*.22,.195,.12,.1,.013,vn)}r.b(0,3.25,0,6.28,.5,.37,Vt);for(let S=0;S<6;S++)r.b(0,2.87+S*.097,.17,5.94,.083,.105,6515041);r.b(0,2.804,.153,6,.065,.16,Ht),r.b(0,2.777,.196,5.77,.027,.047,b,le),r.b(0,3.111,.24,1.77,.51,.09,Vt),r.label(0,3.111,.289,1.68,.45,y?t.parts:t.bay),r.b(0,.161,0,5.94,.01,.134,dn);for(let S=-10;S<=10;S++)r.b(S*.275,.164,-.21,.165,.014,.127,vn,0,0,-.37)}),d(s+_*2.12,3.3,16,1.72,Mo,yn/2);let T=s+_*3.86;for(let[S,R]of[[11.28,4.44],[22.09,7.18]])r.b(T,.7,S,.074,1.1,R,2966091,de),r.b(T,1.37,S,.08,.147,R,Li),r.b(T,1.502,S,.081,.052,R,Os),r.b(T,.225,S,.12,.15,R,Vt),r.line([T-_*.067,2.69,S-R/2],[T-_*.067,2.69,S+R/2],.049,vn);r.b(s+_*1.342,.163,21.87,.08,.012,6.32,vn),r.b(s+_*1.69,.163,24.995,.73,.012,.08,vn),r.b(s+_*2.59,4.48,22,.146,.25,7.31,Ht);for(let S of[20.06,24.19])d(s+_*2.59,4.22,S,2.43,Vh,yn/2)}for(let _ of[11.38,13.2,15.77,18.04,21.09,23.68])r.b(s,.157,_,7.65,.002,.023,4605256,de);for(let _ of[-2.71,2.71])r.b(s+_,.1575,17.35,.021,.003,16.59,4736322,de);for(let[_,y,v,b]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])r.c(s+_,.16,y,v,.003,b,.2<v?3881010:4670530,de,0,y);r.b(s,.161,19.29,2.09,.009,.32,Vt);for(let _=-13;_<=13;_++)r.b(s+.075*_,.169,19.29,.03,.012,.3,Ht);r.b(s,1.08,25.67,7.72,1.83,.075,2702921,de),r.b(s,1.99,25.65,7.74,.18,.065,Li),r.b(s,2.146,25.65,7.74,.046,.065,Os),r.label(s,1.38,25.618,3.24,.56,t.shop,yn),r.label(-10.436,2.084,23.08,2.015,.6,t.service,-yn/2),d(s,4.195,19.17,3.52,Vh),d(s,3.99,25.14,2.45,Mo),r.frame(g.x,0,g.z,0,()=>{r.b(0,.66,-.36,7.69,1,.21,Vt),r.b(0,1.164,0,7.68,.106,.932,9397824,de),r.b(0,1.132,.455,7.68,.036,.041,dn),r.b(0,1.984,-.392,7.67,1.55,.12,Ht);for(let _ of[-1,1]){let y=_*1.69;r.b(y,.686,0,1.723,.88,.882,6429209);for(let b of[-.69,.69])r.c(y+b,.24,.322,.18,.104,.18,Zc,0,yn/2),r.b(y+b,.69,.45,.047,.83,.04,dn);for(let b=0;b<6;b++){let T=.334+b*.136;r.b(y,T,.425,1.315,.127,.069,Li),r.b(y,T+.024,.471,1.16,.028,.044,dn)}r.b(y,1.96,-.313,1.74,1.28,.049,2437691);for(let b=0;b<8;b++){let T=y+_*(b*.192-.678),S=.772-b*.055;r.ring(T,2.39,-.248,.115,.115,.112,dn),r.c(T,2.41,-.258,.04,.113,.04,Vt,0,yn/2),r.b(T,2.35-S*.5,-.252,.042,S,.032,dn);for(let R of[-1,1])r.b(T+.038*R,2.34-S,-.252,.032,.098,.042,dn,0,0,0,R*.25)}let v=_*3.18;for(let b of[-.593,.593])r.b(v+b,1.455,-.065,.064,2.59,.74,Ht);for(let b=0;b<5;b++){let T=.231+.497*b;if(r.b(v,T,-.063,1.18,.062,.73,7765372),r.b(v,T,.31,1.16,.057,.028,vn),b<2)r.b(v,T+.211,0,1.04,.35,.644,8414022,de),r.b(v,T+.234,.325,.31,.11,.015,Os);else for(let S=0;S<4;S++)f(v+(S-1.5)*.256,T+.034,.112,[kn,Li,vn][(b+(S>>1))%3])}r.b(v,2.593,.234,1.14,.267,.074,Ht),r.label(v,2.593,.276,.91,.24,t.oil),r.b(_*.773,.641,.13,.075,.95,.53,Ht)}r.label(0,2.313,-.32,1.51,.421,t.service),r.b(0,1.821,-.209,1.42,.067,.202,Vt);for(let _=0;_<9;_++){let y=-.552+_*.138;r.c(y,1.93,-.182,.068,.19,.068,_%3===0?vn:Li),r.c(y,1.65,-.182,.021,.335,.021,dn)}r.c(-.432,1.267,.244,.315,.1,.315,kn),r.b(-.432,1.362,.244,.443,.138,.181,kn);for(let _ of[-.154,.139])r.b(-.432+_,1.426,.244,.104,.18,.23,kn),r.b(-.432+_,1.521,.244,.11,.038,.247,dn);r.line([-.815,1.378,.244],[-.64,1.378,.244],.046,dn),r.line([-.799,1.243,.208],[-.799,1.485,.28],.021,dn);for(let _=0;_<3;_++)f(1.76+_*.243,1.219,.115,_===1?vn:kn);r.b(0,2.796,-.107,7.59,.116,.676,Vt)});for(let _ of[-1,1])d(s+_*1.865,2.694,9.69,3.48,Mo);d(s,3.279,12.15,3.42,Mo),r.b(s,4.327,a,2*Pe.post+.43,.238,.363,kn),r.b(s,4.141,a,3.3,.05,.074,vn);for(let _ of sl){let{x:y,z:v}=_,b=Math.sign(y-s);r.b(y,.204,v,_.w,.105,_.d,Ht),r.b(y,2.261,v,.394,4.082,.455,kn),r.b(y-b*.19,2.132,v,.087,3.738,.261,Vt),r.c(y-b*.233,2.129,v,.085,3.698,.085,dn),r.b(y-b*.132,u+.312,v,.349,.79,.541,kn),r.b(y,1.06,v-.237,.235,1.447,.032,Vt);for(let T=0;T<6;T++)r.b(y,.479+.22*T,v-.26,.241,.112,.024,vn,0,0,0,-.41);r.b(y,3.51,v-.237,.223,.735,.035,Os);for(let T of[-1,1]){r.b(y+b*.13,.469,v+T*.234,.107,.44,.091,kn),r.c(y-b*.171,u+.108,v+T*.182,.218,.235,.218,Ht);let S=s+b*.769,R=v+T*.874;r.line([y-b*.171,u+.094,v+T*.182],[S,u+.094,R],.15,vn,0,!0),r.c(S,u+.17,R,.197,.16,.197,Vt)}if(r.b(s+b*.69,u+.251,v,.21,.108,2.22,Ht),b>0){r.b(y,1.585,v-.291,.278,.546,.158,10067608);for(let T of[-1,1])r.c(y,1.58+T*.106,v-.386,.093,.053,.093,T>0?8388518:Li,T>0?le:0,yn/2);r.c(y+.196,1.098,v,.171,.797,.171,Vt),r.line([y+.222,1.396,v],[y+.222,4.337,v],.038,Zc)}}r.frame(s,u,a,yn,()=>{Wc(r,12666925,!1,t.plate),r.b(0,.298,0,1.684,.122,4.321,Vt);for(let _ of[-1.471,1.388])r.line([-.98,.342,_],[.98,.342,_],.144,Ht),r.b(0,.28,_,.51,.122,.39,Ht);r.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,dn),r.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,yn/2);for(let _=-1;_<=1;_++)r.b(.192,.233,_*.48,.683,.045,.107,Ht)}),r.frame(m.x,0,m.z,yn/2,()=>{for(let _ of[-1.86,0,1.86])for(let y of[-.276,.276])r.b(_,1.281,y,.07,2.247,.078,kn);for(let _=0;_<4;_++){let y=.267+_*.551;r.b(0,y,0,m.d,.088,m.w,Ht),r.b(0,y,.35,m.d,.062,.018,vn);for(let v=0;v<4;v++){let b=(v-1.5)*.899;if(_===2||v===3)for(let T=-1;T<2;T++)f(b+T*.252,y+.045,.193,_===1?Li:v%2?kn:vn);else r.b(b,y+.253,0,.778,.411,.626,9465680,de),r.b(b,y+.246,.316,.091,.404,.01,11836534),r.b(b-.193,y+.29,.32,.212,.098,.012,Os)}}});for(let _=0;_<5;_++){let y=.303+_*.281;r.c(p.x,y,p.z,p.w-.027,.262,p.d-.027,Zc);for(let v of[-.069,.069])r.c(p.x,y+v,p.z,p.w-.016,.048,p.d-.016,2369065)}r.c(p.x,1.56,p.z,.66,.031,.66,Ht),r.c(p.x,1.58,p.z,.514,.019,.514,Vt),r.frame(x.x,0,x.z,yn/2,()=>{r.c(0,.832,0,.685,1.042,.685,Li);for(let _ of[-1,1])r.s(0,.832+_*.519,0,.68,.31,.68,Li),r.c(0,.832+_*.375,0,.697,.049,.697,Vt),r.b(_*.21,.244,0,.093,.171,.46,Ht);r.b(0,1.498,0,.701,.075,.466,Ht),r.c(.107,1.68,0,.281,.519,.281,Vt,0,0,0,yn/2);for(let _=0;_<5;_++)r.b(-.24,1.56+_*.067,0,.232,.042,.221,dn);r.c(0,1.392,.344,.195,.082,.195,Os,0,yn/2),r.b(.014,1.408,.391,.014,.085,.011,Vt,0,0,0,-.55);for(let _=0;_<3;_++)r.ring(.12,.893,.315+_*.037,.539,.561,.41,Zc)}),i.add(r.mesh(e))}var Ut=.15,je=Le+Ut,Dd=-Math.PI/2,kx=-Dd,Gt=2635065,ls=8950930,Hh=12373709,Ld=12831933,So=14147020,$n=1659468,Jc=1130040,mi=10354653,wo=15771720,To=16763256,Eo=1120800;function Ud(i,e,t,n){let r=jt(244),s=new it;function a(){i.add(s.mesh(e)),s=new it}function o(p,x,d,f,_){s.b(p,x+.061,d,f+.18,.13,.37,Gt);for(let y of[-1,1])s.b(p,x-.02,d+y*.083,f,.062,.062,_,le);n(p,x-.08,d,2.6,_,.31)}function h(p,x,d,f,_,y,v=Dd){s.b(p,x,d,.098,_+.1,f+.1,Eo),s.label(p+Math.sign(v)*.056,x,d,f,_,t[y],v)}function c(p,x,d,f){for(let[_,y]of[[f,.29*f],[.29*f,f]])s.b(p,x,d,.058,_,y,mi,le)}for(let[p,x,d,f]of[[H.storeNorth,H.storeSouth,"prescriptions",mi],[H.north,H.south,"stairs",To]]){let _=(p+x)/2,y=x-p;for(let v of[-1,1]){let b=_+v*(y/2+.025);s.b(10.07,1.65,b,.4,3.17,.164,Gt),s.b(9.85,1.62,b,.053,3.06,.086,ls),s.b(9.835,1.57,b-v*.049,.062,2.86,.017,f,le);for(let T=0;T<5;T++)s.b(9.807,.39+T*.56,b,.025,.042,.04,Hh)}s.b(10.22,3.195,_,.59,.686,y+.21,Gt),s.c(10.25,3.09,_,.438,y-.056,.438,ls,0,Math.PI/2);for(let v=0;v<4;v++)s.b(9.96,2.786+v*.087,_,.127,.078,y-.08,v===0?ls:5792612);s.b(9.951,2.724,_,.22,.052,y-.05,Eo),s.b(10.21,2.742,_,.063,.042,y-.23,f,le);for(let v of[-1,1])s.b(9.874,2.795,_+v*y*.36,.08,.105,.18,Gt);h(9.816,2.952,_,d==="stairs"?1.67:1.87,.334,d),s.b(10.058,.156,_,.21,.023,y-.05,ls),s.b(10.039,.17,_,.048,.012,y-.22,d==="stairs"?wo:$n)}s.b(14.23,.145,11,8.53,.014,3.8,6451052,de);for(let p of[-1,1])s.b(14.21,.159,11+p*1.46,8.4,.014,.058,8369063),s.b(14.25,3.25,11+p*1.86,8.37,.21,.104,$n);for(let p of[11.93,16.58])o(p,3.225,11,1.48,mi);for(let[p,x]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])s.b(p,1.77,9.105,x,3.2,.071,5598567,de),s.b(p,1.18,9.155,x,.166,.041,$n),s.b(p,.279,9.16,x,.22,.061,Gt);s.b(13.48,1.996,9.18,1.13,1.13,.083,Jc),s.b(13.48,1.996,9.232,.82,.247,.044,mi,le),s.b(13.48,1.996,9.234,.247,.82,.044,mi,le),s.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,de);for(let p of[.27,1.22,2.91])s.b(14.25,p,12.815,8.45,.13,.098,p===.27?Gt:$n);s.b(14.02,2,12.79,2.88,.63,.076,Gt),s.label(14.02,2,12.74,2.71,.49,t.pharm,Math.PI),a(),s.b(14.14,.148,6.73,8.17,.015,4.69,Ld,Mr);for(let p of[5.48,8.41])s.b(14,.159,p,7.95,.014,.096,$n);for(let p of[11.36,15.53])o(p,3.288,6.75,2.02,14352368);s.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,de),s.b(14.25,2.829,4.65,8.42,.45,.077,$n),s.label(13.64,2.825,4.698,1.58,.415,t.firstAid),s.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,de),h(17.819,2.86,6.71,2.12,.476,"prescriptions");let l=[4621452,14846281,13392194,8882346,4228957,6397117];function u(p,x,d,f,_,y){let v=f/_,b=.31,T=l[0];for(let S=0;S<_;S++){if(S%3===0&&(b=.182+r()*.14,T=l[Math.floor(r()*l.length)]),r()<.22)continue;let R=p+(S-(_-1)/2)*v,w=r()>.21?So:T;S%9===3?(s.c(R,x+b*.4,d,.134,b*.8,.134,10908231),s.c(R,x+b*.85,d,.132,b*.161,.132,Hh),s.c(R,x+b*.425,d,.137,b*.345,.137,Ld)):(s.b(R,x+b/2,d,v*.89,b,.183,w,de),s.b(R,x+b*.57,d+y*.094,v*.877,b*.28,.012,w===So?T:So))}}for(let p of Vs){let{kind:x,x:d,z:f,w:_,d:y,h:v}=p;if(x==="rxShelves"||x==="rxIsland"){let b=x==="rxShelves",T=b?5:3;s.b(d,Ut+.117,f,_,.233,y,Gt),s.b(d,Ut+v*.5,b?f-.237:f,_,v,.091,$n);for(let S of[-1,1])s.b(d+S*(_/2-.032),Ut+v/2,f,.066,v,y,5862512);for(let S=0;S<T;S++){let R=Ut+.248+S*(b?.403:.341);s.b(d,R,f,_,.047,y,13488584);for(let w of b?[1]:[-1,1])s.b(d,R,f+w*y*.5,_,.055,.022,3626582),u(d,R+.028,f+w*(y/2-.144),_-.103,b?30:10,w)}if(s.b(d,Ut+v,f,_+.01,.076,y+.012,$n),b){s.b(d,Ut+v-.058,f+.256,_,.021,.044,mi,le);for(let S=-1;S<=1;S++)s.b(d+S*_/4,Ut+v/2,f,.042,v,y,6720647)}else c(d-_*.5-.024,.846,f,.489)}else if(x==="rxDrawers"){s.b(d,Ut+v/2,f,_-.06,v,y,Gt);for(let b=0;b<6;b++)for(let T=0;T<6;T++){let S=.454+b*.371,R=f+(T-2.5)*.639;s.b(d-.22,S,R,.061,.345,.607,T===3&&b===2?5399907:10596775),s.b(d-.27,S+.076,R,.054,.048,.224,Gt)}}else{s.b(d,Ut+(v-.06)*.5,f,_-.075,v-.06,y-.07,Jc,de);for(let T of[-1,0,1])s.b(d-_*.5+.021,.673,f+T*.77,.04,.773,.714,$n);s.b(d,Ut+v-.04,f,_,.08,y,14801341,de),s.b(d-_*.5,Ut+v-.104,f,.03,.035,y-.09,mi,le),c(d-_*.5-.022,.659,f,.51),s.b(d,1.228,f-.54,.429,.103,.632,Eo),s.c(d,1.424,f-.54,.083,.36,.083,Gt),s.b(d,1.577,f-.54,.089,.456,.678,Eo,0,0,0,-.15),s.b(d-.053,1.577,f-.54,.02,.399,.591,2117714,le,0,0,-.15);for(let T=0;T<4;T++)s.b(d-.099,1.692-T*.066,f-.54,.023,.018,.469-T*.047,10213833,le);let b=$h;s.b(b.x,Ut+b.y-.018,b.z,.498,.032,.63,Gt);for(let T of[-1,1])s.b(b.x+T*.24,Ut+b.y+.021,b.z,.027,.062,.64,wo),s.b(b.x,Ut+b.y+.021,b.z+T*.305,.485,.062,.027,wo)}}for(let p=0;p<10;p++)s.b(14.79+r()*.7,.17+p*.001,7.02+r()*1.56,.12,.003,.198,So,de,0,r()*3);a();let g=H.end-H.start;s.b(14.12,.149,Wt,8.26,.02,H.south-H.north,6648429,de),s.b(14.17,2.097,H.south+.025,8.3,4.18,.096,9016976,de),s.b(18.292,5.615,Wt,.224,2.828,H.south-H.north,10266017,de),s.b((H.end+10.38)/2,je+.468,(H.rail+H.north)/2,H.end-10.38,.987,H.north-H.rail,4419427,de),s.b((H.end+10.38)/2,je+.995,(H.rail+H.north)/2,H.end-10.38,.105,.302,Gt),s.b((H.end+10.38)/2,je+1.05,(H.rail+H.north)/2,H.end-10.38,.032,.25,wo),s.b((H.end+10.38)/2,2.188,H.north+.023,H.end-10.38,4.08,.047,7438971,de);for(let[p,x]of No.entries()){let d=x.h+Ut,f=x.x-x.w*.5;s.b(x.x,Ut+x.h*.5,x.z,x.w,x.h,x.d,8094076,de),s.b(x.x,d-.027,x.z,x.w+.018,.054,x.d,3489604,de),s.b(f+.019,d+.004,x.z,.046,.014,x.d-.18,14726260),s.b(f-.006,d-.026,x.z,.018,.049,x.d-.18,12554330),s.b(f-.005,d-.151,x.z,.014,.042,x.d-.18,3621953);for(let _ of[-1,1]){let y=Wt+_*(x.d*.5-.087);s.b(x.x,d+.058,y,x.w+.006,.214,.116,Jc),p%4===1&&(s.b(f-.005,d-.104,y-_*.293,.036,.082,.252,Gt),s.b(f-.029,d-.104,y-_*.293,.022,.045,.185,To,le))}}for(let p of[-1,1]){let x=Wt+p*((H.south-H.north)/2-.185);for(let d of[H.start+.09,H.start+g*.33,H.start+g*.66,H.end-.064]){let f=Ut+Lr(d);s.c(d,f+.55,x,.051,.943,.051,ls),s.c(d,f+.156,x,.112,.076,.112,Gt)}s.line([H.start,Ut+1.041,x],[H.end,je+1.041,x],.081,13338433),s.line([H.start,Ut+.586,x],[H.end,je+.586,x],.035,ls)}s.b(18.14,je+.667,Wt,.091,1.316,H.south-H.north,$n),s.b(18.07,je+1.32,Wt,.061,.081,H.south-H.north,wo),h(18.079,je+1.976,Wt-.05,1.132,.96,"floorTwo"),o(16.58,6.716,15.28,1.72,To),o(12.33,6.72,15.28,1.24,To);for(let p of[-1,1]){let x=Wt+p*1.68;s.b(10.76,3.66,x,.46,.2,.2,Gt),s.b(10.76,3.623,x,.34,.08,.234,To,le)}for(let p of hl)s.b(p.x,je-.26,p.z,p.w,.48,p.d,7831160,de),s.b(p.x,je-.009,p.z,p.w,.026,p.d,9742755,Mr);s.b(14.25,je+2.767,10.985,8.46,.096,12.03,11186855,de),s.b(14.25,je+1.39,4.73,8.46,2.8,1.46,7885381,Bt),s.b(14.25,je+1.39,17.64,8.46,2.8,.72,7885381,Bt),s.b(18.309,je+1.39,9.49,.258,2.8,8.06,11450025,de);for(let[p,x]of[[H.stockNorth,9.72],[12.28,H.south]])s.b(10.39,je+1.39,(p+x)/2,.159,2.8,x-p,8413528,Bt),s.b(10.489,je+1.39,(p+x)/2,.051,2.77,x-p,7902347,de);for(let p of[-1,1]){let x=11+p*1.288;s.b(10.278,je+1.365,x,.378,2.78,.124,Gt),s.b(10.074,je+1.365,x,.036,2.72,.043,mi,le),s.b(10.432,je+1.365,x,.131,2.72,.043,mi,le)}for(let p of[8.2,13.8,16.6]){s.b(10.525,je+1.407,p,.038,1.766,1.432,Eo);for(let x=0;x<9;x++)s.b(10.56,je+.687+x*.174,p,.064,.131,1.324,ls,0,0,0,.214)}h(10.097,je+2.569,11,2.49,.356,"stockroom"),h(10.494,je+2.569,11,1.044,.369,"exit",kx),s.b(18.127,je+.662,9.44,.113,1.303,8.06,$n),s.b(18.042,je+1.313,9.47,.064,.083,8.022,Hh),h(18.041,je+1.991,10.93,2.822,.557,"pharm"),c(17.972,je+.864,10.93,.652);let m=H.stockNorth+.38;s.b(14.32,je+1.17,m,7.59,2.34,.69,Jc);for(let p=0;p<6;p++){let x=11.206+1.25*p;for(let d=0;d<4;d++){let f=je+.334+d*.563,_=[7956042,9599326,10656643,5334366][Math.floor(r()*4)];s.b(x,f,m+.144,1.165,.481,.463,_,de),s.b(x+.119,f,m+.383,.126,.485,.012,13219205),s.b(x-.267,f+.048,m+.386,.282,.149,.015,So),s.b(x-.267,f+.076,m+.4,.212,.025,.017,Gt),s.b(x,f-.26,m+.275,1.239,.041,.233,ls)}s.b(x-.615,je+1.22,m+.37,.062,2.43,.073,Gt)}s.label(12.14,je+2.482,m+.41,1.036,.328,t.supply);for(let p of[12.29,16.16])o(p,je+2.554,8.21,2.12,14479335),o(p,je+2.554,11.763,2.12,mi);a()}var Kt=Math.PI,$t=3158326,Vn=1251358,Di=11320256,tn=13145933,zs=16760177,Ao=9175027,Bs=6305578,Ui=14010280,Co=9976622,Kc=11197183;function Nd(i,e,t,n){let r=jt(122),s=new it,a=()=>{i.add(s.mesh(e)),s=new it};function o(h,c,l,u,g=1.6){s.b(h,c+.071,l,g+.22,.1,.37,$t);for(let m of[-.086,.086])s.b(h,c,l+m,g,.057,.054,u,le);n(h,c-.055,l,2.3,u,.42)}for(let{x:h,z:c,w:l,d:u,h:g,finish:m}of fs){let p=m==="concrete"||m==="shop";s.b(h,g/2,c,l,g,u,p?6315613:m==="rear"?7557440:7426122,p?de:Bt)}for(let h of[-1,1]){if(s.b(18.93*h,.052,-4.5,17.23,.173,53,6315611,de),h<0)s.b(14.25*h,3.62,(Pe.bay-31)/2,8.5,.36,Pe.bay+31,4736837,de);else for(let[c,l]of[[-31,H.north],[H.south,22]])s.b(14.25,3.62,(c+l)/2,8.5,.36,l-c,4736837,de);s.b(18.49*h,8.9,-4.5,.18,10,53,6769475,Bt);for(let c of[-16,-9,-2,5,12,17])for(let l of[5.9,9.2,12.5])s.b(18.61*h,l,c,.13,1.82,1.32,Vn),s.b(18.69*h,l,c,.05,1.61,1.14,r()<.13?12227427:2502713,en),s.b(18.76*h,l-.96,c,.52,.12,1.63,$t),s.b(18.74*h,l,c,.055,.056,1.21,$t);a()}for(let{id:h,side:c,z:l,size:u}of Ni){let g=h==="garage",m=h==="diner",p=h==="hotel",x=m?Ao:h==="pharm"?10483116:g?Kc:zs,d=p||h==="rialto";for(let f of g?[10]:[10,18.5]){s.b(c*f,3.31,l,.42,.62,u+.28,d?Bs:$t),s.b(c*f,2.984,l,.43,.042,u+.12,x,le);for(let _ of[-1,1]){let y=l+_*(u/2+.056);s.b(f*c,1.58,y,.44,2.94,.16,d?tn:Di),s.b(f*c,1.64,y-_*.062,.46,2.78,.028,x,le)}f===18.5?(s.label(c*(f+.224),3.31,l,2.67,.49,t[h==="pharm"?"pharm":p?"laurel":m?"diner":h==="auto"?"shop":"theater"],c*Kt/2),s.label(c*(f-.224),3.31,l,2.08,.4,t[c>0?"yard":"alley"],-c*Kt/2)):s.label(c*10.23,3.29,l,1.21,.42,t.st,c*Kt/2),n(f*c,2.9,l,3,x,.35)}if(h==="pharm"){Ud(i,e,t,n);continue}if(!(g||p||m)){if(h==="auto"){Pd(i,e,t,n);continue}for(let f of[-1,1]){let _=l+f*(u/2-.034);for(let y of[.4,1.26,2.92])s.b(c*14.25,y,_,8.19,.095,.09,tn);for(let y of[11.2,13.3,15.32,17.31]){s.b(c*y,1.65,_,.13,3.19,.14,tn),s.b(c*y,1.86,_-f*.081,.66,1.81,.11,8006952);for(let v of[1.12,2.61])s.b(c*y,v,_-f*.141,.67,.04,.036,tn);for(let v of[-1,1])s.b(c*y+v*.105,1.87,_-f*.149,.07,.96,.026,zs,le,0,0,v*.24)}for(let y of[11.97,14.25,16.53])s.b(c*y,3.26,_-f*.29,.12,.18,.15,$t),s.b(c*y,3.1,_-f*.29,.095,.16,.1,x,le)}s.b(-14.25,.148,l,8.46,.013,2.51,7481377,Ie);for(let f of[-1,1])s.b(-14.25,.158,l+f*1.12,8.46,.013,.052,tn);for(let f=0;f<14;f++)for(let _ of[-1,1])s.s(-10.51-f*.57,3.18,l+_*1.14,.1,.1,.1,16768674,le);for(let f of[12,16.5])o(c*f,3.23,l+.87,x,1.22);a()}}s.b(-14.25,.144,2,8.47,.012,13.8,13420728,Mr),s.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let h of[-4.706,8.7]){s.b(-14.25,1.68,h,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])s.b(-14.25,c,h,7.99,.06,.095,c>2?Ao:Di,c>2?le:0)}for(let h of[-10.39,-18.1])for(let c of[-2.24,6.19]){s.b(h,1.28,c,.082,2.28,4.78,3564646);let l=h<-14?.05:-.05;for(let u of[.36,1.32,2.39])s.b(h+l,u,c,.06,.046,4.78,Di);for(let u=-2;u<=2;u++)s.b(h+l,1.87,c+u*.922,.054,.85,.85,1056547,en),s.b(h+l,3.01,c+u*.94,.068,.048,.87,Ao,le)}for(let{kind:h,x:c,z:l,w:u,d:g}of Fi)if(h==="booth"){for(let m of[-1,1]){s.b(c,.42,l+m*1.17,u,.51,.81,$t),s.b(c,.705,l+m*1.17,u,.16,.82,Co),s.b(c,1.03,l+m*1.467,u,.73,.22,Co,0,.085*m),s.b(c,1.4,l+m*1.492,u+.01,.047,.21,Ui);for(let p=-3;p<=3;p++)s.b(c+p*.27,1.05,l+m*1.354,.021,.59,.023,7545887,0,.085*m)}s.c(c,.51,l,.135,.72,.135,Di),s.b(c,.893,l,u*.85,.089,.97,Di),s.b(c,.95,l,u*.84,.027,.95,Ui),s.c(c-.38,1.034,l,.143,.16,.143,Ui),s.c(c-.38,1.119,l,.117,.009,.117,Bs),s.c(c+.26,1.11,l-.245,.089,.29,.089,Co),s.c(c,2.96,l,.034,.91,.034,$t),s.s(c,2.555,l,.61,.33,.61,Co),s.c(c,2.49,l,.53,.1,.53,16770739,le),n(c,2.41,l,1.54,zs,.53)}else if(h==="counter"){s.b(c,.714,l,u-.105,1.14,g-.12,2389624);for(let m of[.276,.38,1.01,1.105])s.b(c,m,l,u-.05,.038,g-.08,Di);s.b(c,1.25,l,u,.132,g,Ui);for(let m of[-1,1])s.b(c+.17,1.49,l+m*1.27,.33,.36,.34,Di);s.b(c+.14,1.58,l,.49,.49,.57,Vn),s.b(c+.39,1.68,l,.02,.123,.45,Ao,le)}else if(h==="shelf"){s.b(c,1.33,l,u,2.36,g,$t);for(let m of[.6,1.2,1.8,2.4])s.b(c,m,l+.32,u,.067,.22,Di);for(let m=0;m<25;m++){let p=.16+r()*.29;s.c(c-3.14+m*.258,1.23+p*.5,l+.31,.121,p,.121,[Co,Ui,4358777,tn][m%4])}s.label(c,2.13,l+.332,2.8,.49,t.coffee)}for(let h of[-15.93,-12.58])o(h,3.21,2,Ao,2.62);a(),s.b(14.25,.144,-3,8.47,.012,13.75,11707022,Mr),s.b(14.25,.159,-3,8.47,.015,2.84,8661540,Ie);for(let h of[-1,1]){for(let c of[1.17,1.26])s.b(14.25,.171,-3+h*c,8.46,.012,.047,tn);for(let c=0;c<12;c++)s.b(10.43+c*.69,.173,-3+h*.91,.174,.014,.174,tn,0,0,Kt/4)}for(let h of[10.391,18.106])for(let c of[-7.32,1.32]){s.b(h,1.782,c,.082,3.28,4.86,Bs);let l=h<14?.055:-.055;for(let u of[.32,1.19,3.21])s.b(h+l,u,c,.08,.065,4.86,tn);for(let u=-2;u<=2;u++)s.b(h+l,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&s.b(h+l*2.33,2.19,c+u*.92,.11,.59,.15,zs,le)}for(let{kind:h,x:c,z:l,w:u,d:g}of Fi)if(h==="column"){s.b(c,1.75,l,.63,3.28,.63,7760474,de);for(let m of[.36,3.16])s.b(c,m,l,u,.41,g,Bs);for(let m of[.58,.69,2.95,2.83])s.b(c,m,l,.739,.052,.739,tn);for(let m of[-1,1])s.b(c+m*.316,1.762,l,.035,1.85,.056,zs,le)}else if(h==="desk"){s.b(c,.705,l,u-.15,1.16,g-.096,Bs);for(let m=-2;m<=2;m++)s.b(c+m*.88,.748,l,.747,.72,g-.069,8671287);for(let m of[.255,1.16])s.b(c,m,l,u-.13,.052,g-.028,tn);s.b(c,1.308,l,u,.152,g,11574136,de),s.s(c-.826,1.43,l-.329,.212,.16,.212,tn),s.b(c+.79,1.63,l,.724,.46,.1,Vn,0,-.15),s.b(c+.79,1.45,l,.12,.2,.14,Vn);for(let m=0;m<5;m++)s.b(c+r()-.62,1.397+m*.007,l+.153,.34,.007,.25,Ui,0,r()*.47)}else if(h==="mail"){s.b(c,1.54,l,u,2.77,g,Bs),s.label(c,2.6,l-.288,3.23,.48,t.reception,Kt);for(let m=-6;m<=6;m++)for(let p=0;p<4;p++)s.b(c+m*.39,1.139+p*.31,l-.28,.354,.27,.039,2170652),r()>.47&&s.b(c+m*.39,1.09+p*.31,l-.301,.22,.105,.05,Ui,0,0,r()*.2),s.b(c+m*.39,1.265+p*.31,l-.305,.103,.042,.023,tn)}else if(h==="sofa"){s.b(c,.46,l,u,.55,g,2242608),s.b(c,.948,l-.39,u,.74,.32,3165252);for(let m of[-1,1])s.b(c+m*1.63,.76,l,.27,.51,g,3426617);for(let m=-1;m<=1;m++)s.b(c+m,.72,l+.16,.97,.19,.76,4415829);s.c(c,2.397,-9.706,1.225,.13,1.225,tn,0,Kt/2),s.c(c,2.397,-9.63,1.064,.033,1.064,Ui,0,Kt/2);for(let m=0;m<12;m++)s.b(c+.46*Math.sin(m*Kt/6),2.397+.46*Math.cos(m*Kt/6),-9.603,.036,.09,.02,Vn,0,0,-m*Kt/6);s.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,Vn),s.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,Vn)}else h==="table"&&(s.b(c,.443,l,u-.42,.57,g-.43,Bs),s.b(c,.739,l,u,.132,g,8741195),s.b(c,.826,l,.44,.064,.31,Ui,0,.3));for(let h of[-6.65,-2.96,.73]){s.c(14.24,3.227,h,.075,.39,.075,tn);for(let[c,l]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])s.c(14.24,c,h,l,.129,l,16768938,le),s.c(14.24,c-.063,h,l+.04,.039,l+.04,tn);n(14.24,2.653,h,3.19,zs,.64)}a(),s.b(22.99,3.645,-17,9.13,.52,14,6449003,de),s.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,de),s.b(22.99,4.759,-10.126,9.23,.078,.29,tn),s.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),s.label(21.16,1.85,-23.843,2.13,1.15,t.p1);for(let h of[12.26,15.75,19.49,23.17,26.71])s.b(h,.15,-21.22,.072,.018,5.51,12691295),h<23&&s.b(h,.151,-12.36,.072,.017,4.52,12691295);for(let h of[12.5,17.7,24.55]){s.b(h,3.234,-17,.63,.34,13.89,7632505,de);for(let c of[-21.25,-16.88,-12.65])o(h,2.93,c,Kc,2.7)}for(let h of[-20.31,-19.82,-14.54])s.b(18.86,3.011,h,16.52,.127,.14,7946548);for(let{kind:h,x:c,z:l,w:u,d:g,h:m}of Fi)if(h==="pillar"){s.b(c,1.82,l,u,3.62,g,8618108,de),s.b(c,.91,l,u+.044,1.53,g+.044,3158582);for(let p=0;p<4;p++)s.b(c,.42+p*.321,l,u+.058,.128,g+.058,13867828);s.b(c,1.776,l,u+.011,.158,g+.011,3306134);for(let p of[-1,1])s.label(c,2.27,l+p*.482,.718,.42,t.p1,p>0?0:Kt)}else if(h==="island"){s.b(c,.355,l,u,.44,g,7698297,de);for(let p of[-1,1]){s.b(c,1.55,l+p*1.43,2.54,1.95,2.11,3757650);for(let x of[-1,1]){for(let d=-4;d<=4;d++)s.b(c+x*1.29,1.49,l+p*1.43+d*.189,.213,1.36,.052,5862250);s.c(c+x*.72,2.81,l+p*1.43,.19,.58,.19,Vn);for(let d=0;d<4;d++)s.c(c+x*.72,2.62+d*.121,l+p*1.43,.332,.054,.332,7440262);s.c(c+x*1.67,1.76,l+p*3.29,.12,3.26,.12,Di),s.c(c+x*1.67,3.412,l+p*3.29,.117,.153,.117,16734234,le)}for(let x of[.63,1.19,2.78])s.b(c+1.65*p,x,l,.058,.056,g-.23,$t),s.b(c,x,l+3.3*p,u-.11,.056,.058,$t);for(let x=0;x<29;x++)s.b(c+1.65*p,1.68,l-3.212+x*.23,.034,2.22,.034,$t);for(let x=0;x<15;x++)s.b(c-1.61+x*.23,1.68,l+3.3*p,.036,2.22,.036,$t);s.label(c,1.751,l+3.35*p,1.43,.764,t.live,p>0?0:Kt),s.label(c+p*1.716,1.637,l,1.58,.43,t.danger,p*Kt/2),n(c,3.164,l+p*1.38,3.82,4635391,.54)}}else if(h==="crate"){s.b(c,m/2+.134,l,u,m,g,7163959,de);for(let p of[-1,1])s.b(c,.923,l+p*(g/2-.096),u+.031,m,.119,11239767),s.b(c+p*(u/2-.096),.923,l,.137,m,g+.03,10449228),s.b(c,.921+.669*p,l,u+.041,.113,g+.067,9660747),s.line([c+p*(u/2+.03),.25,l-g/2+.1],[c+p*(u/2+.03),1.563,l+g/2-.1],.113,9597526,0,!0),s.label(c,1.027,l+p*(g/2+.022),u*.47,.32,t.electric,p>0?0:Kt)}a();for(let h of[-1,1]){s.frame(h*27.5,0,0,-h*Kt/2,()=>{s.b(0,7.306,-.43,61,14.8,.86,5589061,Bt);for(let c of[.59,3.83,4.14,10.31,14.61])s.b(0,c,.048,59,.151,.222,$t);for(let c=-5;c<=5;c++){let l=c*4.03;if(c%2===0){s.b(l,1.719,.04,3.53,3.23,.103,Vn),s.b(l,1.698,.105,3.2,2.97,.04,4277575);for(let u=0;u<15;u++)s.b(l,.29+u*.193,.136,3.21,.042,.032,6711653);s.b(l,3.43,.27,3.83,.119,.73,$t)}else{for(let u of[-1,1])s.c(l+u*.91,7.26,.116,.108,14.5,.108,$t);s.b(l,1.61,.127,1.39,1.657,.21,4412753),s.label(l,1.72,.24,.857,.441,t.live)}for(let u of[5.46,8.47,11.97]){s.b(l,u,.045,2.49,1.687,.203,Vn),s.b(l,u,.155,2.35,1.48,.062,r()<.095?10848355:1713713,en);for(let g of[-.58,.009,.58])s.b(l+g,u,.199,.077,1.52,.072,$t);s.b(l,u,.201,2.39,.073,.077,$t),s.b(l,u-.841,.156,2.59,.104,.41,7432544,de)}}for(let c of[-14,-7,1,9,15])s.b(c,3.846,.691,.217,.15,1.49,Vn),s.b(c,3.756,1.369,.737,.23,.479,$t),s.b(c,3.616,1.369,.635,.087,.387,h*c>0?zs:Kc,le),n(26.129*h,3.49,h*c,3.81,h*c>0?16753998:Kc,.69)});for(let c of h===1?[-6,6,14]:[-14,-5,7,13])for(let l of[0,.23])for(let u=0;u<9;u++){let g=m=>[h*(18.43+m*1.02),6.73+l-Math.sin(m*Kt/9)*1.36,c+m*.246+l];s.line(g(u),g(u+1),.036,Vn,0,!0)}for(let c=0;c<68;c++){let l=h*(18.8+r()*8.32),u=r()*35-17.42;s.b(l,.159,u,.124+r()*.19,.016,.119+r()*.19,r()<.28?11707791:3881269,de,0,r()*Kt)}for(let c of[-1,1]){let l=h===1?c===1?18:-24:c*19;s.label(h*22.81,2.52,l-c*.024,4.3,.79,t[h===1?"yard":"alley"],c===1?Kt:0)}a()}}var bn=Math.PI,vt=1448219,pt=4276549,jn=9537657;var Fd=15244081,Gh=16774082;function Od(i=!1){let e=i?1024:2048,t=fi(e,e),n=jt(753);i&&t.scale(.5,.5);let r={};function s(o,h,c,l,u,g,m,p,x=!0,d=!1){if(r[o]=[(h+2)/2048,1-(c+u-2)/2048,(l-4)/2048,(u-4)/2048],t.save(),t.translate(h,c),t.fillStyle=p,t.fillRect(0,0,l,u),t.beginPath(),t.rect(0,0,l,u),t.clip(),t.strokeStyle=m,t.shadowColor=m,t.shadowBlur=x?i?8:16:0,t.lineWidth=4,t.strokeRect(10,10,l-20,u-20),t.textAlign="center",t.textBaseline="middle",t.fillStyle=m,d)for(let f=0;f<g.length;f++){t.font="bold 177px sans-serif",t.fillStyle=f===2?"#ffa359":m,t.shadowColor="#ff2800",t.shadowBlur=i?16:32;for(let _=0;_<3;_++)t.fillText(g[f],l/2,(f+.53)*u/g.length,l*.76)}else t.font=(o==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",t.fillText(g,l/2,u*.542,l*.92),x&&t.fillText(g,l/2,u*.542,l*.92);t.shadowBlur=0,t.fillStyle="rgba(10,5,10,.36)";for(let f=0;f<l*u/220;f++)t.fillRect(n()*l,n()*u,n()*6,1+n()*4);t.restore()}s("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),s("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),s("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),s("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),s("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),s("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),s("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),s("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),s("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),s("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),s("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),s("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),s("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),s("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),s("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),s("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),s("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),s("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),s("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),s("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),s("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),s("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),s("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),s("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),s("unit",748,1040,284,170,"04","#fbca51","#183035",!1),s("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),s("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),s("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),s("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),s("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),s("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),s("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),s("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),s("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let a=new On(t.canvas);return a.anisotropy=i?1:4,{map:a,uv:r}}async function zd(i,e,t,n){let r=jt(72),s=[],a=(p,x,d,f,_,y=.6)=>s.push({x:p,y:x,z:d,size:f,color:_,strength:y}),o=new it,h=()=>{i.add(o.mesh(e)),o=new it},c=new it;c.b(0,-.031,-4,27,.06,85,4540496,xd);let l=c.mesh(e);i.add(l);function u(p,x,d,f){let _=p;for(let y=1;y<=12;y++){let v=y/12,b=[p[0]+v*(x[0]-p[0]),p[1]+v*(x[1]-p[1])-d*v*(1-v)*4,p[2]+v*(x[2]-p[2])];o.line(_,b,f,1381660,0,!0),_=b}}for(let p of[-1,1]){for(let x=-19;x<15;x++)if(o.b(8.46*p,.014,x*2,3.87,.253,1.979,7827818,de),o.b(6.51*p,.036,x*2,.24,.27,1.988,9736330,de),x%4===0){o.b(6.15*p,.006,x*2,.43,.02,.79,vt);for(let d=-4;d<=4;d++)o.b(6.15*p,.022,x*2+d*.08,.42,.016,.034,jn)}for(let x=0;x<270;x++){let d=(r()**.42*8.5+1)*p,f=r()*54-31,_=Math.abs(d)>6.41?.164:.018;if(x%4===0)o.b(d,_,f,.12+r()*.19,.008,.23,r()>.35?11249306:7297098,de,0,r()*6);else{let y=.026+r()**4*.19;o.r(d,_,f,y*1.8,y,y*1.25,r()>.4?6710886:3682092,de,0,r()*6,r())}}for(let x of[-28,-12,10,19])if(!Ni.some(d=>d.side===p&&Math.abs(x+.75-d.z)<d.size/2+1.5))for(let d=0;d<6;d++){let f=p*(8.45+r()),_=x+1.55*r(),y=.45+r()*.46;o.r(f,.13+y/2,_,.62,y,.68,2500911,0,.1,r()*4,.12),o.c(f,.19+y,_,.18,.14,.18,1776672)}}for(let[p,x]of[[1,7],[-3,-16],[3,-28]]){o.c(p,.002,x,.95,.022,.95,pt),o.ring(p,.012,x,.86,.86,.089,vt,0,bn/2);for(let d=-3;d<=3;d++)o.b(p+d*.086,.018,x,.03,.01,.54,vt)}h(),await n("Raising the storefronts",55);function g(p,x,d,f,_,y,v){let b=d*3.28+4.6,T=p==="hotel"?9732461:7170661,S=y?3.45:0,R=_&&p==="pharm";if(R){let z=Le+.15+2.8;o.b(0,(b+z)/2,-4.08,x,b-z,8.16,f,Bt)}else v?(o.b(0,(b+4.72)/2,-4.08,x,b-4.72,8.16,f,Bt),p==="shop"&&o.b(0,4.07,-.154,x,1.3,.27,f,Bt)):_?Ad(o,t,b,S,f):o.b(0,(b+S)/2,-4.08,x,b-S,8.16,f,Bt);o.b(0,y?3.59:2,.05,x,y?.84:4.01,.21,pt,de);for(let z of[3.97,4.25,b-.68,b-.24,b])_&&z===4.25||(o.b(0,z,.13,x+.05,.18,.53,T,de),o.b(0,z-.135,.22,x+.07,.07,.48,vt));let w=Math.max(2,Math.round(x/2.76)),E=x/w;for(let z=0;z<w;z++){let k=(z+.5)*E-x/2;if(!R&&(!y||Math.abs(k)-E/2>=y/2-.05)){o.b(k-E/2,2,.25,.34,4.08,.58,T,de),o.b(k,1.74,.175,E-.38,2.84,.094,1053981,en);for(let q=-1;q<=1;q++)o.b(k+q*(E-.45)/2,1.72,.239,.065,2.91,.08,jn);if(o.b(k,2.61,.245,E-.41,.1,.08,pt),p==="garage"||p==="shop"){o.b(k,1.73,.3,E-.31,2.93,.11,4407878);for(let q=0;q<14;q++)o.b(k,.41+q*.198,.37,E-.34,.047,.044,7630967)}else if(r()>.27)for(let q=0;q<3;q++)o.b(k,.73+.61*q,.31+q*.025,E-.1,.22,.072,q===0?7819834:5849908,de,0,0,(r()-.5)*.44)}for(let q=0;q<d;q++){if(_&&q===0&&Math.abs(k)<1.3)continue;let G=5.86+q*3.28,ee=r()<.09;o.b(k,G,.065,1.68,2.41,.17,vt),o.b(k,G,.173,1.39,2.12,.065,ee?11961688:1054500,ee?le:en);for(let Y of[-1,1])o.b(k+.79*Y,G,.174,.12,2.27,.19,T,de),o.b(k,G+Y*1.173,.21,1.88,.145,.42,T,de);if(o.b(k,G+.11,.23,1.51,.079,.102,pt),o.b(k,G,.23,.055,2.27,.08,pt),r()<.19&&q>0&&!_&&Math.abs(k)>3.3){o.b(k,G-.83,.47,1.02,.59,.69,8617589);for(let Y=-2;Y<=2;Y++)o.b(k,G-.83+Y*.084,.821,.89,.027,.015,pt)}}z%2===0&&o.b(k,b+.68,-1.5,1.9,1.26,1.5,pt)}let P=zi-qt,O=Le+.15;o.b(0,O-.051,P/2,x,.102,P,5263705,de);for(let z of[-6.89,-3.44,0,3.44,6.89])o.b(z,O+.012,P/2,.052,.029,P,jn);if(o.b(0,O+.008,P-.057,x,.023,.096,14791793),p==="hotel"||p==="theater"){o.b(0,3.56,1.49,x-.58,.88,2.75,5841956);for(let z of[3.08,3.23,3.95,4.08])o.b(0,z,1.59,x-.44,.058,2.74,16749384,le);o.label(0,3.605,2.88,x*.62,.64,t[p==="hotel"?"laurel":"theater"]);for(let z=0;z<30;z++)o.s((z-14.5)*(x-.64)/30,3.13,2.89,.08,.08,.08,Gh,le);if(p==="hotel"){for(let z of[7.7,12.79])o.b(0,z,1.25,.3,.17,2.42,pt);o.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let z of[-1,1])o.label(z*.247,10.45,2.27,1.38,6.39,t.hotel,z*bn/2),o.b(z*.23,10.45,3,.054,6.45,.054,16738116,le);o.b(0,10.45,3,.092,6.41,.052,16729381,le)}}else{for(let k=0;k<22;k++){let q=(k+.5-11)*x/22,G=k%3===0?10326660:p==="diner"?2114634:3291461;o.b(q,3.534,1.413,x/22,1.115,2.674,G),o.b(q,3.137,2.763,x/22,.316,.147,G)}if(o.b(0,3.67,2.768,x-.41,.793,.105,2106412),_&&p==="pharm")for(let k of[-1,1])o.b(k*5.58,3.66,2.839,.53,.15,.072,7929816,le),o.b(k*5.58,3.66,2.837,.15,.53,.068,7929816,le);if(o.label(0,3.656,2.836,Math.min(x-.6,p==="diner"?5.6:7.9),.706,t[p]),p==="diner"){for(let k of[3.21,4.09])o.b(0,k,2.837,x-.28,.049,.061,5373951,le);o.b(-4.95,7.96,1.53,.28,.95,2.8,vt);for(let k of[-1,1])o.label(-4.95+k*.15,7.96,1.53,2.75,.83,t.cafe,k*bn/2)}}o.c(x/2-.46,b/2,.32,.128,b,.128,vt);for(let z=0;z<5;z++)o.b(x/2-.46,z*3.19+.64,.32,.187,.12,.187,pt)}for(let p of[-1,1]){let x=p>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],d=[6637378,6448235,8411467,7628901,5457992];for(let f=0;f<5;f++){let _=-32+f*14+(p>0?1:6);o.frame(p*10.35,0,_,-p*bn/2,()=>g(x[f],14,[6,4,6,4,6][f],d[f],p===-1&&_===2||p===1&&_===11,Ni.find(y=>y.side===p&&y.z===_)?.size??0,p===-1&&_>=16)),h()}}Ed(i,e),a(-13.62,6.19,2,3.4,16759648,.56),a(13.62,6.19,11,3.4,7929803,.44),await n("Placing vehicles",64);for(let p of[-1,1]){for(let d=-3;d<=3;d++){let f=d*9,_=p*(39+r()*12),y=12+r()*27;o.b(f,y/2,_,9,y,9,4275776,Bt);for(let v=0;v<Math.floor(y/3.5);v++)for(let b=-1;b<=1;b++){let T=r()<.09;o.b(f+b*2.5,v*3.5+1.5,_-4.52*p,1.53,2.25,.12,T?13080418:vt,T?le:en)}o.b(f,y+.8,_,4,1.6,4,pt),o.c(f-2,y+2,_,.13,6,.13,vt)}let x=p<0?-31.2:22.2;o.frame(0,0,x,p<0?0:bn,()=>{let d=p>0?10.15:10.5;for(let f=-3;f<=3;f++){let _=Math.max(-d,f*3-1.5),y=Math.min(d,f*3+1.5);o.b((_+y)/2,.59,0,y-_-.02,1.18,.65,7762282,de),o.b((_+y)/2,1.15,0,y-_,.18,.76,12558425),o.c(f*3,1.69,0,.09,3.5,.09,vt);for(let v=0;v<12;v++)for(let b of[-1,1]){let T=f*3+b*(v*.25-1.5),S=Math.max(0,-d-T*b),R=Math.min(1.5,d-T*b);S<R&&o.line([T+b*S,1.23+S*2.05/1.5,0],[T+b*R,1.23+R*2.05/1.5,0],.018,pt,0,!0)}}o.b(0,3.28,0,2*d,.054,.054,pt),o.label(0,1.92,.13,3.5,1.1,t.warning);for(let f of[-6,6])o.label(f,.68,.34,2.36,.5,t.danger),o.c(f,3.5,0,.2,.32,.2,16723474,le),a(f,3.5,x,1.9,16720905)})}h();for(let[p,[x,d]]of Vi.entries()){let f=Math.sign(x),_=x-f*1.02;o.c(x,3.5,d,.22,7,.22,5062711),o.c(x,.62,d,.38,1.3,.38,pt),o.b(x,6.78,d,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(o.c(x+y,6.94,d,.1,.33,.1,vt),p+2<Vi.length){let[v,b]=Vi[p+2];u([x+y,7,d],[v+y,7,b],.9+y*.22,.033)}p%2===0&&(u([x,6.5,d],[-x,6.65,d-7],1.28,.038),u([x,6.58,d],[-x,6.71,d-7],1.54,.018)),o.line([x,5.08,d],[_,5.96,d],.079,pt),o.b(_,5.97,d,.75,.17,.48,pt),o.b(_,5.846,d,.63,.084,.39,p===0||p===5?13627647:Gh,le),a(_,5.74,d,4.8,p===0||p===5?9293567:16757583,.74),a(_,5.79,d,1.6,16769442,.99),p%2&&(o.b(x,3.3,d,1.55,.42,.12,pt),o.label(x,3.3,d+.063,1.48,.39,t.st),o.b(x,2.26,d,.78,.78,.13,vt),o.label(x,2.26,d+.067,.75,.75,t.stop)),o.b(x,1.3,d,.25,.31,.25,Fd)}for(let p of[5.6,7.9,10.2])a(7.6,p,-2.56,5,16722702,.4);a(8,3.1,-3,8,16734742,.41),a(-8.7,3.32,2,7,1697528,.44),h();function m(p){o.b(0,.5,0,2.36-.25,.32,5.5,vt),o.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,p),o.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,p,0,.064),o.b(0,1.33+.41,.06,2.36-.15,.91,1.84,p),o.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,en,-.34),o.b(0,1.33+.46,1.11,.04,.782,.058,vt,0,-.34),o.b(0,1.33+.895,.087,2.36+.025,.136,1.95,p),o.b(0,1.33+.865,1.098,2.36-.12,.063,.224,vt,0,.12);for(let y of[-1,1])o.b(y*1.14,1.071,.02,.068,.094,2.78,jn),o.b(y*1.191,1.798,-1.25,.041,1.45,.035,pt),o.b(y*1.195,2.41,-1.86,.048,.039,1.629,jn),o.b(y*1.198,1.28,-1.86,.054,.094,1.627,pt),o.b(y*.987,1.363,1.385,.079,.061,.42,pt);o.b(0,1.33+.44,-.9,2.36-.39,.684,.07,vt,en,.19);for(let y of[-1,1]){o.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,p,0,!0),o.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,en),o.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,p),o.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,jn),o.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,vt),o.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,pt),o.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,vt),o.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,le),o.b(y*.26,1.33+.16,1.184,.63,.035,.045,vt,0,0,0,.22),o.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Gh,le,bn/2),o.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,jn),o.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,le);for(let v of[-1,1]){let b=v*1.8399999999999999,T=(2.36/2-.104)*y,S=.494;o.b(T,S*1.8,b,.51,.24,S*2.37,p),o.c(T,S,b,S*2,.39,S*2,1053721,0,0,0,bn/2),o.c(T+.201*y,S,b,S*1.21,.026,S*1.21,pt,0,0,0,bn/2),o.ring(T+.22*y,S,b,S*1.22,S*1.22,.44,jn,0,0,bn/2);for(let R=0;R<6;R++)o.b(T+.24*y,S+Math.cos(R*bn/3)*S*.34,b+Math.sin(R*bn/3)*S*.34,.035,.054,.054,vt)}}{o.b(0,1.68,-1.85,2.36,1.84,1.76,p),o.b(0,2.58,-1.85,2.36+.04,.09,1.89,jn);for(let y of[-1,1])o.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,t.electric,y*bn/2),o.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,jn);o.b(0,2.398,.12,1.42,.152,.28,vt);for(let y=-2;y<=2;y++)o.b(y*.28,2.412,.23,.24,.12,.1,13458199)}o.b(0,1.33-.237,2.75+.04,1.23,.456,.12,vt);for(let y=-2;y<=2;y++)o.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,jn);o.b(0,.47,2.75+.075,2.36+.072,.163,.23,pt),o.b(0,.48,-2.75-.06,2.36+.045,.14,.18,pt),o.label(0,.47,2.75+.196,.45,.174,t.plate),o.label(0,.68,-2.75-.08,.45,.174,t.plate,bn);{for(let y of[-.59,.59])o.b(y,.89,2.75+.25,.067,.86,.109,pt);o.b(0,1.28,2.75+.249,1.24,.067,.073,pt),o.b(0,.66,2.75+.249,1.24,.067,.073,pt)}}for(let{x:p,z:x,w:d,kind:f}of ki){if(f==="divider"){o.b(p,.28,x,d,.56,.66,9209726,de),o.b(p,.66,x,d,.399,.38,8552310,de);for(let _ of[-1,1]){o.b(p,.687,x+_*.197,d,.26,.04,vt);for(let y=0;y<Math.floor(d/.38);y++)o.b(p-d/2+.21+y*.38,.687,x+_*.226,.169,.287,.021,Fd,0,0,0,.49)}}else if(f==="bin"){o.b(p,.72,x,1.61,1.38,3.24,2510923),o.b(p,1.46,x,1.71,.16,3.37,vt);for(let _=-3;_<=3;_++)o.b(p,.76,x+_*.46,1.69,1.27,.057,4088920)}else{let _=f==="truck",y=f==="wreck",v=y?4471605:p>23?6255223:p>18?6567479:p>9?5398620:p>0?5466487:6960176;if(o.frame(p,Math.abs(p)>6.4?.14:0,x,_?0:y?-.056:bn+(Math.abs(p)<6?.065:.016),()=>{_?(m(p>0?14276797:5857362),p>0&&Cd(o,t)):Wc(o,v,y,t.plate)}),_&&p>0)for(let b of[-1,1])a(p+b*.89,2.43,x+.79,1.68,16754232,.67);if(_)for(let b of[-1,1])a(p+.88*b,1.11,x+3.01,3.3,16760675,.77),a(p+.88*b,1.11,x+3.03,1.4,16773044,.95)}h()}return await n("Opening the side streets",68),Nd(i,e,t,a),{glows:s,floor:l,syncRecord:Id(i,e,a),syncItems:Rd(i,e,t)}}function Bd(i,e,t,n=!1){let r=jt(451),s={value:0},a={value:1},o=[],h=[];function c(m,p,x,d,f,_,y,v){(m===2||m===4?h:o).push([p,x,d,f,_,(y>>16)/255,(y>>8&255)/255,(y&255)/255,v,m,r(),r()])}for(let{x:m,y:p,z:x,size:d,color:f,strength:_}of t)c(0,m,p,x,d,d,f,_),_>.72&&c(0,m,p,x,d*1.4,d*.097,f,_*.5);for(let{x:m,z:p,kind:x}of ki)if(x==="wreck"){for(let d=0;d<(n?48:85);d++){let f=.38+r()*1.42;c(1,m+r()*1.63-.815,1.02,p+1.61+(r()-.5)*1.29,f,f*(1.2+r()),16736263,.88)}for(let d=0;d<(n?18:32);d++)c(2,m+r()-.5,2.02,p+1.62,2+r()*2,3.5+r()*2,2762540,.43);for(let d=0;d<(n?44:88);d++)c(3,m+r()*2-1,1,p+1.65,.024,.11,16757290,.98);c(0,m,2,p+2.49,9,9,16731402,.65),c(0,m,1.55,p+2.49,4,4,16736267,.8)}for(let m=0;m<(n?16:28);m++)c(4,r()*18-9,.39+r()*1.7,r()*55-31,6+r()*8,1+r()*3,10005181,.19);for(let m of[h,o]){let p=new ho,x=new Kn(1,1);p.index=x.index,p.attributes=x.attributes;let d=new uo(new Float32Array(m.flat()),12,1);p.setAttribute("origin",new ns(d,3,0)),p.setAttribute("size",new ns(d,2,3)),p.setAttribute("tint",new ns(d,4,5)),p.setAttribute("param",new ns(d,3,9)),p.instanceCount=m.length;let f=new Pt({transparent:!0,depthWrite:!1,blending:m===o?Rs:Ti,uniforms:{t:s,noiseMap:{value:e}},vertexShader:`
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
      }`}),_=new Ft(p,f);_.frustumCulled=!1,_.renderOrder=m===o?4:3,i.add(_)}let l=[];for(let m=0;m<(n?1100:2600);m++){let p=r()*32-16,x=r()*17,d=r()*32-16;l.push(p,x,d,p,x,d)}let u=new Rt;u.setAttribute("position",new $e(l,3));let g=new Es(u,new Pt({transparent:!0,depthWrite:!1,uniforms:{t:s,amount:a},vertexShader:`uniform float t,amount;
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
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return g.frustumCulled=!1,g.renderOrder=7,i.add(g),{clock:s,rain:g,rainOn:a}}var $c=class{constructor(e,t,n){$(this,"renderer");$(this,"world",new Ts);$(this,"camera",new Nt(63,1,.045,150));$(this,"mirrorCam",new Nt);$(this,"target",new Nn(512,288,{depthBuffer:!0}));$(this,"material");$(this,"street");$(this,"fx");$(this,"quality",1);$(this,"w",1);$(this,"h",1);$(this,"compact");this.compact=n,this.quality=n?0:1,this.renderer=new Uc({canvas:e,context:t,antialias:!n,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Gn.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await ti("Painting street signs",26);let e=Od(this.compact);await ti("Creating road textures",37);let t=_d(this.compact?256:512);this.material=yd(e.map,t,this.target.texture),this.world.add(vd(t)),await ti("Building Mercer Street",47),this.street=await zd(this.world,this.material,e.uv,ti),await ti("Adding weather",71),this.fx=Bd(this.world,t,this.street.glows,this.compact),this.resize()}resize(){let e=this.w=Math.max(1,window.innerWidth),t=this.h=Math.max(1,window.innerHeight),n=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(e,t):[480,900,1260][this.quality]/t,2300/e);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(e*n),Math.round(t*n),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(e*n*.46)),Math.max(1,Math.round(t*n*.46)))}view(e,t,n,r,s,a,o){let h=this.camera;h.position.set(e,t,n),h.rotation.set(s,-r,a,"YXZ"),h.fov!==o&&(h.fov=o,h.updateProjectionMatrix())}draw(e,t){let{renderer:n,camera:r,mirrorCam:s,material:a}=this;this.fx.clock.value=a.uniforms.t.value=e,this.fx.rain.visible=t,a.uniforms.wet.value=+t,a.uniforms.reflectOn.value=+(this.quality>0),this.quality>0&&(s.copy(r),s.position.y=-r.position.y,s.rotation.x=-r.rotation.x,s.rotation.z=-r.rotation.z,this.street.floor.visible=!1,a.uniforms.mirror.value=null,this.fx.rain.visible=!1,n.setRenderTarget(this.target),n.clear(),n.render(this.world,s),this.street.floor.visible=!0,this.fx.rain.visible=t,a.uniforms.mirror.value=this.target.texture,n.setRenderTarget(null)),n.clear(),n.render(this.world,r)}};var jc=class{constructor(){$(this,"ctx");$(this,"master");$(this,"bed");$(this,"drops");$(this,"buffer");$(this,"muted",!1);$(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,this.master=e.createGain(),this.master.gain.value=0,this.master.connect(t).connect(e.destination),this.bed=e.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let n=this.buffer=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;for(let s of[49,49.26,73.42,98.12,146.83]){let a=e.createOscillator(),o=e.createGain();a.frequency.value=s,o.gain.value=s>90?.013:.036,a.connect(o).connect(this.bed),a.start()}for(let s of[310,2800]){let a=e.createBufferSource(),o=e.createBiquadFilter(),h=e.createGain();a.buffer=n,a.loop=!0,o.type="bandpass",o.frequency.value=s,o.Q.value=.43,h.gain.value=s>1e3?.048:.11,s>1e3&&(this.drops=h),a.connect(o).connect(h).connect(this.bed),a.start()}}catch{this.ctx=void 0}}levels(e,t,n=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let r=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,r,.03),this.bed.gain.setTargetAtTime(e?1:0,r,.13),this.drops.gain.setTargetAtTime(t?n?.011:.048:0,r,.17)}note(e,t,n,r,s="sine",a=0,o=0){let h=this.ctx;if(!h||!this.master||this.muted)return;let c=h.currentTime+a,l=h.createGain(),u=h.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,o)),l.connect(u).connect(this.master),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(r,c+.008),l.gain.exponentialRampToValueAtTime(1e-4,c+n),s==="noise"){let g=h.createBufferSource(),m=h.createBiquadFilter();g.buffer=this.buffer,m.type="bandpass",m.frequency.setValueAtTime(e,c),m.frequency.exponentialRampToValueAtTime(t,c+n),g.connect(m).connect(l),g.start(c,Math.random()),g.stop(c+n+.01)}else{let g=h.createOscillator();g.type=s,g.frequency.setValueAtTime(e,c),g.frequency.exponentialRampToValueAtTime(t,c+n),g.connect(l),g.start(c),g.stop(c+n+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(e,t){let n=t.p,r=e.x-n.x,s=e.z-n.z,a=Math.hypot(r,s),o=(r*Math.cos(n.yaw)+s*Math.sin(n.yaw))/(a+.01);switch(e.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,o),this.note(1500,185,.145,.59,"noise",0,o),this.note(454,122,.122,.25,"triangle",.014,o),e.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,o);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let h=0;h<3;h++)this.note(520*2**(h/3),530*2**(h/3),.26,.136,"sine",h*.075);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,o),this.note(360,114,.38,.2,"noise",.06,o);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(t.standing()?.host.kind==="car"||t.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,o),this.note(1720,1040,.1,.075,"triangle",.021),e.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,o);break;case"growl":{let h=.29/(1+a*.055);this.note(253,56,.85,h*2.6,"noise",0,o),this.note(91+Math.random()*46,44,.74,h*.41,"sawtooth",.02,o),this.note(288,59,.61,h*.67,"triangle",.07,o);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[h,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",h*.13);break}}};var In=i=>document.getElementById(i),Qc=class{constructor(e,t){$(this,"keys",new Set);$(this,"clicks",new Set);$(this,"touch",Ur);$(this,"stickX",0);$(this,"stickY",0);$(this,"jump",!1);$(this,"reload",!1);$(this,"single",!1);$(this,"melee",!1);$(this,"duck",!1);$(this,"aim",!1);$(this,"locked",!1);$(this,"firstMotion",!1);$(this,"hooks");$(this,"canvas");this.canvas=e,this.hooks=t,document.body.classList.toggle("touch",this.touch);let{active:n,pause:r,summon:s}=t;document.addEventListener("contextmenu",_=>{n()&&_.preventDefault()}),window.addEventListener("blur",()=>{n()&&r()}),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&r()}),document.addEventListener("pointerlockchange",()=>{let _=this.locked;this.locked=document.pointerLockElement===e,this.firstMotion=this.locked,this.locked&&!n()&&document.exitPointerLock(),_&&!this.locked&&n()&&r()}),window.addEventListener("keydown",_=>{!n()||_.ctrlKey||_.altKey||_.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(_.code)&&_.preventDefault(),this.keys.add(_.code),!_.repeat&&((_.code==="Escape"||_.code==="KeyP")&&r(),_.code==="KeyF"&&s(),_.code==="Space"&&(this.jump=!0),_.code==="KeyR"&&(this.reload=!0),_.code==="KeyX"&&(this.single=!0),(_.code==="KeyV"||_.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",_=>this.keys.delete(_.code)),document.addEventListener("mousemove",_=>{!n()||!this.locked||!_.movementX&&!_.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(_.movementX,_.movementY)>48)||this.look(_.movementX,_.movementY)});let a=new Map;function o(_,y){a.set(_.pointerId,{x:_.clientX,y:_.clientY,start:performance.now(),moved:0}),y.setPointerCapture(_.pointerId)}let h=_=>{if(!n()||this.locked)return;let y=a.get(_.pointerId);if(!y)return;let v=_.clientX-y.x,b=_.clientY-y.y;y.moved+=Math.hypot(v,b),y.x=_.clientX,y.y=_.clientY,this.look(v,b,_.pointerType!=="mouse")};e.addEventListener("pointerdown",_=>{n()&&(_.preventDefault(),_.pointerType==="mouse"&&(_.button===2&&this.clicks.add(2),_.button===1&&(this.melee=!0,this.clicks.add(1)),_.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||o(_,e))}),e.addEventListener("pointermove",h),e.addEventListener("pointerup",_=>{let y=a.get(_.pointerId);n()&&!this.locked&&_.button===0&&y&&y.moved<6&&performance.now()-y.start<500&&(this.single=!0)}),document.addEventListener("mousedown",_=>{this.locked&&n()&&(this.clicks.add(_.button),_.button===0&&(this.single=!0),_.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",_=>this.clicks.delete(_.button));let c=In("stick"),l=c.querySelector("i"),u=-1,g=-1,m=-1,p=_=>{if(_.pointerId!==u||!n())return;let y=c.getBoundingClientRect(),v=y.width*.38,b=(_.clientX-y.x-y.width*.5)/v,T=(_.clientY-y.y-y.height*.5)/v,S=Math.max(1,Math.hypot(b,T));this.stickX=b/S,this.stickY=T/S,l.style.transform="translate("+this.stickX*v+"px,"+this.stickY*v+"px)"};c.onpointerdown=_=>{n()&&(u=_.pointerId,o(_,c),p(_))},c.onpointermove=p;let x=In("fire");x.onpointerdown=_=>{n()&&(g=_.pointerId,o(_,x),this.clicks.add(5),this.single=!0)},x.onpointermove=h;let d=In("meleeBtn");d.onpointerdown=_=>{n()&&(m=_.pointerId,o(_,d),this.melee=!0,this.clicks.add(6))},d.onpointermove=h;let f=_=>{_.pointerId===m&&(this.clicks.delete(6),m=-1),a.delete(_.pointerId),_.pointerType==="mouse"&&this.clicks.delete(_.button),_.pointerId===u&&(this.stickX=this.stickY=0,l.style.transform="",u=-1),_.pointerId===g&&(this.clicks.delete(5),g=-1)};d.addEventListener("lostpointercapture",f),window.addEventListener("pointercancel",f),window.addEventListener("pointerup",f),In("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,In("duckBtn").classList.remove("active")},In("reloadBtn").onpointerdown=()=>this.reload=!0,In("aimBtn").onpointerdown=()=>In("aimBtn").classList.toggle("active",this.aim=!this.aim),In("duckBtn").onpointerdown=()=>In("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(e,t,n=!1){let r=this.hooks.game().p,s=(n?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-r.aim*.46);r.yaw+=e*s,r.pitch=Yt(r.pitch-t*s,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,In("duckBtn").classList.remove("active"),In("aimBtn").classList.remove("active"),In("stick").querySelector("i").style.transform=""}read(e){let t=r=>+this.keys.has(r),n=vu();return n.forward=t("KeyW")-t("KeyS")-this.stickY,n.side=t("KeyD")-t("KeyA")+this.stickX,n.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,n.jump=this.jump,n.reload=this.reload,n.duck=this.duck||this.keys.has("KeyC"),n.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),n.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),n.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((t("ArrowRight")-t("ArrowLeft"))*e*990,(t("ArrowDown")-t("ArrowUp"))*e*640),n}};var el=class{constructor(e){$(this,"geometry",new Rt);$(this,"lines");$(this,"points",new on(new Float32Array(384),3).setUsage(uh));$(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Es(this.geometry,new fr({transparent:!0,depthWrite:!1,blending:Rs})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,e.add(this.lines)}fire(e,t,n){t.updateMatrixWorld();let r=new N((1-n)*.1,-.142,-.95).applyMatrix4(t.matrixWorld),s=new N(e.x,e.y,e.z);this.lines.material.color.set(e.kind==="kill"?16759907:6747391);let a=0,o=c=>this.points.setXYZ(a++,c.x,c.y,c.z),h=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let l=r;for(let u=1;u<=13;u++){let g=r.clone().lerp(s,u/13);u!==13&&g.add(new N(h(.09),h(.09),h(.09))),o(l),o(g),l=g}}for(let c=0;c<22;c++)o(s),o(s.clone().add(new N(h(.7),h(.65),h(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(e){this.ttl-=e,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var Ae=i=>document.getElementById(i),bt=i=>document.querySelector(i),cn=(i,e)=>{Ae(i).textContent!==e&&(Ae(i).textContent=e)},Er=i=>String(i).padStart(2,"0"),Wh=(i,e,t)=>{Ae(i).title=t,Ae(i).setAttribute("aria-label",t),bt("#"+i+" use").setAttribute("href","#"+e)},tl=bt("#view");async function Vx(){let i=new jc,e=new Po(bt("#song"),i);await ti("Starting the 3D view",14),tl.addEventListener("webglcontextlost",L=>{L.preventDefault();let U=document.querySelector("dialog[open]");U&&U.close(),document.exitPointerLock?.(),e?.stop(),Gn.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let t=tl.getContext("webgl2",{alpha:!1,antialias:!ms,powerPreference:ms?"default":"high-performance"});if(!t){Gn.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}bd(bt("#title"),ms);let n=new $c(tl,t,ms);await n.prepare(),await ti("Preparing the infected",78);let r=new Hc(n.world,n.material),s=new Gc(n.material),a=new el(n.world),o=new Ys(!0);for(let[L,U]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let re=o.add(L,U);re.yaw=Math.atan2(-.7-L,14.6-U),re.walk=2*re.id}let h=new Ys,c="home",l=()=>c==="play",u=0,g=0,m=0,p=0,x=0,d=0,f=!0,_=bt("#dialog"),y=bt("#blockMap"),v=-1;function b(){return![0,3,7].includes(Hn(h.p))}let T={quality:ms?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},S={...T},R=Ur?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(S,JSON.parse(localStorage.getItem(R)||"{}"))}catch{}ml&&(S.quality=0,S.rain=!1);let w=new Qc(tl,{active:l,game:()=>h,pause:()=>k(),summon:()=>q(),sens:()=>S.sens/100});function E(){S.quality=Number.isFinite(S.quality)?Yt(Math.round(S.quality),0,2):T.quality,n.quality!==S.quality&&(n.quality=S.quality,n.resize()),i.muted=S.muted,i.volume=S.vol/100,e.mix(S.music/100),i.levels(l(),S.rain,b());let L=S.vol===0||S.muted;Wh("mute",L?"muted":"speaker",L?"Enable sound":"Mute sound");for(let U of["quality","sens","vol","music"])bt("#"+U).value=String(S[U]);for(let U of["rain","bob","meter"])bt("#"+U).checked=S[U];Ae("fps").hidden=!S.meter;try{localStorage.setItem(R,JSON.stringify(S))}catch{}f=!0}for(let L of["quality","sens","vol","music"]){let U=bt("#"+L);U.oninput=()=>{S[L]=Number(U.value),L==="vol"&&(S.muted=!1),E()},L==="vol"&&(U.onchange=()=>{i.start(),E(),i.click()})}for(let L of["rain","bob","meter"]){let U=bt("#"+L);U.onchange=()=>{S[L]=U.checked,E()}}Ae("defaults").onclick=()=>{Object.assign(S,T),E()},Ae("mute").onclick=()=>{i.start(),S.vol?S.muted=!S.muted:(S.vol=65,S.muted=!1),E(),i.click()},Ae("fullscreen").hidden=!document.fullscreenEnabled,Ae("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ae("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let L=!!document.fullscreenElement;Wh("fullscreen",L?"shrink":"expand",L?"Exit full screen":"Full screen")});for(let L of document.querySelectorAll("[data-panel]"))L.onclick=()=>{Ae("options").hidden=L.dataset.panel!=="options",Ae("controls").hidden=L.dataset.panel!=="controls",_.showModal(),_.scrollTop=0};_.onclick=L=>{if(L.target===_){let U=_.getBoundingClientRect();(L.clientX<U.left||L.clientX>U.right||L.clientY<U.top||L.clientY>U.bottom)&&_.close()}},Ae("closeDialog").onclick=()=>_.close(),document.addEventListener("click",L=>{L.target.closest("button")&&!l()&&(i.start(),i.levels(!1,S.rain),i.click())});function P(){let L=c==="home",U=l();if(Ae("home").hidden=!L,Ae("intermission").hidden=L||U,Ae("overlay").hidden=U,Ae("hud").hidden=!U,Ae("pauseBtn").hidden=!U,Ae("mapBtn").hidden=!U,Ae("summon").hidden=h.mode!=="field",Ae("damage").style.opacity="0",U||w.release(),!U&&!L){let re=h.mode==="field",_e=h.state==="won",j=h.state==="lost";cn("runName",re?"Field Test":"The Blackout"),cn("endTitle",_e?"Survived":j?"Overrun":"Paused"),cn("results",(re?"":"Wave "+Er(h.wave)+"  /  ")+h.kills+" down  /  "+Math.floor(h.time/60)+":"+Er(Math.floor(h.time%60))),bt("#continue span").textContent=_e?"Go endless":j?"Try again":"Resume",Ae("again").hidden=j,bt("#again span").textContent=re?"Reset test":"Restart run"}(L||c==="end")&&e.stop(),e.setActive(U),i.levels(U,S.rain,b()),u=performance.now(),g=0,f=!0,document.activeElement?.blur()}function O(L=!1){e.stop(),h=new Ys(L),a.ttl=0,z()}function z(){c="play",i.start(),P(),i.click(),w.capture()}function k(){l()&&(c="paused",P())}function q(){l()&&h.mode==="field"&&h.summon()}let G=!1;function ee(){y.open&&(y.close(),G&&c==="paused"&&!document.hidden&&z())}function Y(){if(_.open||y.open||!Ae("boot").hidden)return;G=l(),G&&k();let L=c==="home"?0:Hn(h.p),U=h.mode==="field"&&c==="paused",re=U?I=>{h.relocate(I)&&(G=!0,a.ttl=0,ee())}:void 0,_e=bt("#floorPlan"),j=c==="home"?nn[0]:h.p,ke=c==="home"?"search":h.task;wu(_e,j,L,re,ke),Ae("routeCaption").hidden=ke==="search",bt("#routeCaption b").textContent=ke==="open"?"Truck 04 open":"Truck 04 \xB7 rear",_e.style.cursor=U?"pointer":"default";let Mt=Ae("destinations");Mt.replaceChildren(),nn.forEach(({name:I,color:ot},Ne)=>{let Ce=document.createElement(U?"button":"div"),xe=document.createElement("b");xe.textContent=String(Ne+1),xe.style.backgroundColor=ot,Ce.classList.toggle("here",Ne===L),Ce.append(xe,document.createTextNode(I)),re&&(Ce.setAttribute("aria-label","Travel to "+I),Ce.onclick=()=>re(Ne)),Mt.append(Ce)}),cn("where",c==="home"?"Start on Mercer Street":Fo(h.p)??nn[L].name),Ae("drills").hidden=!U,Ae("truckTest").hidden=ke!=="carrying",Ae("truckTest").onclick=()=>{!U||!h.truckTest()||(G=!0,a.ttl=0,ee())},Ae("mapHelp").hidden=U,Ae("practice").onclick=()=>{!U||!h.practice()||(G=!0,a.ttl=0,ee())},cn("mapHelp",U?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),bt("#mapReturn span").textContent=G?"Resume":"Back",y.showModal(),y.scrollTop=0}Ae("mapReturn").onclick=ee,y.oncancel=L=>{L.preventDefault(),ee()},Ae("mapBtn").onclick=Ae("mapLink").onclick=Y,window.addEventListener("keydown",L=>{L.code!=="KeyM"||L.repeat||L.metaKey||L.altKey||L.ctrlKey||(L.preventDefault(),y.open?ee():Y())}),Ae("pauseBtn").onclick=k,Ae("start").onclick=()=>O(),Ae("field").onclick=()=>O(!0),Ae("summon").onclick=q;let ae=Ae("jukebox");function ge(){!l()||!ol(h.p)||(i.click(),e.toggle(),ae.blur())}ae.onclick=ge,window.addEventListener("keydown",L=>{L.code==="KeyJ"&&!L.repeat&&!L.metaKey&&!L.ctrlKey&&!L.altKey&&ge()}),Ae("again").onclick=()=>O(h.mode==="field"),Ae("continue").onclick=()=>{if(h.state==="lost")return O();h.state==="won"&&(h.endless=!0,h.nextWave()),z()},Ae("mainMenu").onclick=()=>{c="home",a.ttl=0,P()};let pe=bt("#direction").getContext("2d"),We="";function rt(){let L=h,U=L.p,re=L.mode==="field";cn("wave",re?"Field test":"Wave "+Er(L.wave)),cn("left",L.remaining+" infected"),Hn(U)!==v&&(v=Hn(U),i.levels(!0,S.rain,b())),cn("area",Fo(U)??nn[v].name),cn("capacity","/ "+L.capacity),Ae("job").hidden=L.task==="search";let _e=L.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";bt("#job span").textContent!==_e&&(bt("#job span").textContent=_e),Ae("job").classList.toggle("done",L.task==="open");let j=L.climbTarget(),ke=L.standing(),Mt=Ae("actionCue"),I="",ot=w.touch?"Tap":"Space";U.climb?.ride?I=U.climb.ride.up?"Going up":"Going down":U.climb?I="Climbing":j?.ride?I=(w.touch?"Ladder":ot+" / Ladder")+(j.ride.up?" up":" down"):j?I=(w.touch?"\u2191":"Space")+"  /  Climb "+j.surface.label:L.notice>0?I=L.objective:L.atTruck&&L.task==="search"?I="Locked \xB7 Dispatch key required":L.task==="search"&&U.y>=Le&&ei(U)?.side===-1?I="Collect the key":re&&ke&&!Fo(U)&&(I=ke.label),Mt.hidden=!I||!!U.reload||!!U.swing,I&&bt("#actionCue span").textContent!==I&&(bt("#actionCue span").textContent=I);let Ne=j?.ride?j.ride.up?"Ladder up":"Ladder down":j?"Climb":"Jump";We!==Ne&&(We=Ne,Wh("jumpBtn",j?.ride?"ladder":j?"climb":"jump",Ne),Ae("jumpBtn").classList.toggle("available",!!j),Ae("jumpBtn").classList.toggle("down",j?.ride?.up===!1));let Ce=j?.ride||U.climb?.ride?"ladder":j||U.climb||!L.notice&&!L.atTruck&&!ei(U)?"climb":"serviceKey",xe=bt("#actionCue use");xe.getAttribute("href")!=="#"+Ce&&xe.setAttribute("href","#"+Ce),Ae("meleeBtn").classList.toggle("striking",U.swing>.15),Ae("meleeBtn").classList.toggle("contact",U.impact>0),cn("hp",String(U.hp)),cn("charge",Er(U.charge)),bt("#health div").style.width=U.hp+"%",bt("#health div").style.background=U.hp<=40?"var(--ember)":"var(--paper)",Ae("charge").style.color=U.charge<6?"var(--ember)":"var(--paper)",Ae("damage").style.opacity=String(Math.max(U.hurt*1.74,U.hp<=20?.28:0)),Ae("reticle").style.opacity=String(1-U.aim),Ae("reticle").style.transform="translate(-50%,-50%) scale("+(1+U.kick*.6+.17*U.moving)+")",Ae("hitmark").style.opacity=String(U.hit*9),Ae("hitmark").style.color=U.impact>0?"#ffbd75":U.critical?"#ff7034":"white",Ae("loadingCell").hidden=U.reload===0||!!U.swing||!!U.climb,bt("#loadingCell i").style.width=(1-U.reload/Vr)*100+"%",cn("callout",L.delay>0?(L.wave===1?"Survive "+vl+" waves":"Wave "+Er(L.wave-1)+" clear")+"  \xB7  "+Math.ceil(L.delay):"");let tt="";L.time<7&&(w.touch?tt=L.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":w.locked?tt=re?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":tt="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let ve=ol(U);if(ae.hidden=!ve,ve){cn("jukeAction",e.action);let ze=Math.floor(e.time),St=Math.floor(ze/60)+":"+Er(ze%60);cn("jukeTitle",e.failed?"Audio unavailable":e.engaged?e.muted?"Muted":e.playing?"tronnald  \xB7  "+St:"Loading record\u2026":"Stratospheric Dogfight"),ae.classList.toggle("spinning",e.playing),Ae("jukeTime").style.transform="scaleX("+(e.duration?e.time/e.duration:0)+")"}Ae("help").hidden=!tt||ve,cn("help",tt),pe.clearRect(0,0,360,360);for(let ze of L.mobs)if(ze.hp>0){let St=ze.x-U.x,_t=ze.z-U.z,C=Math.hypot(St,_t),M=Math.atan2(St,-_t)-U.yaw;if(Math.cos(M)>.76&&C>2)continue;pe.save(),pe.translate(180,180),pe.rotate(M),pe.fillStyle=C<3?"#ff4917":C<9?"#ff8242":"#f4e7c8",pe.globalAlpha=Yt(1.1-C*.035,.42,.97),pe.beginPath(),pe.moveTo(0,-169),pe.lineTo(-10,-150),pe.lineTo(0,-155),pe.lineTo(10,-150),pe.closePath(),pe.shadowColor="black",pe.shadowBlur=5,pe.fill(),pe.restore()}}function ht(L){let U=n.material.uniforms,re=n.w/n.h;if(n.street.syncItems(c==="home"?o:h),n.street.syncRecord(e.playing,e.time,e.pulse()),c==="home"){let _e=re<1?.216-re*.45:-.06;n.view(-.7,1.26,14.6,_e+.008*Math.sin(m*.23),re<1?.134:.078,0,re<1?72:60);for(let j of o.mobs)j.walk=j.id*2+Math.sin(m*1.84+j.id)*.24;r.update(o.mobs,m+1.5),U.flash.value=0,a.update(0),n.draw(m+.43,S.rain)}else{let _e=h,j=_e.p,ke=S.bob?j.moving*(1-j.aim):0;r.update(_e.mobs,_e.time);let Mt=(re<1?77:65)-j.aim*20;n.view(j.x,j.y+j.eye+Lt(j.x)+Math.sin(2*j.bob)*.021*ke-(S.bob?j.land*.052:0),j.z,j.yaw,j.pitch,.008*ke*Math.cos(j.bob)+(S.bob?j.impact*.096:0),Mt),U.pulse.value.set(j.x+Math.sin(j.yaw),j.y+j.eye+Lt(j.x)-.1,j.z-Math.cos(j.yaw)),U.flash.value=j.flash/.075,a.update(L);for(let I of _e.effects)i.play(I,_e),["hit","kill","impact"].includes(I.kind)&&a.fire(I,n.camera,j.aim);_e.effects.length=0,n.draw(_e.time,S.rain),s.draw(n.renderer,_e,re),l()&&rt()}}function Ze(L){if(Gn.stopped()||(requestAnimationFrame(Ze),document.hidden)||!l()&&!f&&(c!=="home"||_.open||y.open||L-p<1e3/(ms?15:24)))return;let U=Yt((L-u)/1e3,0,.12);if(u=L,p=L,f=!1,l()){for(g+=U;g>=kr;)h.tick(w.read(kr)),g-=kr;h.state!=="running"&&(c="end",P())}else c==="home"&&(m+=U);ht(U),d++,L-x>700&&(cn("fps",Math.round(d*1e3/(L-x))+" FPS"),d=0,x=L)}if(window.addEventListener("resize",()=>{n.resize(),f=!0}),E(),P(),await ti("Lighting Mercer Street",92),ht(0),t.isContextLost())throw new Error("Lost graphics context at startup");Gn.ready(),x=u=performance.now(),requestAnimationFrame(Ze)}Vx().catch(i=>{console.error(i),Gn.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
