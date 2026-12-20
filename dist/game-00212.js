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
"use strict";(()=>{var s1=Object.defineProperty;var r1=(n,t,e)=>t in n?s1(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var K=(n,t,e)=>r1(n,typeof t!="symbol"?t+"":t,e);var oo={x:-14.25,z:-12.52},Di=-18.24,gi=-10.55,Ui=-15.85,Ni=-12.65,Uc=[{x1:Ui,x2:Ni,start:-13.9,end:-17.05,low:0,high:2.03,n:11},...[[Di,Ui],[Ni,gi]].map(([n,t])=>({x1:n,x2:t,start:-17.05,end:-13.9,low:2.03,high:4.06,n:11})),{x1:Di,x2:-16.05,start:-11.75,end:-6.95,low:4.06,high:7.5,n:19}],la=Uc.flatMap(n=>Array.from({length:n.n},(t,e)=>({x:(n.x1+n.x2)/2,z:n.start+(e+.5)*(n.end-n.start)/n.n,w:n.x2-n.x1,d:Math.abs(n.end-n.start)/n.n,h:n.low+(e+1)*(n.high-n.low)/n.n,bottom:n.low})));function kn(n,t,e,i,s,r){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,bottom:s,h:r}}var w0=[kn(Di,gi,-18.94,-17.05,0,2.03),kn(Di,gi,-13.9,-5.18,4.06-.26,4.06),kn(-16.05,gi,-11.75,-5.18,7.5-.24,7.5),kn(Di,-16.05,-6.95,-5.18,7.5-.24,7.5)],Nc=[...la,...w0,...[[-18.55,Di],[gi,-10]].flatMap(([n,t])=>[kn(n,t,-19,-13.9,0,11),kn(n,t,-13.9,-5,3.29,11)]),kn(Di,Ui,-13.9-.13,-13.9,0,2.03),kn(Ni,gi,-13.9-.13,-13.9,0,2.03),kn(Di,gi,-19.1,-18.91,0,11),kn(Di,gi,-5.18,-5,0,11),kn(-16.05,gi,-12,-11.75,7.5,11),kn(-12.4,gi,-10.85,-5.18,4.06,4.06+1.22),kn(Ui,Ni,-13.9-.08,-13.9,4.06,4.06+1),...la.filter(n=>n.bottom===2.03).map(n=>kn(n.x<-14.25?Ui-.06:Ni-.06,n.x<-14.25?Ui+.06:Ni+.06,n.z-n.d/2,n.z+n.d/2,0,n.h)),kn(-16.12,-16,-11.75,-6.95,4.06,7.5)];function sn(n){return n.y===void 0||n.x<Di||n.x>gi||n.z<-18.94||n.z>-5.18||n.y<0?0:n.z<-17.05?2:n.z<-13.9?n.x<Ui?3:n.x>Ni?4:1:n.y<2.6?0:n.x<-16.05&&n.z>=-11.75?n.z<-6.95?6:7:n.y>=6.65?7:5}function T0(n){let t=sn(n);return t===7?"Rialto \xB7 Auditorium doors":t===6?"Rialto \xB7 Balcony stairs":t===5?"Rialto \xB7 Concessions":t?"Rialto \xB7 Grand staircase":void 0}var E0=n=>sn(n)===7&&n.z<-10.1&&Math.abs(n.x+13.32)<2.15,Of={x:-14.25,z:-12,w:8.5,d:14,h:7.5,kind:"rialto"};function Bf(n,t){if(n===7)return 7.5;if(n===5)return 4.06;if(n===2)return 2.03;if(!n)return 0;let e=Uc[n===1?0:n===6?3:1];return e.low+(t-e.start)*(e.high-e.low)/(e.end-e.start)}function Vf(n){let t=sn(n);if(t)return{...Of,host:Of,h:Bf(t,n.z),label:T0(n)}}function kf(n,t,e,i){if(n<Di+e||n>gi-e||t<-18.91+e||t>-5.18-e)return!1;let s=n>Ui&&n<Ni;return t>-17.05-e&&t<-13.9+e&&(Math.abs(n-Ui)<e+.075||Math.abs(n-Ni)<e+.075)?!1:i===1||!i?t<=-17.05||s:t<-13.9?i!==5||!s:i===2||i===3||i===4?!s:t<-13.9+e+.07&&s?!1:i===7?n<-16.05-e-.06||n>-16.05+e+.06&&t>=-11.75+e+.1||t>=-6.95+e+.06:i===6?n<-16.05-e-.06||t<-11.75-e:t>=-11.75-e&&n<-16.05+e+.06&&n>=-16.05-e-.06?!1:t>=-11.75&&n<-16.05?i===5&&t<-6.95:!(n>-12.4-e&&t>-10.85-e)}function Hf(n,t,e,i){let s=sn(n);if(!s&&(n.y<0||n.z<-13.9||n.z>=-13.9+i+.11||n.x<=Ui+i+.075||n.x>=Ni-i-.075||n.z>=-13.9+i&&(n.z+e>=-13.9+i||n.x+t<=Ui+i+.075||n.x+t>=Ni-i-.075)))return!1;if(kf(n.x+t,n.z,i,s)&&(n.x+=t),kf(n.x,n.z+e,i,s)&&(n.z+=e),s===1&&n.z>=-13.9||s===6&&n.z<-11.75){let a=s===1?1.46:5.68;n.y>a&&(n.y=a,n.vy=Math.min(0,n.vy))}let r=Bf(sn(n),n.z);return(n.grounded||n.y<r)&&(n.y=r,n.vy=0,n.grounded=!0),!0}var Li=(n,t)=>({x:n,z:t}),M0=Li(-14.25,-18),ca=Li(-17.1,-5.99),S0=Li(-15.22,-6.02),_r=Li(-17.1,-12.79),Dc=Li(-14.1,-12.79);function Gf(n,t){let e=sn(n),i=sn(t);if(!e)return M0;if(e===i&&e!==5&&e!==7)return t;let s=i>e,a=e===3||i===3||!(e===4||i===4)&&(i>=6||(i===5?t.x:n.x)<-14.25)?-17.1:-11.65,o=l=>Math.abs(n.x-l.x)<.28;if(e===1)return s?M0:oo;if(e===2){let l=Li(s?a:M0.x,-18);return o(l)?s?Li(a,-12.84):oo:l}if(e===3||e===4)return i>=5?Li(e===3?-17.1:-11.65,-12.84):Li(e===3?-17.1:-11.65,-18);if(e===5){if(s&&o(_r))return ca;if(n.z>-11.97&&(i!==5||t.x<-16.1!=n.x<-16.1||t.x>-12.69&&n.z>-11.15))return n.x<-16.1?_r:Dc;if(i===5)return t.z>-11.75&&t.x<-16.1&&!o(_r)?_r:t.z>-11.75&&n.x<-16.1&&!o(Dc)||t.z>-10.92&&n.x>-12.72?Dc:t;let l=s?_r:Li(a,-12.79);return o(l)&&n.z<-12.15?s?ca:Li(a,-18):l}return e===6?s?ca:_r:i===7?n.x<-15.78&&t.z<-6.6||t.x<-15.78&&n.z<-6.6?S0:t:n.z<-6.5&&n.x>-16.4?S0:o(ca)?_r:ca}var Jt={top:-16.125,end:-6.5,half:1.375,edge:27.5,inside:33,outside:35.75,landing:-2.02},ke={west:10,east:26.9,north:-23.5,south:10.5},xt={lip:-22.5,wall:-18.5,bottom:-16.25,z:-16,half:1.2,count:25},Yn={west:-20,east:-9.75,north:-19.5,south:-4.5},Be={x:-5.6,z:2.25,r:.615},C0=n=>Wt(n)&&n.z>Yn.south&&n.z<9&&n.x<-4.79,gs=[{x:-18,z:Yn.south,dir:-1,label:"Block utilities"},{x:-20.12,z:9,dir:1,label:"Rialto storage"}],vi=(n,t=0)=>Math.abs(n-xt.z)<=xt.half-t+1e-6,Mi=n=>n.x>xt.lip&&n.x<xt.bottom&&vi(n.z)&&(n.y??0)<0,Wt=n=>n.x>=Jt.edge||(n.y??0)<-1.7||Mi(n),R0=n=>Wt(n)&&n.x<=Yn.east&&n.z<=Yn.south,zc=n=>-4.6*Math.min(1,Math.max(0,(n-xt.lip)/(xt.bottom-xt.lip))),qf={x:-20.34,z:xt.z,w:3.68,d:2.56,h:1.28,kind:"hatch"},Yf={x:-20.5,z:xt.z,w:4,d:2.4,bottom:0,h:.16,kind:"wall"},Fc=Array.from({length:xt.count},(n,t)=>{let e=(xt.bottom-xt.lip)/xt.count,i=xt.lip+(t+.5)*e;return{x:i,z:xt.z,w:e,d:2*xt.half,h:zc(i),bottom:-4.6-.21}}),ua=[{kind:"kernels",x:-19.38,z:-12.59,w:1.18,d:3.4,h:2.93},{kind:"syrup",x:-19.38,z:-8.69,w:1.18,d:3.62,h:2.93},{kind:"candy",x:-16.1,z:-18.88,w:5.9,d:1.17,h:2.93},{kind:"reels",x:-10.39,z:-16.51,w:1.16,d:4.41,h:2.87},{kind:"cameras",x:-10.43,z:-12.31,w:1.24,d:3.04,h:1.95},{kind:"workbench",x:-12.46,z:-5.18,w:3.97,d:1.29,h:1.87},{kind:"toolbox",x:-15.16,z:-5.15,w:1.08,d:.88,h:1.28},{kind:"projector",x:-14.85,z:-10.87,w:2.97,d:1.12,h:2.05},{kind:"cartons",x:-11.03,z:-8.92,w:1.62,d:1.26,h:1.19}],zs=(n,t=0)=>Math.abs(n-Jt.top)<=Jt.half-t+1e-6,Zf=({x:n,z:t})=>{if(t<=Jt.top+Jt.half)return Jt.landing*Math.max(0,Math.min(1,(n-Jt.edge)/(Jt.inside-Jt.edge)));let e=(t-Jt.top-Jt.half)/(Jt.end-Jt.top-2*Jt.half);return Jt.landing+(-4.6-Jt.landing)*Math.min(1,e)},Zn=n=>Wt(n)?Mi(n)?zc(n.x):n.x<Jt.edge?-4.6:Zf(n):0,Kf=n=>n.x<xe.front?"Freight lift":R0(n)?Mi(n)?"Rialto \xB7 Cellar stairs":"Rialto \xB7 Storage cellar":Wt(n)?C0(n)?n.x>-14?"Mercer \xB7 Sewer":n.z>4.9||n.z<-1?"B1 \xB7 Maintenance hall":"B1 \xB7 Pump room":n.x<-10?"B1 \xB7 Block utilities":n.x<10?"Service tunnel":n.x>=Jt.edge?"P2 \xB7 Access ramp":"P2 \xB7 Lower garage":void 0,Oc=n=>Wt(n)&&n.x>=10&&n.x<12.18&&Math.abs(n.z-Jt.end)<1.32,co=[0,1].flatMap(n=>Array.from({length:10},(t,e)=>({x:n?24.06:12.84,z:(e<5?-22:-4.5)+(e%5+.5)*2.7,side:n,n:e+1+n*10}))),fa=[2,8,14,17].map((n,t)=>({...co[n-1],kind:"car",w:4.7,d:2.15,h:1.51,paint:[10303273,8492175,13942151,2643572][t]})),da=[15.79,21.11].flatMap(n=>[-19.3,-11.2,-1.8,6.3].map(t=>({x:n,z:t,w:.71,d:.71,h:4.38,kind:"column"}))),pa=[[16.1,-15.6,1.58,1.38,1.26],[17.57,-15.39,1.29,1.05,.83],[22.38,-21.89,1.41,1.5,1.62],[12.47,-9.87,1.52,1.44,1.03],[20.53,-3.2,1.42,1.53,1.43],[19.22,3.68,1.45,1.26,1.62],[20.61,3.54,1.21,1.18,.94],[13.67,8.53,1.52,1.35,1.38]].map(([n,t,e,i,s])=>({x:n,z:t,w:e,d:i,h:s,kind:"crate"})),xe={front:-27.5,back:-31.3,z:16,half:1.6},Wf={west:xe.front,east:-10,north:9,south:23},ma=n=>Wt(n)&&n.x<=Wf.east&&n.z>=Wf.north,Sr=(n,t=0)=>Math.abs(n-xe.z)<=xe.half-t+1e-6,ga=[[-24.3,9.69,5.2,1.35,3.27,"rack"],[-15.15,9.69,6.8,1.35,3.27,"rack"],[-23.6,22.35,5.6,1.28,3.13,"switchboard"],[-16.7,22.35,6.4,1.28,3.13,"switchboard"],[-21.75,13.25,.78,.78,4.2,"column"],[-15.75,19.25,.78,.78,4.2,"column"],[-21.15,12.15,1.62,1.35,1.36,"crate"],[-19.66,12.15,1.3,1.3,.86,"crate"],[-23.5,19.67,1.64,1.58,1.27,"crate"],[-15.15,18.07,1.62,1.42,1.48,"crate"],[-12.55,12.68,1.45,1.44,.99,"crate"]].map(([n,t,e,i,s,r])=>({x:+n,z:+t,w:+e,d:+i,h:+s,kind:String(r)})),P0=[{x:-22.95,z:1.92,w:2.06,d:5.56,h:3.45,kind:"boilers"},{x:-20.78,z:-.22,w:2.05,d:1.51,h:3.35,kind:"furnace"},{x:-16.16,z:4.19,w:3.36,d:1.37,h:2.4,kind:"pumps"},{x:-15.17,z:-.48,w:2.12,d:.91,h:2.65,kind:"controls"}],xa=[...da,...pa,...fa,...ga,...ua,...P0];function dt(n,t,e,i,s=-4.6,r=-.25){return{x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,h:r,bottom:s,kind:"wall"}}var{edge:Mr,top:Xn,end:xi,half:ge,inside:qn,outside:ps}=Jt,zi=ps-qn,lo=[{z:Xn+ge,sign:-1,y:Jt.landing},{z:xi-ge,sign:1,y:-4.6}];function I0(n,t=0,e=!1){if(n.x<=qn)return!0;for(let i of lo){let s=n.z-i.z;if(s*i.sign<=0)continue;let r=Math.hypot(n.x-qn,s),a=zi-t;if(r>a)return e&&(n.x=qn+(n.x-qn)*a/r,n.z=i.z+s*a/r),!1}return!0}var ba=[dt(9.8,10,-23.7,-8),dt(9.8,10,-5,10.7),dt(10,27.1,-23.7,-23.5),dt(10,27.1,10.5,10.7),dt(26.9,27.1,-23.5,xi-ge),dt(26.9,27.1,xi+ge,10.5)],L0=[dt(Mr,ps+.2,Xn-ge-.2,Xn-ge,-4.6,3.54),dt(Mr,qn,Xn+ge,Xn+ge+.2,-4.6,3.54),dt(qn-.2,qn,Xn+ge,xi-ge,-4.6,1.36),dt(ps,ps+.2,Xn-ge,xi+ge,-4.6,1.36),dt(26.9,qn,xi-ge-.2,xi-ge,-4.6,-.25),dt(26.9,ps+.2,xi+ge,xi+ge+.2,-4.6,-.25)],ho=[dt(-27.5,-10,9,23),dt(-10,-1.5,14.5,17.5),dt(-4.5,-1.5,-5,14.5),dt(-4.5,10,-8,-5)],ya=[dt(-27.7,-27.5,8.8,14.4),dt(-27.7,-27.5,17.6,23.2),dt(-27.5,-21.12,8.8,9),dt(-19.12,-10,8.8,9),dt(-27.5,-10,23,23.2),dt(-10,-9.8,8.8,14.5),dt(-10,-9.8,17.5,23.2),dt(-10,-4.5,14.3,14.5),dt(-10,-1.3,17.5,17.7),dt(-4.7,-4.5,-8.2,14.5),dt(-1.5,-1.3,-5,17.5),dt(-4.5,10,-8.2,-8),dt(-1.5,10,-5,-4.8)],xs=[dt(-10.36,-9.8,14.5,17.5),dt(9.8,10.36,-8,-5)],{west:Zi,east:ms,north:vr,south:bi}=Yn,{lip:ha,wall:o1,bottom:A0,z:yi,half:_i}=xt,_a=[dt(Zi-.18,ms+.18,vr-.18,vr),dt(Zi-.18,-19,bi,bi+.18),dt(-17,ms+.18,bi,bi+.18),dt(ms,ms+.18,vr,bi),dt(Zi-.18,Zi,vr,yi-_i),dt(Zi-.18,Zi,yi+_i,bi),dt(ha,A0,yi-_i-.14,yi-_i,-4.6,0),dt(ha,A0,yi+_i,yi+_i+.14,-4.6,0)],D0=[dt(Zi,ms,vr,yi-_i,-.37,-.16),dt(Zi,ms,yi+_i,bi,-.37,-.16),dt(o1,ms,yi-_i,yi+_i,-.37,-.16),dt(Zi,ms,vr,bi,-4.6-.21,-4.6)],Fs=gs.map(n=>dt(n.x-1,n.x+1,n.z-.13,n.z+.13,-4.6,-4.6+2.7)),wr=[dt(-21.72,-18.52,4.9,9),dt(-24,-14,-1,4.9),dt(-19.6,-16.4,bi,-1),dt(-14,-4.85,.6,3.9)],{x:ao,z:Xf,r:Ns}=Be,U0=[...wr.slice(0,3),dt(-14,ao-Ns,.6,3.9),dt(ao+Ns,-4.85,.6,3.9),dt(ao-Ns,ao+Ns,.6,Xf-Ns),dt(ao-Ns,ao+Ns,Xf+Ns,3.9)].map(n=>({...n,h:-.16,bottom:-.56})),va=[dt(-21.92,-21.72,4.9,8.8),dt(-18.52,-18.32,4.9,8.8),dt(-24.2,-21.72,4.9,5.1),dt(-18.52,-13.8,4.9,5.1),dt(-24.2,-24,-1,4.9),dt(-24.2,-19.6,-1.2,-1),dt(-16.4,-13.8,-1.2,-1),dt(-19.8,-19.6,bi+.18,-1),dt(-16.4,-16.2,bi+.18,-1),dt(-14,-13.8,-1,.6),dt(-14,-13.8,3.9,4.9),dt(-14,-4.85,.4,.6),dt(-14,-4.85,3.9,4.1),dt(-4.85,-4.72,.4,4.1)],Ma=[...ba,...L0,...ya,..._a,...va],Jf=[0,-4.6].map(n=>dt(-27.6,-27.45,14.4,17.6,n,n+3)),a1=dt(-31.5,-31.3,14.2,17.8,-4.6,3.1);function N0(n,t=0){if(n.z<=bi&&n.x<=ms)return n.x>ha&&n.x<A0&&vi(n.z,t)||n.x>=Zi&&n.z>=vr;if(n.x<ke.west)return n.x>=xe.back&&n.x<xe.front&&Sr(n.z)||wr.some(s=>Math.abs(n.x-s.x)<=s.w/2+1e-6&&Math.abs(n.z-s.z)<=s.d/2+1e-6)||ho.some(s=>Math.abs(n.x-s.x)<=s.w/2&&Math.abs(n.z-s.z)<=s.d/2);if(!I0(n,t))return!1;let{x:e,z:i}=n;return e>=ke.west&&e<=ke.east&&i>=ke.north&&i<=ke.south||e>=Mr&&e<=ps&&zs(i)||e>=qn&&e<=ps&&i>=Xn-ge&&i<=xi+ge||e>=ke.east&&e<=ps&&Math.abs(i-xi)<=ge}var $f=[];function z0(n,t,e,i,s,r){for(let a=0;a<s;a++){let o={x:n+e*(r?(a+.5)/s:.5),z:t+i*(r?.5:(a+.5)/s)},l=Zf(o);$f.push({...o,w:r?e/s:e,d:r?i:i/s,h:l,bottom:l-.35})}}z0(Mr,Xn-ge,qn-Mr,2*ge,66,!0);z0(qn,Xn-ge,2*ge,2*ge,1,!0);z0(qn,Xn+ge,2*ge,xi-Xn-2*ge,83,!1);var c1=lo.flatMap(({z:n,sign:t,y:e})=>Array.from({length:32},(i,s)=>{let r=(s+.5)*Math.PI/64,a=qn+zi*Math.cos(r),o=n+t*zi*Math.sin(r);return dt(a-.073,a+.073,o-.073,o+.073,e,e+3.4)})),jf=[...c1,...U0,...wr.map(n=>({...n,bottom:-4.6-.22,h:-4.6})),...Fs.map(n=>({...n,bottom:n.h,h:-.16})),...D0,...Fc,dt(ha-.15,ha,yi-_i,yi+_i,-4.6,0),a1,dt(-31.5,-27.5,14.2,14.4,-4.6,3.1),dt(-31.5,-27.5,17.6,17.8,-4.6,3.1),dt(-27.6,-27.4,14.4,17.6,-4.6+2.82,0),...ho.flatMap(n=>[{...n,bottom:-.52,h:-.27},{...n,bottom:-4.6-.2,h:-4.6}]),...Ma,...$f,dt(10,27.48,-23.5,10.5,-.25,0),dt(10,ps,-23.5,10.5,-4.6-.25,-4.6),...[[-23.5,Xn-ge],[Xn+ge,10.5]].map(([n,t])=>dt(Mr,Mr+.15,n,t,0,3.6))];var Me={west:-27.5,east:27.5,north:-31,south:22},q={start:10.62,end:16.34,north:13.52,south:17.28,steps:22,back:18.18,front:10.45,rail:13.24,stockNorth:5.46,storeNorth:4.56,storeSouth:8.84},Mn=(q.north+q.south)/2,rn=({x:n,z:t})=>n>=q.start&&n<q.end&&t>q.north&&t<q.south,uo=[{kind:"rxShelves",x:13.68,z:4.86,w:6.44,d:.6,h:2.38},{kind:"rxIsland",x:13.39,z:6.98,w:2.28,d:.7,h:1.22},{kind:"rxCounter",x:16.1,z:6.38,w:.88,d:2.44,h:1.03},{kind:"rxDrawers",x:17.94,z:6.78,w:.48,d:3.92,h:2.48}],Qf={x:uo[2].x,z:uo[2].z+.55,y:uo[2].h+.03},Ot={x:-14.25,parts:13.7,bay:18.3,back:26,width:5.96,post:1.77,carZ:22.06,rise:2.03},Sa=n=>n<-10&&n>-18.5?Ot.back:Me.south,F0=[-1,1].map(n=>({kind:"hoist",x:Ot.x+n*Ot.post,z:Ot.carZ,w:.57,d:.7,h:4.16})),O0=[{kind:"toolwall",x:Ot.x,z:9.52,w:7.72,d:.94,h:1.07},{kind:"oilRack",x:-17.79,z:22.88,w:.69,d:3.82,h:2.25},{kind:"wheels",x:-10.79,z:24.99,w:.8,d:.8,h:1.43},{kind:"compressor",x:-10.89,z:20.49,w:.89,d:1.01,h:1.75},...F0],wa=[{x:Ot.x,z:Ot.carZ,w:2.04,d:4.62,bottom:Ot.rise+.21,h:Ot.rise+.96},{x:Ot.x,z:Ot.carZ+.17,w:1.84,d:2.51,bottom:Ot.rise+.96,h:Ot.rise+1.52},...[-1,1].flatMap(n=>[{x:Ot.x+n*1.2,z:Ot.carZ,w:1.23,d:1.95,bottom:Ot.rise-.012,h:Ot.rise+.23},...[-1.388,1.471].map(t=>({x:Ot.x+n*.98,z:Ot.carZ+t,w:.27,d:.75,bottom:Ot.rise,h:Ot.rise+.77}))])],Os=[{id:"rialto",side:-1,z:-12,size:3.8,label:"Rialto"},{id:"diner",side:-1,z:2,size:3.6,label:"Night Owl"},{id:"auto",side:-1,z:16,size:4.6,label:"Auto shop"},{id:"garage",side:1,z:-17,size:8.6,label:"Parking"},{id:"hotel",side:1,z:-3,size:3.6,label:"Laurel Hotel"},{id:"pharm",side:1,z:11,size:3.8,label:"Pharmacy"}],Ln=[{name:"Mercer Street",short:"Mercer",x:-.55,z:12,yaw:0,color:"#e8cab1"},{name:"Night Owl Diner",short:"Diner",x:-14.75,z:3.65,yaw:.02,color:"#7fe2d5",arrival:{x:-14.3,z:6.02,yaw:Math.PI,pitch:-.255}},{name:"Rialto Theatre",arrival:{x:1.25,z:-12,yaw:-Math.PI/2,pitch:.28},short:"Rialto",x:-11.5,z:-12,yaw:-Math.PI/2,color:"#ffac7e"},{name:"Service Alley",short:"Alley",x:-21.2,z:12.9,yaw:-.18,color:"#83c2cb"},{name:"East End Auto",short:"Auto",x:-11.45,z:16,yaw:-Math.PI/2,color:"#c2bd98",arrival:{x:-18.97,z:16,yaw:Math.PI/2,pitch:.015}},{name:"Laurel Hotel",short:"Hotel",x:12.75,z:-3.7,yaw:2.86,color:"#ffb262"},{name:"Parking Garage",short:"Garage",x:11.6,z:-17,yaw:1.49,color:"#9ccaff",arrival:{x:23.72,z:-16.125,yaw:Math.PI/2,pitch:.036}},{name:"Utility Yard",short:"Yard",x:20.65,z:12.8,yaw:.21,color:"#e9c86f"},{name:"Pharmacy Walk",short:"Walk",x:11.6,z:11,yaw:Math.PI/2,color:"#a9e4ae",arrival:{x:.35,z:11,yaw:Math.PI/2,pitch:.013}}];function Ki({x:n,z:t}){return Math.abs(n)<10?0:n<0?n<-18.5?3:t<-5?2:t>9?4:1:t<-10?6:n>18.5?7:t<4?5:8}var Tr=[];function Ve(n,t,e,i,s="brick",r=4.18){Tr.push({x:(n+t)/2,z:(e+i)/2,w:t-n,d:i-e,finish:s,h:r})}Ve(-27.5,-10,-31,-19,"brick",10);Ve(-27.5,-18.5,19,22,"brick",10);Ve(10,27.5,-31,-24,"concrete",9);Ve(10,27.5,18,22,"brick",9);for(let n of Os){let t=n.z-n.size/2,e=n.z+n.size/2,i=n.side<0,s=i?-18.5:10,r=i?-10:18.5,a=Math.max(n.z-7,i?-19:-24),o=Math.min(n.z+7,i?19:18);if(n.id==="pharm"){Ve(10,18.5,a,q.storeNorth,"shop"),Ve(q.back,18.5,q.storeNorth,t,"rear");for(let[l,c]of[[10,10.51],[12.58,14.38],[17.36,18.5]])Ve(l,c,q.storeSouth,t,"partition");Ve(10,18.5,e,q.north,"partition"),Ve(10,18.5,q.south,o,"shop"),Ve(q.end,18.5,q.north,q.south,"rear",4.06)}else if(n.id==="auto"){for(let[l,c]of[[s,Ot.x-Ot.width/2],[Ot.x+Ot.width/2,r]])Ve(l,c,t-.29,t,"partition"),Ve(l,c,e,e+.29,"partition");for(let[l,c]of[[s,s+.36],[r-.36,r]])Ve(l,c,9.05,t,"shop"),Ve(l,c,e,Ot.back,"shop",5);Ve(s,r,Ot.back-.3,Ot.back,"concrete",5)}else if(n.id==="rialto")Ve(s,r,a,t,"stairwell"),Ve(s,r,e,o,"partition");else for(let l of[!0,!1]){if(!l&&n.id==="garage")continue;let c=i===l?r-.34:s;Ve(c,c+.34,a,t,l?"shop":"rear"),Ve(c,c+.34,e,o,l?"shop":"rear")}}Ve(-18.5,-10,-5.04,-4.75,"partition");Ve(-18.5,-10,8.75,9.05,"partition");Ve(10,18.5,-10.16,-9.8,"partition");Ve(10,18.5,3.75,4.08,"partition");var Er={kind:"jukebox",x:-14.3,z:8.26,w:1.12,d:.83,h:1.96},ks=[...uo,...O0,{kind:"counter",x:-16.4,z:-1.94,w:1.12,d:4.56,h:1.22},{kind:"shelf",x:-14.38,z:-4.48,w:6.88,d:.53,h:2.45},{kind:"booth",x:-11.52,z:-1.96,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-11.52,z:6.12,w:2.16,d:3.17,h:1.31},{kind:"booth",x:-17.02,z:6.12,w:2.14,d:3.17,h:1.31},Er,{kind:"desk",x:14.13,z:1.24,w:4.71,d:1.14,h:1.25},{kind:"mail",x:14.19,z:3.43,w:5.6,d:.55,h:2.7},{kind:"sofa",x:14.35,z:-8.91,w:3.55,d:1.1,h:1.16},{kind:"table",x:14.25,z:-6.88,w:1.9,d:1,h:.67},...[11.43,17.05].flatMap(n=>[-6.02,-.06].map(t=>({kind:"column",x:n,z:t,w:.78,d:.78,h:4.2}))),...[17.7,24.55].flatMap(n=>[-21.2,-12.6].map(t=>({kind:"pillar",x:n,z:t,w:.95,d:.95,h:4.35}))),{kind:"island",x:22.74,z:-3.2,w:3.5,d:6.9,h:3.46},{kind:"crate",x:26.38,z:5.9,w:2.06,d:3.14,h:1.56},{kind:"crate",x:-26.35,z:-7.8,w:2.14,d:3.2,h:1.56},{kind:"crate",x:-19.78,z:8.25,w:2.46,d:2.7,h:1.56},{kind:"crate",x:-23.75,z:4.1,w:1.82,d:1.77,h:1.56}],k0=[...[-8.4,0,8.4].flatMap(n=>[-30.4,21.4].map(t=>({x:n,z:t}))),...[-9.35,9.35].flatMap(n=>[-21,-6,12].map(t=>({x:n,z:t}))),{x:-26.7,z:-18.3},{x:-26.8,z:17.8},{x:-27,z:0},{x:26.7,z:-22.75},{x:26.7,z:16.6},{x:26.7,z:1.5}],on=(n,t=0)=>t<-1.7?.15:Math.max(0,Math.min(.15,(Math.abs(n)-6.1)*.25));function B0(n){let t=Er.x-n.x,e=Er.z-Er.d/2-n.z;return!n.climb&&n.y>=0&&n.y<.75&&e>0&&Math.hypot(t,e)<=2.36&&Math.sin(n.yaw)*t-Math.cos(n.yaw)*(e+.22)>.67*Math.hypot(t,e+.22)&&n.pitch<.69&&n.pitch>-1.33}var kc=class{constructor(t,e){K(this,"media");K(this,"sound");K(this,"mixer");K(this,"analyser");K(this,"bins",new Uint8Array(128));K(this,"serial",0);K(this,"requested",!1);K(this,"active",!1);K(this,"volume",.6);K(this,"level",0);K(this,"failed",!1);this.media=t,this.sound=e,t.onended=()=>{t.ended&&this.stop()},t.onerror=()=>{this.requested&&t.error&&this.fault()}}get engaged(){return this.requested}get playing(){return this.active&&this.requested&&!this.media.paused&&this.media.readyState>=2}get time(){return this.requested?this.media.currentTime:0}get duration(){return this.media.duration||0}get muted(){return this.volume===0||this.sound.muted||!this.sound.volume}get action(){return this.failed?"Retry jukebox":this.engaged?this.playing?"Stop jukebox":"Cancel loading":"Play jukebox"}connect(){let t=this.sound.ctx;if(!(!t||!this.sound.master||this.mixer))try{let e=t.createGain(),i=t.createAnalyser();i.fftSize=256,i.minDecibels=-68,i.maxDecibels=-8,i.smoothingTimeConstant=.42,t.createMediaElementSource(this.media).connect(i).connect(e).connect(this.sound.master),this.analyser=i,this.mixer=e}catch{}}mix(t){this.volume=t,this.mixer&&this.sound.ctx?this.mixer.gain.setTargetAtTime(.42*t,this.sound.ctx.currentTime,.025):(this.media.muted=this.muted,this.media.volume=t*this.sound.volume*.42)}toggle(){if(this.requested){this.stop();return}this.failed=!1,this.requested=!0,this.start()}setActive(t){t!==this.active&&(this.active=t,this.requested&&(t?this.start():(this.serial++,this.media.pause())))}start(){if(!this.active)return;let t=++this.serial,e=this.media;this.sound.start(),(!e.getAttribute("src")||e.error)&&(e.src=e.dataset.track),this.connect(),this.mixer&&(e.muted=!1,e.volume=1,this.mixer.gain.value=.42*this.volume),this.mix(this.volume);try{e.play().catch(()=>{t===this.serial&&this.fault()})}catch{this.fault()}}fault(){this.stop(),this.failed=!0}stop(){this.serial++,this.requested=!1,this.failed=!1,this.media.pause(),this.media.currentTime&&(this.media.currentTime=0),this.level=0}pulse(){if(!this.playing||!this.analyser)return 0;this.analyser.getByteFrequencyData(this.bins);let t=(this.bins[0]+this.bins[1]+this.bins[2])/765,e=Math.max(0,Math.min(1,(t-.41)*2.6));return this.level+=(e-this.level)*(e>this.level?.82:.32),this.level}};var Pt=4.06,sd=3.28,Sn=7.51,Vs=10.35,l1=9.14,Bs=[{side:-1,z:2,name:"Night Owl Dispatch"},{side:1,z:11,name:"Pharmacy Stockroom"}],go={x:-14.22,z:2,y:Pt},Kn={x:4.35,z:-1.68};function Ji(n){if(n.x>Vs-.23&&n.x<=q.back&&n.z>=q.stockNorth&&(n.z<=q.north||n.z<=q.south&&n.x>=q.end))return Bs[1];if(-n.x>Vs-.23&&-n.x<16.12&&Math.abs(n.z-Bs[0].z)<4.14)return Bs[0]}function Ta(n,t,e,i,s,r,a){return{x:n,z:t,w:e,d:i,h:s,host:{x:n,z:t,w:e,d:i,h:s,kind:r},label:a}}var Ea=[-1,1].map(n=>Ta(n*(Sn+Vs)/2,-4.5,Vs-Sn,53,Pt,"awning","Awning")),G0=[Ta(-13.1,2,6,8.2,Pt,"office",Bs[0].name),Ta((10.1+q.back)/2,(q.stockNorth+q.south)/2,q.back-10.1,q.south-q.stockNorth,Pt,"office",Bs[1].name)],W0=[{x:(10+q.back)/2,z:(q.stockNorth+q.north)/2,w:q.back-10,d:q.north-q.stockNorth,h:Pt},{x:(q.end+q.back)/2,z:Mn,w:q.back-q.end,d:q.south-q.north,h:Pt}],td=(q.end-q.start)/q.steps,Gc=Array.from({length:q.steps},(n,t)=>({x:q.start+(t+.5)*td,z:Mn,w:td,d:q.south-q.north,h:Pt*(t+1)/q.steps})),Aa=n=>Math.max(0,Math.min(Pt,(n-q.start)*Pt/(q.end-q.start))),h1=Ta((q.start+q.end)/2,Mn,q.end-q.start,q.south-q.north,Pt,"stairs","Pharmacy stairs");function rd(n){return{...h1,h:Aa(n)}}var Ca=[{side:-1,z:-26,count:5,name:"North End"},{side:-1,z:2,count:5,name:"Night Owl"},{side:-1,z:16,count:3,name:"East End Auto"},{side:1,z:-16,count:3,name:"Parking"},{side:1,z:11,count:3,name:"Pharmacy"}].map(n=>({...n,floors:Array.from({length:n.count},(t,e)=>Ta(n.side*(Sn+Vs)/2,n.z,Vs-Sn,5.88,Pt+(e+1)*sd,"escape",n.name+" \xB7 L"+(e+2)))})),od=[...Ea,...G0,...Ca.flatMap(n=>n.floors)],Ar=Ca.flatMap(n=>{let t=Ea.find(e=>e.x*n.side>0);return n.floors.map((e,i)=>{let s=i%2===0?-1:1,r=n.side*l1,a=n.z+s*1.86,o=i===0?t:n.floors[i-1],l={x:r,z:a,w:1.26,d:1.34,h:e.h},c=a+s*.55,h=n.z+s*.77;return{tower:n,index:i+1,dir:s,x:r,z:a,plane:c,approach:h,low:o,high:e,side:n.side,hole:l}})}),fo=new Map([[G0[1],W0]]);for(let n of Ar){let{high:t,hole:e}=n,i=t.x-t.w/2,s=t.x+t.w/2,r=t.z-t.d/2,a=t.z+t.d/2,o=e.x-e.w/2,l=e.x+e.w/2,c=e.z-e.d/2,h=e.z+e.d/2,u=(f,p,x,b)=>({x:(f+p)/2,z:(x+b)/2,w:p-f,d:b-x,h:t.h});fo.set(t,[u(i,s,r,c),u(i,s,h,a),u(i,o,c,h),u(l,s,c,h)])}var ad=(n,t,e)=>Math.abs(n.x-t.x)<t.w/2+e-1e-6&&Math.abs(n.z-t.z)<t.d/2+e-1e-6;function po(n,t,e=n.y){if(rn(n)||e<Pt-1e-5||Math.abs(n.x)<Sn-t)return;let i;for(let s of od)s.h<=e+1e-5&&Math.abs(n.x-s.x)<s.w*.5+t&&Math.abs(n.z-s.z)<s.d*.5+t&&(!fo.has(s)||fo.get(s).some(r=>ad(n,r,t)))&&(!i||i.h<s.h||s.host.kind==="office")&&(i=s);return i}function ed(n){let t=n.x<0?-1:1;return Ca.filter(e=>e.side===t).reduce((e,i)=>Math.abs(e.z-n.z)<Math.abs(i.z-n.z)?e:i)}function Wc(n){let t=Kf(n)??T0(n);if(t)return t;if(n.x<-10&&n.x>-18.5&&n.y<Pt&&n.z>9.05){if(n.z<Ot.parts)return"East End \xB7 Parts";if(n.z>Ot.bay)return"East End \xB7 Lift bay"}if(rn(n))return"Pharmacy stairs";if(n.y<Pt&&n.x>10&&n.x<=q.back&&n.z>q.storeNorth&&n.z<q.storeSouth)return"Pharmacy";if(n.climb?.ride)return n.climb.ride.ladder.tower.name+" \xB7 Ladder";if(n.y>=Pt-.001)return Ji(n)?.name??po(n,.32)?.label}function cd(n,t){return{x:n.x,z:n.approach,surface:t?n.high:n.low,ride:{ladder:n,up:t}}}function X0(n,t){if(!n.grounded||n.climb||n.y<Pt-.001)return null;for(let e of Ar){let i=Math.abs(n.y-e.low.h)<.01;if(!i&&Math.abs(n.y-e.high.h)>.01)continue;let s=(n.z-e.tower.z)*e.dir;if(!(-Math.cos(t)*e.dir<.56||Math.abs(n.x-e.x)>.64||s<.28||s>2.13))return cd(e,i)}return null}var V0=n=>{let t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function ld(n){let t=n.climb,{ladder:e}=t.ride,i=t.progress,s=V0(i/.2),r=V0((i-.8)/.2);n.x=t.from.x+(e.x-t.from.x)*s,n.z=t.from.z+(e.z-t.from.z)*s+(t.z-e.z)*r;let a=V0((i-.21)/.58);n.y=t.from.y+(t.surface.h-t.from.y)*a+.045*Math.sin(Math.PI*i)}function hd(n,t,e,i){let s=Math.sign(n.x),r=Math.hypot(t,e);if(t*s<.32*r||!r||n.y>=Pt||n.y<2.25)return null;let a=Sn-.32-Math.abs(n.x);if(a<-.03||a>i*t*s/r)return null;let o=n.z+Math.max(0,a+.27)*e/(t*s);return o<Me.north+.34||o>Me.south-.34?null:{x:s*(Sn+.52),z:o,surface:Ea[s===1?1:0]}}var mo=[],q0=[];function an(n,t,e,i,s,r=3.75,a=30){mo.push({x:n*(t+e)*.5,z:(i+s)*.5,w:e-t,d:s-i,h:a,bottom:r})}for(let{side:n,z:t}of Bs){if(an(n,10,10.45,-31,t-1.28,3.75,Pt+2.8),an(n,10,10.45,t+1.28,22,3.75,Pt+2.8),n>0?an(n,10,18.5,-31,22,Pt+2.8):(an(n,10,18.5,-31,-19,Pt+2.8),an(n,10,18.5,-5,22,Pt+2.8),an(n,10,18.5,-19,-5,11.1)),n===1){an(1,10.38,18.5,-31,q.stockNorth),an(1,10.38,18.5,q.south,22),an(1,q.back,18.5,q.stockNorth,q.south),an(1,10.38,q.end,q.rail,q.north,Pt,Pt+1.16),an(1,10.38,q.front,q.north,q.south),an(1,q.front,q.back,q.stockNorth,q.stockNorth+.76,Pt,Pt+2.46);continue}an(n,10.38,18.5,-31,-19),an(n,10.38,18.5,-5,t-3.96),an(n,10,10.55,-19,-5,Pt+2.8),an(n,10.38,18.5,t+3.96,22),an(n,15.87,18.5,t-3.96,t+3.96),an(n,14.76,15.9,t-2.31,t+2.31,Pt,Pt+1.05);for(let e of[-1,1])an(n,11.36,15.28,t+e*3.53-.44,t+e*3.53+.44,Pt,Pt+2.53)}for(let n of od)for(let t of fo.get(n)??[n])q0.push({...t,bottom:n.h-(n.host.kind==="awning"?1.12:.16)});for(let n of Ar){mo.push({x:n.x,z:n.plane,w:1.06,d:.074,bottom:n.low.h,h:n.high.h+.91});for(let t of[-1,1])mo.push({x:n.x+t*n.hole.w/2,z:n.z,w:.056,d:n.hole.d,bottom:n.high.h,h:n.high.h+.88})}var Vc=[...mo,...q0];function ud(n){if(n.climb?.ride)return 32;if(rn(n))return Pt+2.72;if(n.y<Pt-.001)return 1/0;if(Ji(n))return Pt+2.72;for(let t of q0)if(t.h>n.y+.01&&Math.abs(t.x-n.x)<=t.w*.5+.12&&Math.abs(t.z-n.z)<=t.d*.5+.12)return t.h-.23;return 32}function fd(n,t,e,i){let s=n.x,r=n.z,a=po(n,i),o=a?.host.kind==="escape"&&n.y-a.h<.95?a:void 0,l=c=>n.y<c.h-1e-4&&n.y+1.56>c.bottom&&Math.abs(n.x-c.x)<c.w/2+i-1e-6&&Math.abs(n.z-c.z)<c.d/2+i-1e-6;n.x+=t,o&&Math.abs(n.x)<Sn+i&&(n.x=Math.sign(s)*(Sn+i)),Vc.some(l)&&(n.x=s),n.z=Math.max(Me.north+i,Math.min(Me.south-i,n.z+e)),o&&Math.abs(n.z-o.z)>o.d/2-i&&(n.z=o.z+Math.sign(n.z-o.z)*(o.d/2-i)),Vc.some(l)&&(n.z=r)}function nd(n,t){return{x:n.x,z:n.approach,board:cd(n,t),fromY:t?n.low.h:n.high.h}}function Y0(n,t){let i=t.filter(s=>s.x*n.x>0).reduce((s,r)=>Math.abs(s.z-n.z)<Math.abs(r.z-n.z)?s:r);return{x:i.x-Math.sign(i.x)*(i.w/2+.49),z:i.z,roof:i}}function u1(n,t,e){let{x:i,z:s,roof:r}=Y0(t,e),a=n.grounded&&e.find(o=>n.x*t.x>0&&Math.abs(o.h-n.y)<.02&&ad(n,o,.27));if(a){let o=Math.sign(a.x);return{x:a.x+o*.51,z:a.z,fromY:a.h,board:{x:o*(Sn+.52),z:a.z,surface:Ea[o>0?1:0],leap:!0}}}return{x:i,z:s,fromY:0,board:{x:r.x,z:r.z,surface:r}}}function f1(n,t){let e=Ji(n),i=Ji(t),s=e??i;if(!s||e===i)return t;let r=!!e,a=s.side;return Math.abs(n.z-s.z)>.58?{x:a*(r?11.48:8.85),z:s.z}:{x:a*(r?8.85:11.48),z:s.z}}var dd={x:q.start+1,z:Mn},H0={x:(q.end+q.back)/2,z:Mn},Hc={x:H0.x,z:11.7},id=n=>n.x>=q.end&&n.z>q.rail-.42,Z0=n=>Ji(n)===Bs[1]||rn(n)?dd:null;function d1(n,t){return id(n)&&t.x<q.end+.34||id(t)&&n.x<q.end+.34?Hc:t}function Bc(n,t){let e=f1(n,t);if(Ji(n)===Bs[1])return d1(n,e);if(Ji(n))return e;let i=Math.sign(n.x)*8.03;return Math.abs(e.z-n.z)>1.02?Math.abs(n.x-i)>.18?{x:i,z:n.z}:{x:i,z:e.z}:e}function pd(n,t,e){let i=t.climb??t,s=t.climb?.surface.h??t.y,r=s>=Pt-.001?po({x:i.x,z:i.z,y:s},.32):void 0,a=n.y>=Pt-.001?po(n,.27):void 0,o=rn(i);if(rn(n))return o?i:r&&r.x>0?H0:{x:9.42,z:Mn};if(!a)return r?Z0(i)??u1(n,i,e):null;if(a===G0[1]&&(!r||r.x<0))return n.x<q.end+.34&&n.z<q.rail?Hc:n.z<q.north+.46?H0:o?i:dd;if(a===Ea[1]&&o)return Bc(n,Hc);let l=ed(n),c=Math.round((a.h-Pt)/sd),h=r&&r.x*n.x>0,u=h&&r.host.kind==="escape"?ed(r):null;if(c>0&&(!h||u!==l||r.h<a.h))return nd(Ar.find(f=>f.tower===l&&f.index===c),!1);if(!h)return Bc(n,{x:Math.sign(n.x)*6.26,z:5.35});if(u&&r.h>a.h){let f=nd(Ar.find(p=>p.tower===u&&p.index===c+1),!0);return c?f:Bc(n,f)}return c?i:Bc(n,i)}var Fi=window.dcStartup,Ra=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0||new URLSearchParams(location.search).get("touch")==="1",K0=new URLSearchParams(location.search).get("low")==="1",Cr=Ra||K0;async function $i(n,t){if(Fi.stopped())throw new Error("Startup interrupted");if(Fi.status(n,t),await new Promise(e=>setTimeout(e,20)),Fi.stopped())throw new Error("Startup interrupted")}var xo=n=>{let t=Math.min(1,Math.max(n,0));return t*t*(3-2*t)},Xc=class{constructor(){K(this,"sewerRelease",!1);K(this,"sewer",0);K(this,"ladder");K(this,"cover",0);K(this,"hatchOpening",!1);K(this,"hatchProgress",0);K(this,"released",!1);K(this,"door",0);K(this,"height",0);K(this,"destination",0);K(this,"travel",0);K(this,"riding",!1);K(this,"opening",!1);K(this,"tunnel",0)}get sewerOpen(){return this.sewer===1}get hatchOpen(){return this.hatchProgress===1}nearHatch(t){return t.y===0&&t.x>=xt.lip-2.35&&t.x<=xt.lip+.09&&vi(t.z)}get linked(){return this.tunnel===1}get busy(){return this.travel>0}docked(t){return!this.busy&&this.height===t&&this.door===1}get barriers(){let t=Jf.filter(e=>!this.docked(e.bottom));return this.hatchOpen||t.push(Yf),this.sewerOpen||t.push(...Fs),this.cover<1&&t.push({x:Be.x,z:Be.z,w:1.23,d:1.23,h:-.11,bottom:-.24,kind:"wall"}),this.linked?t:t.concat(xs)}action(t){if(t.climb||!t.grounded||this.busy||this.ladder)return"";if(t.y===-4.6&&!this.sewerRelease&&gs.some(i=>Math.abs(t.x-i.x)<1.26&&Math.abs(t.z-i.z)<2.1))return"Unlock sewer";if(this.sewerOpen&&Math.hypot(t.x-Be.x,t.z-Be.z)<1.49){if(t.y===-4.6&&t.x<-4.85)return"Climb up";if(t.y===0)return"Climb down"}if(!this.hatchOpening&&t.y===-4.6&&t.x>=xt.bottom-.02&&t.x<xt.bottom+1.58&&vi(t.z)||!this.hatchOpening&&this.nearHatch(t))return"Open hatch";let e=Wt(t)?-4.6:0;return e===-4.6&&!this.opening&&t.x<=-10&&t.x>=-12.35&&Math.abs(t.z-xe.z)<1.8?"Unlock tunnel":!Sr(t.z)||t.x>xe.front+2.35||t.y!==e?"":this.released?this.door<1?"":e!==this.height?"Call lift":t.x>xe.front-.72?"":e===0?"Ride to B1":"Ride to alley":"Unlock shutter"}hint(t){if(this.ladder)return this.ladder.up?"\u2191 Mercer Street":"\u2193 Sewer access";if(!this.sewerOpen&&t.y===0&&Math.hypot(t.x-Be.x,t.z-Be.z)<1.48)return"Release from B1 or Rialto";if(!this.sewerOpen&&Wt(t)&&!Mi(t)){for(let e of gs)if(Math.abs(t.x-e.x)<1.25&&Math.abs(t.z-e.z)<2.1)return this.sewerRelease?"Opening sewer gates":"Locked \xB7 "+e.label}return this.nearHatch(t)&&this.hatchOpening?this.hatchOpen?"\u2193 Rialto storage":"Opening hatch":t.y===0&&t.x>xt.lip&&t.x<xt.wall&&Math.abs(t.z-xt.z)<2.75&&!this.hatchOpening?"Hatch \xB7 Approach from alley":!this.linked&&Oc(t)?this.opening?"Unlocking\u2026":"Locked \xB7 Release at B1":this.opening&&!this.linked?"Releasing both doors":!Sr(t.z)||t.x>xe.front+2.35||t.climb?"":this.busy?(this.riding?"":"Calling \xB7 ")+(this.destination===0?"\u2191 Service Alley":"\u2193 B1 \xB7 Utilities"):this.released&&this.door<1?"Opening shutter":this.docked(Wt(t)?-4.6:0)&&t.x>xe.front-.72?"Step into lift":""}use(t){let e=this.action(t);if(!e)return!1;if(e==="Unlock sewer")this.sewerRelease=!0;else if(e==="Climb up"||e==="Climb down"){let{x:i,z:s,yaw:r,pitch:a}=t;this.ladder={up:e==="Climb up",time:0,x:i,z:s,yaw:r,pitch:a},this.riding=!0}else e==="Open hatch"?this.hatchOpening=!0:e==="Unlock shutter"?this.released=!0:e==="Unlock tunnel"?this.opening=!0:(this.riding=t.x<xe.front,this.destination=this.height===0?-4.6:0,this.travel=3.25);return!0}step(t,e){this.sewerRelease&&(this.sewer=Math.min(1,this.sewer+t/1.05));let i=this.ladder;if(i){i.time+=t;let a=Math.min(1,i.time/2.65),o=xo(a/.19),l=xo((a-.81)/.19),c=xo((a-.19)/.62),h=i.up?Math.PI/2:-Math.PI/2;return this.cover=Math.min(o,1-l),e.x=i.x+(Be.x-i.x)*o+(i.up?1.12:-1.14)*l,e.z=i.z+(Be.z-i.z)*o,e.y=-4.6*(i.up?1-c:c),e.yaw=i.yaw+Math.atan2(Math.sin(h-i.yaw),Math.cos(h-i.yaw))*o,e.pitch=i.pitch*(1-o)+(i.up?1.24:-1.31)*(o-l)-.08*l,e.vy=e.moving=0,e.grounded=a===1,a===1?(this.riding=!1,this.ladder=void 0,this.cover=0,!0):!1}if(this.hatchOpening&&(this.hatchProgress=Math.min(1,this.hatchProgress+t/.87)),this.opening&&(this.tunnel=Math.min(1,this.tunnel+t/1.12)),!this.busy)return this.released&&(this.door=Math.min(1,this.door+t/.92)),!1;this.travel=Math.max(0,this.travel-t);let s=3.25-this.travel;this.door=1-xo(s/.6)+xo((s-2.65)/.6);let r=this.destination===0?-4.6:0;return this.height=r+(this.destination-r)*xo((s-.6)/2.05),this.riding&&(e.y=this.height,e.moving=0,e.vy=0,e.grounded=!0),this.busy?!1:(this.riding=!1,this.door=1,!0)}};var Je=(n,t,e)=>Math.max(t,Math.min(e,n)),Gs=[{kind:"car",x:14.03,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:21.33,z:-21.29,w:2.15,d:4.7,h:1.5},{kind:"car",x:26.02,z:11.63,w:2.15,d:4.7,h:1.5},{kind:"bin",x:-26.45,z:11.76,w:1.65,d:3.3,h:1.4},{kind:"bin",x:19.54,z:5.47,w:1.65,d:3.3,h:1.4},{kind:"truck",x:4.35,z:1.2,w:2.55,d:5.75,h:2.55},{kind:"wreck",x:-3.65,z:-8.6,w:2.2,d:4.9,h:1.52},{kind:"car",x:-5.1,z:8.6,w:2.15,d:4.7,h:1.5},{kind:"car",x:5,z:-20.8,w:2.15,d:4.7,h:1.5},{kind:"wreck",x:4.9,z:17.3,w:2.2,d:4.9,h:1.5},{kind:"truck",x:-4.9,z:-25,w:2.55,d:5.75,h:2.55},{kind:"divider",x:2.6,z:-10.4,w:4.2,d:.66,h:.86},{kind:"divider",x:-.5,z:-22.5,w:3.5,d:.66,h:.86},{kind:"divider",x:-.5,z:18.7,w:4,d:.66,h:.86},{kind:"bin",x:-8.94,z:-2.6,w:1.65,d:3.3,h:1.4},{kind:"bin",x:-19.48,z:-6,w:1.65,d:3.3,h:1.4}],Ws=[[-7.12,15],[7.12,7.35],[-7.12,-2],[7.12,-10.1],[-7.12,-18.6],[7.12,-26]],ji=[...Gs,qf,...Ws.map(([n,t])=>({x:n,z:t,w:.4,d:.4,h:8,kind:"pole"})),...Tr.map(n=>({...n,kind:n.finish==="stairwell"?"stairwell":"wall"})),...ks];function Ke(n,t,e,i){return Math.abs(n-i.x)<i.w/2+e&&Math.abs(t-i.z)<i.d/2+e}var p1={crate:"Crate",bin:"Dumpster",counter:"Counter",desk:"Front desk",divider:"Barrier",sofa:"Sofa",table:"Table"},Hs=ji.flatMap(n=>{let{x:t,z:e,w:i,d:s,kind:r}=n;function a(o,l,c,h){return{host:n,x:t,z:e+(o+l)*.5,w:i,d:l-o,h:c,label:h}}return r==="car"?[a(-s/2,-.87,.925,"Hood"),a(-.87,1.14,1.51,"Car roof"),a(1.14,s/2,.978,"Trunk")]:r==="truck"?[a(-s/2,-.89,2.63,"Van roof"),a(-.89,1.23,2.31,"Cab roof"),a(1.23,s/2,1.404,"Hood")]:[{...n,host:n,label:p1[r]??""}]}),Rr=[...[...Ma,...P0,...ga,...ua,...da,...pa].map(n=>({...n,host:n,h:n.kind==="wall"?n.h:-4.6+n.h,label:n.kind==="crate"?"Crate":""})),...fa.flatMap(n=>{let t=n.side?-1:1;return[[-1.745,1.21,.978,"Trunk"],[-.135,2.01,1.51,"Car roof"],[1.61,1.48,.925,"Hood"]].map(([e,i,s,r])=>({host:n,x:n.x+t*Number(e),z:n.z,w:Number(i),d:n.d,h:-4.6+Number(s),label:String(r)}))})],m1=Hs.filter(n=>n.label),Dn=1e-6;function bo(n,t,e,i,s){let r=(i.x-i.w/2-s-n.x)*t,a=(i.x+i.w/2+s-n.x)*t,o=(i.z-i.d/2-s-n.z)*e,l=(i.z+i.d/2+s-n.z)*e,c=Math.max(0,Math.min(r,a),Math.min(o,l));return c<=Math.min(Math.max(r,a),Math.max(o,l))?c:1/0}function si(n,t,e,i=0){let s=1/(t.x-n.x||1e-9),r=1/(t.z-n.z||1e-9);if(Wt(n)||Wt(t)){if(Wt(n)!==Wt(t)){let a=Wt(n)?t:n,o=Wt(n)?n:t;return a.x<=xt.lip&&o.x>xt.lip&&o.x<xt.bottom&&vi(n.z,e)&&vi(t.z,e)?!0:a.x>=26.85&&o.x>=Jt.edge&&zs(n.z,e)&&zs(t.z,e)}for(let a of Rr)if(!(a.label&&i<0&&a.h<=i)&&bo(n,s,r,a,e)<=1)return!1;return!0}if(sn(n)||sn(t)){for(let a of Nc)if(a.h>i+1&&a.bottom<i+1&&bo(n,s,r,a,e)<=1)return!1;return!0}if(i>=Pt){for(let a of mo)if(a.bottom<=i+1.42&&a.h>i&&bo(n,s,r,a,e)<=1)return!1;return!0}for(let a of i>0?Hs:ji)if(a.h>i&&bo(n,s,r,a,e)<=1)return!1;return!0}function Pa(n,t,e=1/0){if(Wt(n)){let r;for(let a of Rr)a.label&&a.h<=e+Dn&&a.h>(r?.h??-4.6)&&Ke(n.x,n.z,t-Dn,a)&&(r=a);return r}let i=Vf(n);if(i)return i;if(rn(n))return rd(n.x);if(e>=Pt&&Number.isFinite(e)){let r=po({...n,y:e},t);if(r)return r}let s;for(let r of m1)r.h<=e+Dn&&r.h>(s?.h??0)&&Ke(n.x,n.z,t-Dn,r)&&(s=r);return s}function yo(n,t){return!n.label||n.h>t+Dn}function Ia(n,t,e,i,s,r=!1){if(Mi(n)||s?.hatchOpen&&n.x<=xt.lip+.055&&n.x+t>xt.lip&&vi(n.z,i)&&n.y>=0){n.x+=t,n.z=Je(n.z+e,xt.z-xt.half+i,xt.z+xt.half-i),n.y=zc(n.x),n.grounded=!0,n.vy=0;return}if(n.x+t<xe.front+i&&Sr(n.z,i)&&r&&s?.docked(Wt(n)?-4.6:0)){n.x=Math.max(xe.back+i,n.x+t),n.z=Je(n.z+e,xe.z-xe.half+i,xe.z+xe.half-i);return}if(Wt(n)){let l=Zn(n);if(n.x=Math.max(xe.front+i,n.x+t),!s?.hatchOpen&&vi(n.z)&&n.x<xt.bottom&&n.x>xt.lip&&(n.x=xt.bottom),!s?.linked)for(let h of xs)Ke(n.x,n.z,i-Dn,h)&&(n.x=h.x+Math.sign(n.x-h.x)*(h.w/2+i));if(n.x<Jt.edge&&zs(n.z,i)&&n.y>-1.7&&l>-1.7){(n.grounded||n.y<0)&&(n.y=0),md(n,0,e,i);return}for(let h of Rr)yo(h,n.y)&&Ke(n.x,n.z,i-Dn,h)&&(n.x=h.x+Math.sign(n.x-h.x)*(h.w/2+i));n.z+=e;for(let h of Rr)yo(h,n.y)&&Ke(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));if(!s?.sewerOpen)for(let h of Fs)Ke(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));if(!s?.linked)for(let h of xs)Ke(n.x,n.z,i-Dn,h)&&(n.z=h.z+Math.sign(n.z-h.z)*(h.d/2+i));I0(n,i,!0);let c=Zn(n);(n.grounded&&n.y<=l+Dn||n.y<c)&&(n.y=c,n.vy=0,n.grounded=!0);return}if(Hf(n,t,e,i))return;let o=rn(n);if(o?(n.x+=t,n.z=Je(n.z+e,q.north+i,q.south-i)):n.y>=Pt?fd(n,t,e,i):md(n,t,e,i),o||rn(n)){let l=Aa(n.x);(n.grounded||n.y<=l)&&(n.y=l,n.vy=0,n.grounded=!0)}}function md(n,t,e,i){let{north:s,east:r,west:a}=Me,o=n.x,l=n.z,c=()=>n.y>.36&&n.z>=Ot.bay&&n.x<-10&&wa.some(u=>n.y+1.6>u.bottom&&Ke(n.x,n.z,i,u)),h=zs(n.z,i);n.x=Je(n.x+t,a+i,h?r+.25:r-i),c()&&(n.x=o),n.y>1.56&&Math.abs(n.x)<10&&Math.abs(n.x)>Sn-i&&(n.x=Math.sign(n.x)*(Sn-i));for(let u of Hs)yo(u,n.y)&&Ke(n.x,n.z,i-Dn,u)&&(n.x=u.x+(n.x>u.x?1:-1)*(u.w/2+i));if(n.x>r-i){n.z=Je(n.z+e,Jt.top-Jt.half+i,Jt.top+Jt.half-i),n.x>=r&&n.grounded&&(n.y=Zn(n));return}n.z=Je(n.z+e,s+i,Sa(n.x)-i),c()&&(n.z=l);for(let u of Hs)yo(u,n.y)&&Ke(n.x,n.z,i-Dn,u)&&(n.z=u.z+(n.z>u.z?1:-1)*(u.d/2+i))}function La(n,t,e,i=.32,s=.83,r=1.68){if(Mi(n)||n.y>=Pt||rn(n)||sn(n))return null;let a=Wt(n)?Rr:Hs,o=Wt(n)?null:hd(n,t,e,s);if(o&&o.surface.h-n.y<=r)return o;let l=Math.hypot(t,e);if(l<.001)return null;t/=l,e/=l;let c=1/(t||1e-9),h=1/(e||1e-9),u,f=s;for(let d of a){if(!yo(d,n.y))continue;let m=bo(n,c,h,d,i-Dn);m<f&&(u=d,f=m)}if(!u?.label||u.h-n.y>r+Dn)return null;let p=u,x=(d,m,v)=>d+Je(v-d,-Math.max(0,m/2-i-.055),Math.max(0,m/2-i-.055)),b=x(p.x,p.w,n.x+t*(f+i+.39)),g=x(p.z,p.d,n.z+e*(f+i+.39));if((b-n.x)*t+(g-n.z)*e<.48*Math.hypot(b-n.x,g-n.z)||!Wt(n)&&(b<Me.west+i||b>Me.east-i||g<Me.north+i||g>Me.south-i))return null;for(let d of a)if(!(d===p||!yo(d,n.y))&&bo(n,1/(b-n.x||1e-9),1/(g-n.z||1e-9),d,i-Dn)<=1)return null;return{x:b,z:g,surface:p}}function Yc(n,t,e){n.climb={...t,from:{x:n.x,y:n.y,z:n.z},progress:0,duration:e},n.grounded=!1,n.vy=0}var qc=n=>{let t=Je(n,0,1);return t*t*(3-2*t)};function J0(n,t){let e=n.climb;e.progress=Math.min(1,e.progress+t/e.duration);let i=e.progress;if(e.leap){let s=qc(i);n.x=e.from.x+(e.x-e.from.x)*s,n.z=e.from.z+(e.z-e.from.z)*s,n.y=e.from.y+(e.surface.h-e.from.y)*qc(i/.79)+.34*Math.sin(i*Math.PI)}else if(e.ride)ld(n);else{let s=qc((i-.33)/.67);n.x=e.from.x+(e.x-e.from.x)*s,n.z=e.from.z+(e.z-e.from.z)*s,n.y=e.from.y+(e.surface.h-e.from.y)*qc(i/.72)+.064*Math.sin(i*Math.PI)}return i<1?!1:(n.y=e.surface.h,n.climb=null,n.grounded=!0,n.vy=0,!0)}function gd(n){if(n.x<xe.front+.4&&Sr(n.z))return Zn(n)+2.64;if(Wt(n))return Math.min(2.81,Zn(n)+3.59);let t=sn(n);if(t)return t===5&&n.z>-12?7.24:10.96;let e=ud(n);if(e!==1/0)return e+on(n.x,n.y);if(n.x>9.5&&n.x<10.58&&(n.z>=q.storeNorth&&n.z<=q.storeSouth||n.z>=q.north&&n.z<=q.south))return 2.6;let i=Ki(n);if(i===4&&n.z>Ot.bay){let s=3.15;for(let r of wa)Ke(n.x,n.z,.325,r)&&(s=Math.min(s,r.bottom+on(n.x,n.y)-.065));return s}return i===6?2.82:i===5||i===1?2.62:i!==0&&i!==7&&i!==3?2.76:i===0&&Math.abs(n.x)>7.33?2.98:30}function xd(n,t){return Math.max(.89,Math.min(t,gd(n)-on(n.x,n.y)-n.y))}function Zc(n,t,e){let i=n.y;n.vy-=18*t,n.y+=n.vy*t;let r=Pa(n,e,i)?.h??Zn(n),a=Math.max(r,gd(n)-1.58);n.y>a&&n.vy>0&&(n.y=Math.max(i,a),n.vy=0),n.grounded=n.y<=r,n.grounded&&(n.y=r,n.vy=0)}var za=1/90,bd=24,Fa=1.35,tu=3;function cn(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}var Da=.51,Ua=.153,vd=()=>({melee:!1,side:0,forward:0,sprint:!1,duck:!1,jump:!1,fire:!1,reload:!1,aim:!1});function Kc(n){let t=n.climb?Math.sin(n.climb.progress*Math.PI):0;return n.scale*(1-.24*t-(n.y>1.1&&Ki(n)===6?.16:0))}var Na=(Me.east-Me.west)*2-1,Md=(Ot.back-Me.north)*2-1,Qi=Na*Md,Jc=127,Sd=94,vo=Qi+Jc*Sd,Mo={x:Me.west+.5,z:Me.north+.5,w:Na,h:Md,start:0},Pr={x:xe.front,z:-23.5,w:Jc,h:Sd,start:Qi},Oi=Array.from({length:vo},(n,t)=>{let{x:e,z:i,w:s,start:r}=t<Qi?Mo:Pr;return{x:e+(t-r)%s*.5,z:i+Math.floor((t-r)/s)*.5,y:r?-4.6:0}}),wd=[...xa,...Ma],Xs=Oi.map((n,t)=>t<Qi?n.z<Sa(n.x)&&!ji.some(e=>Ke(n.x,n.z,.31,e)):N0(n,.31)&&!wd.some(e=>Ke(n.x,n.z,.31,e))),g1=Oi.map((n,t)=>t>=Qi&&Mi(n)&&n.x===xt.lip+.5),x1=Oi.map((n,t)=>t>=Qi&&Fs.some(e=>Ke(n.x,n.z,.27,e))),b1=Oi.map((n,t)=>t>=Qi&&xs.some(e=>Ke(n.x,n.z,.27,e))),j0=new Int16Array(vo*4).fill(-1);function So(n,t){for(let e=n*4;e<n*4+4;e++)if(j0[e]===-1){j0[e]=t;return}throw new Error("Extra navigation edge")}for(let n=0;n<vo;n++)if(Xs[n]){let{start:t,w:e}=n<Qi?Mo:Pr;for(let i of[n-1,n-e])i<t||!Xs[i]||Math.abs(Oi[i].x-Oi[n].x)>.5||si(Oi[n],Oi[i],.27)&&(So(n,i),So(i,n))}for(let n=xt.z-1;n<=xt.z+1;n+=.5){let t=(n-Mo.z)*2*Na+(xt.lip-Mo.x)*2,e=Qi+(n-Pr.z)*2*Jc+(xt.lip+.5-Pr.x)*2;vi(n,.31)&&Xs[t]&&Xs[e]&&(So(t,e),So(e,t))}for(let n=-17;n<=-15.5;n+=.5){let t=(n-Mo.z)*2*Na+Na-1,e=Qi+(n-Pr.z)*2*Jc+(Jt.edge-Pr.x)*2;Xs[t]&&Xs[e]&&zs(n,.31)&&(So(t,e),So(e,t))}function $0(n){let t=Wt(n),e=t?Pr:Mo,i=Je(Math.round((n.x-e.x)*2),0,e.w-1),s=Je(Math.round((n.z-e.z)*2),0,e.h-1),r=e.start+i+s*e.w;if(Xs[r])return r;let a=(t?xa:ji).some(c=>Ke(n.x,n.z,0,c)),o=1/0,l=-1;for(let c=Math.max(0,s-5);c<=Math.min(e.h-1,s+5);c++)for(let h=Math.max(0,i-5);h<=Math.min(e.w-1,i+5);h++){let u=e.start+c*e.w+h;if(!Xs[u])continue;let f=Oi[u],p=(n.x-f.x)**2+(n.z-f.z)**2;if(p<o){let x=p+(a||si(n,f,0)?0:12);x<o&&(o=x,l=u)}}if(l<0)throw new Error("Position outside walkable map");return l}var Q0=class{constructor(){K(this,"next",new Int16Array(vo));K(this,"queue",new Int16Array(vo));K(this,"cost",new Int16Array(vo));K(this,"sewerOpen",!1);K(this,"hatchOpen",!1);K(this,"linked",!1);K(this,"from",-1);K(this,"lastLower",!1);K(this,"lastX",1/0);K(this,"lastZ",1/0)}update(t){if(this.lastX===t.x&&this.lastZ===t.z&&this.lastLower===Wt(t))return;this.lastLower=Wt(t),this.lastX=t.x,this.lastZ=t.z;let e=$0(t);if(this.from===e)return;this.from=e,this.next.fill(-1),this.cost.fill(-1),this.next[e]=e,this.cost[e]=0,this.queue[0]=e;let i=1;for(let s=0;s<i;s++){let r=this.queue[s];for(let a=r*4;a<r*4+4;a++){let o=j0[a];if(o===-1)break;this.next[o]!==-1||!this.sewerOpen&&x1[o]||!this.hatchOpen&&g1[o]||!this.linked&&b1[o]||(this.next[o]=r,this.cost[o]=this.cost[r]+1,this.queue[i++]=o)}}}distance(t,e){return this.update(e),this.cost[$0(t)]*.5}target(t,e){if(!this.linked&&!this.sewerOpen&&ma(t)!==ma(e)&&(e={x:-26.8,z:16,...ma(t)?{y:-4.6}:{}}),si(t,e,.27))return e;this.update(e);let i=$0(t);for(let s=0;s<7;s++){let r=this.next[i];if(r<0||r===i||!si(t,Oi[r],.26999))break;i=r}return Oi[i]}};function _o(n,t,e,i,s,r){let a=(r.x-r.w/2-n.x)/(e||1e-9),o=(r.x+r.w/2-n.x)/(e||1e-9),l=(r.z-r.d/2-n.z)/(s||1e-9),c=(r.z+r.d/2-n.z)/(s||1e-9),h=r.bottom!==void 0&&r.bottom<0?.15:on(r.x),u=((r.bottom===void 0?0:r.bottom+h)-t)/(i||1e-9),f=(r.h+h-t)/(i||1e-9),p=Math.max(.01,Math.min(a,o),Math.min(l,c),Math.min(u,f));return p<=Math.min(Math.max(a,o),Math.max(l,c),Math.max(u,f))?p:1/0}var yd=Hs.filter(n=>Math.abs(n.x)<6.1&&(n.label==="Car roof"||n.label==="Van roof")),_d=[...Hs.filter(n=>n.host.kind!=="stairwell"&&n.host.kind!=="hatch"),...Nc,...Vc,...wa,...Gc,...jf,...Rr.filter(n=>n.host.kind!=="wall").map(n=>({...n,bottom:-4.6}))],y1=[{x:-26.3,z:11.7,y:-4.6},{x:-11.2,z:21.1,y:-4.6},{x:-25.8,z:20.6,y:-4.6},{x:-11.1,z:10.9,y:-4.6}],_1=[{x:11,z:-22.85},{x:25.75,z:-22.8},{x:11.02,z:9.72},{x:25.96,z:9.68}].map(n=>({...n,y:-4.6})),wo=class{constructor(t=!1){K(this,"freight",new Xc);K(this,"task","search");K(this,"notice",0);K(this,"holdRail",0);K(this,"p",{x:-.55,z:12,y:0,yaw:0,pitch:-.046,eye:1.59,vy:0,grounded:!0,hp:100,charge:bd,cool:0,reload:0,hurt:0,inv:0,aim:0,bob:0,moving:0,kick:0,flash:0,hit:0,critical:!1,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0});K(this,"mobs",[]);K(this,"flow",new Q0);K(this,"rand",cn(606));K(this,"time",0);K(this,"kills",0);K(this,"wave",1);K(this,"pending",5);K(this,"delay",2.8);K(this,"spawnIn",0);K(this,"serial",0);K(this,"stepAt",2);K(this,"endless",!1);K(this,"mode","survival");K(this,"state","running");K(this,"effects",[]);t&&(this.mode="field",this.delay=0,this.pending=0,this.wave=0)}useFreight(){return this.state!=="running"||!this.freight.use(this.p)?!1:(this.effect(this.freight.busy||this.freight.ladder?"motor":"unlock"),!0)}get capacity(){return this.task==="open"?36:bd}get objective(){return this.task==="open"?"Truck 04 open \xB7 36 charge":this.task==="carrying"?"Key found \xB7 Rear of Truck 04":"Truck 04 locked"}get atTruck(){let t=this.p;return!Wt(t)&&t.y<.7&&t.z<Kn.z&&Math.abs(t.x-Kn.x)<1.54&&Kn.z-t.z<1.94}checkKey(t){this.notice=Math.max(0,this.notice-t);let e=this.p;!e.grounded||e.climb||(this.task==="search"&&Math.abs(e.y-go.y)<.08&&Math.hypot(e.x-go.x,e.z-go.z)<1.38?(this.task="carrying",this.effect("key"),this.notice=3.4):this.task==="carrying"&&this.atTruck&&(this.task="open",e.charge=this.capacity,e.reload=0,this.effect("unlock"),this.notice=3.4))}truckTest(){return this.task!=="carrying"||!this.relocate(0)?!1:(Object.assign(this.p,{x:Kn.x-1.16,z:Kn.z-4.16,yaw:Math.PI-.27,pitch:-.033}),!0)}get remaining(){return this.pending+this.mobs.filter(t=>t.hp>0).length}effect(t,e=this.p,i=0){this.effects.push({kind:t,x:e.x,y:i,z:e.z})}add(t,e,i=0){let s={x:t,z:e,y:i,vy:0,grounded:!0,climb:null,stagger:0,shoveX:0,shoveZ:0,id:++this.serial,yaw:Math.atan2(this.p.x-t,this.p.z-e),hp:90,walk:this.rand()*6.28,dead:0,bite:.7,wind:0,pain:0,pace:1.15+Math.min(1.65,this.wave*.21)+this.rand()*.57,scale:.94+this.rand()*.12};return this.mobs.push(s),s}spawn(){let t=this.p,e=Wt(t)&&(!R0(t)||this.freight.sewerOpen)?[...k0,..._1,...y1]:k0;if(this.freight.riding)return!1;let i=e.filter(u=>this.wave!==1||Math.abs(t.x)>9.8||Math.abs(u.x)<10).filter(u=>Math.hypot(u.x-t.x,u.z-t.z)>(ma(t)&&!this.freight.linked?6.5:10)&&!this.mobs.some(f=>Math.hypot(f.x-u.x,f.z-u.z)<.8));if(!i.length)return!1;let s=sn(t)?oo:t.y>=Pt||t.climb?.ride?Z0(t)??Y0(t,yd):t,r=i.map(u=>({o:u,d:this.flow.distance(u,s)})).filter(u=>u.d>0).sort((u,f)=>u.d-f.d);if(!r.length)return!1;let a=r.filter(u=>u.d<Math.max(33,r[0].d+9)).map(u=>u.o),o=a.filter(u=>(u.x-t.x)*Math.sin(t.yaw)-(u.z-t.z)*Math.cos(t.yaw)>6),l=o.length&&(this.serial<3||this.rand()<.56)?o:a,c=l[Math.floor(this.rand()*l.length)],h=this.add(c.x,c.z,c.y);return this.effect("growl",h),!0}summon(){if(this.mode!=="field"||this.freight.riding||this.remaining>=12)return;let t=this.p;if(Mi(t)||sn(t)||t.y>=Pt||rn(t)||t.climb?.ride){this.spawn();return}if(Wt(t)){for(let e of[9,6,4,2]){let i={x:t.x+e*Math.sin(t.yaw),z:t.z-e*Math.cos(t.yaw),y:-4.6};if(i.x>xe.front+.32&&N0(i,.32)&&!this.freight.barriers.some(s=>_o(t,t.y+1.55,i.x-t.x,0,i.z-t.z,s)<1)&&si(t,i,.32)&&!wd.some(s=>Ke(i.x,i.z,.32,s))&&!this.mobs.some(s=>Math.hypot(i.x-s.x,i.z-s.z)<.72)){this.add(i.x,i.z,Zn(i));return}}this.spawn();return}for(let e of[9,6,4,2]){let i=t.x+e*Math.sin(t.yaw),s=t.z-e*Math.cos(t.yaw);if(!rn({x:i,z:s})&&Math.abs(i)<Me.east-.4&&s>-30.5&&s<Sa(i)-.4&&si(t,{x:i,z:s},.37,t.y)&&!ji.some(r=>Ke(i,s,.32,r))&&!this.mobs.some(r=>Math.hypot(i-r.x,s-r.z)<.7)){this.add(i,s);return}}this.spawn()}relocate(t){if(this.mode!=="field"||!Number.isInteger(t)||!Ln[t])return!1;this.freight.ladder=void 0,this.freight.cover=0,this.freight.riding=!1,this.holdRail=0,this.notice=0;let{x:e,z:i,yaw:s}=Ln[t].arrival??Ln[t];return Object.assign(this.p,{x:e,z:i,yaw:s,y:0,vy:0,pitch:Ln[t].arrival?.pitch??-.046,grounded:!0,hurt:0,kick:0,hit:0,flash:0,moving:0,aim:0,eye:1.59,cool:0,reload:0,charge:this.capacity,climb:null,grab:0,land:0,swing:0,punchQueue:0,impact:0,altitude:0,critical:!1}),this.mobs.length=0,this.effects.length=0,!0}practice(){return this.relocate(0)?(Object.assign(this.p,{x:-3.39,z:8.7,yaw:-Math.PI/2,pitch:-.267}),this.add(-8.5,8.7),!0):!1}nextWave(){this.state="running",this.wave++,this.pending=Math.min(30,2+this.wave*3),this.delay=5,this.spawnIn=0,this.p.hp=100,this.p.charge=this.capacity,this.p.reload=0,this.effect("clear")}shoot(){let t=this.p;t.charge--,t.cool=.148,t.kick=1,t.flash=.075,this.effect("shot");let e=Math.sin(t.yaw)*Math.cos(t.pitch),i=-Math.cos(t.yaw)*Math.cos(t.pitch),s=Math.sin(t.pitch),r=t.y+t.eye+on(t.x,t.y),a=60,o,l=!1;for(let h of this.freight.barriers)a=Math.min(a,_o(t,r,e,s,i,h));for(let h of _d)a=Math.min(a,_o(t,r,e,s,i,h));for(let h of this.mobs)if(h.hp>0){let u=Kc(h);for(let[f,p,x]of[[1.59,.224,.245],[1.09,.345,.49],[.47,.27,.5]]){let b=p*h.scale/(x*u),g=h.x-t.x,d=(f*u+h.y+on(h.x,h.y)-r)*b,m=h.z-t.z,v=e*e+s*s*b*b+i*i,M=g*e+d*s*b+m*i,S=M*M-v*(g*g+d*d+m*m-(p*h.scale)**2);if(S<0)continue;let y=(M-Math.sqrt(S))/v;y>0&&y<a&&(a=y,o=h,l=f>1.4)}}let c={x:t.x+e*a,z:t.z+i*a};o?(o.hp-=l?100:34,o.pain=.15,t.hit=.16,t.critical=l,o.hp<=0?(this.kills++,this.effect("kill",c,r+s*a)):this.effect("hit",c,r+s*a)):this.effect("impact",c,r+s*a)}climbTarget(){let t=this.p;if(!t.grounded||t.climb||t.swing>0)return null;let e=X0(t,t.yaw);return e||(t.pitch>.79?null:La(t,Math.sin(t.yaw),-Math.cos(t.yaw),.32,this.standing()?.label==="Hood"?1.15:.83))}standing(){let t=this.p;return t.grounded&&t.y>Zn(t)+.01?Pa(t,.32,t.y):void 0}beginClimb(t){let e=this.p,i=t.surface.h-e.y;e.grab=0,Yc(e,t,t.ride?.up?1.34:t.ride?1.14:.21+.166*i),this.effect("climb")}traverse(t,e){let i=this.p,s=!t.duck,a=(t.duck?2.2:t.aim?2.6:t.sprint&&!t.fire&&!i.swing?6.55:4.1)*e/Math.max(1,Math.hypot(t.side,t.forward)),o=Math.cos(i.yaw),l=Math.sin(i.yaw),c=(t.side*o+t.forward*l)*a,h=(t.side*l-t.forward*o)*a;this.holdRail&&(t.forward<.2||-o*this.holdRail<.56||Math.abs(t.side)>.35?this.holdRail=0:(c=0,h=0));let u=Math.hypot(c,h)>.002;if(!i.climb&&!i.swing&&i.grounded&&s&&!this.holdRail&&t.forward>.38){let f=X0(i,i.yaw);f?.ride&&Math.abs(i.x-f.ride.ladder.x)<.42&&(i.z-f.ride.ladder.tower.z)*f.ride.ladder.dir>.79&&this.beginClimb(f)}if(t.jump&&!Mi(i)&&i.grounded&&s&&!i.climb){let f=t.forward>=-.1?this.climbTarget():null;f&&(f.ride||!u||f.surface.h-i.y>1.02||["car","truck"].includes(f.surface.host.kind))?this.beginClimb(f):(i.vy=6.2,i.grounded=!1,i.grab=.54,i.altitude=i.y)}if(!i.climb&&u&&s&&!i.swing){if(i.grab>0&&t.forward>.15){let f=La(i,c,h,.32,i.altitude>=2.25?.64:.27);f&&f.surface.h-i.altitude>1.02&&f.surface.h-i.altitude<=(f.surface.host.kind==="awning"?2.56:1.68)&&this.beginClimb(f)}else if(i.grounded&&i.y>Zn(i)+.5){let f=this.standing();if(f?.host.kind==="car"||f?.host.kind==="truck"){let p=La(i,c,h,.32,.06,.7);p&&p.surface.host===f.host&&this.beginClimb(p)}}}if(i.grab=Math.max(0,i.grab-e),i.climb){let f=i.climb,p=Math.floor(f.progress*6);J0(i,e)?(this.holdRail=f.ride&&t.forward>.2?f.ride.ladder.dir:0,i.land=.72,this.effect("land")):f.ride&&Math.floor(f.progress*6)!==p&&this.effect("rung"),i.moving*=Math.exp(-14*e)}else{let f=i.vy,p=i.x,x=i.z;Zc(i,e,.32),i.grounded&&(i.grab=0,f<-3.1&&(i.land=Math.min(1,-f*.12),this.effect("land"))),Ia(i,c,h,.32,this.freight,!0);let b=Math.hypot(i.x-p,i.z-x);i.bob+=b*3.5,i.moving+=((i.grounded?Math.min(1,b/e*.22):0)-i.moving)*e*13,i.grounded&&i.bob>this.stepAt&&(this.stepAt=i.bob+Math.PI,this.effect("step"))}i.eye=xd(i,i.eye+((t.duck?1.04:1.59)-i.eye)*e*14)}strike(){let t=this.p,e=Math.sin(t.yaw),i=Math.cos(t.yaw),s=1/0,r;for(let l of this.mobs){if(l.hp<=0)continue;let c=l.x-t.x,h=l.z-t.z,u=Math.hypot(c,h),f=l.y+on(l.x,l.y)-t.y-on(t.x,t.y),p=(e*c-i*h)/Math.max(.001,u);if(u>1.83||p<.59||Math.abs(f)>1.65||Math.hypot(u,f*.72)>1.94)continue;let x=f+1.32*Kc(l)-t.eye;if(Math.abs(Math.atan2(x,u)-t.pitch)>1.16)continue;let b=u+(.98-p)*.86;if(b>=s)continue;let g=t.y+on(t.x,t.y)+t.eye;this.freight.barriers.some(d=>_o(t,g,c,x,h,d)<.98)||_d.some(d=>_o(t,g,c,x,h,d)<.98)||(r=l,s=b)}if(!r)return;let a=r;a.hp-=50,a.wind=0,a.bite=Math.max(.67,a.bite),a.pain=.15,a.stagger=.35;let o=Math.max(.01,Math.hypot(a.x-t.x,a.z-t.z));a.shoveX=(a.x-t.x)/o*3.95,a.shoveZ=(a.z-t.z)/o*3.95,t.hit=.175,t.impact=.13,t.critical=!1,a.hp<=0&&this.kills++,this.effect(a.hp<=0?"finish":"strike",a,a.y+on(a.x,a.y)+1.34)}actions(t,e){let i=this.p;if(t.melee?i.punchQueue=.135:i.punchQueue=Math.max(0,i.punchQueue-e),!i.climb){if(!i.swing&&i.punchQueue>0&&(i.swing=Da,i.punchQueue=0,this.effect("swing")),i.swing>0){let s=i.swing;i.swing=Math.max(0,i.swing-e),s>Da-Ua&&i.swing<=Da-Ua&&this.strike();return}i.reload>0?(i.reload=Math.max(0,i.reload-e),i.reload||(i.charge=this.capacity,this.effect("ready"))):t.reload&&i.charge<this.capacity||!i.charge&&!i.cool?(i.reload=Fa,this.effect("reload")):t.fire&&!i.cool&&this.shoot()}}tick(t,e=za){if(this.state!=="running")return;this.time+=e;let i=this.p;for(let a of["cool","hurt","inv","hit","flash","impact"])i[a]=Math.max(0,i[a]-e);i.kick*=Math.exp(-e*19),i.land*=Math.exp(-15*e);let s=this.freight.ladder;s&&s.time>.5&&s.time<2.15&&Math.floor(s.time*4)!==Math.floor((s.time+e)*4)&&this.effect("rung"),this.freight.step(e,i)&&this.effect("key"),(this.freight.sewerOpen!==this.flow.sewerOpen||this.freight.linked!==this.flow.linked||this.freight.hatchOpen!==this.flow.hatchOpen)&&(this.flow.sewerOpen=this.freight.sewerOpen,this.flow.hatchOpen=this.freight.hatchOpen,this.flow.linked=this.freight.linked,this.flow.from=-1,this.flow.lastX=1/0),this.freight.riding||this.traverse(t,e),this.checkKey(e),this.freight.ladder||this.actions(t,e),i.aim+=((t.aim&&!i.reload&&!i.swing&&!i.climb?1:0)-i.aim)*e*15,this.delay>0?(this.delay=Math.max(0,this.delay-e),this.delay||this.effect("wave")):this.pending&&(this.spawnIn-=e)<=0&&this.mobs.length<14&&this.spawn()&&(this.pending--,this.spawnIn=Math.max(.42,1.35-this.wave*.13));let r=i.climb?.surface??(i.y>Zn(i)+.15?Pa(i,.32,i.y):void 0);for(let a of this.mobs){if(a.hp<=0){if(a.climb){let M=a.climb;a.y<M.surface.h&&(a.x=M.from.x,a.z=M.from.z),a.climb=null}a.grounded||Zc(a,e,.27),a.stagger=0,a.pain=0,a.dead+=e;continue}if(a.pain=Math.max(0,a.pain-e),a.stagger=Math.max(0,a.stagger-e),a.climb){!a.stagger&&J0(a,e)&&(a.bite=.34);continue}if((a.y!==0||Wt(a))&&Zc(a,e,.27),a.stagger>0){Ia(a,a.shoveX*e,a.shoveZ*e,.27,this.freight);let M=Math.exp(-9*e);a.shoveX*=M,a.shoveZ*=M;continue}let o=Math.hypot(a.x-i.x,a.z-i.z),l=Math.max(i.y,a.y),c=!this.freight.riding&&Math.abs(a.y-i.y)<1.09&&(this.freight.sewerOpen||!Wt(a)||!Fs.some(M=>_o(a,a.y+1,i.x-a.x,0,i.z-a.z,M)<1)),h=sn(a),u=sn(i)&&!h,f=h||u&&!Wt(a)&&a.y<1.2&&Math.abs(a.x-oo.x)<.58&&a.z<-12&&a.z>=-13.9,p=f?Gf(a,i):u&&a.y<Pt&&!rn(a)?oo:rn(i)||rn(a)||i.y>=Pt||a.y>=Pt||i.climb?.ride?pd(a,i,yd):null;if(p?.board&&a.grounded&&!a.wind&&Math.hypot(a.x-p.x,a.z-p.z)<.54&&Math.abs(a.y-p.fromY)<.08){let M=p.board;a.yaw=M.ride?M.ride.ladder.dir>0?0:Math.PI:Math.atan2(M.x-a.x,M.z-a.z),Yc(a,M,M.ride?1.95:M.leap?1.09:1.38),this.effect("scramble",a);continue}let x=!p&&r&&a.y>Zn(a)&&Pa(a,.27,a.y)?.host===r.host;if(!p&&r&&!a.wind&&a.grounded&&(x||r.h>a.y+.03)&&Wt(a)===Wt(i)&&Ke(a.x,a.z,.95,r.host)){let M=La(a,i.x-a.x,i.z-a.z,.27,.65,2.68);if(M&&M.surface.host===r.host){a.yaw=Math.atan2(i.x-a.x,i.z-a.z),Yc(a,M,.58+.34*(M.surface.h-a.y)),this.effect("scramble",a);continue}}let b=p?f||rn(a)||a.y>=Pt||a.y>0&&si(a,p,.26999,a.y)?p:this.flow.target(a,p):x||a.y>Zn(a)&&si(a,i,.26999,a.y)?i:this.flow.target(a,i),g=Math.atan2(b.x-a.x,b.z-a.z);if(a.yaw+=Math.atan2(Math.sin(g-a.yaw),Math.cos(g-a.yaw))*e*11,a.bite-=e,a.wind>0){if(a.wind=Math.max(0,a.wind-e),a.wind===0&&o<1.6&&i.inv===0&&c&&si(a,i,0,l)&&this.mode==="survival"&&(i.hp=Math.max(0,i.hp-20),i.hurt=.52,i.inv=.64,this.effect("hurt",a),!i.hp)){this.state="lost";return}}else o<1.28&&a.bite<=0&&c&&si(a,i,0,l)&&(a.bite=1.45,a.wind=.34,this.effect("growl",a));let d=(a.pain>0?.18:a.wind?.35:1)*a.pace,m=0,v=0;(o>1.06||b!==i)&&(m=d*Math.sin(g),v=d*Math.cos(g),a.walk+=d*e*4.3);for(let M of this.mobs)if(M.hp>0&&M!==a&&Math.abs(M.y-a.y)<.8&&!p?.board){let S=a.x-M.x,y=a.z-M.z,_=Math.hypot(S,y);_<.75&&_>0&&(m+=S/_*(.75-_)*4,v+=y/_*(.75-_)*4)}if(Ia(a,m*e,v*e,.27,this.freight),o<.73&&c&&si(a,i,0,l)){let M=Math.atan2(i.x-a.x,i.z-a.z);Ia(a,-Math.sin(M)*(.73-o),-Math.cos(M)*(.73-o),.27,this.freight)}}this.mobs=this.mobs.filter(a=>a.dead<2.4),!this.remaining&&this.mode==="survival"&&(this.wave===tu&&!this.endless?(this.state="won",this.effect("clear")):this.nextWave())}};var v1=[[-3,4],[-14.22,2],[-14.27,-12],[-23,-3.2],[-14.25,16],[14.25,-3],[19.47,-17],[22.74,8],[14.25,11]];function Td(n,t,e,i,s="search",r=!1,a=!1){let o=n.getContext("2d"),l=Me.east-Me.west,c=Ot.back-Me.north,h=Me.south-Me.north;n.width=(l+4)*20,n.height=(c+4)*20,o.setTransform(20,0,0,20,n.width/2,(-Me.north+2)*20);function u(g,d,m,v,M,S){o.fillStyle=M,o.fillRect(g-m/2,d-v/2,m,v),S&&(o.lineWidth=.09,o.strokeStyle=S,o.strokeRect(g-m/2,d-v/2,m,v))}function f(g,d,m,v){o.beginPath(),o.arc(g,d,m,0,2*Math.PI),o.fillStyle=v,o.fill()}let p=Wt(t),x=[];if(p){let T=function(E){o.beginPath(),o.moveTo(S,y-_),o.arc(M,m.z,zi,-Math.PI/2,0),o.arc(M,v.z,zi,0,Math.PI/2),o.lineTo(ke.east,w+_),E?o.lineTo(ke.east,v.z):o.moveTo(ke.east,v.z),o.lineTo(M,v.z),o.lineTo(M,m.z),o.lineTo(S,m.z)};var b=T;let g=Math.min(n.width/74,n.height/54),d=2;o.setTransform(g,0,0,g,n.width/2-d*g,n.height/2),u((Yn.west+Yn.east)/2,(Yn.north+Yn.south)/2,Yn.east-Yn.west,Yn.south-Yn.north,"#624332","#deac67"),u((xt.lip+xt.bottom)/2,xt.z,xt.bottom-xt.lip,xt.half*2,"#9a8156");for(let E=0;E<9;E++)u(xt.lip+.29+E*.675,xt.z,.12,2.24,"#f1d2a1");for(let E of _a)u(E.x,E.z,E.w,E.d,"#e3c397");for(let E of wr)u(E.x,E.z,E.w,E.d,"#31625c");for(let E of va)u(E.x,E.z,E.w,E.d,"#94c1b5");for(let E of ho)u(E.x,E.z,E.w,E.d,E.x<-10?"#564735":"#385057");for(let E of ya)u(E.x,E.z,E.w,E.d,"#c6cfc8");u(-29.4,xe.z,3.8,3.2,"#97723e","#ffce7e"),u((ke.east+ke.west)/2,Jt.end,ke.east-ke.west,ke.south-ke.north,"#2c3e46");for(let{x:E,z:A}of co)u(E,A,5.1,2.66,A<Jt.end?"#234f61":"#624132","#b6bab0");let[m,v]=lo,{inside:M,edge:S,top:y,half:_,end:w}=Jt;T(!0),o.fillStyle="#556769",o.fill(),T(!1),o.strokeStyle="#c6cfc8",o.lineWidth=.2,o.stroke();for(let E of ba)u(E.x,E.z,E.w,E.d,"#c6cfc8");for(let E of xa)u(E.x,E.z,E.w,E.d,E.kind==="crate"?"#926b40":E.kind==="car"?"#18272c":"#d4aa49","#c3b08d");o.font="bold 2.45px sans-serif",o.textBaseline="middle",o.textAlign="center",o.fillStyle="#aaddeb",o.fillText("P2",18.5,-26),o.fillText("\u2191 P1",30.5,-20),o.fillText("\u2191 N",-29,-21),o.fillStyle="#ffce87",o.fillText("B1",-31,21),o.font="bold 1.86px sans-serif",o.fillText("PUMPS",-28,2),o.fillText("\u2191 ST",-9.6,-1.3),u(Be.x,Be.z,1.32,1.32,"#84ffe1"),o.font="bold 2.45px sans-serif",o.fillText("RIALTO",-15,-22);for(let E of gs)u(E.x,E.z,2.26,.59,a?"#83ffcf":"#ff623c");o.fillStyle="#ffce87",o.fillText("LIFT",-29.4,12),o.fillStyle=r?"#8bf4d3":"#ff9070";for(let E of xs)u(E.x,E.z,.68,3,r?"#8bf4d3":"#ff684a");o.font="bold 2.04px sans-serif",o.fillText(r?"TUNNEL OPEN":"LOCKED",2.8,-10.7),n.onclick=i?E=>{let A=n.getBoundingClientRect(),I=d+((E.clientX-A.x)/A.width-.5)*n.width/g,D=((E.clientY-A.y)/A.height-.5)*n.height/g;Math.hypot(I-29.3,D+18)<2.4&&i(6)}:null}else{u(0,-4.5,l,h,"#34444a","#9eaeac"),u(0,-4.5,12.8,h,"#253136");for(let m=-29;m<22;m+=4)u(0,m,.126,1.93,"#869596");for(let m=-25;m<=25;m+=5)u(m,-4.5,.043,h,"#a0bec123");for(let m=-30;m<=20;m+=5)u(0,m,l,.043,"#a0bec123");for(let m of Os){let{side:v,z:M,size:S}=m,y=Ki({x:v*14.25,z:M});u(v*14.25,M,8.5,["hotel","garage","diner"].includes(m.id)?13.83:S,Ln[y].color+(y===e?"71":"2c"));for(let _ of m.id==="garage"?[10]:[10,18.5])u(_*v,M,.32,S,Ln[y].color)}u(Ot.x,17.5,8.5,17,"#364349");for(let[m,v]of[[9.05,Ot.parts],[Ot.bay,Ot.back]])u(Ot.x,(m+v)/2,8.5,v-m,Ln[4].color+(e===4?"66":"2b"));u(Ot.x,Ot.carZ,2.15,4.6,"#925f3e","#efac65"),u(Ot.x,Ot.carZ,1.88,2.25,"#2a3c47");let g=Ln[8].color;for(let[m,v]of[[q.storeNorth,q.storeSouth],[q.north,q.south]])u(14.25,(m+v)/2,8.5,v-m,g+(e===8?"66":"2c")),u(10,(m+v)/2,.32,v-m,g);for(let m=0;m<8;m++)u(q.start+m*(q.end-q.start)/8,Mn,.2,2.82,"#adcbbe");for(let m of Tr)u(m.x,m.z,m.w,m.d,"#121c21","#627075");for(let m of[-1,1])u((xt.lip+xt.wall)/2,xt.z+m*xt.half/2,xt.wall-xt.lip,xt.half,"#59686b","#ffca71");u(Be.x,Be.z,1.28,1.28,"#192827",a?"#83ffcf":"#fed693");let d=sn({...t,y:t.y??0});if(d>=5){u(-14.35,-9.54,7.83,8.69,"#753e40","#e2b483"),d!==7?u(-11.48,-8.06,1.85,5.58,"#224548","#efce91"):u(-13.3,-11.72,5.14,.39,"#ff784a");for(let m=0;m<7;m++)u(-17.13,-11.4+m*.69,1.83,.31,"#e9bf87")}u(-14.39,-17.95,7.67,1.69,"#884745");for(let m of[-17.05,-14.25,-11.59])for(let v=0;v<5;v++)u(m,-16.81+v*.637,m===-14.25?2.89:1.89,.32,"#d6ac7c");for(let m of[...Gs,...ks])u(m.x,m.z,m.w,m.d,"#152125","#8a9390");for(let[m,v]of Ws)f(m,v,.247,"#a6a28f");if(u(Kn.x,1.2,2.38,5.47,s==="open"?"#3a9b84":"#ba8a37","#fff0cb"),o.fillStyle="#141d23",o.font="bold 1.49px sans-serif",o.textAlign="center",o.fillText("04",Kn.x,1.61),o.fillStyle="#b6bfbe",o.textAlign="center",o.textBaseline="middle",o.font="bold 1.5px sans-serif",o.fillText("N",-23.25,-23.17),o.beginPath(),o.moveTo(-23.25,-29.32),o.lineTo(-22.23,-25.01),o.lineTo(-23.25,-25.67),o.lineTo(-24.27,-25.01),o.closePath(),o.fill(),o.font="bold 1.97px sans-serif",u(-27.12,16,.75,3.2,"#ffd386"),u(27.12,Jt.top,.64,2.75,"#ffd386"),x=v1.map(([m,v],M)=>{let S=Ln[M].color;return Math.hypot(m-t.x,v-t.z)<3.09&&(M===0||M===3||M===7?v+=t.z>v?-4:4:m+=t.x>=m?-2.64:2.64),M===e&&f(m,v,2.02,"#fff9e3"),f(m,v,1.82,"#0a1015"),f(m,v,1.58,S),o.fillStyle="#11171a",o.fillText(String(M+1),m,v+.073),{x:m,z:v}}),s==="carrying"){let m=Kn.x,v=Kn.z-1.55;f(m,v,1.47,"#141a1c"),o.lineWidth=.18,o.strokeStyle="#ffcf60",o.beginPath(),o.arc(m-.49,v-.45,.47,0,Math.PI*2),o.moveTo(m-.16,v-.12),o.lineTo(m+.71,v+.75),o.lineTo(m+.98,v+.49),o.stroke()}}o.save(),o.translate(t.x,t.z),o.rotate(t.yaw),p&&o.scale(.93,.93),o.beginPath(),o.moveTo(0,0),o.arc(0,0,6,-2.16,-.98),o.closePath(),o.fillStyle="#ff6a2942",o.fill(),o.beginPath(),o.moveTo(0,-1.79),o.lineTo(1.21,1.25),o.lineTo(0,.73),o.lineTo(-1.21,1.25),o.closePath(),o.lineWidth=.29,o.strokeStyle="#fff5dc",o.stroke(),o.fillStyle="#ff5d21",o.fill(),o.restore(),p||(n.onclick=i?g=>{let d=n.getBoundingClientRect(),m=(g.clientX-d.left)/d.width*(l+4)-l/2-2,v=(g.clientY-d.top)/d.height*(c+4)+Me.north-2,M=x.findIndex(S=>Math.hypot(S.x-m,S.z-v)<2.51);M!==-1&&i(M)}:null)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Yd=0,Pu=1,Zd=2;var Iu=1,Kd=2,ns=3,ws=0,Pn=1,is=2,As=0,Ts=1,Wr=2,Lu=3,Du=4,Jd=5,er=100,$d=101,jd=102,Qd=103,tp=104,ep=200,np=201,ip=202,sp=203,bl=204,yl=205,rp=206,op=207,ap=208,cp=209,lp=210,hp=211,up=212,fp=213,dp=214,Yl=0,Zl=1,Kl=2,zr=3,Jl=4,$l=5,jl=6,Ql=7,Uu=0,pp=1,mp=2,Cs=0,gp=1,xp=2,bp=3,yp=4,_p=5,vp=6,Mp=7;var Nu=300,Xr=301,qr=302,th=303,eh=304,lc=306,Oo=1e3,Qs=1001,_l=1002,Jn=1003,Sp=1004;var hc=1005;var ci=1006,nh=1007;var ss=1008;var rs=1009,zu=1010,Fu=1011,Xo=1012,ih=1013,lr=1014,os=1015,qo=1016,sh=1017,rh=1018,Yo=1020,Ou=35902,ku=35899,Bu=1021,Vu=1022,Ei=1023,ko=1026,Zo=1027,Hu=1028,oh=1029,Gu=1030,ah=1031;var ch=1033,uc=33776,fc=33777,dc=33778,pc=33779,lh=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,xh=37809,bh=37810,yh=37811,_h=37812,vh=37813,Mh=37814,Sh=37815,wh=37816,Th=37817,Eh=37818,Ah=37819,Ch=37820,Rh=37821,Ph=36492,Ih=36494,Lh=36495,Dh=36283,Uh=36284,Nh=36285,zh=36286;var Ga=2300,vl=2301,xl=2302,Tu=2400,Eu=2401,Au=2402;var wp=3200,Tp=3201;var Ep=0,Ap=1,Rs="",ai="srgb",Fr="srgb-linear",Wa="linear",be="srgb";var Nr=7680;var Cu=519,Cp=512,Rp=513,Pp=514,Wu=515,Ip=516,Lp=517,Dp=518,Up=519,Ml=35044,Xu=35048;var qu="300 es",Hi=2e3,Xa=2001;var Es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,Sl=180/Math.PI;function tr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function M1(n,t){return(n%t+t)%t}function nu(n,t,e){return(1-e)*n+e*t}function es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Se(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=b;return}if(u!==b||l!==f||c!==p||h!==x){let g=1-o,d=l*f+c*p+h*x+u*b,m=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let S=Math.sqrt(v),y=Math.atan2(S,d*m);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S}let M=o*m;if(l=l*g+f*M,c=c*g+p*M,h=h*g+x*M,u=u*g+b*M,g===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-o*p,t[e+2]=c*x+h*p+o*f-l*u,t[e+3]=h*x-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new F,Ed=new Gi,Yt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],x=i[8],b=s[0],g=s[3],d=s[6],m=s[1],v=s[4],M=s[7],S=s[2],y=s[5],_=s[8];return r[0]=a*b+o*m+l*S,r[3]=a*g+o*v+l*y,r[6]=a*d+o*M+l*_,r[1]=c*b+h*m+u*S,r[4]=c*g+h*v+u*y,r[7]=c*d+h*M+u*_,r[2]=f*b+p*m+x*S,r[5]=f*g+p*v+x*y,r[8]=f*d+p*M+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,x=e*u+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=u*b,t[1]=(s*c-h*i)*b,t[2]=(o*i-s*a)*b,t[3]=f*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=p*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(su.makeScale(t,e)),this}rotate(t){return this.premultiply(su.makeRotation(-t)),this}translate(t,e){return this.premultiply(su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new Yt;function Yu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=qa("canvas");return n.style.display="block",n}var Ad={};function Bo(n){n in Ad||(Ad[n]=!0,console.warn(n))}function zp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cd=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S1(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Fo(s.r),s.g=Fo(s.g),s.b=Fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:t,whitePoint:i,transfer:Wa,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}var le=S1();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var To,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{To===void 0&&(To=qa("canvas")),To.width=t.width,To.height=t.height;let s=To.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=To}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,Vo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ru(s[a].image)):r.push(ru(s[a]))}else r=ru(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T1=0,ou=new F,Vn=class n extends Es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qs,s=Qs,r=ci,a=ss,o=Ei,l=rs,c=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=tr(),this.name="",this.source=new Vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Nu;Vn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],b=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(p+1)/2,S=(d+1)/2,y=(h+f)/4,_=(u+b)/4,w=(x+g)/4;return v>M&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=y/i,r=_/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=w/r),this.set(i,s,r,e),this}let m=Math.sqrt((g-x)*(g-x)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(u-b)/m,this.z=(f-h)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Vn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ya=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$c.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(t.matrixWorld),this.union($c)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),jc.subVectors(this.max,Oa),Eo.subVectors(t.a,Oa),Ao.subVectors(t.b,Oa),Co.subVectors(t.c,Oa),qs.subVectors(Ao,Eo),Ys.subVectors(Co,Ao),Ir.subVectors(Eo,Co);let e=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Ir.z,Ir.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Ir.z,0,-Ir.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Ir.y,Ir.x,0];return!au(e,Eo,Ao,Co,jc)||(e=[1,0,0,0,1,0,0,0,1],!au(e,Eo,Ao,Co,jc))?!1:(Qc.crossVectors(qs,Ys),e=[Qc.x,Qc.y,Qc.z],au(e,Eo,Ao,Co,jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new F,new F,new F,new F,new F,new F,new F,new F],ki=new F,$c=new nr,Eo=new F,Ao=new F,Co=new F,qs=new F,Ys=new F,Ir=new F,Oa=new F,jc=new F,Qc=new F,Lr=new F;function au(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Lr.fromArray(n,r);let o=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),l=t.dot(Lr),c=e.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var E1=new nr,ka=new F,cu=new F,Or=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(cu)),this.expandByPoint(ka.copy(t.center).sub(cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ys=new F,lu=new F,tl=new F,Zs=new F,hu=new F,el=new F,uu=new F,Za=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lu.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),Zs.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tl),o=Zs.dot(this.direction),l=-Zs.dot(tl),c=Zs.lengthSq(),h=Math.abs(1-a*a),u,f,p,x;if(h>0)if(u=a*l-o,f=a*o-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let b=1/h;u*=b,f*=b,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lu).addScaledVector(tl,f),p}intersectSphere(t,e){ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),s=ys.dot(ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,s,r){hu.subVectors(e,t),el.subVectors(i,t),uu.crossVectors(hu,el);let a=this.direction.dot(uu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zs.subVectors(this.origin,t);let l=o*this.direction.dot(el.crossVectors(Zs,el));if(l<0)return null;let c=o*this.direction.dot(hu.cross(Zs));if(c<0||l+c>a)return null;let h=-o*Zs.dot(uu);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,x,b,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,x,b,g)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,x,b,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=b,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ro.setFromMatrixColumn(t,0).length(),r=1/Ro.setFromMatrixColumn(t,1).length(),a=1/Ro.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,x=o*h,b=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,x=c*h,b=c*u;e[0]=f+b*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,x=c*h,b=c*u;e[0]=f-b*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,x=o*h,b=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+b,e[1]=l*u,e[5]=b*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=b-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-b*u}else if(t.order==="XZY"){let f=a*l,p=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+b,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=b*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A1,t,C1)}lookAt(t,e,i){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ks.crossVectors(i,ri),Ks.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ks.crossVectors(i,ri)),Ks.normalize(),nl.crossVectors(ri,Ks),s[0]=Ks.x,s[4]=nl.x,s[8]=ri.x,s[1]=Ks.y,s[5]=nl.y,s[9]=ri.y,s[2]=Ks.z,s[6]=nl.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],x=i[2],b=i[6],g=i[10],d=i[14],m=i[3],v=i[7],M=i[11],S=i[15],y=s[0],_=s[4],w=s[8],T=s[12],E=s[1],A=s[5],I=s[9],D=s[13],z=s[2],H=s[6],U=s[10],W=s[14],k=s[3],nt=s[7],lt=s[11],mt=s[15];return r[0]=a*y+o*E+l*z+c*k,r[4]=a*_+o*A+l*H+c*nt,r[8]=a*w+o*I+l*U+c*lt,r[12]=a*T+o*D+l*W+c*mt,r[1]=h*y+u*E+f*z+p*k,r[5]=h*_+u*A+f*H+p*nt,r[9]=h*w+u*I+f*U+p*lt,r[13]=h*T+u*D+f*W+p*mt,r[2]=x*y+b*E+g*z+d*k,r[6]=x*_+b*A+g*H+d*nt,r[10]=x*w+b*I+g*U+d*lt,r[14]=x*T+b*D+g*W+d*mt,r[3]=m*y+v*E+M*z+S*k,r[7]=m*_+v*A+M*H+S*nt,r[11]=m*w+v*I+M*U+S*lt,r[15]=m*T+v*D+M*W+S*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],b=t[7],g=t[11],d=t[15];return x*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+b*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],b=t[13],g=t[14],d=t[15],m=u*g*c-b*f*c+b*l*p-o*g*p-u*l*d+o*f*d,v=x*f*c-h*g*c-x*l*p+a*g*p+h*l*d-a*f*d,M=h*b*c-x*u*c+x*o*p-a*b*p-h*o*d+a*u*d,S=x*u*l-h*b*l-x*o*f+a*b*f+h*o*g-a*u*g,y=e*m+i*v+s*M+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=m*_,t[1]=(b*f*r-u*g*r-b*s*p+i*g*p+u*s*d-i*f*d)*_,t[2]=(o*g*r-b*l*r+b*s*c-i*g*c-o*s*d+i*l*d)*_,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*_,t[4]=v*_,t[5]=(h*g*r-x*f*r+x*s*p-e*g*p-h*s*d+e*f*d)*_,t[6]=(x*l*r-a*g*r-x*s*c+e*g*c+a*s*d-e*l*d)*_,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*_,t[8]=M*_,t[9]=(x*u*r-h*b*r-x*i*p+e*b*p+h*i*d-e*u*d)*_,t[10]=(a*b*r-x*o*r+x*i*c-e*b*c-a*i*d+e*o*d)*_,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*_,t[12]=S*_,t[13]=(h*b*s-x*u*s+x*i*f-e*b*f-h*i*g+e*u*g)*_,t[14]=(x*o*s-a*b*s-x*i*l+e*b*l+a*i*g-e*o*g)*_,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*_,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,x=r*u,b=a*h,g=a*u,d=o*u,m=l*c,v=l*h,M=l*u,S=i.x,y=i.y,_=i.z;return s[0]=(1-(b+d))*S,s[1]=(p+M)*S,s[2]=(x-v)*S,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(f+d))*y,s[6]=(g+m)*y,s[7]=0,s[8]=(x+v)*_,s[9]=(g-m)*_,s[10]=(1-(f+b))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ro.set(s[0],s[1],s[2]).length(),a=Ro.set(s[4],s[5],s[6]).length(),o=Ro.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);let c=1/r,h=1/a,u=1/o;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===Hi)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Xa)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===Hi)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===Xa)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ro=new F,Bi=new Ue,A1=new F(0,0,0),C1=new F(1,1,1),Ks=new F,nl=new F,ri=new F,Pd=new Ue,Id=new Gi,Ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R1=0,Ld=new F,Po=new Gi,_s=new Ue,il=new F,Ba=new F,P1=new F,I1=new Gi,Dd=new F(1,0,0),Ud=new F(0,1,0),Nd=new F(0,0,1),zd={type:"added"},L1={type:"removed"},Io={type:"childadded",child:null},fu={type:"childremoved",child:null},li=class n extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Ti,i=new Gi,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Yt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.multiply(Po),this}rotateOnWorldAxis(t,e){return Po.setFromAxisAngle(t,e),this.quaternion.premultiply(Po),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Ba,il,this.up):_s.lookAt(il,Ba,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(_s),this.quaternion.premultiply(Po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zd),Io.child=t,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),fu.child=t,this.dispatchEvent(fu),fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zd),Io.child=t,this.dispatchEvent(Io),Io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,P1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,I1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};li.DEFAULT_UP=new F(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new F,vs=new F,du=new F,Ms=new F,Lo=new F,Do=new F,Fd=new F,pu=new F,mu=new F,gu=new F,xu=new Ye,bu=new Ye,yu=new Ye,js=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),vs.subVectors(i,e),du.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(vs),l=Vi.dot(du),c=vs.dot(vs),h=vs.dot(du),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(a,Ms.y),l.addScaledVector(o,Ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return xu.setScalar(0),bu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(t,e),bu.fromBufferAttribute(t,i),yu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xu,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),vs.subVectors(t,e),Vi.cross(vs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Vi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Lo.subVectors(s,i),Do.subVectors(r,i),pu.subVectors(t,i);let l=Lo.dot(pu),c=Do.dot(pu);if(l<=0&&c<=0)return e.copy(i);mu.subVectors(t,s);let h=Lo.dot(mu),u=Do.dot(mu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Lo,a);gu.subVectors(t,r);let p=Lo.dot(gu),x=Do.dot(gu);if(x>=0&&p<=x)return e.copy(r);let b=p*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Do,o);let g=h*x-p*u;if(g<=0&&u-h>=0&&p-x>=0)return Fd.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Fd,o);let d=1/(g+b+f);return a=b*d,o=f*d,e.copy(i).addScaledVector(Lo,a).addScaledVector(Do,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},sl={h:0,s:0,l:0};function _u(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var de=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ai){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=M1(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_u(a,r,t+1/3),this.g=_u(a,r,t),this.b=_u(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=ai){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ai){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ai){return le.workingToColorSpace(Nn.copy(this),t),Math.round(se(Nn.r*255,0,255))*65536+Math.round(se(Nn.g*255,0,255))*256+Math.round(se(Nn.b*255,0,255))}getHexString(t=ai){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=ai){le.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,s=Nn.b;return t!==ai?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Js),this.setHSL(Js.h+t,Js.s+e,Js.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Js),t.getHSL(sl);let i=nu(Js.h,sl.h,e),s=nu(Js.s,sl.s,e),r=nu(Js.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new de;de.NAMES=Fp;var D1=0,ir=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Ts,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=yl,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(i.blending=this.blending),this.side!==ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},kr=class extends ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new F,rl=new oe,U1=0,zn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ml,this.updateRanges=[],this.gpuType=os,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}};var Ja=class extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $a=class extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}},N1=0,Si=new Ue,vu=new li,Uo=new F,oi=new nr,Va=new nr,wn=new F,He=class n extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yu(t)?$a:Ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Uo).negate(),this.translate(Uo.x,Uo.y,Uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(oi.min,Va.min),oi.expandByPoint(wn),wn.addVectors(oi.max,Va.max),oi.expandByPoint(wn)):(oi.expandByPoint(Va.min),oi.expandByPoint(Va.max))}oi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wn.fromBufferAttribute(o,c),l&&(Uo.fromBufferAttribute(t,c),wn.add(Uo)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new F,l[w]=new F;let c=new F,h=new F,u=new F,f=new oe,p=new oe,x=new oe,b=new F,g=new F;function d(w,T,E){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,E),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(b.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(A),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(A),o[w].add(b),o[T].add(b),o[E].add(b),l[w].add(g),l[T].add(g),l[E].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let w=0,T=m.length;w<T;++w){let E=m[w],A=E.start,I=E.count;for(let D=A,z=A+I;D<z;D+=3)d(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new F,M=new F,S=new F,y=new F;function _(w){S.fromBufferAttribute(s,w),y.copy(S);let T=o[w];v.copy(T),v.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(y,T);let A=M.dot(l[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,A)}for(let w=0,T=m.length;w<T;++w){let E=m[w],A=E.start,I=E.count;for(let D=A,z=A+I;D<z;D+=3)_(t.getX(D+0)),_(t.getX(D+1)),_(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),b=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new zn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new Ue,Dr=new Za,ol=new Or,kd=new F,al=new F,cl=new F,ll=new F,Mu=new F,hl=new F,Bd=new F,ul=new F,hn=class extends li{constructor(t=new He,e=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Mu.fromBufferAttribute(u,t),a?hl.addScaledVector(Mu,h):hl.addScaledVector(Mu.sub(e),h))}e.add(hl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),Dr.copy(t.ray).recast(t.near),!(ol.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(ol,kd)===null||Dr.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Dr.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let g=f[x],d=a[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=m,S=v;M<S;M+=3){let y=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);s=fl(this,d,t,i,c,h,u,y,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=x,d=b;g<d;g+=3){let m=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=fl(this,a,t,i,c,h,u,m,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let g=f[x],d=a[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=m,S=v;M<S;M+=3){let y=M,_=M+1,w=M+2;s=fl(this,d,t,i,c,h,u,y,_,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let g=x,d=b;g<d;g+=3){let m=g,v=g+1,M=g+2;s=fl(this,a,t,i,c,h,u,m,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function z1(n,t,e,i,s,r,a,o){let l;if(t.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;ul.copy(o),ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:n}}function fl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,al),n.getVertexPosition(l,cl),n.getVertexPosition(c,ll);let h=z1(n,t,e,i,al,cl,ll,Bd);if(h){let u=new F;js.getBarycoord(Bd,al,cl,ll,u),s&&(h.uv=js.getInterpolatedAttribute(s,o,l,c,u,new oe)),r&&(h.uv1=js.getInterpolatedAttribute(r,o,l,c,u,new oe)),a&&(h.normal=js.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};js.getNormal(al,cl,ll,f.normal),h.face=f,h.barycoord=u}return h}var sr=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function x(b,g,d,m,v,M,S,y,_,w,T){let E=M/_,A=S/w,I=M/2,D=S/2,z=y/2,H=_+1,U=w+1,W=0,k=0,nt=new F;for(let lt=0;lt<U;lt++){let mt=lt*A-D;for(let qt=0;qt<H;qt++){let Xt=qt*E-I;nt[b]=Xt*m,nt[g]=mt*v,nt[d]=z,c.push(nt.x,nt.y,nt.z),nt[b]=0,nt[g]=0,nt[d]=y>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(qt/_),u.push(1-lt/w),W+=1}}for(let lt=0;lt<w;lt++)for(let mt=0;mt<_;mt++){let qt=f+mt+H*lt,Xt=f+mt+H*(lt+1),me=f+(mt+1)+H*(lt+1),ce=f+(mt+1)+H*lt;l.push(qt,Xt,ce),l.push(Xt,me,ce),k+=6}o.addGroup(p,k,T),p+=k,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=Yr(n[e]);for(let s in i)t[s]=i[s]}return t}function F1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Op={clone:Yr,merge:Fn},O1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yr(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ja=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$s=new F,Vd=new oe,Hd=new oe,ln=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Hd),e.subVectors(Hd,Vd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(eu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},No=-90,zo=1,Al=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(No,zo,t,e);s.layers=this.layers,this.add(s);let r=new ln(No,zo,t,e);r.layers=this.layers,this.add(r);let a=new ln(No,zo,t,e);a.layers=this.layers,this.add(a);let o=new ln(No,zo,t,e);o.layers=this.layers,this.add(o);let l=new ln(No,zo,t,e);l.layers=this.layers,this.add(l);let c=new ln(No,zo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Qa=class extends Vn{constructor(t=[],e=Xr,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cl=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:As});r.uniforms.tEquirect.value=e;let a=new hn(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=ci),new Al(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},De=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},B1={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,i),d=this._getHandJoint(c,b);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Br=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this.updateRanges=[],this.version=0,this.uuid=tr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new F,rr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Se(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=es(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=es(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=es(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=es(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),i=Se(i,this.array),s=Se(s,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tc=class extends Vn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Jn,h=Jn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Su=new F,V1=new F,H1=new Yt,ts=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Su.subVectors(i,e).cross(V1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Su),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||H1.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new Or,G1=new oe(.5,.5),dl=new F,ec=class{constructor(t=new ts,e=new ts,i=new ts,s=new ts,r=new ts,a=new ts){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],b=r[9],g=r[10],d=r[11],m=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,d-x,S-m).normalize(),s[1].setComponents(c+a,p+h,d+x,S+m).normalize(),s[2].setComponents(c+o,p+u,d+b,S+v).normalize(),s[3].setComponents(c-o,p-u,d-b,S-v).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,p-f,d-g,S-M).normalize();else if(s[4].setComponents(c-l,p-f,d-g,S-M).normalize(),e===Hi)s[5].setComponents(c+l,p+f,d+g,S+M).normalize();else if(e===Xa)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=G1.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(dl.x=s.normal.x>0?t.max.x:t.min.x,dl.y=s.normal.y>0?t.max.y:t.min.y,dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Go=class extends ir{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new F,Il=new F,Gd=new Ue,Ha=new Za,pl=new Or,wu=new F,Wd=new F,Ll=class extends li{constructor(t=new He,e=new Go){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;Gd.copy(s).invert(),Ha.copy(t.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let b=p,g=x-1;b<g;b+=c){let d=h.getX(b),m=h.getX(b+1),v=ml(this,t,Ha,l,d,m,b);v&&e.push(v)}if(this.isLineLoop){let b=h.getX(x-1),g=h.getX(p),d=ml(this,t,Ha,l,b,g,x-1);d&&e.push(d)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let b=p,g=x-1;b<g;b+=c){let d=ml(this,t,Ha,l,b,b+1,b);d&&e.push(d)}if(this.isLineLoop){let b=ml(this,t,Ha,l,x-1,p,x-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ml(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Pl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),e.distanceSqToSegment(Pl,Il,wu,Wd)>i)return;wu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wu);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Xd=new F,qd=new F,Vr=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tn=class extends Vn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nc=class extends Vn{constructor(t,e,i=lr,s,r,a,o=Jn,l=Jn,c,h=ko,u=1){if(h!==ko&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ic=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Hr=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,b=[],g=i/2,d=0;m(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(p,2));function m(){let M=new F,S=new F,y=0,_=(e-t)/i;for(let w=0;w<=r;w++){let T=[],E=w/r,A=E*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,z=D*l+o,H=Math.sin(z),U=Math.cos(z);S.x=A*H,S.y=-E*i+g,S.z=A*U,u.push(S.x,S.y,S.z),M.set(H,_,U).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-E),T.push(x++)}b.push(T)}for(let w=0;w<s;w++)for(let T=0;T<r;T++){let E=b[T][w],A=b[T+1][w],I=b[T+1][w+1],D=b[T][w+1];(t>0||T!==0)&&(h.push(E,A,D),y+=3),(e>0||T!==r-1)&&(h.push(A,I,D),y+=3)}c.addGroup(d,y,0),d+=y}function v(M){let S=x,y=new oe,_=new F,w=0,T=M===!0?t:e,E=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),x++;let A=x;for(let I=0;I<=s;I++){let z=I/s*l+o,H=Math.cos(z),U=Math.sin(z);_.x=T*U,_.y=g*E,_.z=T*H,u.push(_.x,_.y,_.z),f.push(0,E,0),y.x=H*.5+.5,y.y=U*.5*E+.5,p.push(y.x,y.y),x++}for(let I=0;I<s;I++){let D=S+I,z=A+I;M===!0?h.push(z,z+1,D):h.push(z+1,z,D),w+=3}c.addGroup(d,w,M===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dl=class n extends He{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let v=new F,M=new F,S=new F;for(let y=0;y<e.length;y+=3)p(e[y+0],v),p(e[y+1],M),p(e[y+2],S),l(v,M,S,m)}function l(m,v,M,S){let y=S+1,_=[];for(let w=0;w<=y;w++){_[w]=[];let T=m.clone().lerp(M,w/y),E=v.clone().lerp(M,w/y),A=y-w;for(let I=0;I<=A;I++)I===0&&w===y?_[w][I]=T:_[w][I]=T.clone().lerp(E,I/A)}for(let w=0;w<y;w++)for(let T=0;T<2*(y-w)-1;T++){let E=Math.floor(T/2);T%2===0?(f(_[w][E+1]),f(_[w+1][E]),f(_[w][E])):(f(_[w][E+1]),f(_[w+1][E+1]),f(_[w+1][E]))}}function c(m){let v=new F;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(m),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let m=new F;for(let v=0;v<r.length;v+=3){m.x=r[v+0],m.y=r[v+1],m.z=r[v+2];let M=g(m)/2/Math.PI+.5,S=d(m)/Math.PI+.5;a.push(M,1-S)}x(),u()}function u(){for(let m=0;m<a.length;m+=6){let v=a[m+0],M=a[m+2],S=a[m+4],y=Math.max(v,M,S),_=Math.min(v,M,S);y>.9&&_<.1&&(v<.2&&(a[m+0]+=1),M<.2&&(a[m+2]+=1),S<.2&&(a[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function p(m,v){let M=m*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function x(){let m=new F,v=new F,M=new F,S=new F,y=new oe,_=new oe,w=new oe;for(let T=0,E=0;T<r.length;T+=9,E+=6){m.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),y.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(m).add(v).add(M).divideScalar(3);let A=g(S);b(y,E+0,m,A),b(_,E+2,v,A),b(w,E+4,M,A)}}function b(m,v,M,S){S<0&&m.x===1&&(a[v]=m.x-1),M.x===0&&M.z===0&&(a[v]=S/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},sc=class n extends Dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var hi=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],x=[],b=[],g=[];for(let d=0;d<h;d++){let m=d*f-a;for(let v=0;v<c;v++){let M=v*u-r;x.push(M,-m,0),b.push(0,0,1),g.push(v/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){let v=m+c*d,M=m+c*(d+1),S=m+1+c*(d+1),y=m+1+c*d;p.push(v,M,y),p.push(M,S,y)}this.setIndex(p),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(b,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rc=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new F,x=new oe;for(let b=0;b<=s;b++){for(let g=0;g<=i;g++){let d=r+g/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let b=0;b<s;b++){let g=b*(i+1);for(let d=0;d<i;d++){let m=d+g,v=m,M=m+i+1,S=m+i+2,y=m+1;o.push(v,M,y),o.push(M,S,y)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wo=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,p=[],x=[],b=[],g=[];for(let d=0;d<=i;d++){let m=[],v=d/i,M=0;d===0&&a===0?M=.5/e:d===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let y=S/e;u.x=-t*Math.cos(s+y*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+y*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(y+M,1-v),m.push(c++)}h.push(m)}for(let d=0;d<i;d++)for(let m=0;m<e;m++){let v=h[d][m+1],M=h[d][m],S=h[d+1][m],y=h[d+1][m+1];(d!==0||a>0)&&p.push(v,M,y),(d!==i-1||l<Math.PI)&&p.push(M,S,y)}this.setIndex(p),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(b,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var or=class n extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let b=x/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(b),u.y=(t+e*Math.cos(g))*Math.sin(b),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let b=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,m=(s+1)*p+x;a.push(b,g,m),a.push(g,d,m)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ul=class extends ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function W1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,o=2*e-i;break;case Au:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:a=t,l=2*i-e;break;case Au:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),b=x*x,g=b*x,d=-f*g+2*f*b-f*x,m=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*x+1,v=(-1-p)*g+(1.5+p)*b+.5*x,M=p*g-p*b;for(let S=0;S!==o;++S)r[S]=d*a[h+S]+m*a[c+S]+v*a[l+S]+M*a[u+S];return r}},Fl=class extends Gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ol=class extends Gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gl(e,this.TimeBufferType),this.values=gl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gl(t.times,Array),values:gl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&W1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,p=u+i;for(let x=0;x!==i;++x){let b=e[u+x];if(b!==e[f+x]||b!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=vl;var ar=class extends ui{constructor(t,e,i){super(t,e,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ga;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="color";var Bl=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="number";var Vl=class extends Gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},oc=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};oc.prototype.ValueTypeName="quaternion";oc.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends ui{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ga;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kp=new Gl,Wl=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xl=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ac=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ql=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ku="\\[\\]\\.:\\/",X1=new RegExp("["+Ku+"]","g"),Ju="[^"+Ku+"]",q1="[^"+Ku.replace("\\.","")+"]",Y1=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Z1=/(WCOD+)?/.source.replace("WCOD",q1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),$1=new RegExp("^"+Y1+Z1+K1+J1+"$"),j1=["material","materials","bones","map"],Ru=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X1,"")}static parseTrackName(t){let e=$1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Ru;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var cc=class extends Rl{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function $u(n,t,e,i){let s=Q1(i);switch(e){case Bu:return n*t;case Hu:return n*t/s.components*s.byteLength;case oh:return n*t/s.components*s.byteLength;case Gu:return n*t*2/s.components*s.byteLength;case ah:return n*t*2/s.components*s.byteLength;case Vu:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case ch:return n*t*4/s.components*s.byteLength;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(n,16)*Math.max(t,8)/4;case lh:case uh:return Math.max(n,8)*Math.max(t,8)/2;case dh:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nh:case zh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q1(n){switch(n){case rs:case zu:return{byteLength:1,components:1};case Xo:case Fu:case qo:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case lr:case ih:case os:return{byteLength:4,components:1};case Ou:case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function eg(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],b=u[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let b=u[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,t2=`struct PhysicalMaterial {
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
}`,e2=`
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
#endif`,n2=`#if defined( RE_IndirectDiffuse )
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
#endif`,i2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u2=`#if defined( USE_POINTS_UV )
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
#endif`,f2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`#ifdef USE_MORPHTARGETS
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
#endif`,b2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w2=`#ifdef USE_NORMALMAP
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
#endif`,T2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B2=`float getShadowMask() {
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
}`,V2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H2=`#ifdef USE_SKINNING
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
#endif`,G2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W2=`#ifdef USE_SKINNING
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
#endif`,X2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K2=`#ifdef USE_TRANSMISSION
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
#endif`,J2=`#ifdef USE_TRANSMISSION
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
#endif`,$2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:cg,aomap_pars_fragment:lg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:fg,beginnormal_vertex:dg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:wg,common:Tg,cube_uv_reflection_fragment:Eg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ug,envmap_common_pars_fragment:Ng,envmap_pars_fragment:zg,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Zg,envmap_vertex:Og,fog_vertex:kg,fog_pars_vertex:Bg,fog_fragment:Vg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:$g,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:t2,lights_fragment_begin:e2,lights_fragment_maps:n2,lights_fragment_end:i2,logdepthbuf_fragment:s2,logdepthbuf_pars_fragment:r2,logdepthbuf_pars_vertex:o2,logdepthbuf_vertex:a2,map_fragment:c2,map_pars_fragment:l2,map_particle_fragment:h2,map_particle_pars_fragment:u2,metalnessmap_fragment:f2,metalnessmap_pars_fragment:d2,morphinstance_vertex:p2,morphcolor_vertex:m2,morphnormal_vertex:g2,morphtarget_pars_vertex:x2,morphtarget_vertex:b2,normal_fragment_begin:y2,normal_fragment_maps:_2,normal_pars_fragment:v2,normal_pars_vertex:M2,normal_vertex:S2,normalmap_pars_fragment:w2,clearcoat_normal_fragment_begin:T2,clearcoat_normal_fragment_maps:E2,clearcoat_pars_fragment:A2,iridescence_pars_fragment:C2,opaque_fragment:R2,packing:P2,premultiplied_alpha_fragment:I2,project_vertex:L2,dithering_fragment:D2,dithering_pars_fragment:U2,roughnessmap_fragment:N2,roughnessmap_pars_fragment:z2,shadowmap_pars_fragment:F2,shadowmap_pars_vertex:O2,shadowmap_vertex:k2,shadowmask_pars_fragment:B2,skinbase_vertex:V2,skinning_pars_vertex:H2,skinning_vertex:G2,skinnormal_vertex:W2,specularmap_fragment:X2,specularmap_pars_fragment:q2,tonemapping_fragment:Y2,tonemapping_pars_fragment:Z2,transmission_fragment:K2,transmission_pars_fragment:J2,uv_pars_fragment:$2,uv_pars_vertex:j2,uv_vertex:Q2,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ox,depth_vert:ax,depth_frag:cx,distanceRGBA_vert:lx,distanceRGBA_frag:hx,equirect_vert:ux,equirect_frag:fx,linedashed_vert:dx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:bx,meshmatcap_vert:yx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:Mx,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Tx,meshphysical_frag:Ex,meshtoon_vert:Ax,meshtoon_frag:Cx,points_vert:Rx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Ux},pt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},as={basic:{uniforms:Fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new de(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Fn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Fn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Fn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new de(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Fn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Fn([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Fn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Fn([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Fn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Fn([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Fn([pt.common,pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Fn([pt.lights,pt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};as.physical={uniforms:Fn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Fh={r:0,b:0,g:0},Zr=new Ti,Nx=new Ue;function zx(n,t,e,i,s,r,a){let o=new de(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function b(v){let M=!1,S=x(v);S===null?d(o,l):S&&S.isColor&&(d(S,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,M){let S=x(M);S&&(S.isCubeTexture||S.mapping===lc)?(h===void 0&&(h=new hn(new sr(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Yr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,_,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zr.copy(M.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(Zr)),h.material.toneMapped=le.getTransfer(S.colorSpace)!==be,(u!==S||f!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new hn(new hi(2,2),new ye({name:"BackgroundMaterial",uniforms:Yr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=le.getTransfer(S.colorSpace)!==be,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,p=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,M){v.getRGB(Fh,Zu(n)),i.buffers.color.setClear(Fh.r,Fh.g,Fh.b,M,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(o,l)},render:b,addToRenderList:g,dispose:m}}function Fx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(E,A,I,D,z){let H=!1,U=u(D,I,A);r!==U&&(r=U,c(r.object)),H=p(E,D,I,z),H&&x(E,D,I,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(E,A,I,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,A,I){let D=I.wireframe===!0,z=i[E.id];z===void 0&&(z={},i[E.id]=z);let H=z[A.id];H===void 0&&(H={},z[A.id]=H);let U=H[D];return U===void 0&&(U=f(l()),H[D]=U),U}function f(E){let A=[],I=[],D=[];for(let z=0;z<e;z++)A[z]=0,I[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:E,attributes:{},index:null}}function p(E,A,I,D){let z=r.attributes,H=A.attributes,U=0,W=I.getAttributes();for(let k in W)if(W[k].location>=0){let lt=z[k],mt=H[k];if(mt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor)),lt===void 0||lt.attribute!==mt||mt&&lt.data!==mt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function x(E,A,I,D){let z={},H=A.attributes,U=0,W=I.getAttributes();for(let k in W)if(W[k].location>=0){let lt=H[k];lt===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor));let mt={};mt.attribute=lt,lt&&lt.data&&(mt.data=lt.data),z[k]=mt,U++}r.attributes=z,r.attributesNum=U,r.index=D}function b(){let E=r.newAttributes;for(let A=0,I=E.length;A<I;A++)E[A]=0}function g(E){d(E,0)}function d(E,A){let I=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;I[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),z[E]!==A&&(n.vertexAttribDivisor(E,A),z[E]=A)}function m(){let E=r.newAttributes,A=r.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==E[I]&&(n.disableVertexAttribArray(I),A[I]=0)}function v(E,A,I,D,z,H,U){U===!0?n.vertexAttribIPointer(E,A,I,z,H):n.vertexAttribPointer(E,A,I,D,z,H)}function M(E,A,I,D){b();let z=D.attributes,H=I.getAttributes(),U=A.defaultAttributeValues;for(let W in H){let k=H[W];if(k.location>=0){let nt=z[W];if(nt===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(nt=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(nt=E.instanceColor)),nt!==void 0){let lt=nt.normalized,mt=nt.itemSize,qt=t.get(nt);if(qt===void 0)continue;let Xt=qt.buffer,me=qt.type,ce=qt.bytesPerElement,Q=me===n.INT||me===n.UNSIGNED_INT||nt.gpuType===ih;if(nt.isInterleavedBufferAttribute){let it=nt.data,V=it.stride,X=nt.offset;if(it.isInstancedInterleavedBuffer){for(let ft=0;ft<k.locationSize;ft++)d(k.location+ft,it.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ft=0;ft<k.locationSize;ft++)g(k.location+ft);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let ft=0;ft<k.locationSize;ft++)v(k.location+ft,mt/k.locationSize,me,lt,V*ce,(X+mt/k.locationSize*ft)*ce,Q)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)d(k.location+it,nt.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<k.locationSize;it++)g(k.location+it);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let it=0;it<k.locationSize;it++)v(k.location+it,mt/k.locationSize,me,lt,mt*ce,mt/k.locationSize*it*ce,Q)}}else if(U!==void 0){let lt=U[W];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(k.location,lt);break;case 3:n.vertexAttrib3fv(k.location,lt);break;case 4:n.vertexAttrib4fv(k.location,lt);break;default:n.vertexAttrib1fv(k.location,lt)}}}}m()}function S(){w();for(let E in i){let A=i[E];for(let I in A){let D=A[I];for(let z in D)h(D[z].object),delete D[z];delete A[I]}delete i[E]}}function y(E){if(i[E.id]===void 0)return;let A=i[E.id];for(let I in A){let D=A[I];for(let z in D)h(D[z].object),delete D[z];delete A[I]}delete i[E.id]}function _(E){for(let A in i){let I=i[A];if(I[E.id]===void 0)continue;let D=I[E.id];for(let z in D)h(D[z].object),delete D[z];delete I[E.id]}}function w(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function Ox(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let x=0;for(let b=0;b<u;b++)x+=h[b]*f[b];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function kx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ei&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==rs&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==os&&!w)}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=x>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:S,maxSamples:y}}function Bx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ts,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,d=n.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let m=r?0:i,v=m*4,M=d.clippingState||null;l.value=M,M=h(x,f,v,p);for(let S=0;S!==v;++S)M[S]=e[S];d.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,x){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,x!==!0||g===null){let d=p+b*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,M=p;v!==b;++v,M+=4)a.copy(u[v]).applyMatrix4(m,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function Vx(n){let t=new WeakMap;function e(a,o){return o===th?a.mapping=Xr:o===eh&&(a.mapping=qr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===th||o===eh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jo=4,Bp=[.125,.215,.35,.446,.526,.582],$r=20,ju=new Xl,Vp=new de,Qu=null,tf=0,ef=0,nf=!1,Jr=(1+Math.sqrt(5))/2,Ko=1/Jr,Hp=[new F(-Jr,Ko,0),new F(Jr,Ko,0),new F(-Ko,0,Jr),new F(Ko,0,Jr),new F(0,Jr,-Ko),new F(0,Jr,Ko),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Hx=new F,Bh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hx}=r;Qu=this._renderer.getRenderTarget(),tf=this._renderer.getActiveCubeFace(),ef=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qu,tf,ef),this._renderer.xr.enabled=nf,t.scissorTest=!1,Oh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xr||t.mapping===qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qu=this._renderer.getRenderTarget(),tf=this._renderer.getActiveCubeFace(),ef=this._renderer.getActiveMipmapLevel(),nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:qo,format:Ei,colorSpace:Fr,depthBuffer:!1},s=Gp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Wx(r,t,e)}return s}_compileMaterial(t){let e=new hn(this._lodPlanes[0],t);this._renderer.compile(e,ju)}_sceneToCubeUV(t,e,i,s,r){let l=new ln(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Vp),u.toneMapping=Cs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let b=new kr({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),g=new hn(new sr,b),d=!1,m=t.background;m?m.isColor&&(b.color.copy(m),t.background=null,d=!0):(b.color.copy(Vp),d=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;Oh(s,M*S,v>2?S:0,S,S),u.setRenderTarget(s),d&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xr||t.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new hn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Oh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ju)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hp[(s-r-1)%Hp.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new hn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$r-1),b=r/x,g=isFinite(r)?1+Math.floor(h*b):$r;g>$r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$r}`);let d=[],m=0;for(let _=0;_<$r;++_){let w=_/b,T=Math.exp(-w*w/2);d.push(T),_===0?m+=T:_<g&&(m+=2*T)}for(let _=0;_<d.length;_++)d[_]=d[_]/m;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-i;let M=this._sizeLods[s],S=3*M*(s>v-Jo?s-v+Jo:0),y=4*(this._cubeSize-M);Oh(e,S,y,3*M,2*M),l.setRenderTarget(e),l.render(u,ju)}};function Gx(n){let t=[],e=[],i=[],s=n,r=n-Jo+1+Bp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Jo?l=Bp[a-n+Jo-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,b=3,g=2,d=1,m=new Float32Array(b*x*p),v=new Float32Array(g*x*p),M=new Float32Array(d*x*p);for(let y=0;y<p;y++){let _=y%3*2/3-1,w=y>2?0:-1,T=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];m.set(T,b*x*y),v.set(f,g*x*y);let E=[y,y,y,y,y,y];M.set(E,d*x*y)}let S=new He;S.setAttribute("position",new zn(m,b)),S.setAttribute("uv",new zn(v,g)),S.setAttribute("faceIndex",new zn(M,d)),t.push(S),s>Jo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Gp(n,t,e){let i=new wi(n,t,e);return i.texture.mapping=lc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wx(n,t,e){let i=new Float32Array($r),s=new F(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:df(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Wp(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Xp(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function df(){return`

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
	`}function Xx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===th||l===eh,h=l===Xr||l===qr;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Bh(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Bh(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function qx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yx(n,t,e,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,x=u.attributes.position,b=0;if(p!==null){let m=p.array;b=p.version;for(let v=0,M=m.length;v<M;v+=3){let S=m[v+0],y=m[v+1],_=m[v+2];f.push(S,y,y,_,_,S)}}else if(x!==void 0){let m=x.array;b=x.version;for(let v=0,M=m.length/3-1;v<M;v+=3){let S=v+0,y=v+1,_=v+2;f.push(S,y,y,_,_,S)}}else return;let g=new(Yu(f)?$a:Ja)(f,1);g.version=b;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zx(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,f*a,x),e.update(p,i,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,x);let g=0;for(let d=0;d<x;d++)g+=p[d];e.update(g,i,1)}function u(f,p,x,b){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],b[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,b,0,x);let d=0;for(let m=0;m<x;m++)d+=p[m]*b[m];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Jx(n,t,e){let i=new WeakMap,s=new Ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let T=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),b===!0&&(v=3);let M=o.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*S*4*u),_=new Ya(y,M,S,u);_.type=os,_.needsUpdate=!0;let w=v*4;for(let E=0;E<u;E++){let A=g[E],I=d[E],D=m[E],z=M*S*4*E;for(let H=0;H<A.count;H++){let U=H*w;p===!0&&(s.fromBufferAttribute(A,H),y[z+U+0]=s.x,y[z+U+1]=s.y,y[z+U+2]=s.z,y[z+U+3]=0),x===!0&&(s.fromBufferAttribute(I,H),y[z+U+4]=s.x,y[z+U+5]=s.y,y[z+U+6]=s.z,y[z+U+7]=0),b===!0&&(s.fromBufferAttribute(D,H),y[z+U+8]=s.x,y[z+U+9]=s.y,y[z+U+10]=s.z,y[z+U+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new oe(M,S)},i.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function $x(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var hm=new Vn,qp=new nc(1,1),um=new Ya,fm=new El,dm=new Qa,Yp=[],Zp=[],Kp=new Float32Array(16),Jp=new Float32Array(9),$p=new Float32Array(4);function jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hh(n,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;$p.set(i),n.uniformMatrix2fv(this.addr,!1,$p),fn(e,i)}}function ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Jp.set(i),n.uniformMatrix3fv(this.addr,!1,Jp),fn(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Kp.set(i),n.uniformMatrix4fv(this.addr,!1,Kp),fn(e,i)}}function rb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function lb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qp.compareFunction=Wu,r=qp):r=hm,e.setTexture2D(t||r,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fm,s)}function mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||dm,s)}function gb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||um,s)}function xb(n){switch(n){case 5126:return jx;case 35664:return Qx;case 35665:return tb;case 35666:return eb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return cb;case 5125:return lb;case 36294:return hb;case 36295:return ub;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function bb(n,t){n.uniform1fv(this.addr,t)}function yb(n,t){let e=jo(t,this.size,2);n.uniform2fv(this.addr,e)}function _b(n,t){let e=jo(t,this.size,3);n.uniform3fv(this.addr,e)}function vb(n,t){let e=jo(t,this.size,4);n.uniform4fv(this.addr,e)}function Mb(n,t){let e=jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sb(n,t){let e=jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wb(n,t){let e=jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tb(n,t){n.uniform1iv(this.addr,t)}function Eb(n,t){n.uniform2iv(this.addr,t)}function Ab(n,t){n.uniform3iv(this.addr,t)}function Cb(n,t){n.uniform4iv(this.addr,t)}function Rb(n,t){n.uniform1uiv(this.addr,t)}function Pb(n,t){n.uniform2uiv(this.addr,t)}function Ib(n,t){n.uniform3uiv(this.addr,t)}function Lb(n,t){n.uniform4uiv(this.addr,t)}function Db(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hm,r[a])}function Ub(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fm,r[a])}function Nb(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||dm,r[a])}function zb(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||um,r[a])}function Fb(n){switch(n){case 5126:return bb;case 35664:return yb;case 35665:return _b;case 35666:return vb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Eb;case 35668:case 35672:return Ab;case 35669:case 35673:return Cb;case 5125:return Rb;case 36294:return Pb;case 36295:return Ib;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return zb}}var rf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xb(e.type)}},of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fb(e.type)}},af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sf=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function Ob(n,t,e){let i=n.name,s=i.length;for(sf.lastIndex=0;;){let r=sf.exec(i),a=sf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jp(e,c===void 0?new rf(o,n,t):new of(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new af(o),jp(e,u)),e=u}}}var $o=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ob(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var kb=37297,Bb=0;function Vb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var tm=new Yt;function Hb(n){le._getMatrix(tm,le.workingColorSpace,n);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Wa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vb(n.getShaderSource(t),o)}else return r}function Gb(n,t){let e=Hb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wb(n,t){let e;switch(t){case gp:e="Linear";break;case xp:e="Reinhard";break;case bp:e="Cineon";break;case yp:e="ACESFilmic";break;case vp:e="AgX";break;case Mp:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kh=new F;function Xb(){le.getLuminanceCoefficients(kh);let n=kh.x.toFixed(4),t=kh.y.toFixed(4),e=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mc).join(`
`)}function Yb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mc(n){return n!==""}function nm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function im(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function cf(n){return n.replace(Kb,$b)}var Jb=new Map;function $b(n,t){let e=jt[t];if(e===void 0){let i=Jb.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cf(e)}var jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(n){return n.replace(jb,Qb)}function Qb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ty(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xr:case qr:t="ENVMAP_TYPE_CUBE";break;case lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qr:t="ENVMAP_MODE_REFRACTION";break}return t}function iy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:t="ENVMAP_BLENDING_MULTIPLY";break;case pp:t="ENVMAP_BLENDING_MIX";break;case mp:t="ENVMAP_BLENDING_ADD";break}return t}function sy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ry(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ty(e),c=ey(e),h=ny(e),u=iy(e),f=sy(e),p=qb(e),x=Yb(r),b=s.createProgram(),g,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mc).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mc).join(`
`),d.length>0&&(d+=`
`)):(g=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mc).join(`
`),d=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cs?"#define TONE_MAPPING":"",e.toneMapping!==Cs?jt.tonemapping_pars_fragment:"",e.toneMapping!==Cs?Wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),Xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mc).join(`
`)),a=cf(a),a=nm(a,e),a=im(a,e),o=cf(o),o=nm(o,e),o=im(o,e),a=sm(a),o=sm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+g+a,M=m+d+o,S=Qp(s,s.VERTEX_SHADER,v),y=Qp(s,s.FRAGMENT_SHADER,M);s.attachShader(b,S),s.attachShader(b,y),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function _(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(b)||"",D=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(y)||"",H=I.trim(),U=D.trim(),W=z.trim(),k=!0,nt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,S,y);else{let lt=em(s,S,"vertex"),mt=em(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+lt+`
`+mt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||W==="")&&(nt=!1);nt&&(A.diagnostics={runnable:k,programLog:H,vertexShader:{log:U,prefix:g},fragmentShader:{log:W,prefix:d}})}s.deleteShader(S),s.deleteShader(y),w=new $o(s,b),T=Zb(s,b)}let w;this.getUniforms=function(){return w===void 0&&_(this),w};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(b,kb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bb++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=y,this}var oy=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hf(t),e.set(t,i)),i}},hf=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ay(n,t,e,i,s,r,a){let o=new Ka,l=new lf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,E,A,I,D){let z=I.fog,H=D.geometry,U=T.isMeshStandardMaterial?I.environment:null,W=(T.isMeshStandardMaterial?e:t).get(T.envMap||U),k=W&&W.mapping===lc?W.image.height:null,nt=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let lt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=lt!==void 0?lt.length:0,qt=0;H.morphAttributes.position!==void 0&&(qt=1),H.morphAttributes.normal!==void 0&&(qt=2),H.morphAttributes.color!==void 0&&(qt=3);let Xt,me,ce,Q;if(nt){let pe=as[nt];Xt=pe.vertexShader,me=pe.fragmentShader}else Xt=T.vertexShader,me=T.fragmentShader,l.update(T),ce=l.getVertexShaderID(T),Q=l.getFragmentShaderID(T);let it=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,ft=D.isBatchedMesh===!0,It=!!T.map,Lt=!!T.matcap,L=!!W,ue=!!T.aoMap,zt=!!T.lightMap,St=!!T.bumpMap,vt=!!T.normalMap,re=!!T.displacementMap,_t=!!T.emissiveMap,Zt=!!T.metalnessMap,Le=!!T.roughnessMap,ee=T.anisotropy>0,P=T.clearcoat>0,C=T.dispersion>0,G=T.iridescence>0,tt=T.sheen>0,st=T.transmission>0,$=ee&&!!T.anisotropyMap,Nt=P&&!!T.clearcoatMap,ht=P&&!!T.clearcoatNormalMap,Rt=P&&!!T.clearcoatRoughnessMap,Dt=G&&!!T.iridescenceMap,at=G&&!!T.iridescenceThicknessMap,yt=tt&&!!T.sheenColorMap,Ht=tt&&!!T.sheenRoughnessMap,Ut=!!T.specularMap,gt=!!T.specularColorMap,$t=!!T.specularIntensityMap,N=st&&!!T.transmissionMap,ct=st&&!!T.thicknessMap,ut=!!T.gradientMap,wt=!!T.alphaMap,rt=T.alphaTest>0,et=!!T.alphaHash,Ct=!!T.extensions,Kt=Cs;T.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let Ae={shaderID:nt,shaderType:T.type,shaderName:T.name,vertexShader:Xt,fragmentShader:me,defines:T.defines,customVertexShaderID:ce,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ft,batchingColor:ft&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Fr,alphaToCoverage:!!T.alphaToCoverage,map:It,matcap:Lt,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:k,aoMap:ue,lightMap:zt,bumpMap:St,normalMap:vt,displacementMap:f&&re,emissiveMap:_t,normalMapObjectSpace:vt&&T.normalMapType===Ap,normalMapTangentSpace:vt&&T.normalMapType===Ep,metalnessMap:Zt,roughnessMap:Le,anisotropy:ee,anisotropyMap:$,clearcoat:P,clearcoatMap:Nt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Rt,dispersion:C,iridescence:G,iridescenceMap:Dt,iridescenceThicknessMap:at,sheen:tt,sheenColorMap:yt,sheenRoughnessMap:Ht,specularMap:Ut,specularColorMap:gt,specularIntensityMap:$t,transmission:st,transmissionMap:N,thicknessMap:ct,gradientMap:ut,opaque:T.transparent===!1&&T.blending===Ts&&T.alphaToCoverage===!1,alphaMap:wt,alphaTest:rt,alphaHash:et,combine:T.combine,mapUv:It&&b(T.map.channel),aoMapUv:ue&&b(T.aoMap.channel),lightMapUv:zt&&b(T.lightMap.channel),bumpMapUv:St&&b(T.bumpMap.channel),normalMapUv:vt&&b(T.normalMap.channel),displacementMapUv:re&&b(T.displacementMap.channel),emissiveMapUv:_t&&b(T.emissiveMap.channel),metalnessMapUv:Zt&&b(T.metalnessMap.channel),roughnessMapUv:Le&&b(T.roughnessMap.channel),anisotropyMapUv:$&&b(T.anisotropyMap.channel),clearcoatMapUv:Nt&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:ht&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:at&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&b(T.sheenRoughnessMap.channel),specularMapUv:Ut&&b(T.specularMap.channel),specularColorMapUv:gt&&b(T.specularColorMap.channel),specularIntensityMapUv:$t&&b(T.specularIntensityMap.channel),transmissionMapUv:N&&b(T.transmissionMap.channel),thicknessMapUv:ct&&b(T.thicknessMap.channel),alphaMapUv:wt&&b(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||ee),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(It||wt),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:V,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:qt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:It&&T.map.isVideoTexture===!0&&le.getTransfer(T.map.colorSpace)===be,decodeVideoTextureEmissive:_t&&T.emissiveMap.isVideoTexture===!0&&le.getTransfer(T.emissiveMap.colorSpace)===be,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===is,flipSided:T.side===Pn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ct&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&T.extensions.multiDraw===!0||ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function d(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let A in T.defines)E.push(A),E.push(T.defines[A]);return T.isRawShaderMaterial===!1&&(m(E,T),v(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function m(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),E.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){let E=x[T.type],A;if(E){let I=as[E];A=Op.clone(I.uniforms)}else A=T.uniforms;return A}function S(T,E){let A;for(let I=0,D=h.length;I<D;I++){let z=h[I];if(z.cacheKey===E){A=z,++A.usedTimes;break}}return A===void 0&&(A=new ry(n,E,T,r),h.push(A)),A}function y(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function _(T){l.remove(T)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:_,programs:h,dispose:w}}function cy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function om(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function am(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,x,b,g){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:b,group:g},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=b,d.group=g),t++,d}function o(u,f,p,x,b,g){let d=a(u,f,p,x,b,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,x,b,g){let d=a(u,f,p,x,b,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||ly),i.length>1&&i.sort(f||om),s.length>1&&s.sort(f||om)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function hy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new am,n.set(i,[a])):s>=r.length?(a=new am,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function uy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new de};break;case"SpotLight":e={position:new F,direction:new F,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dy=0;function py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function my(n){let t=new uy,e=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ue,a=new Ue;function o(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,x=0,b=0,g=0,d=0,m=0,v=0,M=0,S=0,y=0,_=0;c.sort(py);for(let T=0,E=c.length;T<E;T++){let A=c[T],I=A.color,D=A.intensity,z=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],D);_++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=A.shadow.matrix,m++}i.directional[p]=U,p++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(I).multiplyScalar(D),U.distance=z,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[b]=U;let W=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,W.updateMatrices(A),A.castShadow&&y++),i.spotLightMatrix[b]=W.matrix,A.castShadow){let k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[b]=k,i.spotShadowMap[b]=H,M++}b++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(I).multiplyScalar(D),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=U,g++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let W=A.shadow,k=e.get(A);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=A.shadow.matrix,v++}i.point[x]=U,x++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(D),U.groundColor.copy(A.groundColor).multiplyScalar(D),i.hemi[d]=U,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let w=i.hash;(w.directionalLength!==p||w.pointLength!==x||w.spotLength!==b||w.rectAreaLength!==g||w.hemiLength!==d||w.numDirectionalShadows!==m||w.numPointShadows!==v||w.numSpotShadows!==M||w.numSpotMaps!==S||w.numLightProbes!==_)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=g,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+S-y,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=_,w.directionalLength=p,w.pointLength=x,w.spotLength=b,w.rectAreaLength=g,w.hemiLength=d,w.numDirectionalShadows=m,w.numPointShadows=v,w.numSpotShadows=M,w.numSpotMaps=S,w.numLightProbes=_,i.version=dy++)}function l(c,h){let u=0,f=0,p=0,x=0,b=0,g=h.matrixWorldInverse;for(let d=0,m=c.length;d<m;d++){let v=c[d];if(v.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(v.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:i}}function cm(n){let t=new my(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(n),t.set(s,[o])):r>=a.length?(o=new cm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function yy(n,t,e){let i=new ec,s=new oe,r=new oe,a=new Ye,o=new Ul({depthPacking:Tp}),l=new Nl,c={},h=e.maxTextureSize,u={[ws]:Pn,[Pn]:ws,[is]:is},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:xy,fragmentShader:by}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new He;x.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hn(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let d=this.type;this.render=function(y,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let T=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(As),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=d!==ns&&this.type===ns,z=d===ns&&this.type!==ns;for(let H=0,U=y.length;H<U;H++){let W=y[H],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let nt=k.getFrameExtents();if(s.multiply(nt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y)),k.map===null||D===!0||z===!0){let mt=this.type!==ns?{minFilter:Jn,magFilter:Jn}:{};k.map!==null&&k.map.dispose(),k.map=new wi(s.x,s.y,mt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let lt=k.getViewportCount();for(let mt=0;mt<lt;mt++){let qt=k.getViewport(mt);a.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),I.viewport(a),k.updateMatrices(W,mt),i=k.getFrustum(),M(_,w,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===ns&&m(k,w),k.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(T,E,A)};function m(y,_){let w=t.update(b);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new wi(s.x,s.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(_,null,w,f,b,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(_,null,w,p,b,null)}function v(y,_,w,T){let E=null,A=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)E=A;else if(E=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=E.uuid,D=_.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let H=z[D];H===void 0&&(H=E.clone(),z[D]=H,_.addEventListener("dispose",S)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,T===ns?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=w}return E}function M(y,_,w,T,E){if(y.visible===!1)return;if(y.layers.test(_.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===ns)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let D=t.update(y),z=y.material;if(Array.isArray(z)){let H=D.groups;for(let U=0,W=H.length;U<W;U++){let k=H[U],nt=z[k.materialIndex];if(nt&&nt.visible){let lt=v(y,nt,T,E);y.onBeforeShadow(n,y,_,w,D,lt,k),n.renderBufferDirect(w,null,D,lt,y,k),y.onAfterShadow(n,y,_,w,D,lt,k)}}}else if(z.visible){let H=v(y,z,T,E);y.onBeforeShadow(n,y,_,w,D,H,null),n.renderBufferDirect(w,null,D,H,y,null),y.onAfterShadow(n,y,_,w,D,H,null)}}let I=y.children;for(let D=0,z=I.length;D<z;D++)M(I[D],_,w,T,E)}function S(y){y.target.removeEventListener("dispose",S);for(let w in c){let T=c[w],E=y.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var _y={[Yl]:Zl,[Kl]:jl,[Jl]:Ql,[zr]:$l,[Zl]:Yl,[jl]:Kl,[Ql]:Jl,[$l]:zr};function vy(n,t){function e(){let N=!1,ct=new Ye,ut=null,wt=new Ye(0,0,0,0);return{setMask:function(rt){ut!==rt&&!N&&(n.colorMask(rt,rt,rt,rt),ut=rt)},setLocked:function(rt){N=rt},setClear:function(rt,et,Ct,Kt,Ae){Ae===!0&&(rt*=Kt,et*=Kt,Ct*=Kt),ct.set(rt,et,Ct,Kt),wt.equals(ct)===!1&&(n.clearColor(rt,et,Ct,Kt),wt.copy(ct))},reset:function(){N=!1,ut=null,wt.set(-1,0,0,0)}}}function i(){let N=!1,ct=!1,ut=null,wt=null,rt=null;return{setReversed:function(et){if(ct!==et){let Ct=t.get("EXT_clip_control");et?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=et;let Kt=rt;rt=null,this.setClear(Kt)}},getReversed:function(){return ct},setTest:function(et){et?it(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(et){ut!==et&&!N&&(n.depthMask(et),ut=et)},setFunc:function(et){if(ct&&(et=_y[et]),wt!==et){switch(et){case Yl:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case $l:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=et}},setLocked:function(et){N=et},setClear:function(et){rt!==et&&(ct&&(et=1-et),n.clearDepth(et),rt=et)},reset:function(){N=!1,ut=null,wt=null,rt=null,ct=!1}}}function s(){let N=!1,ct=null,ut=null,wt=null,rt=null,et=null,Ct=null,Kt=null,Ae=null;return{setTest:function(pe){N||(pe?it(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(pe){ct!==pe&&!N&&(n.stencilMask(pe),ct=pe)},setFunc:function(pe,ds,Yi){(ut!==pe||wt!==ds||rt!==Yi)&&(n.stencilFunc(pe,ds,Yi),ut=pe,wt=ds,rt=Yi)},setOp:function(pe,ds,Yi){(et!==pe||Ct!==ds||Kt!==Yi)&&(n.stencilOp(pe,ds,Yi),et=pe,Ct=ds,Kt=Yi)},setLocked:function(pe){N=pe},setClear:function(pe){Ae!==pe&&(n.clearStencil(pe),Ae=pe)},reset:function(){N=!1,ct=null,ut=null,wt=null,rt=null,et=null,Ct=null,Kt=null,Ae=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,b=!1,g=null,d=null,m=null,v=null,M=null,S=null,y=null,_=new de(0,0,0),w=0,T=!1,E=null,A=null,I=null,D=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=W>=2);let nt=null,lt={},mt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),Xt=new Ye().fromArray(mt),me=new Ye().fromArray(qt);function ce(N,ct,ut,wt){let rt=new Uint8Array(4),et=n.createTexture();n.bindTexture(N,et),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ut;Ct++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(ct+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return et}let Q={};Q[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(n.DEPTH_TEST),a.setFunc(zr),St(!1),vt(Pu),it(n.CULL_FACE),ue(As);function it(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function V(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function X(N,ct){return u[N]!==ct?(n.bindFramebuffer(N,ct),u[N]=ct,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function ft(N,ct){let ut=p,wt=!1;if(N){ut=f.get(ct),ut===void 0&&(ut=[],f.set(ct,ut));let rt=N.textures;if(ut.length!==rt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Ct=rt.length;et<Ct;et++)ut[et]=n.COLOR_ATTACHMENT0+et;ut.length=rt.length,wt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ut)}function It(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Lt={[er]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};Lt[Qd]=n.MIN,Lt[tp]=n.MAX;let L={[ep]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[lp]:n.SRC_ALPHA_SATURATE,[ap]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[cp]:n.ONE_MINUS_DST_COLOR,[op]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(N,ct,ut,wt,rt,et,Ct,Kt,Ae,pe){if(N===As){b===!0&&(V(n.BLEND),b=!1);return}if(b===!1&&(it(n.BLEND),b=!0),N!==Jd){if(N!==g||pe!==T){if((d!==er||M!==er)&&(n.blendEquation(n.FUNC_ADD),d=er,M=er),pe)switch(N){case Ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFunc(n.ONE,n.ONE);break;case Lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,v=null,S=null,y=null,_.set(0,0,0),w=0,g=N,T=pe}return}rt=rt||ct,et=et||ut,Ct=Ct||wt,(ct!==d||rt!==M)&&(n.blendEquationSeparate(Lt[ct],Lt[rt]),d=ct,M=rt),(ut!==m||wt!==v||et!==S||Ct!==y)&&(n.blendFuncSeparate(L[ut],L[wt],L[et],L[Ct]),m=ut,v=wt,S=et,y=Ct),(Kt.equals(_)===!1||Ae!==w)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Ae),_.copy(Kt),w=Ae),g=N,T=!1}function zt(N,ct){N.side===is?V(n.CULL_FACE):it(n.CULL_FACE);let ut=N.side===Pn;ct&&(ut=!ut),St(ut),N.blending===Ts&&N.transparent===!1?ue(As):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let wt=N.stencilWrite;o.setTest(wt),wt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function vt(N){N!==Yd?(it(n.CULL_FACE),N!==A&&(N===Pu?n.cullFace(n.BACK):N===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),A=N}function re(N){N!==I&&(U&&n.lineWidth(N),I=N)}function _t(N,ct,ut){N?(it(n.POLYGON_OFFSET_FILL),(D!==ct||z!==ut)&&(n.polygonOffset(ct,ut),D=ct,z=ut)):V(n.POLYGON_OFFSET_FILL)}function Zt(N){N?it(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function Le(N){N===void 0&&(N=n.TEXTURE0+H-1),nt!==N&&(n.activeTexture(N),nt=N)}function ee(N,ct,ut){ut===void 0&&(nt===null?ut=n.TEXTURE0+H-1:ut=nt);let wt=lt[ut];wt===void 0&&(wt={type:void 0,texture:void 0},lt[ut]=wt),(wt.type!==N||wt.texture!==ct)&&(nt!==ut&&(n.activeTexture(ut),nt=ut),n.bindTexture(N,ct||Q[N]),wt.type=N,wt.texture=ct)}function P(){let N=lt[nt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(N){Xt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Xt.copy(N))}function Ht(N){me.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),me.copy(N))}function Ut(N,ct){let ut=c.get(ct);ut===void 0&&(ut=new WeakMap,c.set(ct,ut));let wt=ut.get(N);wt===void 0&&(wt=n.getUniformBlockIndex(ct,N.name),ut.set(N,wt))}function gt(N,ct){let wt=c.get(ct).get(N);l.get(ct)!==wt&&(n.uniformBlockBinding(ct,wt,N.__bindingPointIndex),l.set(ct,wt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,lt={},u={},f=new WeakMap,p=[],x=null,b=!1,g=null,d=null,m=null,v=null,M=null,S=null,y=null,_=new de(0,0,0),w=0,T=!1,E=null,A=null,I=null,D=null,z=null,Xt.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:V,bindFramebuffer:X,drawBuffers:ft,useProgram:It,setBlending:ue,setMaterial:zt,setFlipSided:St,setCullFace:vt,setLineWidth:re,setPolygonOffset:_t,setScissorTest:Zt,activeTexture:Le,bindTexture:ee,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:Dt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:gt,texStorage2D:ht,texStorage3D:Rt,texSubImage2D:tt,texSubImage3D:st,compressedTexSubImage2D:$,compressedTexSubImage3D:Nt,scissor:yt,viewport:Ht,reset:$t}}function My(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,C){return p?new OffscreenCanvas(P,C):qa("canvas")}function b(P,C,G){let tt=1,st=ee(P);if((st.width>G||st.height>G)&&(tt=G/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(tt*st.width),Nt=Math.floor(tt*st.height);u===void 0&&(u=x($,Nt));let ht=C?x($,Nt):u;return ht.width=$,ht.height=Nt,ht.getContext("2d").drawImage(P,0,0,$,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+Nt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function m(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,C,G,tt,st=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=C;if(C===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),C===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),C===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),C===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),C===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),C===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),C===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),C===n.RGBA){let Nt=st?Wa:le.getTransfer(tt);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=Nt===be?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(P,C){let G;return P?C===null||C===lr||C===Yo?G=n.DEPTH24_STENCIL8:C===os?G=n.DEPTH32F_STENCIL8:C===Xo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===lr||C===Yo?G=n.DEPTH_COMPONENT24:C===os?G=n.DEPTH_COMPONENT32F:C===Xo&&(G=n.DEPTH_COMPONENT16),G}function S(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jn&&P.minFilter!==ci?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function y(P){let C=P.target;C.removeEventListener("dispose",y),w(C),C.isVideoTexture&&h.delete(C)}function _(P){let C=P.target;C.removeEventListener("dispose",_),E(C)}function w(P){let C=i.get(P);if(C.__webglInit===void 0)return;let G=P.source,tt=f.get(G);if(tt){let st=tt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&T(P),Object.keys(tt).length===0&&f.delete(G)}i.remove(P)}function T(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let G=P.source,tt=f.get(G);delete tt[C.__cacheKey],a.memory.textures--}function E(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let st=0;st<C.__webglFramebuffer[tt].length;st++)n.deleteFramebuffer(C.__webglFramebuffer[tt][st]);else n.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)n.deleteFramebuffer(C.__webglFramebuffer[tt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=P.textures;for(let tt=0,st=G.length;tt<st;tt++){let $=i.get(G[tt]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(G[tt])}i.remove(P)}let A=0;function I(){A=0}function D(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function z(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function H(P,C){let G=i.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,P,C);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+C)}function U(P,C){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+C)}function W(P,C){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Q(G,P,C);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+C)}function k(P,C){let G=i.get(P);if(P.version>0&&G.__version!==P.version){it(G,P,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+C)}let nt={[Oo]:n.REPEAT,[Qs]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},lt={[Jn]:n.NEAREST,[Sp]:n.NEAREST_MIPMAP_NEAREST,[hc]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[nh]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},mt={[Cp]:n.NEVER,[Up]:n.ALWAYS,[Rp]:n.LESS,[Wu]:n.LEQUAL,[Pp]:n.EQUAL,[Dp]:n.GEQUAL,[Ip]:n.GREATER,[Lp]:n.NOTEQUAL};function qt(P,C){if(C.type===os&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ci||C.magFilter===nh||C.magFilter===hc||C.magFilter===ss||C.minFilter===ci||C.minFilter===nh||C.minFilter===hc||C.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,nt[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,nt[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,nt[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,lt[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,lt[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,mt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Jn||C.minFilter!==hc&&C.minFilter!==ss||C.type===os&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Xt(P,C){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",y));let tt=C.source,st=f.get(tt);st===void 0&&(st={},f.set(tt,st));let $=z(C);if($!==P.__cacheKey){st[$]===void 0&&(st[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[$].usedTimes++;let Nt=st[P.__cacheKey];Nt!==void 0&&(st[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(C)),P.__cacheKey=$,P.__webglTexture=st[$].texture}return G}function me(P,C,G){return Math.floor(Math.floor(P/G)/C)}function ce(P,C,G,tt){let $=P.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,G,tt,C.data);else{$.sort((at,yt)=>at.start-yt.start);let Nt=0;for(let at=1;at<$.length;at++){let yt=$[Nt],Ht=$[at],Ut=yt.start+yt.count,gt=me(Ht.start,C.width,4),$t=me(yt.start,C.width,4);Ht.start<=Ut+1&&gt===$t&&me(Ht.start+Ht.count-1,C.width,4)===gt?yt.count=Math.max(yt.count,Ht.start+Ht.count-yt.start):(++Nt,$[Nt]=Ht)}$.length=Nt+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let at=0,yt=$.length;at<yt;at++){let Ht=$[at],Ut=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),$t=Ut%C.width,N=Math.floor(Ut/C.width),ct=gt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,$t,N,ct,ut,G,tt,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Q(P,C,G){let tt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=n.TEXTURE_3D);let st=Xt(P,C),$=C.source;e.bindTexture(tt,P.__webglTexture,n.TEXTURE0+G);let Nt=i.get($);if($.version!==Nt.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let ht=le.getPrimaries(le.workingColorSpace),Rt=C.colorSpace===Rs?null:le.getPrimaries(C.colorSpace),Dt=C.colorSpace===Rs||ht===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let at=b(C.image,!1,s.maxTextureSize);at=Le(C,at);let yt=r.convert(C.format,C.colorSpace),Ht=r.convert(C.type),Ut=v(C.internalFormat,yt,Ht,C.colorSpace,C.isVideoTexture);qt(tt,C);let gt,$t=C.mipmaps,N=C.isVideoTexture!==!0,ct=Nt.__version===void 0||st===!0,ut=$.dataReady,wt=S(C,at);if(C.isDepthTexture)Ut=M(C.format===Zo,C.type),ct&&(N?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,yt,Ht,null));else if(C.isDataTexture)if($t.length>0){N&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)gt=$t[rt],N?ut&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,yt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Ut,gt.width,gt.height,0,yt,Ht,gt.data);C.generateMipmaps=!1}else N?(ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height),ut&&ce(C,at,yt,Ht)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,yt,Ht,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){N&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,$t[0].width,$t[0].height,at.depth);for(let rt=0,et=$t.length;rt<et;rt++)if(gt=$t[rt],C.format!==Ei)if(yt!==null)if(N){if(ut)if(C.layerUpdates.size>0){let Ct=$u(gt.width,gt.height,C.format,C.type);for(let Kt of C.layerUpdates){let Ae=gt.data.subarray(Kt*Ct/gt.data.BYTES_PER_ELEMENT,(Kt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Kt,gt.width,gt.height,1,yt,Ae)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,at.depth,yt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Ut,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,at.depth,yt,Ht,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Ut,gt.width,gt.height,at.depth,0,yt,Ht,gt.data)}else{N&&ct&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)gt=$t[rt],C.format!==Ei?yt!==null?N?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,yt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Ut,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ut&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,yt,Ht,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Ut,gt.width,gt.height,0,yt,Ht,gt.data)}else if(C.isDataArrayTexture)if(N){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,at.width,at.height,at.depth),ut)if(C.layerUpdates.size>0){let rt=$u(at.width,at.height,C.format,C.type);for(let et of C.layerUpdates){let Ct=at.data.subarray(et*rt/at.data.BYTES_PER_ELEMENT,(et+1)*rt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,yt,Ht,Ct)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Ht,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,yt,Ht,at.data);else if(C.isData3DTexture)N?(ct&&e.texStorage3D(n.TEXTURE_3D,wt,Ut,at.width,at.height,at.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Ht,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,yt,Ht,at.data);else if(C.isFramebufferTexture){if(ct)if(N)e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height);else{let rt=at.width,et=at.height;for(let Ct=0;Ct<wt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Ut,rt,et,0,yt,Ht,null),rt>>=1,et>>=1}}else if($t.length>0){if(N&&ct){let rt=ee($t[0]);e.texStorage2D(n.TEXTURE_2D,wt,Ut,rt.width,rt.height)}for(let rt=0,et=$t.length;rt<et;rt++)gt=$t[rt],N?ut&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,yt,Ht,gt):e.texImage2D(n.TEXTURE_2D,rt,Ut,yt,Ht,gt);C.generateMipmaps=!1}else if(N){if(ct){let rt=ee(at);e.texStorage2D(n.TEXTURE_2D,wt,Ut,rt.width,rt.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Ht,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,yt,Ht,at);g(C)&&d(tt),Nt.__version=$.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function it(P,C,G){if(C.image.length!==6)return;let tt=Xt(P,C),st=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let $=i.get(st);if(st.version!==$.__version||tt===!0){e.activeTexture(n.TEXTURE0+G);let Nt=le.getPrimaries(le.workingColorSpace),ht=C.colorSpace===Rs?null:le.getPrimaries(C.colorSpace),Rt=C.colorSpace===Rs||Nt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Dt=C.isCompressedTexture||C.image[0].isCompressedTexture,at=C.image[0]&&C.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!Dt&&!at?yt[et]=b(C.image[et],!0,s.maxCubemapSize):yt[et]=at?C.image[et].image:C.image[et],yt[et]=Le(C,yt[et]);let Ht=yt[0],Ut=r.convert(C.format,C.colorSpace),gt=r.convert(C.type),$t=v(C.internalFormat,Ut,gt,C.colorSpace),N=C.isVideoTexture!==!0,ct=$.__version===void 0||tt===!0,ut=st.dataReady,wt=S(C,Ht);qt(n.TEXTURE_CUBE_MAP,C);let rt;if(Dt){N&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,Ht.width,Ht.height);for(let et=0;et<6;et++){rt=yt[et].mipmaps;for(let Ct=0;Ct<rt.length;Ct++){let Kt=rt[Ct];C.format!==Ei?Ut!==null?N?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,Kt.width,Kt.height,Ut,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,$t,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,Kt.width,Kt.height,Ut,gt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,$t,Kt.width,Kt.height,0,Ut,gt,Kt.data)}}}else{if(rt=C.mipmaps,N&&ct){rt.length>0&&wt++;let et=ee(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(at){N?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Ut,gt,yt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,yt[et].width,yt[et].height,0,Ut,gt,yt[et].data);for(let Ct=0;Ct<rt.length;Ct++){let Ae=rt[Ct].image[et].image;N?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Ae.width,Ae.height,Ut,gt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,$t,Ae.width,Ae.height,0,Ut,gt,Ae.data)}}else{N?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,gt,yt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Ut,gt,yt[et]);for(let Ct=0;Ct<rt.length;Ct++){let Kt=rt[Ct];N?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Ut,gt,Kt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,$t,Ut,gt,Kt.image[et])}}}g(C)&&d(n.TEXTURE_CUBE_MAP),$.__version=st.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function V(P,C,G,tt,st,$){let Nt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),Rt=v(G.internalFormat,Nt,ht,G.colorSpace),Dt=i.get(C),at=i.get(G);if(at.__renderTarget=C,!Dt.__hasExternalTextures){let yt=Math.max(1,C.width>>$),Ht=Math.max(1,C.height>>$);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,$,Rt,yt,Ht,C.depth,0,Nt,ht,null):e.texImage2D(st,$,Rt,yt,Ht,0,Nt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),_t(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,st,at.__webglTexture,0,re(C)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,st,at.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function X(P,C,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let tt=C.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,$=M(C.stencilBuffer,st),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=re(C);_t(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,$,C.width,C.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,$,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,$,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,P)}else{let tt=C.textures;for(let st=0;st<tt.length;st++){let $=tt[st],Nt=r.convert($.format,$.colorSpace),ht=r.convert($.type),Rt=v($.internalFormat,Nt,ht,$.colorSpace),Dt=re(C);G&&_t(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Rt,C.width,C.height):_t(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Rt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);let st=tt.__webglTexture,$=re(C);if(C.depthTexture.format===ko)_t(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(C.depthTexture.format===Zo)_t(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function It(P){let C=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=tt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let tt=P.texture.mipmaps;tt&&tt.length>0?ft(C.__webglFramebuffer[0],P):ft(C.__webglFramebuffer,P)}else if(G){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=n.createRenderbuffer(),X(C.__webglDepthbuffer[tt],P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}else{let tt=P.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),X(C.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(P,C,G){let tt=i.get(P);C!==void 0&&V(tt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&It(P)}function L(P){let C=P.texture,G=i.get(P),tt=i.get(C);P.addEventListener("dispose",_);let st=P.textures,$=P.isWebGLCubeRenderTarget===!0,Nt=st.length>1;if(Nt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=C.version,a.memory.textures++),$){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let Rt=0;Rt<C.mipmaps.length;Rt++)G.__webglFramebuffer[ht][Rt]=n.createFramebuffer()}else G.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)G.__webglFramebuffer[ht]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let ht=0,Rt=st.length;ht<Rt;ht++){let Dt=i.get(st[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&_t(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){let Rt=st[ht];G.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);let Dt=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),yt=v(Rt.internalFormat,Dt,at,Rt.colorSpace,P.isXRRenderTarget===!0),Ht=re(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,yt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),X(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),qt(n.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)V(G.__webglFramebuffer[ht][Rt],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt);else V(G.__webglFramebuffer[ht],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(C)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let ht=0,Rt=st.length;ht<Rt;ht++){let Dt=st[ht],at=i.get(Dt),yt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(yt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,at.__webglTexture),qt(yt,Dt),V(G.__webglFramebuffer,P,Dt,n.COLOR_ATTACHMENT0+ht,yt,0),g(Dt)&&d(yt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),qt(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let Rt=0;Rt<C.mipmaps.length;Rt++)V(G.__webglFramebuffer[Rt],P,C,n.COLOR_ATTACHMENT0,ht,Rt);else V(G.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,ht,0);g(C)&&d(ht),e.unbindTexture()}P.depthBuffer&&It(P)}function ue(P){let C=P.textures;for(let G=0,tt=C.length;G<tt;G++){let st=C[G];if(g(st)){let $=m(P),Nt=i.get(st).__webglTexture;e.bindTexture($,Nt),d($),e.unbindTexture()}}}let zt=[],St=[];function vt(P){if(P.samples>0){if(_t(P)===!1){let C=P.textures,G=P.width,tt=P.height,st=n.COLOR_BUFFER_BIT,$=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(P),ht=C.length>1;if(ht)for(let Dt=0;Dt<C.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Rt=P.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<C.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let at=i.get(C[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,G,tt,0,0,G,tt,st,n.NEAREST),l===!0&&(zt.length=0,St.length=0,zt.push(n.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(zt.push($),St.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,St)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<C.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let at=i.get(C[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function re(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let C=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Zt(P){let C=a.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Le(P,C){let G=P.colorSpace,tt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Fr&&G!==Rs&&(le.getTransfer(G)===be?(tt!==Ei||st!==rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=V,this.useMultisampledRTT=_t}function Sy(n,t){function e(i,s=Rs){let r,a=le.getTransfer(s);if(i===rs)return n.UNSIGNED_BYTE;if(i===sh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Fu)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===ih)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===os)return n.FLOAT;if(i===qo)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===Ei)return n.RGBA;if(i===ko)return n.DEPTH_COMPONENT;if(i===Zo)return n.DEPTH_STENCIL;if(i===Hu)return n.RED;if(i===oh)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===ah)return n.RG_INTEGER;if(i===ch)return n.RGBA_INTEGER;if(i===uc||i===fc||i===dc||i===pc)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===hh||i===uh||i===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dh||i===ph)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gh||i===xh||i===bh||i===yh||i===_h||i===vh||i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Th)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Ih||i===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ph)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Uh||i===Nh||i===zh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ic(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ye({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new hn(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Es{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,b=typeof XRWebGLBinding<"u",g=new uf,d={},m=e.getContextAttributes(),v=null,M=null,S=[],y=[],_=new oe,w=null,T=new ln;T.viewport=new Ye;let E=new ln;E.viewport=new Ye;let A=[T,E],I=new ql,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let it=S[Q];return it===void 0&&(it=new Ho,S[Q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Q){let it=S[Q];return it===void 0&&(it=new Ho,S[Q]=it),it.getGripSpace()},this.getHand=function(Q){let it=S[Q];return it===void 0&&(it=new Ho,S[Q]=it),it.getHandSpace()};function H(Q){let it=y.indexOf(Q.inputSource);if(it===-1)return;let V=S[it];V!==void 0&&(V.update(Q.inputSource,Q.frame,c||a),V.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let Q=0;Q<S.length;Q++){let it=y[Q];it!==null&&(y[Q]=null,S[Q].disconnect(it))}D=null,z=null,g.reset();for(let Q in d)delete d[Q];t.setRenderTarget(v),p=null,f=null,u=null,s=null,M=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,X=null,ft=null;m.depth&&(ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?Zo:ko,X=m.stencil?Yo:lr);let It={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(It),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new wi(f.textureWidth,f.textureHeight,{format:Ei,type:rs,depthTexture:new nc(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new wi(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:rs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Q){for(let it=0;it<Q.removed.length;it++){let V=Q.removed[it],X=y.indexOf(V);X>=0&&(y[X]=null,S[X].disconnect(V))}for(let it=0;it<Q.added.length;it++){let V=Q.added[it],X=y.indexOf(V);if(X===-1){for(let It=0;It<S.length;It++)if(It>=y.length){y.push(V),X=It;break}else if(y[It]===null){y[It]=V,X=It;break}if(X===-1)break}let ft=S[X];ft&&ft.connect(V)}}let k=new F,nt=new F;function lt(Q,it,V){k.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(V.matrixWorld);let X=k.distanceTo(nt),ft=it.projectionMatrix.elements,It=V.projectionMatrix.elements,Lt=ft[14]/(ft[10]-1),L=ft[14]/(ft[10]+1),ue=(ft[9]+1)/ft[5],zt=(ft[9]-1)/ft[5],St=(ft[8]-1)/ft[0],vt=(It[8]+1)/It[0],re=Lt*St,_t=Lt*vt,Zt=X/(-St+vt),Le=Zt*-St;if(it.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Le),Q.translateZ(Zt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ft[10]===-1)Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ee=Lt+Zt,P=L+Zt,C=re-Le,G=_t+(X-Le),tt=ue*L/P*ee,st=zt*L/P*ee;Q.projectionMatrix.makePerspective(C,G,tt,st,ee,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function mt(Q,it){it===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(it.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let it=Q.near,V=Q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(V=g.depthFar)),I.near=E.near=T.near=it,I.far=E.far=T.far=V,(D!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,z=I.far),I.layers.mask=Q.layers.mask|6,T.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;let X=Q.parent,ft=I.cameras;mt(I,X);for(let It=0;It<ft.length;It++)mt(ft[It],X);ft.length===2?lt(I,T,E):I.projectionMatrix.copy(T.projectionMatrix),qt(Q,I,X)};function qt(Q,it,V){V===null?Q.matrix.copy(it.matrixWorld):(Q.matrix.copy(V.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(it.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(it.projectionMatrix),Q.projectionMatrixInverse.copy(it.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Sl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Q){return d[Q]};let Xt=null;function me(Q,it){if(h=it.getViewerPose(c||a),x=it,h!==null){let V=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let X=!1;V.length!==I.cameras.length&&(I.cameras.length=0,X=!0);for(let L=0;L<V.length;L++){let ue=V[L],zt=null;if(p!==null)zt=p.getViewport(ue);else{let vt=u.getViewSubImage(f,ue);zt=vt.viewport,L===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let St=A[L];St===void 0&&(St=new ln,St.layers.enable(L),St.viewport=new Ye,A[L]=St),St.matrix.fromArray(ue.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(ue.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(zt.x,zt.y,zt.width,zt.height),L===0&&(I.matrix.copy(St.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),X===!0&&I.cameras.push(St)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let L=u.getDepthInformation(V[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(ft&&ft.includes("camera-access")&&b){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<V.length;L++){let ue=V[L].camera;if(ue){let zt=d[ue];zt||(zt=new ic,d[ue]=zt);let St=u.getCameraImage(ue);zt.sourceTexture=St}}}}for(let V=0;V<S.length;V++){let X=y[V],ft=S[V];X!==null&&ft!==void 0&&ft.update(X,it,c||a)}Xt&&Xt(Q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),x=null}let ce=new lm;ce.setAnimationLoop(me),this.setAnimationLoop=function(Q){Xt=Q},this.dispose=function(){}}},Kr=new Ti,Ey=new Ue;function Ay(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Zu(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,m,v,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,M)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),b(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,m,v):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Pn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Pn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let m=t.get(d),v=m.envMap,M=m.envMapRotation;v&&(g.envMap.value=v,Kr.copy(M),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),g.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(Kr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,m,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*m,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,m){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function b(g,d){let m=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cy(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,v){let M=v.program;i.uniformBlockBinding(m,M)}function c(m,v){let M=s[m.id];M===void 0&&(x(m),M=h(m),s[m.id]=M,m.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(m,S);let y=t.render.frame;r[m.id]!==y&&(f(m),r[m.id]=y)}function h(m){let v=u();m.__bindingPointIndex=v;let M=n.createBuffer(),S=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function u(){for(let m=0;m<o;m++)if(a.indexOf(m)===-1)return a.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){let v=s[m.id],M=m.uniforms,S=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,_=M.length;y<_;y++){let w=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,E=w.length;T<E;T++){let A=w[T];if(p(A,y,T,S)===!0){let I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],z=0;for(let H=0;H<D.length;H++){let U=D[H],W=b(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,I+z,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(m,v,M,S){let y=m.value,_=v+"_"+M;if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else if(w.equals(y)===!1)return w.copy(y),!0}return!1}function x(m){let v=m.uniforms,M=0,S=16;for(let _=0,w=v.length;_<w;_++){let T=Array.isArray(v[_])?v[_]:[v[_]];for(let E=0,A=T.length;E<A;E++){let I=T[E],D=Array.isArray(I.value)?I.value:[I.value];for(let z=0,H=D.length;z<H;z++){let U=D[z],W=b(U),k=M%S,nt=k%W.boundary,lt=k+nt;M+=nt,lt!==0&&S-lt<W.storage&&(M+=S-lt),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=W.storage}}}let y=M%S;return y>0&&(M+=S-y),m.__size=M,m.__cache={},this}function b(m){let v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=48,v.storage=48):m.isMatrix4?(v.boundary=64,v.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),v}function g(m){let v=m.target;v.removeEventListener("dispose",g);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let m in s)n.deleteBuffer(s[m]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Vh=class{constructor(t={}){let{canvas:e=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),b=new Int32Array(4),g=null,d=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,S=!1;this._outputColorSpace=ai;let y=0,_=0,w=null,T=-1,E=null,A=new Ye,I=new Ye,D=null,z=new de(0),H=0,U=e.width,W=e.height,k=1,nt=null,lt=null,mt=new Ye(0,0,U,W),qt=new Ye(0,0,U,W),Xt=!1,me=new ec,ce=!1,Q=!1,it=new Ue,V=new F,X=new Ye,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Lt(){return w===null?k:1}let L=i;function ue(R,O){return e.getContext(R,O)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),L===null){let O="webgl2";if(L=ue(O,R),L===null)throw ue(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,St,vt,re,_t,Zt,Le,ee,P,C,G,tt,st,$,Nt,ht,Rt,Dt,at,yt,Ht,Ut,gt,$t;function N(){zt=new qx(L),zt.init(),Ut=new Sy(L,zt),St=new kx(L,zt,t,Ut),vt=new vy(L,zt),St.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),re=new Kx(L),_t=new cy,Zt=new My(L,zt,vt,_t,St,Ut,re),Le=new Vx(M),ee=new Xx(M),P=new eg(L),gt=new Fx(L,P),C=new Yx(L,P,re,gt),G=new $x(L,C,P,re),at=new Jx(L,St,Zt),ht=new Bx(_t),tt=new ay(M,Le,ee,zt,St,gt,ht),st=new Ay(M,_t),$=new hy,Nt=new gy(zt),Dt=new zx(M,Le,ee,vt,G,p,l),Rt=new yy(M,G,St),$t=new Cy(L,re,St,vt),yt=new Ox(L,zt,re),Ht=new Zx(L,zt,re),re.programs=tt.programs,M.capabilities=St,M.extensions=zt,M.properties=_t,M.renderLists=$,M.shadowMap=Rt,M.state=vt,M.info=re}N();let ct=new ff(M,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(U,W,!1))},this.getSize=function(R){return R.set(U,W)},this.setSize=function(R,O,Y=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,W=O,e.width=Math.floor(R*k),e.height=Math.floor(O*k),Y===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(U*k,W*k).floor()},this.setDrawingBufferSize=function(R,O,Y){U=R,W=O,k=Y,e.width=Math.floor(R*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(mt)},this.setViewport=function(R,O,Y,Z){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,O,Y,Z),vt.viewport(A.copy(mt).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,O,Y,Z){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,O,Y,Z),vt.scissor(I.copy(qt).multiplyScalar(k).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(R){vt.setScissorTest(Xt=R)},this.setOpaqueSort=function(R){nt=R},this.setTransparentSort=function(R){lt=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Y=!0){let Z=0;if(R){let B=!1;if(w!==null){let ot=w.texture.format;B=ot===ch||ot===ah||ot===oh}if(B){let ot=w.texture.type,bt=ot===rs||ot===lr||ot===Xo||ot===Yo||ot===sh||ot===rh,Tt=Dt.getClearColor(),Mt=Dt.getClearAlpha(),Vt=Tt.r,Gt=Tt.g,Ft=Tt.b;bt?(x[0]=Vt,x[1]=Gt,x[2]=Ft,x[3]=Mt,L.clearBufferuiv(L.COLOR,0,x)):(b[0]=Vt,b[1]=Gt,b[2]=Ft,b[3]=Mt,L.clearBufferiv(L.COLOR,0,b))}else Z|=L.COLOR_BUFFER_BIT}O&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Dt.dispose(),$.dispose(),Nt.dispose(),_t.dispose(),Le.dispose(),ee.dispose(),G.dispose(),gt.dispose(),$t.dispose(),tt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yi),ct.removeEventListener("sessionend",Lf),br.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=re.autoReset,O=Rt.enabled,Y=Rt.autoUpdate,Z=Rt.needsUpdate,B=Rt.type;N(),re.autoReset=R,Rt.enabled=O,Rt.autoUpdate=Y,Rt.needsUpdate=Z,Rt.type=B}function rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let O=R.target;O.removeEventListener("dispose",et),Ct(O)}function Ct(R){Kt(R),_t.remove(R)}function Kt(R){let O=_t.get(R).programs;O!==void 0&&(O.forEach(function(Y){tt.releaseProgram(Y)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,Z,B,ot){O===null&&(O=ft);let bt=B.isMesh&&B.matrixWorld.determinant()<0,Tt=jm(R,O,Y,Z,B);vt.setMaterial(Z,bt);let Mt=Y.index,Vt=1;if(Z.wireframe===!0){if(Mt=C.getWireframeAttribute(Y),Mt===void 0)return;Vt=2}let Gt=Y.drawRange,Ft=Y.attributes.position,ne=Gt.start*Vt,ve=(Gt.start+Gt.count)*Vt;ot!==null&&(ne=Math.max(ne,ot.start*Vt),ve=Math.min(ve,(ot.start+ot.count)*Vt)),Mt!==null?(ne=Math.max(ne,0),ve=Math.min(ve,Mt.count)):Ft!=null&&(ne=Math.max(ne,0),ve=Math.min(ve,Ft.count));let qe=ve-ne;if(qe<0||qe===1/0)return;gt.setup(B,Z,Tt,Y,Mt);let Re,we=yt;if(Mt!==null&&(Re=P.get(Mt),we=Ht,we.setIndex(Re)),B.isMesh)Z.wireframe===!0?(vt.setLineWidth(Z.wireframeLinewidth*Lt()),we.setMode(L.LINES)):we.setMode(L.TRIANGLES);else if(B.isLine){let Bt=Z.linewidth;Bt===void 0&&(Bt=1),vt.setLineWidth(Bt*Lt()),B.isLineSegments?we.setMode(L.LINES):B.isLineLoop?we.setMode(L.LINE_LOOP):we.setMode(L.LINE_STRIP)}else B.isPoints?we.setMode(L.POINTS):B.isSprite&&we.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))we.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Bt=B._multiDrawStarts,Fe=B._multiDrawCounts,fe=B._multiDrawCount,ni=Mt?P.get(Mt).bytesPerElement:1,ro=_t.get(Z).currentProgram.getUniforms();for(let ii=0;ii<fe;ii++)ro.setValue(L,"_gl_DrawID",ii),we.render(Bt[ii]/ni,Fe[ii])}else if(B.isInstancedMesh)we.renderInstances(ne,qe,B.count);else if(Y.isInstancedBufferGeometry){let Bt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Fe=Math.min(Y.instanceCount,Bt);we.renderInstances(ne,qe,Fe)}else we.render(ne,qe)};function Ae(R,O,Y){R.transparent===!0&&R.side===is&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,Lc(R,O,Y),R.side=ws,R.needsUpdate=!0,Lc(R,O,Y),R.side=is):Lc(R,O,Y)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),d=Nt.get(Y),d.init(O),v.push(d),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),R!==Y&&R.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Z=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let bt=0;bt<ot.length;bt++){let Tt=ot[bt];Ae(Tt,Y,B),Z.add(Tt)}else Ae(ot,Y,B),Z.add(ot)}),d=v.pop(),Z},this.compileAsync=function(R,O,Y=null){let Z=this.compile(R,O,Y);return new Promise(B=>{function ot(){if(Z.forEach(function(bt){_t.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){B(R);return}setTimeout(ot,10)}zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let pe=null;function ds(R){pe&&pe(R)}function Yi(){br.stop()}function Lf(){br.start()}let br=new lm;br.setAnimationLoop(ds),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(R){pe=R,ct.setAnimationLoop(R),R===null?br.stop():br.start()},ct.addEventListener("sessionstart",Yi),ct.addEventListener("sessionend",Lf),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,O,w),d=Nt.get(R,v.length),d.init(O),v.push(d),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),me.setFromProjectionMatrix(it,Hi,O.reversedDepth),Q=this.localClippingEnabled,ce=ht.init(this.clippingPlanes,Q),g=$.get(R,m.length),g.init(),m.push(g),ct.enabled===!0&&ct.isPresenting===!0){let ot=M.xr.getDepthSensingMesh();ot!==null&&_0(ot,O,-1/0,M.sortObjects)}_0(R,O,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(nt,lt),It=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,It&&Dt.addToRenderList(g,R),this.info.render.frame++,ce===!0&&ht.beginShadows();let Y=d.state.shadowsArray;Rt.render(Y,R,O),ce===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,B=g.transmissive;if(d.setupLights(),O.isArrayCamera){let ot=O.cameras;if(B.length>0)for(let bt=0,Tt=ot.length;bt<Tt;bt++){let Mt=ot[bt];Uf(Z,B,R,Mt)}It&&Dt.render(R);for(let bt=0,Tt=ot.length;bt<Tt;bt++){let Mt=ot[bt];Df(g,R,Mt,Mt.viewport)}}else B.length>0&&Uf(Z,B,R,O),It&&Dt.render(R),Df(g,R,O);w!==null&&_===0&&(Zt.updateMultisampleRenderTarget(w),Zt.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(M,R,O),gt.resetDefaultState(),T=-1,E=null,v.pop(),v.length>0?(d=v[v.length-1],ce===!0&&ht.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function _0(R,O,Y,Z){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){Z&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(it);let bt=G.update(R),Tt=R.material;Tt.visible&&g.push(R,bt,Tt,Y,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){let bt=G.update(R),Tt=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),X.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),X.copy(bt.boundingSphere.center)),X.applyMatrix4(R.matrixWorld).applyMatrix4(it)),Array.isArray(Tt)){let Mt=bt.groups;for(let Vt=0,Gt=Mt.length;Vt<Gt;Vt++){let Ft=Mt[Vt],ne=Tt[Ft.materialIndex];ne&&ne.visible&&g.push(R,bt,ne,Y,X.z,Ft)}}else Tt.visible&&g.push(R,bt,Tt,Y,X.z,null)}}let ot=R.children;for(let bt=0,Tt=ot.length;bt<Tt;bt++)_0(ot[bt],O,Y,Z)}function Df(R,O,Y,Z){let B=R.opaque,ot=R.transmissive,bt=R.transparent;d.setupLightsView(Y),ce===!0&&ht.setGlobalState(M.clippingPlanes,Y),Z&&vt.viewport(A.copy(Z)),B.length>0&&Ic(B,O,Y),ot.length>0&&Ic(ot,O,Y),bt.length>0&&Ic(bt,O,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Uf(R,O,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new wi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?qo:rs,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ot=d.state.transmissionRenderTarget[Z.id],bt=Z.viewport||A;ot.setSize(bt.z*M.transmissionResolutionScale,bt.w*M.transmissionResolutionScale);let Tt=M.getRenderTarget(),Mt=M.getActiveCubeFace(),Vt=M.getActiveMipmapLevel();M.setRenderTarget(ot),M.getClearColor(z),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),It&&Dt.render(Y);let Gt=M.toneMapping;M.toneMapping=Cs;let Ft=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),ce===!0&&ht.setGlobalState(M.clippingPlanes,Z),Ic(R,Y,Z),Zt.updateMultisampleRenderTarget(ot),Zt.updateRenderTargetMipmap(ot),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ve=0,qe=O.length;ve<qe;ve++){let Re=O[ve],we=Re.object,Bt=Re.geometry,Fe=Re.material,fe=Re.group;if(Fe.side===is&&we.layers.test(Z.layers)){let ni=Fe.side;Fe.side=Pn,Fe.needsUpdate=!0,Nf(we,Y,Z,Bt,Fe,fe),Fe.side=ni,Fe.needsUpdate=!0,ne=!0}}ne===!0&&(Zt.updateMultisampleRenderTarget(ot),Zt.updateRenderTargetMipmap(ot))}M.setRenderTarget(Tt,Mt,Vt),M.setClearColor(z,H),Ft!==void 0&&(Z.viewport=Ft),M.toneMapping=Gt}function Ic(R,O,Y){let Z=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=R.length;B<ot;B++){let bt=R[B],Tt=bt.object,Mt=bt.geometry,Vt=bt.group,Gt=bt.material;Gt.allowOverride===!0&&Z!==null&&(Gt=Z),Tt.layers.test(Y.layers)&&Nf(Tt,O,Y,Mt,Gt,Vt)}}function Nf(R,O,Y,Z,B,ot){R.onBeforeRender(M,O,Y,Z,B,ot),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(M,O,Y,Z,R,ot),B.transparent===!0&&B.side===is&&B.forceSinglePass===!1?(B.side=Pn,B.needsUpdate=!0,M.renderBufferDirect(Y,O,Z,B,R,ot),B.side=ws,B.needsUpdate=!0,M.renderBufferDirect(Y,O,Z,B,R,ot),B.side=is):M.renderBufferDirect(Y,O,Z,B,R,ot),R.onAfterRender(M,O,Y,Z,B,ot)}function Lc(R,O,Y){O.isScene!==!0&&(O=ft);let Z=_t.get(R),B=d.state.lights,ot=d.state.shadowsArray,bt=B.state.version,Tt=tt.getParameters(R,B.state,ot,O,Y),Mt=tt.getProgramCacheKey(Tt),Vt=Z.programs;Z.environment=R.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(R.isMeshStandardMaterial?ee:Le).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",et),Vt=new Map,Z.programs=Vt);let Gt=Vt.get(Mt);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===bt)return Ff(R,Tt),Gt}else Tt.uniforms=tt.getUniforms(R),R.onBeforeCompile(Tt,M),Gt=tt.acquireProgram(Tt,Mt),Vt.set(Mt,Gt),Z.uniforms=Tt.uniforms;let Ft=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=ht.uniform),Ff(R,Tt),Z.needsLights=t1(R),Z.lightsStateVersion=bt,Z.needsLights&&(Ft.ambientLightColor.value=B.state.ambient,Ft.lightProbe.value=B.state.probe,Ft.directionalLights.value=B.state.directional,Ft.directionalLightShadows.value=B.state.directionalShadow,Ft.spotLights.value=B.state.spot,Ft.spotLightShadows.value=B.state.spotShadow,Ft.rectAreaLights.value=B.state.rectArea,Ft.ltc_1.value=B.state.rectAreaLTC1,Ft.ltc_2.value=B.state.rectAreaLTC2,Ft.pointLights.value=B.state.point,Ft.pointLightShadows.value=B.state.pointShadow,Ft.hemisphereLights.value=B.state.hemi,Ft.directionalShadowMap.value=B.state.directionalShadowMap,Ft.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ft.spotShadowMap.value=B.state.spotShadowMap,Ft.spotLightMatrix.value=B.state.spotLightMatrix,Ft.spotLightMap.value=B.state.spotLightMap,Ft.pointShadowMap.value=B.state.pointShadowMap,Ft.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function zf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=$o.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Ff(R,O){let Y=_t.get(R);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function jm(R,O,Y,Z,B){O.isScene!==!0&&(O=ft),Zt.resetTextureUnits();let ot=O.fog,bt=Z.isMeshStandardMaterial?O.environment:null,Tt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Fr,Mt=(Z.isMeshStandardMaterial?ee:Le).get(Z.envMap||bt),Vt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Gt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ft=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,ve=!!Y.morphAttributes.color,qe=Cs;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(qe=M.toneMapping);let Re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=Re!==void 0?Re.length:0,Bt=_t.get(Z),Fe=d.state.lights;if(ce===!0&&(Q===!0||R!==E)){let On=R===E&&Z.id===T;ht.setState(Z,R,On)}let fe=!1;Z.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Fe.state.version||Bt.outputColorSpace!==Tt||B.isBatchedMesh&&Bt.batching===!1||!B.isBatchedMesh&&Bt.batching===!0||B.isBatchedMesh&&Bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Bt.instancing===!1||!B.isInstancedMesh&&Bt.instancing===!0||B.isSkinnedMesh&&Bt.skinning===!1||!B.isSkinnedMesh&&Bt.skinning===!0||B.isInstancedMesh&&Bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Bt.instancingMorph===!1&&B.morphTexture!==null||Bt.envMap!==Mt||Z.fog===!0&&Bt.fog!==ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==Vt||Bt.vertexTangents!==Gt||Bt.morphTargets!==Ft||Bt.morphNormals!==ne||Bt.morphColors!==ve||Bt.toneMapping!==qe||Bt.morphTargetsCount!==we)&&(fe=!0):(fe=!0,Bt.__version=Z.version);let ni=Bt.currentProgram;fe===!0&&(ni=Lc(Z,O,B));let ro=!1,ii=!1,aa=!1,Oe=ni.getUniforms(),pi=Bt.uniforms;if(vt.useProgram(ni.program)&&(ro=!0,ii=!0,aa=!0),Z.id!==T&&(T=Z.id,ii=!0),ro||E!==R){vt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Oe.setValue(L,"projectionMatrix",R.projectionMatrix),Oe.setValue(L,"viewMatrix",R.matrixWorldInverse);let Wn=Oe.map.cameraPosition;Wn!==void 0&&Wn.setValue(L,V.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&Oe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Oe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,ii=!0,aa=!0)}if(B.isSkinnedMesh){Oe.setOptional(L,B,"bindMatrix"),Oe.setOptional(L,B,"bindMatrixInverse");let On=B.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Oe.setValue(L,"boneTexture",On.boneTexture,Zt))}B.isBatchedMesh&&(Oe.setOptional(L,B,"batchingTexture"),Oe.setValue(L,"batchingTexture",B._matricesTexture,Zt),Oe.setOptional(L,B,"batchingIdTexture"),Oe.setValue(L,"batchingIdTexture",B._indirectTexture,Zt),Oe.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Oe.setValue(L,"batchingColorTexture",B._colorsTexture,Zt));let mi=Y.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&at.update(B,Y,ni),(ii||Bt.receiveShadow!==B.receiveShadow)&&(Bt.receiveShadow=B.receiveShadow,Oe.setValue(L,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pi.envMap.value=Mt,pi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(pi.envMapIntensity.value=O.environmentIntensity),ii&&(Oe.setValue(L,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&Qm(pi,aa),ot&&Z.fog===!0&&st.refreshFogUniforms(pi,ot),st.refreshMaterialUniforms(pi,Z,k,W,d.state.transmissionRenderTarget[R.id]),$o.upload(L,zf(Bt),pi,Zt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&($o.upload(L,zf(Bt),pi,Zt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Oe.setValue(L,"center",B.center),Oe.setValue(L,"modelViewMatrix",B.modelViewMatrix),Oe.setValue(L,"normalMatrix",B.normalMatrix),Oe.setValue(L,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let On=Z.uniformsGroups;for(let Wn=0,v0=On.length;Wn<v0;Wn++){let yr=On[Wn];$t.update(yr,ni),$t.bind(yr,ni)}}return ni}function Qm(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function t1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,O,Y){let Z=_t.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),_t.get(R.texture).__webglTexture=O,_t.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Y=_t.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let e1=L.createFramebuffer();this.setRenderTarget=function(R,O=0,Y=0){w=R,y=O,_=Y;let Z=!0,B=null,ot=!1,bt=!1;if(R){let Mt=_t.get(R);if(Mt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(R);else if(Mt.__hasExternalTextures)Zt.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(Mt.__boundDepthTexture!==Ft){if(Ft!==null&&_t.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(R)}}let Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(bt=!0);let Gt=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?B=Gt[O][Y]:B=Gt[O],ot=!0):R.samples>0&&Zt.useMultisampledRTT(R)===!1?B=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[Y]:B=Gt,A.copy(R.viewport),I.copy(R.scissor),D=R.scissorTest}else A.copy(mt).multiplyScalar(k).floor(),I.copy(qt).multiplyScalar(k).floor(),D=Xt;if(Y!==0&&(B=e1),vt.bindFramebuffer(L.FRAMEBUFFER,B)&&Z&&vt.drawBuffers(R,B),vt.viewport(A),vt.scissor(I),vt.setScissorTest(D),ot){let Mt=_t.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,Y)}else if(bt){let Mt=O;for(let Vt=0;Vt<R.textures.length;Vt++){let Gt=_t.get(R.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,Y,Mt)}}else if(R!==null&&Y!==0){let Mt=_t.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(R,O,Y,Z,B,ot,bt,Tt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Mt){vt.bindFramebuffer(L.FRAMEBUFFER,Mt);try{let Vt=R.textures[Tt],Gt=Vt.format,Ft=Vt.type;if(!St.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-Z&&Y>=0&&Y<=R.height-B&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(O,Y,Z,B,Ut.convert(Gt),Ut.convert(Ft),ot))}finally{let Vt=w!==null?_t.get(w).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,O,Y,Z,B,ot,bt,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt]),Mt)if(O>=0&&O<=R.width-Z&&Y>=0&&Y<=R.height-B){vt.bindFramebuffer(L.FRAMEBUFFER,Mt);let Vt=R.textures[Tt],Gt=Vt.format,Ft=Vt.type;if(!St.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(O,Y,Z,B,Ut.convert(Gt),Ut.convert(Ft),0);let ve=w!==null?_t.get(w).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,ve);let qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zp(L,qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(ne),L.deleteSync(qe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Y=0){let Z=Math.pow(2,-Y),B=Math.floor(R.image.width*Z),ot=Math.floor(R.image.height*Z),bt=O!==null?O.x:0,Tt=O!==null?O.y:0;Zt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,bt,Tt,B,ot),vt.unbindTexture()};let n1=L.createFramebuffer(),i1=L.createFramebuffer();this.copyTextureToTexture=function(R,O,Y=null,Z=null,B=0,ot=null){ot===null&&(B!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=B,B=0):ot=0);let bt,Tt,Mt,Vt,Gt,Ft,ne,ve,qe,Re=R.isCompressedTexture?R.mipmaps[ot]:R.image;if(Y!==null)bt=Y.max.x-Y.min.x,Tt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Vt=Y.min.x,Gt=Y.min.y,Ft=Y.isBox3?Y.min.z:0;else{let mi=Math.pow(2,-B);bt=Math.floor(Re.width*mi),Tt=Math.floor(Re.height*mi),R.isDataArrayTexture?Mt=Re.depth:R.isData3DTexture?Mt=Math.floor(Re.depth*mi):Mt=1,Vt=0,Gt=0,Ft=0}Z!==null?(ne=Z.x,ve=Z.y,qe=Z.z):(ne=0,ve=0,qe=0);let we=Ut.convert(O.format),Bt=Ut.convert(O.type),Fe;O.isData3DTexture?(Zt.setTexture3D(O,0),Fe=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Zt.setTexture2DArray(O,0),Fe=L.TEXTURE_2D_ARRAY):(Zt.setTexture2D(O,0),Fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let fe=L.getParameter(L.UNPACK_ROW_LENGTH),ni=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ro=L.getParameter(L.UNPACK_SKIP_PIXELS),ii=L.getParameter(L.UNPACK_SKIP_ROWS),aa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ft);let Oe=R.isDataArrayTexture||R.isData3DTexture,pi=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let mi=_t.get(R),On=_t.get(O),Wn=_t.get(mi.__renderTarget),v0=_t.get(On.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Wn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,v0.__webglFramebuffer);for(let yr=0;yr<Mt;yr++)Oe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,B,Ft+yr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,ot,qe+yr)),L.blitFramebuffer(Vt,Gt,bt,Tt,ne,ve,bt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||_t.has(R)){let mi=_t.get(R),On=_t.get(O);vt.bindFramebuffer(L.READ_FRAMEBUFFER,n1),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,i1);for(let Wn=0;Wn<Mt;Wn++)Oe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mi.__webglTexture,B,Ft+Wn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mi.__webglTexture,B),pi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,ot,qe+Wn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,ot),B!==0?L.blitFramebuffer(Vt,Gt,bt,Tt,ne,ve,bt,Tt,L.COLOR_BUFFER_BIT,L.NEAREST):pi?L.copyTexSubImage3D(Fe,ot,ne,ve,qe+Wn,Vt,Gt,bt,Tt):L.copyTexSubImage2D(Fe,ot,ne,ve,Vt,Gt,bt,Tt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else pi?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Fe,ot,ne,ve,qe,bt,Tt,Mt,we,Bt,Re.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,ot,ne,ve,qe,bt,Tt,Mt,we,Re.data):L.texSubImage3D(Fe,ot,ne,ve,qe,bt,Tt,Mt,we,Bt,Re):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,ne,ve,bt,Tt,we,Bt,Re.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,ne,ve,Re.width,Re.height,we,Re.data):L.texSubImage2D(L.TEXTURE_2D,ot,ne,ve,bt,Tt,we,Bt,Re);L.pixelStorei(L.UNPACK_ROW_LENGTH,fe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ni),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ro),L.pixelStorei(L.UNPACK_SKIP_ROWS,ii),L.pixelStorei(L.UNPACK_SKIP_IMAGES,aa),ot===0&&O.generateMipmaps&&L.generateMipmap(Fe),vt.unbindTexture()},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&Zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Zt.setTextureCube(R,0):R.isData3DTexture?Zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Zt.setTexture2DArray(R,0):Zt.setTexture2D(R,0),vt.unbindTexture()},this.resetState=function(){y=0,_=0,w=null,vt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function Tn(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d")}var Te=1,dn=2,J=3,xm=4,j=5,gf=6,Et=7,Ie=8,Qo=9,pm=new sr,Ry=new Wo(.5,10,7),Py=new sc(.55,0),mm=new Hr(.5,.5,1,12),Iy=new hi,Ly=new or(.38,.12,7,20),Dy=new F(0,1,0),Ps=new F,gm=new Yt,pf=new Gi,Uy=new Ti,Ny=new F,zy=new F,mf=new Ue,kt=class{constructor(){K(this,"positions",[]);K(this,"normals",[]);K(this,"color",[]);K(this,"indices",[]);K(this,"uvs",[]);K(this,"root",new Ue)}frame(t,e,i,s,r){let a=this.root;this.root=a.clone().multiply(new Ue().makeRotationY(s).setPosition(t,e,i)),r(),this.root=a}shape(t,e,i,s,r,a,o,l,c=0,h=0,u=0,f=0,p){Number.isNaN(h)||pf.setFromEuler(Uy.set(h,u,f,"YXZ")),mf.compose(Ny.set(e,i,s),pf,zy.set(r,a,o)).premultiply(this.root),gm.getNormalMatrix(mf);let{position:x,normal:b,uv:g}=t.attributes,d=this.positions.length/3,m=(l>>16)/255,v=(l>>8&255)/255,M=(l&255)/255;for(let S=0;S<x.count;S++)Ps.fromBufferAttribute(x,S).applyMatrix4(mf),this.positions.push(Ps.x,Ps.y,Ps.z),Ps.fromBufferAttribute(b,S).applyNormalMatrix(gm),this.normals.push(Ps.x,Ps.y,Ps.z),this.color.push(m,v,M,c),p?this.uvs.push(p[0]+g.getX(S)*p[2],p[1]+g.getY(S)*p[3]):this.uvs.push(0,0);if(t.index)for(let S=0;S<t.index.count;S++)this.indices.push(t.index.getX(S)+d);else for(let S=0;S<x.count;S++)this.indices.push(S+d)}b(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){this.shape(pm,t,e,i,s,r,a,o,l,c,h,u)}s(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){this.shape(Ry,t,e,i,s,r,a,o,l,c,h,u)}r(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){this.shape(Py,t,e,i,s,r,a,o,l,c,h,u)}c(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){this.shape(mm,t,e,i,s,r,a,o,l,c,h,u)}ring(t,e,i,s,r,a,o,l=0,c=0,h=0,u=0){this.shape(Ly,t,e,i,s,r,a,o,l,c,h,u)}label(t,e,i,s,r,a,o=0,l=0){this.shape(Iy,t,e,i,s,r,1,16777215,gf,l,o,0,a)}line(t,e,i,s,r=0,a=!1){let o=Ps.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length();pf.setFromUnitVectors(Dy,o.normalize()),this.shape(a?pm:mm,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,i,l,i,s,r,NaN)}panel(t,e,i,s,r,a,o=0){let l=[t,e,i,s].map(u=>new F(...u).applyMatrix4(this.root)),c=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0])).normalize();c.dot(new F(...r).transformDirection(this.root))<0&&(c.negate(),l.reverse());let h=this.positions.length/3;for(let u of l)this.positions.push(u.x,u.y,u.z),this.normals.push(c.x,c.y,c.z),this.color.push((a>>16)/255,(a>>8&255)/255,(a&255)/255,o),this.uvs.push(0,0);this.indices.push(h,h+1,h+2,h,h+2,h+3)}mesh(t){let e=new He;return e.setAttribute("position",new ie(this.positions,3)),e.setAttribute("normal",new ie(this.normals,3)),e.setAttribute("coat",new ie(this.color,4)),e.setAttribute("uv",new ie(this.uvs,2)),e.setIndex(this.indices),new hn(e,t)}};function bm(n=512){let t=cn(714),e=new Uint8Array(n*n*4),i=new Float32Array(n*n);for(let r=4;r<=n;r*=2){let a=Float32Array.from({length:r*r},()=>t()-.5);for(let o=0;o<n*n;o++){let l=o%n*r/n,c=Math.floor(o/n)*r/n,h=Math.floor(l),u=Math.floor(c),f=l-h,p=c-u,x=(h+1)%r,b=(u+1)%r;i[o]+=((a[h+u*r]*(1-f)+a[x+u*r]*f)*(1-p)+(a[h+b*r]*(1-f)+a[x+b*r]*f)*p)*Math.pow(4/r,.44)}}for(let r=0;r<n*n;r++)e[r*4]=Math.max(0,Math.min(255,128+i[r]*154)),e[r*4+1]=t()*255,e[r*4+2]=t()*255,e[r*4+3]=255;let s=new tc(e,n,n);return s.wrapS=s.wrapT=Oo,s.generateMipmaps=!0,s.minFilter=ss,s.magFilter=ci,s.needsUpdate=!0,s}function Fy(){let n=Tn(1024,1024);n.fillStyle="white",n.fillRect(0,0,1024,1024),n.scale(16,16),n.translate(32,36),n.shadowColor="black",n.shadowBlur=18,n.fillStyle="#111";for(let e of ji)n.fillRect(e.x-e.w*.48,e.z-e.d*.48,e.w*.96,e.d*.96);n.shadowBlur=8;for(let e of ji)n.fillRect(e.x-e.w*.44,e.z-e.d*.44,e.w*.88,e.d*.88);let t=new tn(n.canvas);return t.flipY=!1,t}function Oy(){let n=Tn(512,512);n.fillStyle="#000",n.fillRect(0,0,512,512),n.scale(8,8),n.translate(32,36),n.globalCompositeOperation="lighter";function t(i,s,r,a){let o=n.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,a),o.addColorStop(.43,a+"95"),o.addColorStop(1,a+"00"),n.fillStyle=o,n.fillRect(i-r,s-r,r*2,r*2)}for(let i of[-17.03,-11.57])for(let s of[-2,6.15])t(i,s,4.9,"#ca7e48");for(let i of[-18.5,-14.25,-10])t(i,2,4.2,"#24b7b1");for(let i of[-6.65,-2.96,.73])t(14.24,i,5.95,"#c58540");for(let i of[-21.25,-16.88,-12.65])for(let s of[12.5,17.7,24.55])t(s,i,5.25,"#5383a3");for(let i of[10.8,14.25,17.7])t(-i,-12,4.3,"#d77443"),t(-i,16,4.1,"#d89e46"),t(i,11,4.1,"#49a573");for(let i of[-1,1]){for(let s of[-14,-7,1,9,15])t(26*i,s,5.1,s>0?"#c5843e":"#406281");t(22.74,-3.2+1.44*i,4.8,"#175388")}for(let i of[11.5,15.9])t(i,6.62,4.56,"#83c5b1"),t(i,15.37,4.21,"#bd813e");for(let i of[-16.52,-12.11])t(i,10.7,4.7,"#dc9e61"),t(i,20.21,4.72,"#6f9ebc"),t(i,24.24,4.1,"#657e92");t(-14.3,7.91,2.4,"#4bacc0"),t(-14.3,7.65,1.21,"#f79841"),t(4.4,5.2,3.25,"#d39e53"),t(-4.9,-21.3,3,"#ab8042");let e=new tn(n.canvas);return e.flipY=!1,e}var ky=[[6.1,5.6,7.35,8,1.28,.9,.45,0],[-6.1,5.6,-2,9,1.6,.95,.48,0],[6.1,5.6,-10.1,9,1.26,.79,.42,0],[-6.1,5.6,-18.6,9,1.2,.84,.41,0],[-6.1,5.6,15,9,.56,.76,1,0],[6.1,5.6,-26,9,.65,.9,1,0],[-3.65,2,-7.2,8,2.8,.89,.16,1],[4.9,2,18.5,7,2.5,.82,.14,1],[4.35,1.15,5,5,1.28,1.03,.6,0],[-4.9,1.15,-21.4,5,1,.77,.38,0],[8.45,4.2,-3,8,1.62,.21,.085,0],[-8.4,3.65,4,8,.08,1,1.14,0],[0,2,-30.5,6,1.6,.1,.06,0]],By=`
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
}`,Vy=`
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
    ${ky.map(([n,t,e,i,s,r,a,o])=>`light+=lamp(vec3(${n},${t},${e}),${i}.0,vec3(${s},${r},${a})${o?"*flick":""},n,v,shine);`).join(`
`)}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
    if(P.z< -5.12&&P.z> -19.08&&P.x< -7.14&&P.x> -18.6&&P.y>0.){
      if(P.x< -10.34){
        light+=lamp(vec3(-14.25,5.87,-16.65),6.9,vec3(2.65,1.46,.78),n,v,shine);
        light+=lamp(vec3(-14.3,3.04,-13.5),5.6,vec3(1.68,.85,.41),n,v,shine);
        if(P.y>3.49){
         light+=lamp(vec3(-13.4,6.8,-8.9),5.4,vec3(2.14,1.57,.86),n,v,shine);
         light+=lamp(vec3(-17.1,8.35,-7.),4.6,vec3(1.58,.7,.38),n,v,shine);
         light+=lamp(vec3(-13.4,10.28,-9.7),5.,vec3(2.51,1.44,.69),n,v,shine);
        }
      }else{
        light+=lamp(vec3(-8.32,4.98,-12.),7.1,vec3(2.24,.89,.42),n,v,shine);
        light+=lamp(vec3(-8.64,10.2,-12.),6.7,vec3(2.3,1.07,.52),n,v,shine);
      }
    }
    if(P.z< -13.8&&P.x< -18.4&&P.y>=-.17)light+=lamp(vec3(-19.6,2.5,-16.),5.92,vec3(2.2,1.31,.59),n,v,shine);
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
    if((P.y<-.17 && P.x<9.81) || P.x< -27.48){
      light=vec3(.24,.3,.35)*(.86+.24*n.y);
      if(P.z< -4.39 && P.x< -9.57){
        light+=lamp(vec3(-16.8,-1.16,-15.92),6.6,vec3(2.16,1.44,.81),n,v,shine);
        light+=lamp(vec3(-11.8,-1.2,-13.5),6.,vec3(.72,1.31,1.57),n,v,shine);
        light+=lamp(vec3(-15.6,-1.24,-8.06),6.65,vec3(2.16,1.44,.86),n,v,shine);
        light+=lamp(vec3(-12.5,-2.27,-5.98),3.2,vec3(1.78,1.27,.76),n,v,shine);
        light+=lamp(vec3(-20.,.36,-16.),5.32,vec3(1.88,1.11,.54),n,v,shine);
      }else if(P.z<8.93 && P.x< -4.71 && P.z> -4.4){
        light=vec3(.17,.218,.245)*(.93+.27*n.y);
        light+=lamp(vec3(-20.12,-1.72,6.7),5.35,vec3(1.84,1.22,.62),n,v,shine);
        light+=lamp(vec3(-18.,-1.65,-2.7),5.1,vec3(1.95,.96,.46),n,v,shine);
        light+=lamp(vec3(-20.8,-3.36,.82),4.4,vec3(2.5,.53,.13)*(.93+.07*sin(t*15.)),n,v,shine);
        light+=lamp(vec3(-20.9,-1.45,3.35),5.3,vec3(1.32,1.1,.77),n,v,shine);
        light+=lamp(vec3(-16.04,-1.39,2.29),5.8,vec3(.73,1.8,1.79),n,v,shine);
        light+=lamp(vec3(-11.78,-1.73,2.2),4.85,vec3(.46,1.47,1.51),n,v,shine);
        light+=lamp(vec3(-6.85,-1.95,2.2),4.72,vec3(2.,1.19,.48),n,v,shine);
      }else if(P.x< -27.46){
         light+=lamp(vec3(-29.4,cameraPosition.y+.96,16.),5.,vec3(1.7,1.64,1.29),n,v,shine);
      }else if(P.x< -9.96){
         float lz=P.z<13.6?11.4:(P.z>18.4?20.6:16.);
         light+=lamp(vec3(-23.,-1.06,lz),7.,vec3(1.86,1.19,.59),n,v,shine);
         light+=lamp(vec3(-15.,-1.06,lz),7.,vec3(.64,1.49,1.65),n,v,shine);
         light+=lamp(vec3(-10.8,-1.8,16.),4.6,vec3(1.7,.64,.22),n,v,shine);
      }else{
         float lz=clamp(floor((P.z+8.75)/4.5)*4.5-6.5,-6.5,16.);
         float lx=P.z< -4.95?clamp(floor((P.x+5.25)/4.5)*4.5-3.,-3.,6.):(P.z>14.45?max(-8.,P.x):-3.);
         light+=lamp(vec3(lx,-1.45,lz),5.9,vec3(.78,1.42,1.58),n,v,shine);
         light+=lamp(vec3(-3.,-2.1,4.75),6.,vec3(1.87,.65,.2),n,v,shine);
      }
    }
    light+=lamp(pulse,5.,vec3(.32,.78,1.)*flash*2.,n,v,shine);
  }
  vec3 outColor=col*light*(1.+grain);
  float spec=pow(max(dot(reflect(-moon,n),v),0.),14.);
  outColor+=vec3(.48,.64,.82)*((.21*spec+.128*rim)*shine+window*(.5+n.y*.3));
  if(type==7.||type==8.)outColor+=vec3(.18,.2,.215)*rim+col*(.12+max(0.,n.x)*.39)*vec3(1.,.66,.4);
  if(type==10.){
    vec2 stream=vec2(P.x+t*.47,P.z);
    float ripple=ns(stream*vec2(.77,3.6)+.16*ns(P.xz*1.7-vec2(t*.23,0.)));
    float glint=smoothstep(.54,.72,ripple);
    outColor=vec3(.058,.14,.14)+light*vec3(.11,.29,.27)*(.34+glint)+vec3(.19,.34,.36)*glint;
  }
  if(type==11.)outColor=col*(.77+.21*sin(t*14.+P.x*28.)+.13*sin(t*28.+P.x*4.));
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
}`;function ym(n,t,e){return new ye({vertexShader:By,fragmentShader:Vy,uniforms:{noiseMap:{value:t},ao:{value:Fy()},spill:{value:Oy()},atlas:{value:n},mirror:{value:e},reflectOn:{value:1},wet:{value:1},flash:{value:0},hand:{value:0},t:{value:0},pulse:{value:new F}}})}function _m(n){let t=new ye({side:Pn,depthWrite:!1,uniforms:{noiseMap:{value:n}},vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`}),e=new hn(new Wo(104,32,18),t);return e.renderOrder=-1,e}var Hy={D:"M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z",E:"M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z",A:"M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z",C:"M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z",U:"M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z",R:"M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z",N:"M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z",T:"M0 0 H64 V22 H44 V120 H20 V22 H0Z"};function vm(n,t=!1){let e=n.getContext("2d"),i=cn(344);n.width=t?780:1560,n.height=t?403:806,e.scale(t?1.5:3,t?1.5:3);function s(o,l,c){e.save(),e.translate(1,l),e.scale(c,1),e.fillStyle="#eae8d9";for(let h of o)e.fill(new Path2D(Hy[h]),"evenodd"),e.translate(h==="E"?66:h==="A"?77:73,0);e.restore()}s("DEAD",6,1.08),s("CURRENT",137,1.032),e.fillStyle="#ff632e",e.fill(new Path2D("M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z")),e.globalCompositeOperation="destination-out";for(let o=0;o<(t?6500:35e3);o++){let l=i()*520,c=i()*262;e.fillStyle="rgba(0,0,0,"+(.09+i()**3*.82)+")";let h=i()**7+.15;if(e.fillRect(l,c,h,h*i()*2),o%97===0){e.fillRect(l,c,i()*29,.34);for(let u=0;u<19;u++)e.fillRect(l+i()*11,c+i()*2,.9,.56)}}for(let o=0;o<26;o++){e.strokeStyle="rgba(0,0,0,.68)",e.lineWidth=.4+i()*.7;let l=i()*510,c=i()*247;e.beginPath(),e.moveTo(l,c);for(let h=0;h<6;h++)l+=i()*3-2.5,c+=i()*3,e.lineTo(l,c);e.stroke()}let r=Tn(160,160),a=r.createImageData(160,160);for(let o=0;o<a.data.length;o+=4){let l=i()*255;a.data[o]=a.data[o+1]=a.data[o+2]=l,a.data[o+3]=255}r.putImageData(a,0,0),document.documentElement.style.setProperty("--grit","url("+r.canvas.toDataURL()+")")}var ta=2369332,Gh=4674141,Gy=7565927,Mm=3161666,Wh=1119771,Wy=new F(0,1,0),cs=n=>{let t=Je(n,0,1);return t*t*(3-2*t)},Xh=class{constructor(t,e){K(this,"root",new De);K(this,"bent");K(this,"open");K(this,"sleeve");K(this,"anchor",new F);K(this,"axis",new F);K(this,"side");this.side=e;let i=r=>{let a=new kt;a.s(0,0,-.023,.139,.098,.144,ta,Et),a.s(0,.029,-.026,.13,.072,.121,Gh,Et),a.b(0,.061,-.023,.062,.008,.05,ta,Et,.04),a.b(-.004*e,.066,-.025,.027,.005,.01,13996864);for(let o=0;o<4;o++){let l=(o-1.5)*.031*e,c=[.88,1,.96,.81][o];if(a.s(l,.04,-.076,.036,.057,.061,Wh,Et),a.s(l,.054,-.071,.029,.032,.043,5200225,0,-.24),r)a.s(l,.009,-.091,.036,.091*c,.051,ta,Et,-.13),a.s(l,-.035,-.074,.035,.038,.067,Gh,Et,.45),a.b(l,.025,-.115,.026,.007,.005,Gy,Et);else{let h=.092*c;a.s(l,.031,-.052-h*.62,.034,.042,h,Gh,Et,-.12),a.s(l,.002,-.061-h,.032,.059,.037,ta,Et,.48),a.s(l,.043,-.059-h*.79,.029,.017,.024,Wh,Et)}}return a.s(-.057*e,-.017,-.038,.052,.069,.094,Gh,Et,.34,.19*e),a.s((r?-.04:-.079)*e,-.039,-.067,.044,.046,.073,ta,Et,.22,(r?-.81:.34)*e),a.c(0,0,.027,.126,.057,.126,Wh,Et,Math.PI/2),a.c(0,0,.01,.13,.012,.13,5792102,Et,Math.PI/2),a.b(0,.062,.029,.079,.012,.035,2436144,Et),a.b(.013*e,.071,.029,.029,.006,.014,15302976,j),a.mesh(t)};this.bent=i(!0),this.open=i(!1),this.root.add(this.bent,this.open);let s=new kt;s.c(0,.5,0,.158,1,.158,Mm,Et);for(let r of[.07,.14,.39,.55,.77])s.s(0,r,0,.176,.094,.173,Mm,Et,.12*e);s.c(0,.899,0,.151,.155,.151,Wh,Et),s.c(0,.856,0,.154,.03,.154,8409913,Et),s.c(0,.99,0,.128,.05,.128,ta,Et),this.sleeve=s.mesh(t),this.hide()}hide(){this.root.visible=this.sleeve.visible=!1}pose(t,e,i,s,r,a,o){this.root.visible=this.sleeve.visible=!0,this.bent.visible=s,this.open.visible=!s,this.root.position.set(t,e,i),this.root.rotation.set(r,a,o,"YXZ"),this.anchor.set(this.side*(s?.237:.281),s?-.331:-.381,-.066),this.axis.subVectors(this.root.position,this.anchor),this.sleeve.position.copy(this.anchor),this.sleeve.scale.y=this.axis.length(),this.sleeve.quaternion.setFromUnitVectors(Wy,this.axis.normalize())}},qh=class{constructor(t,e){K(this,"arms");this.arms=[new Xh(e,-1),new Xh(e,1)];for(let i of this.arms)t.add(i.root,i.sleeve)}pose(t,e){for(let s of this.arms)s.hide();let i=Math.min(1,e*1.34);if(t.climb){let s=t.climb.progress;if(t.climb.ride){let r=cs(s/.14)*(1-cs((s-.8)/.2));for(let a of this.arms){let o=(t.climb.ride.up?1:-1)*s*6*Math.PI+a.side*Math.PI/2;a.pose(a.side*.215*i,-.44+(.425+.152*Math.sin(o))*r,-.37-(.14+.07*Math.cos(o))*r,!1,1.18-.25*Math.cos(o),a.side*.23,a.side*.07)}return r}for(let[r,a]of this.arms.entries()){let o=Je((s-.077*r)/.923,0,1),l=cs(o/.33),c=cs((o-.35)/.65);a.pose(a.side*(.25-.066*l+.06*c)*i,-.412+.29*l-.286*c,-.298-.285*l+.35*c,!1,.24-.52*c,a.side*.16,a.side*.15)}return cs(s/.21)*(1-cs((s-.72)/.28))}if(t.swing>0){let s=Da-t.swing,r=cs((s-.016)/(Ua-.016)),a=cs((s-Ua-.017)/.284),o=r-a,l=Math.sin(Math.PI*o);return this.arms[0].pose((-.295+.268*o-.037*l)*i,-.366+.314*o+.11*l,-.223-.398*o+.025*l,!0,.14+.18*o,-.33+.09*o,-.52+.45*o),cs(s/.105)*(1-cs((s-.241)/.253))}return 0}};var ea=Math.PI,xf=11183243,Yh=7413526,bf=2169114,Zh=1250331;function Xy(){let n=Tn(64,64),t=n.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#000000e8"),t.addColorStop(.5,"#0000007f"),t.addColorStop(1,"#00000000"),n.fillStyle=t,n.fillRect(0,0,64,64);let e=new hn(new hi(1.58,1.31),new kr({map:new tn(n.canvas),transparent:!0,depthWrite:!1}));return e.rotation.x=-ea/2,e}function qy(n){let t=[[.76,.259,.159],[.86,.23,.151],[1,.197,.147],[1.23,.256,.157],[1.35,.262,.14],[1.43,.11,.104],[1.435,.012,.015]],e=new He,i=[],s=[],r=cn(n*742);for(let a=0;a<t.length;a++){let[o,l,c]=t[a];for(let h=0;h<20;h++){let u=h*ea/10,f=a*20+h,p=a*20+(h+1)%20;i.push(Math.sin(u)*(l+r()*.022),o-r()*(a===0?.186:.033),Math.cos(u)*(c+r()*.021)+(o-1)*.12),a>0&&s.push(f-20,p-20,p,p,f,f-20)}}return e.setAttribute("position",new ie(i,3)),e.setIndex(s),e.computeVertexNormals(),e}function Yy(n,t){let e=new De,i=new De,s=new De;e.add(i),i.add(s),s.position.set(0,1.475,.11);let r=[11575171,10592387,10061952][t],a=[6182216,6308416,3888475][t],o=[3750979,4472635,3749175][t],l=new kt,c=u=>{u.add(l.mesh(n)),l=new kt},h=cn(t*465+952);l.shape(qy(t),0,0,0,1,1,1,a,Et),l.c(0,1.45,.119,.137,.21,.16,r,Ie,.43),l.r(0,1.259,.203,.207,.334,.068,3550761,Et,.17);for(let u of[-1,1]){l.r(.111*u,1.294,.198,.09,.287,.083,8746858,Et,.18,0,-u*.44),l.b(.157*u,1.173,.137,.121,.13,.047,a,Et,.17,.58*u,.14*u),l.b(.157*u,1.221,.153,.135,.04,.042,7563099,Et,.17,.58*u,.14*u);for(let f=0;f<5;f++)l.r(u*(.09+h()*.12),.833+h()*.36,.12,.072,h()*.16,.052,5058857,Et,.16,.6*u,h());l.s(.19*u,1.35,.084,.204,.124,.216,a,Et)}for(let u=0;u<19;u++)l.r((h()-.5)*.2,1.33-h()*.26,.224,.01+h()*.024,.03+h()*.104,.019,h()>.35?5250074:Yh,Et,.21,.14,h()-.5);l.b(0,1,.167,.031,.379,.013,3550500,Et,.11);for(let u=0;u<5;u++)l.s(.023,.89+u*.069,.168+u*.009,.019,.021,.02,xf);if(t===2)for(let u of[-1,1])l.b(.141*u,1.26,.194,.052,.261,.02,13865273,Et,.18,.38*u,-.06*u);c(i),l.s(0,.15,.029,.241,.288,.258,r,Ie,.12),l.r(0,.069,.069,.202,.141,.195,8416857,Ie),l.r(0,.011,.112,.143,.093,.135,5974821,Ie,.45),l.s(0,.051,.152,.153,.105,.058,bf,Et),l.r(0,-.004,.138,.149,.065,.091,r,Ie,.07);for(let u=-3;u<=3;u++)l.b(u*.017,.083+.001*u*u,.179-.001*u*u,.015,.011+h()*.016,.012,xf,Ie,.14,0,h()*.26),u!==1&&l.b(u*.014,.023,.179-.001*u*u,.012,.008+h()*.015,.011,xf,Ie,.24,0,-h()*.31);l.r(0,.133,.16,.047,.09,.063,r,Ie,-.29),l.r(0,.104,.183,.042,.025,.022,bf,Ie);for(let u of[-1,1]){l.r(.114*u,.13,.022,.044,.084,.047,r,Ie),l.r(.073*u,.112,.121,.073,.06,.079,r,Ie,-.11,0,u*.36),l.s(.052*u,.158,.143,.092,.07,.046,2958369,Et,0,.23*u,.1*u),l.s(.05*u,.159,.166,.041,.028,.019,16742676,j,0,.17*u,.18*u),l.s(.05*u,.159,.176,.016,.016,.008,16777133,j),l.r(.055*u,.19,.137,.118,.049,.067,r,Ie,.27,.31*u,.3*u),l.r(.085*u,.058,.111,.042,.106,.051,7419690,Ie,.4,0,-.21*u);for(let f=0;f<5;f++)l.r(u*(.035+h()*.043),h()*.065,.163,.012,.047,.022,Yh,Ie,.16,0,.13)}if(l.r(-.053,.238,.123,.051,.06,.028,6760224,Ie,.6),t!==1){l.s(0,.219,-.024,.253,.182,.235,3223080,Et,-.14);for(let u=0;u<23;u++)l.r(h()*.158-.079,.284+h()*.023,.032+h()*.03,.035,h()*.078+.018,.067,bf,Et,-h(),h(),h())}else l.r(.044,.243,.09,.13,.086,.091,Yh,Ie);c(s);for(let u of[-1,1]){let f=new De,p=new De;i.add(f),f.position.set(.245*u,1.305,.041),f.add(p),p.position.set(.029*u,-.321,0),l.s(.006*u,-.093,0,.18,.356,.199,a,Et),l.c(.021*u,-.209,0,.154,.199,.15,a,Et,0,0,u*.064);for(let g=0;g<7;g++)l.r(.02*u+.05*Math.sin(g),-.31+h()*.036,.047*Math.cos(g),.07,h()*.117,.071,a,Et,.13);l.r(.026*u,-.31,0,.125,.102,.112,r,Ie),c(f),l.s(0,-.112,0,.115,.28,.116,r,Ie),l.c(0,-.24,0,.077,.147,.086,r,Ie),l.r(u*.019,-.143,.029,.063,.135,.042,Yh,Ie,.19),l.s(0,-.334,0,.104,.143,.069,r,Ie);for(let g=0;g<4;g++){let d=(g-1.5)*.025;l.c(d*1.2,-.41,.01,.021,.084,.023,r,Ie,-.2,0,d*4),l.c(d*1.37,-.454+h()*.024,.038,.02,.054,.022,8672072,Ie,-.89)}l.s(-u*.055,-.347,.028,.037,.099,.044,r,Ie,-.52,0,-.54*u),c(p);let x=new De,b=new De;e.add(x),x.position.set(u*.126,.852,0),x.add(b),b.position.set(0,-.42,0),l.s(0,-.159,0,.22,.556,.249,o,Et),l.c(0,-.335,0,.176,.195,.19,o,Et),l.r(0,-.383,.052,.16,.137,.111,t===1?6570292:o,Et),c(x),l.c(0,-.175,0,.15,.374,.159,o,Et),l.s(0,-.118,-.021,.17,.308,.188,o,Et),l.b(0,-.36,.046,.177,.126,.295,2433314,Et),l.s(0,-.357,.147,.175,.117,.19,2433314,Et),l.b(0,-.415,.063,.18,.034,.34,Zh,Et),c(b)}return e}var Kh=class{constructor(t,e){K(this,"world");K(this,"models");K(this,"shade",Xy());K(this,"active",new Map);this.world=t,this.models=[0,1,2].map(i=>Yy(e,i))}update(t,e){for(let[i,s]of this.active)t.some(r=>r.id===i)||(this.world.remove(s),this.active.delete(i));for(let i of t){let s=this.active.get(i.id);s||(s=new De,s.add(this.models[(i.id-1)%3].clone(),this.shade.clone()),this.active.set(i.id,s),this.world.add(s));let[r,a]=s.children,[o,l,c]=r.children,[h,,u,f]=o.children,p=Math.min(1,i.dead*2.1),x=i.walk,b=i.pain/.15,g=Math.sin(i.wind/.34*ea),d=on(i.x,i.y)+.004+i.y,m=i.climb?Math.sin(i.climb.progress*Math.PI):0,v=i.stagger/.35;a.visible=!i.climb&&i.grounded,s.position.set(i.x,d,i.z),s.rotation.y=i.yaw,a.position.y=.024,a.scale.y=1+p,r.scale.set(i.scale,Kc(i),i.scale),r.position.y=(.025*Math.sin(2*x)+.012*Math.sin(4*e+i.id))*(1-p)+p*.204-Math.max(0,i.dead-1.8)*.64,r.rotation.x=-p*1.61+m*.29-v*.165,o.rotation.set(.105+g*.27-b*.32+.041*Math.sin(x),.15*Math.cos(x),.064*Math.cos(x)+.026),h.rotation.set(-.123+b*.27+.067*Math.sin(e*3+i.id),.16*Math.sin(x+.5),.19*Math.sin(e*1.37+i.id)-.126+v*.28);for(let[M,S]of[l,c].entries()){let y=x+M*ea,_=M===0?u:f;S.rotation.x=-Math.sin(y)*.535-.055-m*(M?.33:1.07),S.children[0].rotation.x=Math.max(0,Math.cos(y))*.71+.08,_.rotation.set(-.58-.51*M+.35*Math.sin(y)-g*.6+b*.23-m*(1.5-.28*M),.13*(1-M*2),(.23+.22*Math.sin(y))*(M*2-1)),_.children[0].rotation.x=-.45+.23*Math.sin(y+1)}}}},Jh=class{constructor(t){K(this,"camera",new ln(58,1,.01,4));K(this,"stage",new Br);K(this,"rig",new De);K(this,"hands");K(this,"cell");K(this,"flash");K(this,"mat");this.mat=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,hand:{value:1}}}),this.stage.add(this.rig),this.hands=new qh(this.stage,this.mat);let e=new kt,i=1777962,s=4278868,r=9016732,a=13075789,o=16752424,l=6813695,c=(h,u,f,p,x=0,b=0,g=0)=>e.c(b,g,h,u,f,u,p,x,ea/2);c(-.16,.129,.67,i),c(-.34,.109,.31,l,j);for(let h=0;h<10;h++)c(-.45+h*.022,.134,.013,h%3===0?a:s);for(let h of[-1,1]){e.b(.062*h,.016,-.405,.018,.04,.341,r),e.b(.078*h,-.005,-.456,.013,.018,.205,l,j),e.b(.07*h,.029,-.501,.014,.032,.068,a),e.b(.069*h,-.021,-.029,.024,.128,.285,s),e.b(.082*h,-.004,-.035,.006,.027,.257,a),e.b(.054*h,.071,.009,.018,.021,.264,r);for(let u=0;u<8;u++)e.b(.081*h,.035,.088-u*.026,.015,.033,.014,i,0,.28)}c(-.52,.152,.046,i),c(-.541,.144,.011,r),e.b(0,-.04,.012,.141,.118,.32,i),e.b(0,.046,-.008,.139,.062,.334,s),e.b(0,.078,.031,.077,.016,.262,Zh);for(let h=0;h<11;h++)e.b(0,.086,.154-h*.024,.084,.013,.013,s);e.b(0,.095,-.022,.093,.019,.093,r),e.ring(0,.146,-.036,.121,.12,.155,i),e.ring(0,.146,-.012,.113,.11,.113,r),e.ring(0,.146,-.004,.091,.091,.039,s),e.b(.058,.145,-.029,.027,.032,.035,a),e.b(0,.146,-.044,.004,.004,.004,16731164,j);for(let h=0;h<5;h++)e.b(-.054,.086,.023+h*.021,.011,.005,.012,l,j);e.b(0,.018,.167,.137,.122,.031,i),e.b(0,.02,.187,.109,.084,.019,s),e.b(0,.021,.198,.087,.051,.009,Zh);for(let h=0;h<4;h++)e.b(-.031+h*.02,.022,.204,.013,.022,.004,h===3?o:l,j);for(let h of[-.048,.048])for(let u of[-.012,.052])c(.196,.009,.006,r,0,h,u);e.b(0,-.096,.239,.124,.18,.196,i,0,-.22);for(let h of[-1,1]){let u=.061*h,f=h<0?-.197:.112;e.s(u,-.116,f,.154,.166,.207,2631466,Et,-.32);for(let p=0;p<4;p++)e.s(u*1.26,-.064,f-.075+p*.041,.054,.117,.044,3355191,Et,.16,0,-.26),e.b(u*1.58,-.056,f-.068+p*.041,.021,.047,.03,2434342,Et,.09,0,.21);e.s(u*1.31,-.048,f+.041,.069,.111,.063,2369067,Et,-.84),e.line([u,-.144,f+.032],[u*3.5,-.37,f+.316],.19,3291968,Et),e.line([u*1.39,-.176,f+.073],[u*1.68,-.205,f+.107],.182,1514015,Et)}this.rig.add(e.mesh(this.mat)),e=new kt,c(.009,.075,.251,i,0,-.102,.024);for(let h=0;h<7;h++)c(-.086+h*.029,.078,.016,a,0,-.102,.024);c(.128,.079,.035,s,0,-.102,.024),c(.149,.053,.011,l,j,-.102,.024),c(.157,.036,.014,Zh,0,-.102,.024),this.cell=e.mesh(this.mat),this.rig.add(this.cell),e=new kt;for(let h=0;h<7;h++)e.r(0,0,-.62,.053,.073,.28,h%2===0?12845055:3592191,j,Math.sin(h*2)*.41,Math.cos(h*2)*.41);this.flash=e.mesh(this.mat),this.rig.add(this.flash)}draw(t,e,i){let s=e.p,r=s.aim,a=s.moving*(1-.84*r),o=Math.sin(s.reload/Fa*ea);this.camera.aspect=i,this.camera.fov=i<1?72:58,this.camera.updateProjectionMatrix();let l=this.hands.pose(s,i),c=Math.min(.194,i*.217);this.rig.position.set(l*.109+c*(1-r)+Math.sin(s.bob)*a*.014-o*.07,-l*.49-.146-(1-r)*(i<1?.171:.084)+.007*a*Math.cos(2*s.bob)+Math.sin(e.time*2.3)*.002+o*.024+s.kick*.015,-.51+s.kick*.052-.018*o),this.rig.rotation.set(-l*.26+(1-r)*.066+s.kick*.09+o*.53,(1-r)*.154+o*.54,(1-r)*(-.054+a*.045*Math.sin(s.bob))-o*.54,"YXZ"),this.cell.position.set(-.062*o,0,.21*o),this.flash.visible=s.flash>.022,this.flash.rotation.z=e.time*90,t.clearDepth(),t.render(this.stage,this.camera)}};var jr=-4.6+.15,$n=Math.PI,ae=$n/2,_e=3621189,fi=1120541,Ge=9938854,gc=10376242,$h=12992808,Sm=15325365,Qr=15707442,to=2188894,wm=2314858,na=16764538,xc=6946784;function Tm(n,t,e,i){let s=new kt,r=(y,_,w,T,E,A,I)=>i(y,_,jr+w,T,E,A,I);function a(y,_,w,T,E=0){s.frame(y,w,_,E,()=>{s.b(0,0,0,1.26,.15,.37,_e);for(let A of[-1,1])s.b(0,-.09,.094*A,1.12,.054,.071,T,j);for(let A of[-1,1])s.c(A*.47,.36,0,.034,.76,.034,Ge)}),e(y,jr+w-.17,_,2.45,T,.32)}for(let y of va)s.b(y.x,2.08,y.z,y.w,4.16,y.d,7424056,Te);for(let y of U0)s.b(y.x,(y.h+y.bottom)/2- -4.6,y.z,y.w,y.h-y.bottom,y.d,3554624,J);for(let y of wr)s.b(y.x,-.11,y.z,y.w,.22,y.d,5856857,J);let o=[-1,1].map(y=>{let _=new kt;for(let T of gs)_.frame(T.x+y*.5,0,T.z,0,()=>{_.b(0,1.31,0,1,2.62,.165,to,J),_.b(-y*.446,1.33,0,.075,2.56,.21,Ge);for(let E of[-1,1]){_.b(0,1.95,E*.092,.75,.55,.044,fi);for(let A=-2;A<=2;A++)_.b(A*.134,1.95,E*.126,.028,.48,.027,Ge);for(let A=0;A<4;A++)_.b(0,.43+A*.18,E*.086,.64,.053,.041,_e);_.b(-y*.31,1.19,E*.129,.053,.39,.067,Qr),_.b(-y*.215,1.57,E*.112,.195,.061,.041,16724763,j)}});let w=_.mesh(t);return w.position.y=jr,n.add(w),{obj:w,s:y}});for(let[y,_]of gs.entries()){s.b(_.x,3.37,_.z,2.12,1.47,.3,_e),s.b(_.x,2.66,_.z,2.24,.16,.46,fi);for(let w of[-1,1]){let T=_.x+w*1.025;s.b(T,1.35,_.z,.129,2.7,.46,_e);for(let E=0;E<10;E++)s.b(T,.155+E*.18,_.z,.14,.083,.47,E%2?Qr:fi);s.b(T,2.3,_.z,.147,.315,.478,xc,j)}r("access",_.x,3.03,_.z+.21*_.dir,2.24,.43,y?0:$n),r("door"+(1-y),_.x,3.03,_.z-.21*_.dir,2.12,.43,y?$n:0)}function l(y,_,w,T,E){s.frame(y,0,_,T,()=>{let A=E/2,I=2.04;function D(H,U,W=A){return[Math.cos(H*$n/14)*W,I+Math.sin(H*$n/14)*W,U]}for(let H=0;H<14;H++){let[U,W]=D(H+.5,0),k=T===ae&&H>=5&&H<9?Be.x-Be.r-y:w;s.panel(D(H,0),D(H+1,0),D(H+1,k),D(H,k),[-U,I-W,0],8409660,Te)}s.b(0,.007,w/2,.72,.012,w,1653048,10);for(let H=0;H<w/.195-1;H++)s.b(0,.031,.092+H*.195,.76,.036,.041,_e);for(let H of[-1,1]){s.b(H*.399,.033,w/2,.052,.066,w,Ge),s.b(H*1.02,.008,w/2,.058,.012,w,Qr),s.b(H*(A-.073),.176,w/2,.151,.352,w,4475720,J);for(let U=0;U<3;U++){let W=H*(A-.169),k=H>0?.68+.364*U:1.4+.137*U,nt=H>0?.239:.076;s.c(W,k,w/2,nt,w,nt,H>0?[gc,_e,to][U]:Ge,0,ae);for(let lt=.33;lt<w;lt+=1.58)s.c(W,k,lt,nt+.05,.077,nt+.05,_e,0,ae)}}let z=Math.ceil(w/2.35);for(let H=0;H<=z;H++){let U=T===ae&&H===z?Be.x-Be.r-y-.09:.12+(w-.24)*H/z;for(let W=0;W<14;W++)s.line(D(W,U,A-.05),D(W+1,U,A-.05),.143,_e,0,!0);for(let W of[-1,1])s.b(W*(A-.044),1.02,U,.125,2.04,.17,_e),s.b(W*(A-.088),.51,U,.18,.148,.235,Ge)}})}l(-20.12,4.9,4.1,0,3.2),l(-18,-4.5,3.5,0,3.2),l(-14,2.25,9.15,ae,3.3),a(-20.12,6.85,3.02,na),a(-18,-2.73,3.02,na),a(-20.9,3.35,3.37,na,ae),a(-16.04,2.29,3.39,xc,ae),a(-11.78,2.25,3.02,xc,ae),a(-7.79,2.25,3.02,na,ae),r("theatre",-18,2.73,-.914,2.2,.457),r("freight",-20.12,2.73,4.823,2.42,.462,$n),r("street",-14.098,2.71,2.25,2.36,.49,-ae),r("return",-13.9,2.71,2.25,2.34,.49,ae),r("way",-20.12,2.73,5.037,2.47,.452),r("left",-18,2.73,-1.104,2.28,.452,$n),r("pump",-23.94,3.38,1.92,3.65,.52,ae);for(let[y,_,w]of[[-18,-1,0],[-20.12,4.9,0],[-14,2.25,ae]])s.frame(y,0,_,w,()=>{s.b(0,3.32,0,3.19,1.57,.107,_e),s.b(0,2.51,0,3.18,.091,.18,Qr)});for(let y=0;y<4;y++)s.c(-19,3.55,1.07+y*.122,.073,9.78,.073,Ge,0,0,0,ae);for(let y=0;y<7;y++){let _=-23.52+y*1.5;s.b(_,3.46,1.25,.089,.081,.74,_e);for(let w of[.94,1.57])s.c(_,3.74,w,.028,.54,.028,Ge)}for(let y of[3.85,4.34]){s.c(-19.15,3.05,y,.281,8.8,.281,y<4?to:gc,0,0,0,ae);for(let _=0;_<6;_++)s.c(-23+_*1.52,3.05,y,.355,.085,.355,Ge,0,0,0,ae)}function c(y,_,w){s.c(y,_,w-.094,.049,.29,.049,Ge,0,ae),s.ring(y,_,w,.411,.411,.144,$h);for(let T=0;T<3;T++)s.b(y,_,w,.323,.034,.032,$h,0,0,0,T*$n/3);s.c(y,_,w+.014,.084,.072,.084,Sm,0,ae)}function h(y,_,w){s.c(y,_,w,.312,.105,.312,fi,0,ae),s.c(y,_,w+.061,.264,.025,.264,Sm,0,ae),s.b(y-.017,_+.037,w+.081,.018,.159,.022,$h,0,0,0,.52);for(let T=-3;T<=3;T++)s.b(y+.108*Math.sin(T*.61),_+.108*Math.cos(T*.61),w+.079,.018,.024,.008,fi)}for(let[y,_]of[.62,3.31].entries())s.frame(-22.97,0,_,ae,()=>{s.b(0,.121,0,1.91,.242,1.89,_e),s.c(0,1.62,0,1.62,2.73,1.62,y?to:wm),s.s(0,2.95,0,1.62,.53,1.62,_e);for(let w of[.34,.92,2.5,2.88])s.c(0,w,0,1.68,.078,1.68,Ge);s.c(0,3.54,0,.367,1.15,.367,gc),s.c(0,.917,.81,.683,.173,.683,_e,0,ae),s.c(0,.917,.909,.544,.063,.544,fi,0,ae),c(0,.92,1.04),h(0,2.157,.822);for(let w of[-1,1]){s.c(w*.61,1.71,.635,.089,1.44,.089,gc);for(let T of[1.02,2.37])s.c(w*.61,T,.651,.144,.096,.144,Ge)}}),r("no"+(y+1),-22.11,1.638,_,.768,.284,ae);s.frame(-20.78,0,-.22,0,()=>{s.b(0,1.21,0,1.95,2.42,1.4,_e),s.b(0,1.25,.708,1.71,2.07,.076,fi),s.b(0,.785,.75,1.26,.566,.064,16741151,11);for(let y=-4;y<=4;y++)s.b(y*.136,.793,.802,.045,.615,.054,_e);s.c(0,1.752,.754,.993,.165,.993,Ge,0,ae),s.c(0,1.752,.853,.892,.038,.892,fi,0,ae),s.c(0,3.14,0,.619,1.61,.619,_e);for(let y of[2.47,2.68,3.62])s.c(0,y,0,.711,.091,.711,Ge);for(let y of[-1,1])s.b(.841*y,1.241,.753,.053,2.12,.083,gc)});let u=new kt;for(let y=0;y<7;y++){let _=y*2*$n/7;u.b(.24*Math.cos(_),.24*Math.sin(_),0,.324,.135,.041,Ge,0,.29,0,_+.31)}u.c(0,0,.026,.159,.109,.159,Qr,0,ae);let f=u.mesh(t);f.position.set(-20.78,jr+1.752,.687),n.add(f);for(let y=-3;y<=3;y++)s.b(-20.78+y*.117,1.752,.796,.019,.871,.021,_e);e(-20.78,jr+.78,.715,2.15,16737826,.56),r("heat",-20.78,2.65,.461,1.73,.364);for(let[y,_]of[-16.98,-15.35].entries())s.frame(_,0,4.21,$n,()=>{s.b(0,.152,0,1.514,.305,1.276,_e),s.c(0,.769,0,.791,1.039,.791,wm,0,ae);for(let w=-3;w<=3;w++)s.c(0,.769,w*.124,.879,.054,.879,to,0,ae);s.c(0,.769,.542,.719,.132,.719,Ge,0,ae),s.c(0,.769,.612,.594,.036,.594,_e,0,ae);for(let w=-2;w<=2;w++)s.b(0,.77+w*.089,.639,.417,.034,.013,fi);s.c(.516,1.981,.276,.24,2.164,.24,to);for(let w of[1.19,1.46,2.613])s.c(.516,w,.276,.344,.08,.344,Ge);s.s(.516,.906,.27,.323,.341,.316,to),c(.516,1.827,.54),h(.516,2.301,.441),s.b(-.504,1.098,.398,.209,.277,.139,fi),s.b(-.504,1.116,.473,.105,.103,.025,y?na:xc,j)});r("motor",-16.99,1.45,3.64,1.25,.23,$n),s.b(-15.16,1.28,-.52,2,2.56,.856,_e);for(let y of[-1,1]){let _=-15.16+.488*y;s.b(_,1.34,-.086,.912,2.25,.085,6255471);for(let w=0;w<5;w++)s.b(_,.48+w*.073,-.028,.63,.038,.034,_e);s.b(_,1.84,-.04,.605,.42,.123,fi);for(let w=-1;w<=1;w++)s.c(_+w*.187,1.792,.039,.085,.065,.085,w===y?xc:$h,w===y?j:0,ae);for(let w=0;w<3;w++)s.c(_+w*.123,3.29,-.462,.073,1.54,.073,Ge);s.b(_+.245,1.238,-.024,.061,.33,.06,fi)}r("panel",-15.16,2.253,.029,1.15,.241);let{x:p,z:x,r:b}=Be,g=-jr,d=(y,_,w=!1)=>{let T=y*$n/12,E=Math.cos(T),A=Math.sin(T),I=w?b/Math.max(Math.abs(E),Math.abs(A)):.554;return[p+E*I,_,x+A*I]},m=3.44;for(let y of[-1,1])s.b(p+y*(b+.104),m+.13,x,.21,.29,1.6,_e),s.b(p,m+.13,x+y*(b+.104),1.23,.29,.21,_e),s.b(p,m-.024,x+y*.68,1.11,.045,.057,na,j);for(let y=0;y<24;y++)if(s.panel(d(y,m),d(y+1,m),d(y+1,m,!0),d(y,m,!0),[0,-1,0],Ge),s.panel(d(y,g),d(y+1,g),d(y+1,g,!0),d(y,g,!0),[0,1,0],_e),s.panel(d(y,g),d(y+1,g),d(y+1,m),d(y,m),[-Math.cos(y*$n/12),0,-Math.sin(y*$n/12)],_e),y%2===0){let[_,,w]=d(y,g,!0);s.c(_,.011+g,w,.059,.027,.059,Ge)}let v=new kt;v.c(0,0,0,1.138,.08,1.138,_e),v.c(0,.044,0,1.032,.021,1.032,fi);for(let y=-4;y<=4;y++){let _=2*Math.sqrt(.234-y*y*.01);v.b(0,.062,y*.1,_,.017,.058,y===-3||y===3?Qr:_e)}for(let y of[-1,1])v.b(.307*y,.077,0,.086,.018,.24,Ge);let M=v.mesh(t);n.add(M);for(let y of[-1,1]){s.c(-5.122,2.18,x+y*.383,.083,4.35,.083,Qr);for(let _ of[.32,1.86,3.54])s.b(-5,_,x+y*.383,.291,.101,.098,Ge)}for(let y=1;y<=13;y++)s.c(-5.137,y*.323,x,.063,.784,.063,Ge,0,ae);r("street",-7.06,2.755,x,2.05,.395,-ae);for(let y of[-1,1])s.c(-7.06,3.19,x+y*.813,.026,.594,.026,_e);let S=s.mesh(t);return S.position.y=jr,n.add(S),(y,_)=>{let w=y.sewer,T=w*w*(3-2*w);for(let{obj:E,s:A}of o)E.position.x=A*1.05*T,E.visible=w<1;f.rotation.z=-_*9.62,M.position.set(p,.012+.088*Math.min(1,y.cover*5),x-1.23*y.cover)}}var pn=-4.6+.15,Ze=Math.PI,mn=3293255,We=1316634,gn=10135718,jh=15979927,Qh=2187876,Em=8465716,t0=11938848,hr=14853191,yf=8804151,e0=16767633;function Zy(n){let t=Tn(1024,2048),e={};[["rialto","R I A L T O","#722430"],["stock","\u2193   CELLAR   \u2022   RECEIVING","#183f40"],["door0","B1    BLOCK  UTILITIES","#1e3b45"],["door1","RIALTO    STORAGE","#782432"],["access","SEWER   /   M \u2013 04","#185953"],["out","\u2191   SERVICE  ALLEY","#1b554a"],["kernels","POPCORN   \u2022   KERNELS","#6a321c"],["syrup","FOUNTAIN   SYRUP","#103e4a"],["candy","CANDY    /    STOCK","#7e2532"],["reels","35 MM    \u2022    FILM VAULT","#183c43"],["repair","REWIND   &   REPAIR","#4b2921"],["corn","GOLDEN  POP","#ae521f"],["cola","MILL  COLA","#9b2625"],["orange","ORANGE","#d15a14"],["box","MALT  BITES","#7e2435"],["mint","MINTS","#177461"],["fruit","FRUIT  DROPS","#bf4c1b"],["feature","01   \u2022   BLACKOUT","#171d25"],["train","02   \u2022   LAST TRAIN","#183343"],["pump","PUMP  STATION    04","#154947"],["street","MERCER  ST.    \u2191","#175c47"],["theatre","\u2191    RIALTO","#842836"],["freight","\u2191    B1   /   FREIGHT","#94491b"],["heat","STEAM   \u2022   150 PSI","#843e20"],["motor","P \u2013 01   /   DUTY","#185468"],["panel","MCC \u2013 04","#914520"],["left","\u2190    MERCER  ST.","#185c47"],["way","MERCER  ST.    \u2192","#185c47"],["return","PUMP ROOM","#185953"],["no1","B \u2013 01","#842836"],["no2","B \u2013 02","#842836"],["optics","CAMERAS   /   OPTICS","#173e42"]].forEach(([r,a,o],l)=>{let c=l%2*512,h=Math.floor(l/2)*128;t.fillStyle=o,t.fillRect(c,h,512,128),t.fillStyle=t.strokeStyle="#ffdf9d",t.lineWidth=3,t.strokeRect(c+8,h+8,496,112),t.font="900 79px "+(l===0?"Georgia,serif":"Arial,sans-serif"),t.textAlign="center",t.textBaseline="middle",t.fillText(a,c+256,h+69,456),e[r]=[(c+2)/1024,1-(h+126)/2048,508/1024,124/2048]});let s=new tn(t.canvas);return s.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:s}}})}}function Am(n,t,e){let{uv:i,mat:s}=Zy(t),r=new kt,a=new kt,o=cn(449);function l(b,g,d,m,v,M,S=0){r.b(g,d,m,v+.075,M+.066,.055,We,0,0,S),a.label(g+.032*Math.sin(S),d,m+.032*Math.cos(S),v,M,i[b],S)}function c(){n.add(r.mesh(t),a.mesh(s))}let h=[-1,1].map(b=>{let g=new kt;g.b(0,0,-b*.595,3.91,.094,1.18,4543314,J);for(let m of[-1,1]){for(let v=0;v<5;v++)g.b(-1.77+v*.885,.059*m,-b*.587,.062,.046,1.08,mn);for(let v of[.065,1.121])g.b(0,.058*m,-b*v,3.96,.046,.069,We);g.b(0,.085*m,-b*1.04,3.93,.022,.08,hr);for(let v=0;v<16;v++)g.b(-1.8+v*.24,.101*m,-b*1.04,.092,.013,.086,We,0,0,.47)}for(let m of[-1.69,-.67,.67,1.69])g.b(m,.068,-b*.157,.151,.065,.338,We),g.c(m,.036,0,.136,.279,.136,gn,0,0,0,Ze/2);for(let m=0;m<19;m++)for(let v=0;v<4;v++)g.b(-1.77+m*.197,.052,-b*(.24+v*.194),.112,.014,.026,6911091,0,0,(v%2?1:-1)*.69);for(let m of[-1.51,-1.13])g.b(m,.115,-b*.835,.054,.143,.062,gn);g.b(-1.32,.19,-b*.835,.452,.058,.065,gn);let d=g.mesh(t);return d.position.set(-20.5,.253,xt.z+b*1.2),n.add(d),{obj:d,s:b}});r.b(-18.49,1.72,-16,.15,3.44,4.85,5585201,Te),l("rialto",-18.62,2.22,-16,2.53,.548,-Ze/2),l("stock",-18.62,1.71,-16,2.23,.352,-Ze/2),r.b(-18.76,2.756,-16,.61,.15,2.88,mn),r.b(-18.91,2.66,-16,.19,.063,2.52,e0,j),e(-19.05,2.61,-16,3.43,16753221,.48);for(let b of[-1,1])r.b(-20.51,.173,-16+b*1.263,4.18,.128,.145,mn),r.c(-18.63,1.47,-16+b*1.477,.066,2.86,.066,gn),r.b(-18.73,1.115,-16+b*1.477,.203,.38,.224,We),r.b(-18.84,1.138,-16+b*1.477,.037,.111,.143,hr,j);r.b(-22.53,.149,-16,.138,.041,2.61,hr);for(let b=0;b<12;b++)r.b(-22.53,.174,-17.16+b*.21,.133,.012,.101,We,0,0,-.38);r.b(-22.596,pn/2,-16,.191,.15-pn,2.4,mn);for(let b of D0)r.b(b.x,.15+(b.bottom+b.h)/2,b.z,b.w,b.h-b.bottom,b.d,b.h===-4.6?8418664:4670528,J);for(let b of _a){let g=b.h- -4.6;r.b(b.x,pn+g/2,b.z,b.w,g,b.d,b.h===0?5856599:8605767,b.h===0?J:Te)}for(let[b,g]of Fc.entries())r.b(g.x,.15+(g.h+g.bottom)/2,g.z,g.w+.001,g.h-g.bottom,g.d,6841437,J),r.b(g.x-g.w*.393,.154+g.h,g.z,.048,.02,2.37,b%4===0?hr:gn);for(let b of[-1,1]){let g=-16+b*1.096;r.line([-21.04,-.06,g],[-16.31,pn+.98,g],.067,gn);for(let d=6;d<25;d+=4){let m=Fc[d];r.b(m.x,m.h+.49,g,.142,.117,.179,We),r.b(m.x,m.h+.49,g-b*.096,.103,.079,.039,e0,j)}}let u=Tm(n,t,e,l);l("out",-16.39,pn+3.018,-16,2.06,.406,Ze/2);for(let b of[-1,1])r.c(-16.39,pn+3.64,-16+b*.86,.026,.89,.026,mn);for(let b of[-18.12,-14.52,-11.43]){r.b(b,pn+4.011,-12,.197,.313,14.94,mn);for(let g of[-16.21,-8.03])if(!(b<-18&&g<-14)){r.b(b,pn+3.528,g,.53,.123,2.12,mn);for(let d of[-1,1])r.c(b,pn+3.823,g+d*.82,.032,.55,.032,We),r.b(b+d*.13,pn+3.449,g,.105,.065,1.99,b===-11.43?11991802:e0,j);e(b,pn+3.36,g,2.3,b===-11.43?7060419:16760674,.26)}}for(let b=0;b<3;b++){r.c(-14.82,pn+3.671,-12.6+b*.28,.131,10.33,.131,b===0?t0:mn,0,0,0,Ze/2);for(let g of[-18.3,-15,-11.7])r.c(g,pn+3.671,-12.6+b*.28,.173,.082,.173,gn,0,0,0,Ze/2)}for(let b of[-1,1])r.b(-14.24,pn+.009,-16+b*.972,4.12,.016,.049,hr),r.b(-14.85,pn+.009,-10.87+b*.804,3.45,.016,.046,14137720);function f(b,g,d,m,v){r.c(b,g,d,m*.935,.086,m*.935,We,0,Ze/2);for(let M of[-1,1]){r.c(b,g,d+M*.048,m,.019,m,v,0,Ze/2),r.c(b,g,d+M*.065,m*.21,.04,m*.21,mn,0,Ze/2);for(let S=0;S<6;S++){let y=S*Ze/3;r.c(b+Math.sin(y)*m*.303,g+Math.cos(y)*m*.303,d+M*.061,m*.211,.01,m*.211,We,0,Ze/2)}}r.c(b,g,d,m*.09,.197,m*.09,hr,0,Ze/2)}function p(b,g,d,m,v){r.frame(b,g,d,v,()=>{let M=m?.496:.332;r.b(0,.073,0,.695,.145,.444,mn),r.b(0,.345,0,.68,.465,.39,m?3559769:We),r.b(0,.356,.204,.557,.37,.037,m?mn:4667441);for(let S of[-1,1])r.line([S*.187,.48,0],[S*M*.568,.79,0],.068,mn),f(S*M*.568,.781,.047,M,m?gn:8881528),r.c(S*.159,.354,.241,.085,.059,.085,gn,0,Ze/2);for(let[S,y,_,w]of[[.404,.216,.165,We],[.51,.192,.089,hr],[.607,.229,.137,mn],[.679,.183,.03,2646125]])r.c(S,.374,0,y,_,y,w,0,0,0,Ze/2);for(let S=0;S<5;S++)r.b(-.244+S*.054,.46,.229,.023,.094,.021,We);r.c(-.218,.234,.246,.033,.03,.033,16758602,j,Ze/2)})}for(let b of ua){let _=function(w,T,E,A,I,D){a.frame(d,pn,m,S,()=>a.label(T,E,A,I,D,i[w]))};var x=_;let{kind:g,x:d,z:m,w:v,d:M}=b,S=g==="candy"?0:g==="kernels"||g==="syrup"?Ze/2:g==="reels"||g==="cameras"?-Ze/2:Ze,y=Math.abs(S)===Ze/2?M:v;r.frame(d,pn,m,S,()=>{if(["kernels","syrup","reels","candy"].includes(g)){for(let w of[-1,1])for(let T of[-1,1])r.b(w*(y/2-.053),1.454,T*.493,.095,2.908,.102,Qh),r.b(w*(y/2-.053),.068,T*.493,.155,.137,.137,We);for(let w=0;w<4;w++){let T=.186+w*.818;if(r.b(0,T,0,y,.095,1,yf,J),r.b(0,T,.501,y,.111,.062,mn),r.b(0,T,.54,y,.03,.012,hr),w===3)continue;let E=g==="candy"?6:g==="reels"?5:4,A=(y-.24)/E;for(let I=0;I<E;I++){let D=(I-(E-1)/2)*A;if(g==="kernels"){let z=(o()-.5)*.13;r.s(D,T+.363,0,A*.97,.711,.771,13609585,J,0,0,z),r.b(D,T+.649,0,A*.79,.11,.24,12686945,J,0,0,z),r.b(D,T+.712,0,A*.87,.037,.135,jh,0,0,0,z),_("corn",D,T+.36,.389,A*.68,.162)}else if(g==="syrup"){let z=(I+w)%2?Em:10900764;r.c(D,T+.364,0,.536,.594,.536,z);for(let H of[.095,.584])r.c(D,T+H,0,.552,.036,.552,gn);r.c(D,T+.673,0,.449,.04,.449,We),r.c(D+.107,T+.719,.042,.11,.072,.11,jh),_((I+w)%2?"cola":"orange",D,T+.378,.271,.381,.159)}else if(g==="candy"){r.b(D,T+.314,-.197,A-.045,.485,.442,10974532,J);for(let z=0;z<2;z++){let H=[Em,Qh,11752998][(I+w)%3];r.b(D,T+.192+z*.3,.208,A-.055,.281,.542,H);for(let U of[-1,1])r.b(D+U*A*.394,T+.192+z*.3,.484,.041,.269,.013,jh);_(["box","mint","fruit"][(I+w)%3],D,T+.19+z*.3,.49,A*.64,.188)}}else if((I+w)%3===0)f(D,T+.421,.244,.68,w%2?11834198:gn);else for(let z=0;z<4+(I+w)%3;z++)r.c(D,T+.101+z*.112,0,.681,.097,.681,z%3===0?4675417:8685959),r.c(D,T+.139+z*.112,0,.7,.023,.7,gn),r.b(D,T+.099+z*.112,.342,.222,.052,.018,jh)}}r.b(0,2.785,.479,y*.82,.357,.119,We),_(g,0,2.785,.544,y*.8,.331)}else if(g==="toolbox"){for(let w of[-1,1])for(let T of[-1,1])r.c(.398*w,.082,T*.317,.145,.079,.145,We,0,Ze/2);r.b(0,.669,0,1.047,1.053,.778,t0);for(let w=0;w<6;w++)r.b(0,.261+.154*w,.407,.944,.134,.072,9314841),r.b(0,.309+.154*w,.455,.847,.03,.041,gn);r.b(0,1.213,0,1.087,.076,.847,We)}else if(g==="workbench"){for(let w of[-1,1])for(let T of[-1,1])r.b(w*1.811,.479,T*.458,.111,.962,.112,mn);r.b(0,.261,0,3.77,.064,1.035,yf),r.b(0,.965,0,3.91,.14,1.19,11566412,J),r.b(0,1.642,-.532,3.82,1.29,.089,6702128,J);for(let w=0;w<7;w++)for(let T=0;T<21;T++)r.b(-1.73+T*.17,1.164+w*.156,-.479,.024,.025,.013,We);for(let w=0;w<5;w++){let T=-1.676+w*.221;r.b(T,1.68,-.43,.054,.488-w*.039,.058,gn),r.ring(T,1.947-w*.021,-.424,.152,.152,.149,gn),r.b(T,1.461,-.407,.071,.207,.071,w%2?We:t0)}r.b(0,2.316,-.296,3.827,.108,.59,mn),r.b(0,2.237,-.102,3.52,.06,.077,e0,j),r.b(.615,1.131,.136,1.45,.162,.618,Qh);for(let w of[-1,1])r.b(.611+w*.42,1.45,.011,.099,.651,.113,mn),f(.611+w*.42,1.63,.138,.632,gn);r.b(-1.257,1.199,.087,.79,.319,.406,t0),r.b(-1.257,1.36,.087,.802,.051,.449,We),r.b(-1.257,1.254,.306,.126,.121,.037,gn);for(let w of[-1,1])r.b(-1.257+w*.16,1.443,.09,.045,.117,.04,We);r.b(-1.257,1.502,.09,.361,.042,.045,We);for(let w=0;w<3;w++)r.c(-.409,1.084+w*.092,.126,.581,.085,.581,gn)}else if(g==="cartons")for(let w of[-1,1])for(let T=0;T<2;T++)r.b(w*.402,.296+T*.584,0,.791,.58,1.152,10052146,J),r.b(w*.402,.309+T*.584,0,.126,.594,1.165,14200173);else{for(let w of[-1,1])for(let T of[-1,1])r.b(w*1.288,.496,T*.42,.126,.994,.131,mn);r.b(0,.917,0,y-.02,.143,1.057,yf,J),r.b(0,.34,0,y-.05,.091,1.04,mn);for(let w of[-1,1]){p(w*.731,.991,0,g==="projector",w>0?-.33:.24);for(let T=0;T<3;T++)r.c(w*.756,.439+T*.119,0,.735,.106,.735,T===1?Qh:gn);_(g==="cameras"?"optics":w>0?"feature":"train",w*.738,.912,.537,1.04,.13)}}}),g==="workbench"&&(l("repair",d,pn+2.774,-4.594,2.89,.438,Ze),e(d,pn+2.18,m,1.87,16758361,.38))}return c(),(b,g)=>{u(b,g);let d=b.hatchProgress;for(let{s:m,obj:v}of h)v.rotation.x=m*(Ze/2)*d*d*(3-2*d)}}var $e=Math.PI,te=13210699,n0=16767650,Ci=2235168,ls=5383462,ur=9969717,i0=5642026,bc=1260608,Cm=15191456,Jy=9728354,yc=16732715,fr=16769956;function $y(n){let t=Tn(2048,1536),e={},i="#ffe2a3",s="#241b21",r="#13343a",a="#74142a";function o(u,f,p,x,b,g,d){t.save(),t.translate(f,p),t.fillStyle=g,t.fillRect(0,0,x,b),t.beginPath(),t.rect(0,0,x,b),t.clip(),d(),t.restore(),e[u]=[(f+2)/2048,1-(p+b-2)/1536,(x-4)/2048,(b-4)/1536]}function l(u,f,p,x,b,g=i,d="sans-serif"){t.fillStyle=g,t.textAlign="center",t.textBaseline="middle",t.font="900 "+x+"px "+d,t.fillText(u,f,p,b)}function c(u,f,p,x,b=20){t.strokeStyle=x,t.lineWidth=4;for(let g=0;g<=b;g++){let d=g*$e/b;t.beginPath(),t.moveTo(u,f),t.lineTo(u+p*Math.cos(d),f-p*Math.sin(d)),t.stroke()}}o("name",0,0,1536,256,a,()=>{c(768,260,805,"#9f2935",44);for(let u of[-1,1])for(let f=0;f<4;f++)t.fillStyle="#fc9c48",t.fillRect(768+u*(536+23*f),54+f*19,u*(201-f*23),7);for(let[u,f]of Array.from("RIALTO").entries())l(f,343+u*170,148,237,168,s),l(f,343+u*170,138,237,168,"#fff0ba")}),o("bill",0,256,1536,256,"#ffdd96",()=>{t.fillStyle="#cea86a";for(let u=0;u<6;u++)t.fillRect(0,8+u*48,1536,2);l("\u2605    M I D N I G H T   S H O W    \u2605",768,62,67,1390,a),l("T H E   B L A C K O U T",768,172,115,1440,s)}),["C O N C E S S I O N S","A U D I T O R I U M","\u2191    AUDITORIUM    \u2022    3","\u2190   CONCESSIONS   \u2192","R I A L T O","L O C K E D","P O P C O R N","M I L L H A V E N   \u2022   1 9 2 8"].forEach((u,f)=>{o("tag"+f,f%2*768,512+128*Math.floor(f/2),768,128,f===5||f===6?a:r,()=>{t.strokeStyle="#c58c4b",t.lineWidth=4,t.strokeRect(9,8,750,111),l(u,384,68,84,696)})});for(let u=0;u<2;u++)o("poster"+u,1536,u*768,512,768,u?"#182b3e":"#4c0d24",()=>{let f=u?"#69c9bf":"#ff8541";c(256,500,560,u?"#245164":"#781930",25),t.fillStyle=f,t.beginPath(),t.arc(256,276,162,0,2*$e),t.fill(),t.fillStyle="#10151e";for(let p=0;p<16;p++){let x=500-(p*103+47)%182;t.fillRect(p*33,x,35,540-x);for(let b=0;b<4;b++)t.fillStyle=f,t.fillRect(8+p*33,x+9+b*23,6,10),t.fillStyle="#10151e"}if(t.fillRect(0,524,512,256),u)t.beginPath(),t.arc(219,253,127,0,$e*2),t.fill(),t.fillRect(256,171,7,243);else{t.fillStyle=i,t.beginPath();for(let[p,x]of[[290,109],[143,326],[231,312],[181,461],[355,244],[265,260]])t.lineTo(p,x);t.fill()}l("R I A L T O    P I C T U R E S",256,50,26,434),l(u?"LAST TRAIN":"BLACKOUT",256,600,87,462,i,"serif"),l(u?"T O    M I L L H A V E N":"A   C I T Y   I N   D A R K N E S S",256,670,27,420,f),t.strokeStyle=i,t.lineWidth=5,t.strokeRect(15,15,482,738)});o("menu",0,1024,1024,512,s,()=>{for(let[u,f]of["BUTTERED POPCORN","SODA  /  LARGE","CHOCOLATE MALTS","CANDY BOX"].entries())l(f,364,89+u*111,63,674),l(["25\xA2","15\xA2","35\xA2","10\xA2"][u],864,89+u*111,79,200,"#ffac55")}),o("crest",1024,1024,512,512,a,()=>{c(256,421,370,"#ca7943",26),t.fillStyle=s,t.beginPath(),t.arc(256,261,172,0,$e*2),t.fill(),l("R",249,276,301,316,i,"serif"),t.strokeStyle=i,t.lineWidth=6,t.strokeRect(9,9,494,494)});let h=new tn(t.canvas);return h.anisotropy=4,{uv:e,mat:new ye({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,uniforms:{...n.uniforms,atlas:{value:h}}})}}function Rm(n,t,e){let{mat:i,uv:s}=$y(t),r=new kt,a=new kt;function o(f,p,x,b,g,d,m=0){r.frame(f,p,x,m,()=>{r.b(0,0,-.041,b+.086,g+.086,.076,te),r.b(0,0,.002,b+.028,g+.028,.031,Ci)}),a.label(f+Math.sin(m)*.022,p,x+Math.cos(m)*.022,b,g,s[d],m)}r.frame(-10.35,0,-12,$e/2,()=>{r.b(0,10.54,0,14,13.96,.4,6505531,J),r.b(0,9.49,.23,11.94,10.58,.18,bc);for(let f of[-1,1]){r.b(f*4.45,1.7,.21,5.09,3.39,.36,bc);for(let p of[2.25,4.53,6.62]){r.b(f*p,1.58,.53,.38,3.14,.54,Ci);for(let x of[-1,1])r.b(f*p+.123*x,1.67,.815,.037,2.61,.044,te);for(let x of[.32,2.83])r.b(f*p,x,.57,.49,.16,.61,te)}for(let p of[3.38,5.57])r.b(f*p,1.69,.48,1.78,2.62,.16,Ci);for(let p=0;p<4;p++){let x=f*(6.51-p*.55),b=10.09-p*.74;r.b(x,4.2+b/2,.36,.49,b,.46,p%2?8409403:12157521,J),r.b(x,4.4+b/2,.605,.056,b-.54,.036,p%2?yc:te,p%2?j:0)}for(let p=0;p<6;p++){let x=8.39+p*.4;r.line([0,5.1,.37],[f*4.55,x,.37],.055,te,0,!0)}}for(let f=0;f<5;f++){let p=13.97-f*1.95;r.b(0,14.18+f*.72,.25,p,.73,.61,9789502,J),r.b(0,14.5+f*.72,.57,p,.085,.105,te)}r.b(0,11.16,1.02,.68,7.5,1.68,i0);for(let f of[-1,1])for(let p of[.32,1.78])r.b(f*.364,11.16,p,.072,7.46,.053,yc,j);for(let f of[7.46,14.88])r.b(0,f,1.05,.92,.15,1.83,te);r.b(0,11.18,1.88,.1,7.41,.1,yc,j),r.b(0,3.58,1.53,13.61,1.05,2.61,i0),r.b(0,4.155,1.42,14,.11,2.84,6444372,J);for(let f of[3.01,3.13,4.045,4.145])r.b(0,f,1.52,13.82,.056,2.77,te),r.b(0,f,2.92,13.84,.043,.046,yc,j);for(let f of[-1,1]){for(let p=0;p<4;p++)r.b(f*(4.96+.22*p),3.57,2.9,.11,.48-p*.06,.08,fr,j);for(let p=0;p<10;p++)r.b(f*(6.65-p*.145),3.56,2.92,.062,.81,.09,te)}for(let f=0;f<52;f++){let p=(f-25.5)*.26;for(let x of[3.195,3.978])r.s(p,x,2.947,.075,.075,.064,fr,j);if(f%2===0)for(let x of[.94,1.65,2.36])r.b(p,3.033,x,.126,.043,.13,fr,j)}}),o(-9.62,6.05,-12,8.62,1.53,"name",$e/2),o(-7.432,3.585,-12,9.19,.677,"bill",$e/2);for(let f of[-1,1]){for(let p=0;p<6;p++){let x=s.name;a.label(-9.3,14.14-1.18*p,-12+f*.348,1.07,1.065,[x[0]+(p*170+258)/2048,x[1],170/2048,x[3]],f<0?$e:0)}for(let[p,x]of[3.38,5.57].entries())o(-9.74,1.62,-12+f*x,1.35,2.11,"poster"+(f<0?1-p:p),$e/2);e(-7.37,3.5,-12+f*4.4,3.55,16737321,.39),e(-9.38,5.94,-12+f*3.33,3.11,16729380,.42)}r.b(-14.24,5.69,-18.99,8.48,11.12,.17,ls),r.b(-14.24,7.5,-5.08,8.48,7.97,.2,ls),r.b(-14.24,11.19,-12,8.48,.16,14,Jy,J);for(let f of[-18.35,-10.44])r.b(f,5.64,-16.45,.22,11.16,5.1,ls),r.b(f,7.51,-9.54,.22,7.52,8.78,ls);for(let f of w0)r.b(f.x,.15+(f.bottom+f.h)/2,f.z,f.w,f.h-f.bottom,f.d,Ci,J),r.b(f.x,.156+f.h,f.z,f.w,.012,f.d,i0,Et);r.b(-14.25,3.9,-13.88,7.76,.55,.13,ls);for(let f of[-1,1])r.b(-14.25+f*2.855,2.12,-13.95,2.47,4.16,.13,ls),o(-14.25+f*2.88,1.79,-13.85,1.04,1.61,"poster"+(f>0?1:0));for(let f of la){let p=.15+f.h;r.b(f.x,p-(f.h-f.bottom)/2,f.z,f.w,f.h-f.bottom,f.d+.002,ls),r.b(f.x,p-.075,f.z,f.w-.26,.174,f.d+.01,ur,Et),r.b(f.x,p+.018,f.z+(f.x===-14.25?1:-1)*f.d*.43,f.w-.19,.022,.038,te);for(let x of[-1,1])r.b(f.x+x*(f.w*.5-.25),p+.017,f.z,.045,.012,f.d,n0)}function l(f,p,x,b,g,d,m){for(let v=0;v<=m;v++){let M=v/m,S=f+(b-f)*M,y=p+(g-p)*M,_=.15+x+(d-x)*M,w=v===0||v===m;r.c(S,_+.48,y,w?.116:.043,1,.043+(w?.073:0),te),w?(r.c(S,_+.15,y,.218,.3,.218,Ci),r.s(S,_+1.09,y,.185,.185,.185,n0)):r.c(S,_+.48,y,.089,.138,.089,te)}for(let v of[.18,.96])r.line([f,.15+x+v,p],[b,.15+d+v,g],v>.5?.088:.048,te)}for(let[f,p]of Uc.entries()){let x=f===1?p.x2-.075:p.x1+.075;l(x,p.start,p.low,x,p.end,p.high,p.n),(f===0||f===3)&&l(p.x2-.075,p.start,p.low,p.x2-.075,p.end,p.high,p.n)}l(-15.85,-13.83,4.06,-12.65,-13.83,4.06,13),l(-16,-11.75,7.5,-16,-6.95,7.5,18);for(let f of[-15.85,-12.65]){for(let p of la.filter(x=>x.bottom===2.03&&Math.abs(x.x-f)<1.3))r.b(f,.15+p.h/2,p.z,.124,p.h,p.d,ls);r.line([f,4.21,-13.9],[f,2.18,-17.05],.14,te)}for(let f=-10;f<=10;f++){let p=.149*f;r.line([-14.25,4.09,-18.82],[-14.25+Math.sin(p)*3.58,4.09+Math.cos(p)*3.58,-18.82],f%2?.046:.088,te,0,!0)}o(-14.25,4.91,-18.66,1.48,1.48,"crest"),o(-14.25,3.56,-18.66,3.39,.52,"tag3");for(let f of[-1,1]){let p=-14.25+3.02*f;for(let x of[-1,0,1])r.b(p+x*.164,4.67,-18.64,.126,x?2.16:2.85,.16,x?te:fr,x?0:j),r.b(p+x*.164,4.67,-18.55,.051,x?1.47:2.09,.028,fr,j);e(p,4.69,-18.38,2.85,16756295,.53)}function c(f,p,x,b,g){r.c(f,(b+p)/2,x,.055,b-p,.055,te);for(let d=0;d<3;d++){let m=g*(1-d*.22),v=p-d*.12;r.c(f,v,x,m,.115,m,fr,j),r.c(f,v+.062,x,m+.065,.043,m+.065,te)}e(f,p-.18,x,g*2.47,16757073,.36)}c(-14.25,7.93,-15.55,11.1,1.44),c(-14,7.08,-8.02,7.41,.84),c(-13.35,10.52,-8.89,11.1,1.16);for(let[f,p]of[[-18.23,1],[-10.56,-1]]){for(let x=-18.52;x<-5.4;x+=1.61){r.b(f,7.48,x,.089,7.09,.094,te);for(let b of[6.18,9.33])r.b(f+p*.049,b,x,.11,.84,.18,Ci),r.b(f+p*.119,b,x,.083,.58,.123,fr,j)}for(let x of[4.38,5.12,7.35,7.82,8.66,10.96])r.b(f,x,-12,.1,.074,13.67,te)}let h=4.06+.15;r.frame(-11.38,h,-8.015,-$e/2,()=>{r.b(0,.56,.59,5.58,1.12,.82,bc);for(let f=-14;f<=14;f++)r.b(f*.186,.51,1.01,.037,.84,.036,te);for(let f of[.11,.98,1.095])r.b(0,f,.62,5.58,.05,.89,te);r.b(0,1.17,.56,5.6,.13,1.14,Cm,J),r.b(0,1.975,-.65,5.68,2.46,.22,bc);for(let f of[1.27,1.76,2.25])r.b(0,f,-.42,5.6,.055,.39,te);for(let f of[-1,1])for(let p=0;p<8;p++){let x=f*(1.14+p*.188);for(let b of[1.3,1.79])r.c(x,b+.129,-.42,.112,.254,.112,p%2?9844511:1860949),r.c(x,b+.171,-.42,.115,.071,.115,n0),r.c(x,b+.292,-.42,.058,.092,.058,te)}r.b(0,2.93,.34,5.6,.45,1.54,ur);for(let f=0;f<28;f++)r.b(-2.7+f*.2,2.7,1.07,.078,.045,.076,fr,j);r.b(-1.93,1.36,.58,1.02,.25,.74,ur),r.b(-1.93,2.36,.58,1.02,.24,.74,ur);for(let f of[-1,1])for(let p of[-1,1])r.b(-1.93+f*.47,1.85,.58+p*.32,.052,.87,.053,te);r.c(-1.93,2.12,.58,.48,.233,.46,Ci),r.b(-1.93,1.549,.58,.91,.132,.613,15840854);for(let f=0;f<36;f++)r.s(-2.31+f%8*.107,1.623+.054*Math.sin(f*1.6),.34+f%5*.12,.136,.153,.13,f%3?16762702:16772019);for(let f=0;f<3;f++){r.b(.1,1.26+f*.146,.82-f*.131,1.76,.072,.295,Ci);for(let p=0;p<7;p++){let x=-.62+p*.238;r.b(x,1.321+f*.146,.82-f*.131,.202,.069,.206,[12396063,2069895,16160556][(f+p)%3]),r.b(x,1.36+f*.146,.82-f*.131,.065,.012,.18,n0)}}r.b(1.88,1.71,.32,1.18,.96,.42,Ci),r.b(1.88,2.03,.54,1.136,.257,.062,ur);for(let f=0;f<4;f++)r.b(1.5+f*.25,1.85,.625,.181,.157,.18,f%2?bc:11354149),r.c(1.5+f*.25,1.74,.636,.057,.114,.061,Ci),r.c(1.5+f*.25,1.42,.765,.158,.346,.158,Cm),r.c(1.5+f*.25,1.42,.765,.16,.165,.16,ur)}),o(-12.52,h+2.944,-8.015,4.04,.42,"tag0",-$e/2),o(-10.906,h+1.83,-8.015,2.11,1.05,"menu",-$e/2),o(-12.35,h+2.36,-9.945,.938,.176,"tag6",-$e/2),o(-14.17,h+1.85,-5.24,2.67,.88,"tag4",$e),o(-17.07,8.85,-5.24,1.99,.43,"tag2",$e);for(let f of[-1,1])r.b(-14.25+f*1.395,4.594,-13.97,.106,.89,.091,te);o(-14.25,4.584,-13.98,2.72,.41,"tag3",$e),o(-14.25,4.584,-13.7,2.72,.41,"tag4"),o(-17.07,7.97,-11.797,1.94,.41,"tag2"),r.b(-17.07,7.98,-11.88,2.14,.61,.12,ls);for(let f of[-17.78,-16.42])r.c(f,9.68,-11.88,.045,2.86,.045,te);o(-13.31,9.22,-12.017,2.22,.46,"tag4",$e);for(let f of[-2,-1,0,1,2])r.b(-13.31+f*1.06,9.37,-11.99,.051,3.42,.035,te);r.b(-13.31,7.73,-11.99,5.48,.113,.046,te);let u=7.5+.15;r.b(-13.31,u+1.76,-11.86,5.53,3.53,.215,i0),r.b(-13.31,u+.016,-9.11,4.99,.026,4.33,ur,Et);for(let f of[-1,1]){r.b(-13.31+f*2.38,u+.034,-9.11,.034,.021,4.2,te),r.b(-13.31,u+.034,-9.11+f*2.06,4.76,.021,.04,te);let p=-13.31+f*1.19;r.b(p,u+1.27,-11.719,2.18,2.54,.11,te);for(let x of[-1,1]){let b=p+x*.521;r.b(b,u+1.258,-11.65,1.022,2.453,.11,ls),r.b(b,u+1.285,-11.59,.847,2.194,.019,ur,Et),r.b(b,u+.222,-11.57,.951,.278,.049,te),r.c(b,u+1.863,-11.559,.535,.055,.535,te,0,$e/2),r.c(b,u+1.863,-11.518,.444,.034,.444,Ci,dn,$e/2),r.b(b-x*.32,u+1.039,-11.478,.047,.644,.086,te);for(let g of[.76,1.32])r.b(b-x*.32,u+g,-11.532,.062,.071,.139,te)}o(p,u+1.42,-11.442,.726,.183,"tag5"),r.b(p,u+1.04,-11.41,.665,.095,.083,Ci),r.b(p,u+.987,-11.352,.17,.208,.088,te),r.b(p,u+2.612,-11.624,.307,.04,.064,yc,j)}o(-13.31,u+2.96,-11.555,3.49,.499,"tag1"),o(-13.68,9.36,-5.25,3.11,.52,"tag7",$e);for(let f of[-1,1])o(-10.67,9.36,-8.46+1.48*f,1.24,1.87,"poster"+(f>0?1:0),-$e/2);n.add(r.mesh(t),a.mesh(i))}var ia=Math.PI,Ri=4739418,xn=1317667,jy=14000963,dr=16757818,Im=16379592,Pm=1722706,Qy=8912877,Lm=12074532,Mf=.15;function Dm(n,t){for(let r of Ca){let a=new kt,o=r.side;for(let l of Ar.filter(c=>c.tower===r)){let{high:c,low:h,hole:u,plane:f,dir:p}=l,x=c.h+Mf,b=h.h+Mf;for(let _ of fo.get(c)){let{x:w,z:T,w:E,d:A}=_;a.b(w,x-.092,T,E,.127,A,2304304);let I=Math.ceil(A/.145);for(let D=0;D<I;D++)a.b(w,x-.016,T+(D+.5-I/2)*A/I,E,.032,.039,Ri)}let{x:g,z:d,w:m,d:v}=c,M=o*(Sn+.035);a.b(M,x-.077,d,.1,.17,v,xn),a.b(M,x+.988,d,.076,.071,v,Ri),a.b(M,x+.394,d,.047,.044,v,3554370);for(let _=-12;_<=12;_++){let w=_%6===0;a.b(M,x+.48,d+_*.239,w?.065:.033,.984,w?.062:.033,w?Ri:3554370),w&&a.b(M,x+.084,d+_*.239,.094,.16,.084,xn)}for(let _ of[-1,1]){let w=d+_*(v/2-.042);a.b(g,x-.089,w,m,.19,.093,xn),a.b(g,x+.987,w,m,.066,.071,Ri),a.b(g,x+.396,w,m,.04,.04,3554370);for(let T=1;T<11;T++)a.b(o*(Sn+T*.236),x+.477,w,.042,1,.047,3554370);a.line([M,x-.138,w],[o*10.31,x-.958,w],.079,3554370,0,!0),a.b(o*10.26,x-.9,w,.129,.33,.18,xn)}let S=x-b;for(let _ of[-1,1]){let w=l.x+_*.465;a.b(w,b+S*.5+.404,f,.061,S+.808,.09,Ri),a.b(w,b+S*.5,f-p*.051,.049,S,.012,6844537);for(let E of[b+.13,x-.123,x+.765])a.b(w,E,f,.096,.11,.127,xn);a.b(w,x+.62,f,.071,.22,.097,9929315);let T=u.x+_*u.w*.5;a.b(T,x-.066,u.z,.054,.152,u.d,3554370),a.b(T,x+.861,u.z,.056,.059,u.d,6844537),a.b(T,x+.431,u.z,.042,.037,u.d,3554370);for(let E of[-1,1])a.b(T,x+.435,u.z+E*(u.d-.05)/2,.062,.872,.057,Ri);a.line([w,x+.78,f],[T,x+.858,f],.053,Ri,0,!0),a.b(T,x+.705,u.z-p*(u.d-.05)/2,.065,.122,.063,9929315)}let y=Math.round(S/.3);for(let _=1;_<=y;_++){let w=b+_*S/y;a.b(l.x,w,f,.914,.054,.073,6844537),a.b(l.x,w+.029,f,.754,.009,.07,10656905)}a.b(l.x,x-.062,u.z-p*u.d/2,u.w,.135,.055,9929315)}n.add(a.mesh(t))}}function Um(n,t,e,i,s){let r=Pt+Mf,a=r+2.8,o=dr,l=8869425;n.b(0,(i+r)/2,-4.08,14,r-i,8.16,s,Te),n.b(0,(a+e)/2,-4.08,14,e-a,8.16,s,Te);for(let c of[-1,1]){n.b(c*5.48,r+1.4,-4.08,3.04,2.8,8.16,s,Te),n.b(c*2.62,r+1.4,-.06,2.69,2.8,.14,s,Te),n.b(c*1.28,r+1.39,.055,.117,2.78,.29,xn),n.b(c*1.25,r+1.39,.214,.048,2.78,.037,o,j),n.b(c*2.64,r+1.4,-.142,2.66,2.8,.06,6776930,J),n.b(c*2.64,r+1.41,-.18,1.44,1.59,.075,xn);for(let h=-4;h<=4;h++)n.b(c*2.64,r+1.5+h*.16,-.23,1.38,.11,.055,Ri,0,.38)}n.b(0,r+1.4,-6.82,8,2.8,2.61,4409669,J),n.b(0,r-.017,-2.66,7.96,.038,5.62,6309685,J),n.b(0,r+2.77,-2.66,7.96,.09,5.65,8291199,J),n.b(0,r+2.6,.108,2.62,.41,.207,xn),n.label(0,r+2.61,.226,2.39,.338,t.dispatch),n.b(0,r+2.48,-.128,1.2,.36,.14,xn),n.label(0,r+2.48,-.21,1.06,.279,t.exit,ia);for(let c of[-1,1]){n.b(c*3.526,r+1.18,-2.98,.818,2.36,3.92,xn);for(let u=0;u<5;u++){let f=-1.41-.775*u;n.b(c*3.48,r+1.18,f,.75,2.28,.737,u===1?3428948:5138021);for(let p of[1.88,1.98,2.08,.26,.36])n.b(c*3.087,r+p,f,.036,.036,.43,xn);n.b(c*3.07,r+1.16,f+.25,.065,.25,.061,jy),n.b(c*3.088,r+1.646,f,.028,.1,.217,13354670)}let h=c===1?-4.1:-1.44;n.b(0,r+2.66,h,2.41,.096,.35,xn);for(let u of[-1,1])n.b(0,r+2.6,h+u*.083,2.21,.05,.046,Im,j)}n.b(0,r+.5,-4.998,4.55,1,.99,l,J),n.b(0,r+1,-4.98,4.69,.091,1.11,12430733,J),n.b(0,r+1.93,-5.452,3.15,1.11,.11,xn),n.label(0,r+2.08,-5.389,2.71,.56,t.power);for(let c=-3;c<=3;c++)n.b(c*.608,r+.51,-4.486,.58,.78,.041,Ri),n.b(c*.608,r+.802,-4.45,.24,.054,.092,10593184);for(let c of[-1,1]){n.b(1.45*c,r+1.31,-4.931,.91,.51,.68,xn),n.b(1.45*c,r+1.32,-4.576,.72,.29,.055,l);for(let h=-2;h<=2;h++)n.b(1.45*c+h*.11,r+1.31,-4.54,.061,h%2?.11:.19,.035,o,j)}n.b(0,r+1.059,-4.76,.721,.034,.51,xn)}function Nm(n,t){for(let e of[-1,1]){n.b(1.193*e,1.895,-1.845,.059,.89,1.74,Pm),n.label(e*1.228,1.99,-1.845,1.69,.426,t.power,e*ia/2),n.b(e*1.231,1.615,-1.845,.025,.066,1.69,dr,j),n.b(e*1.194,.99,-.52,.079,.414,4.13,Pm);for(let i=0;i<3;i++){let s=-2.416+i*.592;n.b(e*1.237,1.196,s,.069,.483,.555,11974310),n.b(e*1.28,1.297,s,.024,.07,.18,xn)}n.label(e*1.225,1.062,.49,.58,.36,t.unit,e*ia/2);for(let i=0;i<4;i++)n.b(e*(.15+i*.259),1.113,-2.791,.184,.62,.04,i%2?Lm:dr,0,0,0,e*.57);n.b(.89*e,2.428,.77,.23,.174,.324,dr,j),n.b(.63*e,2.42,1.02,.177,.062,.063,Im,j)}n.b(0,2.345,.883,2.04,.08,.468,xn),n.b(0,2.462,.95,1.42,.138,.16,dr,j),n.label(0,1.522,1.275,.93,.237,t.power);for(let e of[-2.38,-1.11,.43])n.b(0,2.666,e,2.21,.067,.081,Ri);for(let e of[-1,1])n.b(.834+.23*e,2.726,-.938,.072,.122,3.722,12742691);for(let e=0;e<12;e++)n.b(.834,2.726,-2.61+.3*e,.453,.048,.055,12174008);n.b(0,1.756,-2.804,1.58,1.36,.132,xn),n.label(0,2.275,-2.88,1.279,.222,t.power,ia);for(let e=-2;e<=2;e++){n.c(e*.234,1.664,-2.883,.174,.657,.173,Ri);for(let i of[1.47,1.86])n.c(e*.234,i,-2.883,.176,.093,.176,Qy,j)}}function zm(n,t,e){let i=new kt;i.ring(0,.126,0,.303,.303,.47,dr,j),i.b(0,-.123,0,.056,.311,.039,dr,j);for(let a of[-.234,-.146])i.b(.047,a,0,.103,.044,.038,dr,j);i.b(-.139,-.088,0,.161,.223,.043,Lm,0,0,0,-.28);let s=i.mesh(t);s.position.set(-14.92,5.714,go.z),n.add(s),i=new kt,i.b(0,0,0,1.428,.981,.061,Ri);for(let a=-5;a<=5;a++)i.b(0,.083*a,-.037,1.392,.021,.034,8486770);i.b(0,0,-.078,.78,.44,.05,xn),i.label(0,.04,-.11,.684,.309,e.live,ia),i.b(0,-.179,-.112,.612,.033,.036,16737070,j);let r=i.mesh(t);return r.position.set(Kn.x,1.668,Kn.z-.172),n.add(r),a=>{s.visible=a.task==="search",s.position.y=5.725+.062*Math.sin(a.time*2.83),s.rotation.y=ia*.5+.7*Math.sin(a.time*1.83);let o=a.task==="open"?Math.max(0,Math.min(1,(a.notice-2.76)/.64)):1;r.scale.y=o,r.position.y=1.668+.49*(1-o),r.visible=o>.005}}var Is=Math.PI,En=2106666,t_=8489614,e_=1185563;function sa(n,t,e,i){let s=e?1252127:1517107,r=e?5524809:t_,a=e?J:0,o=[0,0,1],l=[0,1,0],c=[[-2.262,.786,.916],[-2.19,.92,.981],[-1.942,.975,1.012],[-1.45,1.001,1.022],[-.61,1.018,1.021],[.76,.961,1.02],[1.235,.941,1.016],[1.97,.843,.995],[2.2,.771,.931],[2.255,.66,.843]];for(let h=1;h<c.length;h++){let[u,f,p]=c[h-1],[x,b,g]=c[h];n.panel([-.79,f,u],[.79,f,u],[.79,b,x],[-.79,b,x],l,t,a);for(let d of[-1,1]){let m=[d,.5,0];n.panel([.79*d,f,u],[d*p,f-.079,u],[d*g,b-.079,x],[.79*d,b,x],m,t,a),n.panel([d*p,f-.079,u],[d*p,.642,u],[d*g,.642,x],[d*g,b-.079,x],m,t,a),n.panel([d*p,.642,u],[d*p*.955,.305,u],[d*g*.955,.305,x],[d*g,.642,x],m,t,a),n.line([d*p,.648,u],[d*g,.648,x],.024,En,0,!0)}}n.b(0,.44,0,1.74,.43,4.44,En),n.b(0,.547,-2.231,1.803,.494,.081,t,a),n.b(0,.507,2.234,1.696,.34,.084,t,a),n.b(0,.333,0,1.99,.116,2.071,t,a),n.panel([-.946,.981,-1.552],[.946,.981,-1.552],[.787,1.512,-.807],[-.787,1.512,-.807],[0,1,-1],s,dn),n.panel([-.938,.925,1.209],[.938,.925,1.209],[.782,1.498,.411],[-.782,1.498,.411],[0,1,1],s,dn),n.panel([-.787,1.515,-.807],[.787,1.515,-.807],[.782,1.501,.411],[-.782,1.501,.411],l,t,a);for(let h of[-1,1]){let u=[h,0,0];n.panel([h*.946,.981,-1.552],[h*.938,.925,1.209],[h*.782,1.498,.411],[h*.787,1.512,-.807],u,s,dn),n.panel([h*.964,.951,-1.578],[h*.967,.937,-1.236],[h*.796,1.515,-.634],[h*.785,1.517,-.811],u,t,a),n.line([h*.954,.918,1.232],[h*.78,1.498,.41],.068,t,0,!0),n.line([h*.958,.949,-1.57],[h*.786,1.51,-.796],.079,t,0,!0),n.line([h*.787,1.505,-.814],[h*.782,1.498,.401],.047,t,0,!0),n.line([h*.956,.945,-.345],[h*.789,1.507,-.255],.093,En,0,!0),n.line([h*.955,.986,-1.53],[h*.955,.915,1.23],.035,r,0,!0),n.line([h*.969,.929,1.24],[h*.969,.78,2.07],.021,En,0,!0),n.line([h*.56,.958,1.16],[h*.72,.852,1.958],.016,r,0,!0),n.line([h*.177,1.003,1.143],[h*.74,.964,1.123],.024,En,0,!0),n.b(1.024*h,.993,.88,.188,.062,.115,En),n.b(1.13*h,1.042,.903,.166,.115,.165,t,0,0,h*.14),n.b(1.13*h,1.046,.833,.154,.092,.032,r,dn,0,h*.14);for(let f of[-.962,-.32,.935])n.line([1.025*h,.869,f],[1.024*h,.673,f],.016,En,0,!0),n.line([1.024*h,.673,f],[.984*h,.364,f+.031],.014,En,0,!0);for(let f of[-.765,-.15])n.b(1.028*h,.797,f,.035,.044,.191,r);for(let f of[-1.471,1.388]){n.c(1.016*h,.4,f,.858,.044,.858,790547,0,0,0,Is/2);let p=x=>[1.046*h,.394+Math.sin(x)*.437,f+Math.cos(x)*.437];for(let x=0;x<10;x++)n.line(p(x*Is/10),p((x+1)*Is/10),.044,t,0,!0);n.c(.982*h,.377,f,.753,.201,.753,e_,0,0,0,Is/2),n.c(1.088*h,.377,f,.47,.024,.47,En,0,0,0,Is/2),n.ring(1.104*h,.377,f,.491,.491,.178,r,0,0,Is/2),n.c(1.127*h,.377,f,.146,.047,.146,r,0,0,0,Is/2);for(let x=0;x<7;x++){let b=2*Is*x/7;n.b(1.116*h,.377+.125*Math.sin(b),f+.125*Math.cos(b),.034,.042,.164,r,0,-b)}}n.b(h*.696,.675,2.193,.539,.197,.128,En,0,0,h*.256),n.b(h*.693,.679,2.21,.525,.154,.131,e?En:11059146,dn,0,h*.256),n.b(h*.912,.68,2.145,.066,.135,.151,e?En:12608293,0,0,h*.256),n.b(h*.731,.789,-2.222,.434,.18,.11,En,0,0,-h*.124),n.b(h*.731,.797,-2.237,.391,.14,.127,e?En:9381659,e?0:j,0,-h*.124),n.b(h*.714,.818,-2.304,.242,.031,.021,e?En:14834233,0,0,-h*.124)}n.b(0,.601,2.253,.862,.327,.091,En);for(let h=0;h<5;h++)n.b(0,.518+h*.051,2.301,.838,.019,.031,r);n.b(0,.38,2.262,1.79,.176,.161,t,a),n.b(0,.413,-2.268,1.884,.171,.146,t,a),n.b(0,.29,2.297,1.708,.073,.091,En),n.b(0,.281,-2.248,1.645,.086,.101,En),n.b(0,.763,-2.279,.974,.045,.03,r),e?n.panel([-.7,.976,1.169],[-.467,1.352,.651],[-.214,1.41,.558],[-.258,.967,1.171],o,790807):(n.label(0,.426,2.349,.407,.152,i),n.label(0,.612,-2.282,.438,.16,i,Is))}var Xe=Math.PI,je=3424586,An=1252644,eo=9146766,Fm=14999492,hs=15180344,s0=12406820,r0=9977380,Om=2257785,km=7667663,o0=16729886,Sf=12381439,pr=16765321;function Bm(n,t,e){let i=Tn(1024,1152),s={};[["lift","FREIGHT   /   01"],["store","B1    BLOCK  UTILITIES"],["route","02    SERVICE TUNNEL"],["car","01    FREIGHT LIFT"],["exit","EXIT   BEHIND   YOU"],["storage","B1  /  STORAGE"],["power","DANGER    480 V"],["lock","INTERLOCK"],["bay","B1"],["toP","P2    \u2192"],["toB","\u2190    B1"],["hot","CAUTION    \u2022    HOT"],["east","P2   /   PARKING"],["west","B1   /   UTILITIES"],["main","MAIN  SWITCHBOARD"],["alley","SERVICE  ALLEY"],["left","\u2190    P2"],["right","B1    \u2192"]].forEach(([S,y],_)=>{let w=_%2*512,T=Math.floor(_/2)*128,E=["hot","power","lock"].includes(S);i.fillStyle=E?"#e6a236":_===8?"#ae431b":_===9||_===12?"#105f6f":"#14262f",i.fillRect(w,T,512,128),i.strokeStyle=i.fillStyle=E?"#172024":"#fff1cc",i.lineWidth=3,i.strokeRect(w+8,T+8,496,112),i.font="900 86px Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(y,w+256,T+69,457),s[S]=S==="bay"?[(w+173)/1024,1-(T+126)/1152,166/1024,124/1152]:[(w+2)/1024,1-(T+126)/1152,508/1024,124/1152]});let a=new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:new tn(i.canvas)}}}),o=new kt,l=new kt,c=.15+-4.6,h=new De;n.add(h);function u(S,y,_,w,T,E=0){o.frame(S,y,_,E,()=>{o.b(0,.09,0,w+.18,.17,.39,An);for(let A of[-1,1])o.b(0,0,.086*A,w,.055,.085,T,j);for(let A of[-1,1])o.b(.46*w*A,.22,0,.04,.34,.034,je)}),e(S,y-.04,_,1.86,T,.32)}function f(S,y,_,w,T){S.b(y,T/2,_,w,T,.105,hs);for(let E=0;E<9;E++)S.b(y,.16+E*(T/9),_+.058,w+.025,.128,.014,An,0,0,0,.45)}function p(S,y,_,w,T,E){let A=w*Xe/2;o.frame(S,_,y,A,()=>{for(let I of[-1,1])o.b(I*(T/2+.135),1.42,.04,.3,2.84,.26,An),f(o,I*(T/2+.12),.19,.191,2.8);o.b(0,2.94,.075,T+.6,.29,.36,je),o.b(0,2.785,.198,T,.055,.11,pr,j),o.b(0,3.31,.106,T+.47,.57,.24,An),o.b(-T/2-.435,1.316,.145,.31,.58,.218,je),o.b(-T/2-.435,1.316,.26,.242,.51,.05,An),o.b(-T/2-.435,1.44,.29,.186,.083,.04,pr,j),o.c(-T/2-.435,1.213,.32,.13,.108,.13,hs,0,Xe/2);for(let I=-7;I<=7;I++)o.b(.19*I,.012,.36,.093,.018,.36,hs,0,0,-.42)}),l.label(S+.24*w,_+3.314,y,T+.21,.519,s[E],A),e(S+.31*w,_+2.72,y,2.5,pr,.4)}let x=[0,-4.6].map((S,y)=>{let _=S+.15;p(xe.front,16,_,1,3.2,y?"car":"lift");let w=new kt;w.b(0,-1.39,0,.11,2.78,3.22,je);for(let E=0;E<17;E++)w.b(.024,-.08-E*.161,0,.105,.133,3.2,E>11?3557195:5726565,J),w.b(.073,-.04-E*.161,0,.027,.021,3.2,eo);w.b(0,-2.724,0,.183,.106,3.26,hs);for(let E of[-1,1])w.b(.103,-1.38,E*1.49,.076,2.7,.049,An);let T=w.mesh(t);return n.add(T),T.position.set(-27.53,_+2.79,16),T}),b=new kt,g=new kt;b.b(-29.41,-.096,16,3.87,.192,3.36,je),b.b(-29.41,2.77,16,3.87,.121,3.37,je),b.b(-31.36,1.37,16,.13,2.8,3.36,5465438,J);for(let S=-7;S<=7;S++)b.b(-31.26,1.37,16+S*.216,.077,2.71,.067,je),b.b(-29.42,.004,16+S*.189,3.68,.009,.048,2173744);b.b(-31.19,1.66,16,.09,.89,2.72,An),g.label(-31.13,1.84,16,2.48,.43,s.car,Xe/2),g.label(-31.13,1.471,16,1.76,.242,s.exit,Xe/2);for(let S of[-1,1]){let y=16+S*1.62;b.b(-29.41,.503,y,3.77,1.01,.122,4544347,J),b.b(-29.41,2.52,y,3.77,.45,.122,je),b.b(-29.41,1.014,y-S*.069,3.74,.081,.14,hs);for(let _=0;_<24;_++)b.b(-31.23+.158*_,1.62,y,.028,1.47,.039,An);for(let _=0;_<3;_++)b.b(-31.2+_*1.76,1.36,y,.105,2.73,.16,je);b.b(-29.48,2.658,16+S*.71,2.68,.058,.14,pr,j),b.b(-29.42,.012,16+S*1.31,3.6,.017,.076,hs),o.b(-29.49,-.61,y+S*.32,4.12,8.64,.18,An);for(let _=0;_<10;_++)o.b(-29.5,-4.36+_*.771,y+S*.208,3.65,.061,.082,_%3===0?pr:eo,_%3===0?j:0);for(let _ of[-30.89,-28.09])o.b(_,-.61,y+S*.19,.15,8.26,.15,r0)}o.b(-31.55,-.55,16,.22,8.62,4.12,An),o.b(-27.59,-.76,16,.16,1.82,3.49,je);let d=new De;d.add(b.mesh(t),g.mesh(a)),n.add(d);for(let S of ho)o.b(S.x,c-.104,S.z,S.w,.208,S.d,6777705,J),o.b(S.x,-.218,S.z,S.w,.274,S.d,3489863,J);for(let S of ya)o.b(S.x,c+2.1,S.z,S.w,4.31,S.d,6842214,J);for(let S of[-10,10]){let y=S===10?-6.5:16;o.b(S,c+3.55,y,.36,1.62,3.27,je),p(S,y,c,Math.sign(S),3,"route"),l.label(S-.21*Math.sign(S),c+3.11,y,2.6,.48,S===10?s.east:s.west,-Math.sign(S)*Xe/2)}let m=[-1,1].map(S=>{let y=new kt;for(let[w,T]of[[-10,16],[10,-6.5]]){y.b(w,1.39,T+S*.748,.29,2.8,1.51,4740699,J);for(let E of[-1,1]){y.b(w+E*.159,1.895,T+S*.76,.058,.56,.91,An);for(let A=-3;A<=3;A++)y.b(w+E*.198,1.89,T+S*.76+A*.116,.04,.56,.056,je);y.b(w+E*.17,1.124,T+S*.75,.099,.11,1.26,eo),y.b(w+E*.174,1.36,T+S*.088,.064,2.72,.119,hs);for(let A=0;A<8;A++)y.b(w+E*.21,.23+A*.32,T+S*.088,.024,.133,.129,An,0,.35)}}let _=y.mesh(t);return _.position.y=c,h.add(_),_}),v=[o0,km].map(S=>{let y=new kt;for(let[w,T]of[[-10,16],[10,-6.5]])y.b(w+Math.sign(w)*.29,c+2.96,T,.085,.084,2.62,S,j);let _=y.mesh(t);return h.add(_),_});for(let{x:S,z:y,w:_,d:w,h:T,kind:E}of ga){if(o.frame(S,c,y,0,()=>{if(o.b(0,.009,0,_+.13,.016,w+.114,2435884,J),E==="rack"){for(let A of[-1,1])for(let I of[-1,1])o.b(A*(_/2-.055),T/2,I*(w/2-.055),.118,T,.118,Om);for(let A=0;A<3;A++){let I=.18+A*1.025;o.b(0,I,0,_,.134,w,s0);let D=Math.floor(_/1.02);for(let z=0;z<D;z++){let H=.45+(z+3*A)%4*.097,U=-_/2+(z+.5)*_/D;o.b(U,I+.07+H/2,0,_/D-.109,H,w-.27,(A+z)%3?10517326:6321512,J),o.b(U,I+.07+H/2,w/2-.125,.113,H,.033,12496519),o.b(U+.227,I+.218,w/2-.122,.21,.145,.036,Fm)}}}else if(E==="switchboard"){let A=Math.round(_/1.2);o.b(0,1.51,0,_,3,w,je);for(let I=0;I<A;I++){let D=-_/2+(I+.5)*_/A;o.b(D,1.56,-w/2,_/A-.036,2.91,.067,7832960,J),o.b(D,2.36,-w/2-.05,.66,.358,.048,An),o.b(D-.14,2.37,-w/2-.077,.219,.175,.027,Sf,j);for(let z=0;z<3;z++)o.b(D+.107+z*.075,2.31,-w/2-.084,.037,.088,.029,z===2?o0:km,j);o.b(D,1.72,-w/2-.09,.29,.374,.119,An),o.b(D,1.8,-w/2-.16,.204,.087,.067,s0),o.b(D+.45,1.37,-w/2-.12,.041,.35,.093,An);for(let z=0;z<5;z++)o.b(D,.42+z*.09,-w/2-.051,.74,.041,.04,je);o.c(D,3.53,0,.17,1.12,.17,eo)}}else if(E==="column"){o.b(0,2.06,0,_,4.12,w,7895417,J),o.b(0,1.65,0,_+.026,.96,w+.026,s0);for(let A=0;A<6;A++)o.b(0,.133+.177*A,0,_+.04,.18,w+.04,A%2?hs:An)}else{o.b(0,T/2,0,_,T,w,10055240,J);for(let A of[-1,1])o.b(A*(_/2-.081),T/2,0,.141,T+.023,w+.041,12883813),o.b(0,T/2,A*(w/2-.081),_+.041,T+.023,.141,12292191),o.b(A*.221*_,T/2,0,.05,T+.048,w+.056,je),o.line([-.37*_,.13,A*(w/2+.026)],[.37*_,T-.13,A*(w/2+.026)],.082,12028761,0,!0)}}),E==="switchboard"){l.label(S,c+3.48,y-.74,3.87,.49,s.main,Xe);for(let A of[-1,1])l.label(S+A*_*(.5-1.5/Math.round(_/1.2)),c+1.25,y-.71,.76,.262,s.power,Xe)}if(E==="rack"&&l.label(S,c+3.19,y+.73,3.15,.43,s.storage),E==="column")for(let A of[-1,1])l.label(S+A*.409,c+1.65,y,.71,.67,s.bay,A*Xe/2),l.label(S,c+1.65,y+A*.409,.71,.67,s.bay,A<0?Xe:0)}for(let S of[-23,-15])for(let y of[11.4,16,20.6])u(S,c+3.57,y,2.79,S<-20?pr:Sf,Xe/2);for(let S of[-26.4,-21.75,-15.75,-11.31])o.b(S,c+3.94,16,.31,.349,13.94,je);for(let S of[-1,1]){o.b(-18.75,c+.007,16+S*1.33,17.48,.012,.074,hs);for(let y=0;y<3;y++)o.c(-18.75,c+3.61,16+S*(1.74+y*.34),.194,17.47,.194,y===0?r0:eo,0,0,0,Xe/2);for(let y=0;y<2;y++)o.b(-18.75+S*8.716,c+1.41,11.8+y*8.4,.078,.77,4.69,s0)}l.label(-10.094,c+1.462,11.75,3.42,.664,s.store,-Xe/2),l.label(-27.399,c+1.462,11.75,3.06,.664,s.alley,Xe/2);function M(S,y,_,w){o.frame(S,c,y,w,()=>{o.b(0,.006,0,_,.011,.443,je);for(let E=0;E<Math.floor(_*4);E++)o.b(-_/2+.126+E*.25,.014,0,.053,.008,.39,An);for(let E of[-1,1])o.b(0,.009,E*1.183,_,.015,.064,hs),o.b(0,.904,E*1.477,_,.25,.057,Om),o.b(0,1.09,E*1.475,_,.059,.064,Fm),o.c(0,2.48,E*1.355,.17,_,.17,E<0?r0:eo,0,0,0,Xe/2),o.c(0,2.83,E*1.382,.107,_,.107,eo,0,0,0,Xe/2);let T=Math.ceil(_/4.45);for(let E=0;E<T;E++){let A=-_/2+(E+.5)*_/T;for(let I of[-1,1])o.b(A,1.76,I*1.432,.14,3.52,.139,je),o.c(A,2.48,I*1.355,.233,.12,.233,An,0,0,0,Xe/2),o.b(A,.33,I*1.34,.24,.081,.063,pr,j);o.b(A,3.42,0,.31,.21,3,je),o.b(A,3.26,0,.116,.083,1.914,Sf,j)}})}M(-7.25,16,5.5,0),M(-3,4.75,19.5,Xe/2),M(4.25,-6.5,11.5,0);for(let[S,y]of[[-3,16],[-3,-6.5]])u(S,c+3.31,y,1.98,pr);l.label(-1.536,c+1.72,16,2.13,.822,s.left,-Xe/2),l.label(-3,c+1.72,-7.963,2.13,.822,s.toP),l.label(-4.46,c+1.72,-6.5,2.13,.822,s.toB,Xe/2),l.label(-3,c+1.72,17.46,2.13,.822,s.right,Xe);for(let S of[-1,1]){for(let _ of[1,8.5])o.b(-3+S*1.44,c+1.73,_,.158,.654,1.49,je),l.label(-3+S*1.352,c+1.73,_,1.39,.535,_===1?S===1?s.left:s.toP:S===1?s.right:s.toB,-S*Xe/2);let y=-3+S*1.329;o.c(y,c+2.09,4.75,.101,.83,.101,r0),o.c(y-S*.093,c+1.74,4.75,.208,.28,.208,je,0,0,0,Xe/2),o.ring(y-S*.231,c+1.74,4.75,.47,.47,.21,o0,0,0,Xe/2),o.b(y-S*.231,c+1.74,4.75,.062,.388,.051,o0)}return h.add(o.mesh(t),l.mesh(a)),S=>{d.position.y=.15+S.height,x.forEach((_,w)=>{let E=S.height===(w?-4.6:0)?S.door:0;_.visible=E<1,_.scale.y=Math.max(.001,1-E)});let y=S.tunnel;m.forEach((_,w)=>{_.position.z=(w?1:-1)*1.64*y*y*(3-2*y),_.visible=!S.linked}),v[0].visible=!S.linked,v[1].visible=S.linked}}var a0=Math.PI,jn=15135733,Hn=16761189,wf=2562073,c0=8730916,us=1185565,_c=4454111,Tf=16746287,Ef=16772028,vc=1,Ee=2,l0=3,n_=4,i_=5,s_=7;function r_(){let n=Tn(1024,512);n.textAlign="center",n.textBaseline="middle";function t(i,s,r,a){let o=n.createLinearGradient(0,i,0,i+s);o.addColorStop(0,a),o.addColorStop(.47,r),o.addColorStop(1,a),n.fillStyle=o,n.fillRect(0,i,1024,s)}t(0,199,"#034341","#02171d"),n.fillStyle="#e2fff2",n.shadowColor="#1dfde3",n.shadowBlur=18,n.font="italic bold 162px Georgia,serif",n.fillText("Night Owl",512,103,770),n.shadowBlur=0;for(let i of[72,952])n.fillStyle="#ffce72",n.font="74px serif",n.fillText("\u2726",i,100);t(202,152,"#fff3c7","#e29f59"),n.fillStyle="#7f231d",n.fillRect(10,213,105,130),n.fillStyle="#fff1c3",n.font="bold 62px Arial,sans-serif",n.fillText("A1",62,280),n.fillStyle="#341a19",n.font="bold 69px Arial,sans-serif",n.fillText("STRATOSPHERIC DOGFIGHT",566,255,850),n.font="bold 38px monospace",n.fillText("T R O N N A L D    /    3 : 0 2",566,316),t(358,154,"#b73528","#641817"),n.fillStyle="#ffebb6",n.font="bold 101px Georgia,serif",n.fillText("45",512,440);let e=new tn(n.canvas);return e.anisotropy=4,e}var o_=`
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`,a_=`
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
}`;function Vm(n,t,e){let{x:i,z:s}=Er,r=new ye({vertexShader:o_,fragmentShader:a_,uniforms:{artwork:{value:r_()},noiseMap:t.uniforms.noiseMap,flash:t.uniforms.flash,running:{value:0},beat:{value:0},playhead:{value:0}}}),a=new De;a.position.set(i,on(i),s),a.rotation.y=a0,n.add(a);let o=new kt,l=new kt,c=new Hr(.5,.5,1,64);function h(g,d,m,v,M,S,y,_=0){g.shape(c,d,m,v,2*M,S,2*M,y,_,a0/2)}let u=1.392;function f(g,d,m,v,M,S=!0){let y=new or(g,m,9,54,a0);if(o.shape(y,0,u,d,1,1,1,v,M),S)for(let _ of[-1,1])o.c(_*g,(u+.14)/2,d,2*m,u-.14,2*m,v,M)}function p(g,d,m,v,M,S){o.shape(new or(m,v,8,54),0,g,d,1,1,1,M,S)}o.b(0,.74,-.045,1.092,1.304,.693,c0,vc),h(o,0,u,-.045,.546,.692,c0,vc),o.b(0,.057,0,1.032,.114,.747,us);for(let[g,d,m,v]of[[.115,1.136,.783,jn],[.159,1.146,.808,wf],[.197,1.118,.8,Hn]])o.b(0,g,0,d,.044,m,v,v===wf?vc:Ee);o.b(0,.8,.307,1.017,1.23,.037,us),h(o,0,u,.303,.528,.043,us),f(.541,.319,.019,jn,Ee),f(.512,.332,.013,Hn,Ee),f(.47,.334,.039,_c,l0),f(.419,.345,.015,jn,Ee),f(.39,.344,.014,Tf,l0),f(.366,.345,.01,Hn,Ee);for(let g of[-1,1]){for(let d of[.249,.275,.865,1.061,1.386])o.b(.464*g,d,.346,.194,d===.249?.072:.023,.09,jn,Ee);o.b(.465*g,.882,.344,.156,.259,.084,c0,vc);for(let d=0;d<5;d++)o.b(.465*g,.832+d*.037,.395,.126,.014,.025,Hn,Ee);for(let d of[-1,1])o.b(g*.546,.766,d*.225,.015,1.101,.022,Hn,Ee);for(let d=0;d<7;d++)o.b(g*.547,.36+.046*d,-.077,.018,.021,.34,us);for(let d of[.235,.847,1.292])for(let m of[-.27,.27])o.s(g*.549,d,m,.025,.034,.034,jn,Ee)}for(let g of[-1.23,-.74,0,.74,1.23])for(let d of[-.025,0,.025]){let m=g+d;o.b(.459*Math.sin(m),u+.459*Math.cos(m),.365,.012,.176,.058,d===0?Hn:jn,Ee,0,0,-m)}for(let g=-2;g<=2;g++)o.b(g*.026,1.88,.395,.021,.137-.031*Math.abs(g),.04,Hn,Ee);let x=1.318;h(o,0,x,.329,.311,.027,604984),p(x,.346,.305,.013,Hn,Ee),p(x,.347,.284,.009,_c,l0),h(o,0,x,.345,.272,.025,us),h(l,0,0,0,.255,.018,us,i_),h(l,0,0,.012,.096,.01,14301218),h(l,0,0,.02,.082,.008,15554354);for(let g of[-1,1])for(let d=0;d<3;d++)l.b(0,g*(.045+d*.009),.027,.092-d*.015,.004,.005,Ef);l.label(0,.009,.029,.127,.055,[.385,.001,.23,.295]),h(l,0,0,.034,.012,.012,Hn,Ee);let b=l.mesh(r);b.position.set(0,x,.369),a.add(b),h(o,.279,1.473,.373,.053,.082,jn,Ee),h(o,.279,1.473,.415,.032,.015,wf),o.line([.279,1.473,.431],[.223,1.304,.432],.018,jn,Ee),o.line([.223,1.304,.432],[.148,1.227,.424],.018,jn,Ee),o.b(.149,1.227,.422,.044,.078,.032,Ef,0,0,0,-.81),o.b(.133,1.211,.438,.043,.02,.013,10625812,0,0,0,-.81),o.b(0,1.655,.359,.562,.126,.065,Hn,Ee),o.label(0,1.655,.409,.541,.104,[0,.615,1,.38]);for(let g of[-1,1])for(let d=0;d<3;d++)o.b(g*(.291-.019*d),1.608+d*.036,.39,.041-d*.009,.013,.023,jn,Ee);o.b(0,.977,.356,.823,.198,.123,c0,vc),o.b(0,.981,.414,.789,.164,.036,Hn,Ee),o.label(0,.988,.437,.745,.118,[0,.315,1,.283]),o.b(0,.897,.408,.782,.058,.077,us);for(let g=-12;g<=12;g++)o.b(g*.03,.897,.45,.022,.03,.014,Math.abs(g)>9?Tf:_c,s_);o.b(0,.808,.387,.792,.113,.15,jn,Ee),o.b(0,.822,.454,.752,.081,.056,us);for(let g=-8;g<=8;g++)o.b(g*.043,.823,.488,.037,.058,.072,(g+8)%5===0?11871773:Ef,0,-.32);o.b(0,.482,.332,.697,.56,.02,us,n_);for(let g of[-1,1]){o.b(g*.348,.482,.342,.027,.579,.048,Hn,Ee);for(let d=-5;d<=5;d++){let m=d*.117,v=Math.max(-.273,-.335-m),M=Math.min(.273,.335-m);o.line([g*(m+v),.484+v,.356],[g*(m+M),.484+M,.356],.009,Hn,Ee,!0)}for(let d=0;d<2;d++)o.b(g*(.292+d*.031),.485,.374,.015,.554,.041,jn,Ee);h(o,.459*g,.703,.376,.055,.048,jn,Ee),h(o,.459*g,.703,.403,.04,.015,Hn,Ee),o.b(.459*g,.703,.415,.012,.056,.01,us)}h(o,0,.487,.369,.085,.051,jn,Ee),h(o,0,.487,.402,.072,.021,1912374),p(.487,.418,.061,.006,Tf,l0);for(let g=-2;g<=2;g++)o.b(g*.015,.487,.421,.009,.078-Math.abs(g)*.021,.015,Hn,Ee);a.add(o.mesh(r));for(let g of[-1,1])e(i+g*.469,1.326,s-.419,.71,_c,.19);return e(i,2.02,s-.411,.89,_c,.24),(g,d,m)=>{r.uniforms.running.value=+g,r.uniforms.playhead.value=d,r.uniforms.beat.value=m,b.rotation.z=-(d*.75%1)*2*a0}}var en=Math.PI,Wi=3160126,Mc=1383973,Af=10266533,mr=13933880,ra=14142896,h0=1665144,Sc=10175773,u0=13236991,gr=16767371;function c_(){let n=Tn(1024,1024),t={};function e(a,o,l,c,h,u,f,p="#ffedc3"){n.fillStyle=f,n.fillRect(l,c,h,u),n.textAlign="center",n.textBaseline="middle",n.font="900 "+Math.floor(u*.77)+"px Arial, sans-serif",n.fillStyle=p,n.fillText(o,l+h*.5,c+u*.54,h*.89),t[a]=[(l+2)/1024,1-(c+u-2)/1024,(h-4)/1024,(u-4)/1024]}let i="#124557",s="#923b1d",r="#17232c";e("down","P2   \u2193   LOWER PARKING",0,0,1024,132,r),e("turn","P2   \u2192",0,132,512,138,i),e("up","\u2190   P1",512,132,512,138,i),e("door","SERVICE   02",0,270,640,106,r),e("lock","LOCKED",640,270,384,106,"#801c14"),e("A","A",0,376,196,184,i),e("B","B",196,376,196,184,s),e("p2","P2",392,376,346,184,r),e("out","P1  \u2191",738,376,286,184,i);for(let a of co)e("n"+a.n,String(a.n).padStart(2,"0"),(a.n-1)%5*204,560+Math.floor((a.n-1)/5)*116,204,116,a.z<Jt.end?i:s);return{map:new tn(n.canvas),uv:t}}function Hm(n,t,e,i){let s=c_(),r=new kt,a=new kt,{top:o,end:l,half:c,edge:h,outside:u,inside:f,landing:p}=Jt,x=(f+u)/2,b=-4.6+.15;function g(_,w,T,E,A,I,D=0){r.label(_,w,T,E,A,s.uv[I],D)}function d(_,w,T,E,A,I=0){a.frame(_,w,T,I,()=>{a.b(0,.089,0,E+.23,.136,.33,Wi);for(let D of[-1,1])a.b(0,0,.087*D,E,.055,.056,A,j)}),i(_,w-.052,T,1.98,A,.29)}a.frame(h,0,o,-en/2,()=>{a.b(0,3.115,0,3.46,.52,.42,Mc);for(let _=0;_<4;_++)a.b(0,2.793+_*.121,.164,2*c,.104,.146,Af);a.b(0,2.706,.142,2*c,.056,.26,mr),a.b(0,2.669,.189,2.51,.029,.09,gr,j);for(let _ of[-1,1]){a.b(_*(c+.083),1.542,.065,.195,2.81,.28,Wi),a.b(_*(c+.125),1.526,.211,.221,2.751,.091,mr);for(let w=0;w<9;w++)a.b(_*(c+.125),.285+.304*w,.267,.245,.117,.024,Mc,0,0,0,.48*_)}for(let _=-6;_<=6;_++)a.b(_*.192,.153,.33,.106,.014,.294,mr,0,0,-.39)}),g(h-.257,3.049,o,2.97,.413,"down",-en/2),i(h-.243,2.54,o,2.4,gr,.46);let m=[[.003,1.148,.012,.074,mr],[.091,1.3,.185,.146,Wi],[.88,1.354,.28,.065,h0],[1.065,1.34,.045,.082,ra],[1.199,1.289,.053,.074,Af],[2.776,1.232,.071,.082,Sc]];function v(_,w,T,E,A,I){let D=Math.atan2(A-E,T),z=Math.hypot(A-E,T);a.frame(_,.15+E,w,I,()=>{let H=(U,W,k,nt,lt,mt=0)=>{a.b(T/2,(A-E)/2+U,W,z,k,nt,lt,mt,0,0,D)};H(-.091,0,.171,2*c,7172209,J),H(3.281,0,.208,2*c,3751749,J);for(let U of[-1,1]){for(let[W,k,nt,lt,mt]of m)H(W,U*k,nt,lt,mt);for(let W=0;W<5;W++){let k=(W+.5)/5;a.b(k*T,k*(A-E)+.37,U*1.335,.158,.066,.09,gr,j)}}for(let U=0;U<Math.floor(z*2);U++){let W=(U+.5)/Math.floor(z*2);a.b(W*T,W*(A-E)+.002,0,.038,.013,2.06,4410705,J,0,0,D)}})}v(h,o,f-h,0,p,0),v(x,o+c,l-o-2*c,p,-4.6,-en/2);for(let _ of[...ba,...L0]){let{x:w,z:T,w:E,d:A,h:I,bottom:D}=_;a.b(w,(D+I)/2+.15,T,E,I-D,A,5791073,J)}a.b(x,p+.055,o,2*c,.19,2*c,6711913,J),a.b(x,p+3.427,o,2*c,.2,2*c,Wi),a.b((u+ke.east)/2,b-.098,l,u-ke.east,.196,2*c,6841958,J),a.b((u+ke.east)/2,b+3.392,l,u-ke.east,.204,2*c,Wi),a.b(27.03,b+3.826,l,.19,1.074,2*c,5002844,J);let M=f-ke.east,S=(f+ke.east)/2;for(let _ of[-1,1])for(let[w,T,E,A,I]of m)a.b(S,b+w,l+_*T,M,E,A,I);for(let{z:_,sign:w,y:T}of lo){let I=function(D,z,H,U,W=0,k=A,nt=en/2,lt){let mt=new hi(1,H,Math.ceil(nt*16)),{position:qt,normal:Xt,uv:me}=mt.attributes;for(let Q=0;Q<qt.count;Q++){let it=k+(.5-me.getX(Q))*nt,V=Math.sin(it),X=Math.cos(it);qt.setXYZ(Q,D*V,qt.getY(Q),D*X),Xt.setXYZ(Q,-V,0,-X)}(lt?r:a).shape(mt,f,E+z,_,1,1,1,U,W,0,0,0,lt?s.uv[lt]:void 0),mt.dispose()};var y=I;let E=T+.15,A=en/2-w*en/4;I(zi,1.65,3.46,5791073,J);for(let[D,z,H,U,W]of m){let k=c+z-U/2;if(D>.02&&I(k,D,H,W),D<.2){let nt=new rc(k,k+U,28,1,w<0?0:-en/2,en/2);a.shape(nt,f,E+D+H/2,_,1,1,1,W,0,-en/2),nt.dispose()}}for(let D of[-1,1]){let z=A+D*.387;I(zi-.026,1.72,.84,Wi,0,z,.702),I(zi-.043,1.72,.75,16777215,gf,z,.67,D===-1?"turn":"up")}for(let D=0;D<4;D++){let z=A+(D-1.5)*.396;I(zi-.039,.37,.073,gr,j,z,.063)}a.c(f,E+1.57,_,.31,3.22,.31,Wi);for(let D of[.29,.55,.81,1.07])a.c(f,E+D,_,.32,.11,.32,mr)}d(30.02,2.02,o,1.69,gr,en/2),d(x,p+3.141,o,1.83,u0),d(x,-.19,-11.37,1.67,gr),d(x,b+3.17,l,1.63,gr),d(28.84,b+3.15,l,1.77,u0,en/2),a.b(18.45,b-.1,l,16.9,.2,34,6645866,J),a.b(18.45,-.049,l,16.93,.114,34,4277836,J);for(let _ of[-22,-19.3,-16.6,-13.9,-11.2,-8.5,-4.5,-1.8,.9,3.6,6.3,9]){for(let w of[12.84,24.06])a.b(w,b+.006,_,5.17,.011,.077,ra);a.b(18.45,b+.004,_,5.99,.008,.023,3422010)}for(let _ of co){let w=_.side?1:-1,T=w>0?26.883:10.017,E=_.z<l?h0:Sc;a.b(T,b+1.381,_.z,.052,.903,2.707,E),a.b(T,b+1.925,_.z,.062,.073,2.71,ra),a.b(_.x+1.899*w,b+.068,_.z,.185,.14,1.58,4475725,J);for(let A of[-1,1])a.b(_.x+1.899*w,b+.144,_.z+.48*A,.191,.021,.251,mr);g(T-.038*w,b+1.386,_.z,1.23,.687,"n"+_.n,-w*en/2)}for(let _ of[-1,1]){let w=l+_*16.966,T=_<0?h0:Sc;a.b(18.45,b+1.38,w,16.85,.92,.092,T),a.b(18.45,b+1.93,w,16.85,.071,.094,ra),g(18.45,b+2.27,w-_*.068,3.07,1.62,"p2",_<0?0:en);for(let E of[12.68,24.22]){a.b(E,b+2.39,w-.087*_,3.38,1.211,.123,Wi);for(let A=0;A<8;A++)a.b(E,b+1.92+.135*A,w-.163*_,3.21,.055,.112,Mc)}for(let E=0;E<6;E++){let A=l+_*(3.28+E*2.19);a.b(18.45,b+.01,A,.09,.012,.94,mr)}for(let E of[16.67,20.28]){let A=E<18?-1:1;a.b(E,b+.012,l+_*6,.153,.013,1.51,ra);for(let I of[-1,1])a.b(E+I*.218,b+.013,l+_*6+A*.569,.135,.015,.714,ra,0,I*A*.752)}}for(let _=0;_<6;_++){let w=-20.665+_*5.67;for(let T of[14,18.45,22.9])d(T,b+3.62,w,2.24,T===18.45||w<l?u0:gr,en/2)}for(let _ of[11.32,16.63,20.27,25.58]){for(let w of[-.14,.14])a.c(_+w,b+3.766,l,.14,33.95,.14,w<0?Sc:Wi,0,en/2);for(let w=0;w<11;w++)a.b(_,b+3.671,-22+w*3.11,.54,.06,.095,Af)}for(let _ of[-19.3,-11.2,-1.8,6.3]){a.b(18.45,b+4.057,_,16.93,.56,.74,5725797,J),a.b(18.45,b+.011,_,1.64,.018,.321,Mc);for(let w=-8;w<=8;w++)a.b(18.45+w*.091,b+.022,_,.033,.019,.3,Wi)}for(let{x:_,z:w,w:T}of da){let E=w<l?h0:Sc;a.b(_,b+2.09,w,T,4.18,T,9670795,J),a.b(_,b+3.681,w,T+.38,.26,T+.38,7828849,J),a.b(_,b+.585,w,T+.023,1.17,T+.023,Mc),a.b(_,b+1.68,w,T+.02,1.036,T+.02,E);for(let A=0;A<4;A++)a.b(_,b+.23+.244*A,w,T+.038,.107,T+.038,mr);for(let A of[-1,1])g(_,b+1.71,w+A*.375,.62,.66,w<l?"A":"B",A>0?0:en),g(_+A*.373,b+1.71,w,.608,.389,"p2",A*en/2)}for(let _ of fa)a.b(_.x,b+.013,_.z,4.47,.019,2.044,2435628,J),a.frame(_.x,b+.013,_.z,_.side?-en/2:en/2,()=>sa(a,_.paint,!1,e.plate));for(let{x:_,z:w,w:T,d:E,h:A}of pa)a.frame(_,b,w,0,()=>{a.b(0,A/2,0,T,A,E,9003844,J);for(let I of[.103,A-.097])a.b(0,I,0,T+.055,.123,E+.059,11634003);a.b(.256*T,A/2,0,.045,A+.04,E+.091,Wi);for(let I of[-1,1])a.b(I*(T*.5-.113),A*.5,0,.121,A+.025,E+.053,11370837),a.b(0,A*.5,I*(E*.5-.115),T+.059,A+.023,.121,11634268),a.line([-.38*T,.15,I*(E/2+.024)],[.38*T,A-.15,I*(E/2+.024)],.074,12094554,0,!0),a.line([I*(T/2+.024),.15,-.38*E],[I*(T/2+.024),A-.15,.38*E],.074,12094554,0,!0);a.label(0,A*.653,E*.5+.058,T*.52,.212,e.electric)});g(26.863,b+3.678,l,2.038,.611,"out",-en/2);for(let _ of[-1,1])a.b(26.883,b+1.64,l+_*1.41,.099,3.27,.071,u0,j);n.add(a.mesh(t)),n.add(r.mesh(new ye({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,uniforms:{...t.uniforms,atlas:{value:s.map}}})))}var Qn=Math.PI,bn=1448735,yn=3291457,Gn=11384498,f0=1316120,Ls=12333092,ti=15181097,Pi=2251662,Cf=12709375,wc=16767634,no=13287330;function Gm(n,t,e,i){let s=new kt,{x:r,carZ:a,parts:o,bay:l,rise:c}=Ot,h=.15,u=h+c,[f,p,x,b]=O0;function g(m,v,M,S,y,_=0){s.frame(m,v,M,_,()=>{s.b(0,.065,0,S+.14,.09,.29,yn);for(let w of[-.076,.076])s.b(0,0,w,S,.052,.052,y,j)}),i(m,v-.06,M,2.3,y,.33)}function d(m,v,M,S){s.b(m,v+.145,M,.195,.29,.155,S),s.b(m,v+.305,M,.145,.044,.116,S),s.b(m+.045,v+.347,M,.074,.04,.09,bn),s.b(m,v+.15,M+.08,.162,.113,.011,no),s.b(m,v+.164,M+.088,.157,.035,.007,Pi)}s.b(r,.144,17.375,7.78,.024,16.65,7566452,J),s.b(r,4.692,22.12,8.48,.18,7.66,4804436,J),s.b(r,3.89,l+.04,7.8,1.61,.26,yn);for(let m of[-1,1]){let v=m<0,M=v?o:l,S=v?wc:Cf;s.frame(r,0,M,v?0:Qn,()=>{for(let _ of[-1,1]){let w=_*(Ot.width*.5+.055);s.b(w,1.69,0,.16,3.16,.32,bn),s.b(w,1.69,.16,.119,3.12,.06,Gn);for(let T=0;T<4;T++)s.b(w,.31+T*.22,.195,.12,.1,.013,ti)}s.b(0,3.25,0,6.28,.5,.37,bn);for(let _=0;_<6;_++)s.b(0,2.87+_*.097,.17,5.94,.083,.105,6515041);s.b(0,2.804,.153,6,.065,.16,yn),s.b(0,2.777,.196,5.77,.027,.047,S,j),s.b(0,3.111,.24,1.77,.51,.09,bn),s.label(0,3.111,.289,1.68,.45,v?e.parts:e.bay),s.b(0,.161,0,5.94,.01,.134,Gn);for(let _=-10;_<=10;_++)s.b(_*.275,.164,-.21,.165,.014,.127,ti,0,0,-.37)}),g(r+m*2.12,3.3,16,1.72,wc,Qn/2);let y=r+m*3.86;for(let[_,w]of[[11.28,4.44],[22.09,7.18]])s.b(y,.7,_,.074,1.1,w,2966091,J),s.b(y,1.37,_,.08,.147,w,Ls),s.b(y,1.502,_,.081,.052,w,no),s.b(y,.225,_,.12,.15,w,bn),s.line([y-m*.067,2.69,_-w/2],[y-m*.067,2.69,_+w/2],.049,ti);s.b(r+m*1.342,.163,21.87,.08,.012,6.32,ti),s.b(r+m*1.69,.163,24.995,.73,.012,.08,ti),s.b(r+m*2.59,4.48,22,.146,.25,7.31,yn);for(let _ of[20.06,24.19])g(r+m*2.59,4.22,_,2.43,Cf,Qn/2)}for(let m of[11.38,13.2,15.77,18.04,21.09,23.68])s.b(r,.157,m,7.65,.002,.023,4605256,J);for(let m of[-2.71,2.71])s.b(r+m,.1575,17.35,.021,.003,16.59,4736322,J);for(let[m,v,M,S]of[[.08,20.56,1.05,.6],[-.36,20.62,.42,.32],[.2,20.81,.32,.25],[.56,20.67,.22,.19],[-.21,21.07,.21,.14],[-.29,21.25,.1,.08],[-2,23.07,.26,.22],[2.26,19.84,.36,.29],[2.36,19.97,.14,.2]])s.c(r+m,.16,v,M,.003,S,.2<M?3881010:4670530,J,0,v);s.b(r,.161,19.29,2.09,.009,.32,bn);for(let m=-13;m<=13;m++)s.b(r+.075*m,.169,19.29,.03,.012,.3,yn);s.b(r,1.08,25.67,7.72,1.83,.075,2702921,J),s.b(r,1.99,25.65,7.74,.18,.065,Ls),s.b(r,2.146,25.65,7.74,.046,.065,no),s.label(r,1.38,25.618,3.24,.56,e.shop,Qn),s.label(-10.436,2.084,23.08,2.015,.6,e.service,-Qn/2),g(r,4.195,19.17,3.52,Cf),g(r,3.99,25.14,2.45,wc),s.frame(f.x,0,f.z,0,()=>{s.b(0,.66,-.36,7.69,1,.21,bn),s.b(0,1.164,0,7.68,.106,.932,9397824,J),s.b(0,1.132,.455,7.68,.036,.041,Gn),s.b(0,1.984,-.392,7.67,1.55,.12,yn);for(let m of[-1,1]){let v=m*1.69;s.b(v,.686,0,1.723,.88,.882,6429209);for(let S of[-.69,.69])s.c(v+S,.24,.322,.18,.104,.18,f0,0,Qn/2),s.b(v+S,.69,.45,.047,.83,.04,Gn);for(let S=0;S<6;S++){let y=.334+S*.136;s.b(v,y,.425,1.315,.127,.069,Ls),s.b(v,y+.024,.471,1.16,.028,.044,Gn)}s.b(v,1.96,-.313,1.74,1.28,.049,2437691);for(let S=0;S<8;S++){let y=v+m*(S*.192-.678),_=.772-S*.055;s.ring(y,2.39,-.248,.115,.115,.112,Gn),s.c(y,2.41,-.258,.04,.113,.04,bn,0,Qn/2),s.b(y,2.35-_*.5,-.252,.042,_,.032,Gn);for(let w of[-1,1])s.b(y+.038*w,2.34-_,-.252,.032,.098,.042,Gn,0,0,0,w*.25)}let M=m*3.18;for(let S of[-.593,.593])s.b(M+S,1.455,-.065,.064,2.59,.74,yn);for(let S=0;S<5;S++){let y=.231+.497*S;if(s.b(M,y,-.063,1.18,.062,.73,7765372),s.b(M,y,.31,1.16,.057,.028,ti),S<2)s.b(M,y+.211,0,1.04,.35,.644,8414022,J),s.b(M,y+.234,.325,.31,.11,.015,no);else for(let _=0;_<4;_++)d(M+(_-1.5)*.256,y+.034,.112,[Pi,Ls,ti][(S+(_>>1))%3])}s.b(M,2.593,.234,1.14,.267,.074,yn),s.label(M,2.593,.276,.91,.24,e.oil),s.b(m*.773,.641,.13,.075,.95,.53,yn)}s.label(0,2.313,-.32,1.51,.421,e.service),s.b(0,1.821,-.209,1.42,.067,.202,bn);for(let m=0;m<9;m++){let v=-.552+m*.138;s.c(v,1.93,-.182,.068,.19,.068,m%3===0?ti:Ls),s.c(v,1.65,-.182,.021,.335,.021,Gn)}s.c(-.432,1.267,.244,.315,.1,.315,Pi),s.b(-.432,1.362,.244,.443,.138,.181,Pi);for(let m of[-.154,.139])s.b(-.432+m,1.426,.244,.104,.18,.23,Pi),s.b(-.432+m,1.521,.244,.11,.038,.247,Gn);s.line([-.815,1.378,.244],[-.64,1.378,.244],.046,Gn),s.line([-.799,1.243,.208],[-.799,1.485,.28],.021,Gn);for(let m=0;m<3;m++)d(1.76+m*.243,1.219,.115,m===1?ti:Pi);s.b(0,2.796,-.107,7.59,.116,.676,bn)});for(let m of[-1,1])g(r+m*1.865,2.694,9.69,3.48,wc);g(r,3.279,12.15,3.42,wc),s.b(r,4.327,a,2*Ot.post+.43,.238,.363,Pi),s.b(r,4.141,a,3.3,.05,.074,ti);for(let m of F0){let{x:v,z:M}=m,S=Math.sign(v-r);s.b(v,.204,M,m.w,.105,m.d,yn),s.b(v,2.261,M,.394,4.082,.455,Pi),s.b(v-S*.19,2.132,M,.087,3.738,.261,bn),s.c(v-S*.233,2.129,M,.085,3.698,.085,Gn),s.b(v-S*.132,u+.312,M,.349,.79,.541,Pi),s.b(v,1.06,M-.237,.235,1.447,.032,bn);for(let y=0;y<6;y++)s.b(v,.479+.22*y,M-.26,.241,.112,.024,ti,0,0,0,-.41);s.b(v,3.51,M-.237,.223,.735,.035,no);for(let y of[-1,1]){s.b(v+S*.13,.469,M+y*.234,.107,.44,.091,Pi),s.c(v-S*.171,u+.108,M+y*.182,.218,.235,.218,yn);let _=r+S*.769,w=M+y*.874;s.line([v-S*.171,u+.094,M+y*.182],[_,u+.094,w],.15,ti,0,!0),s.c(_,u+.17,w,.197,.16,.197,bn)}if(s.b(r+S*.69,u+.251,M,.21,.108,2.22,yn),S>0){s.b(v,1.585,M-.291,.278,.546,.158,10067608);for(let y of[-1,1])s.c(v,1.58+y*.106,M-.386,.093,.053,.093,y>0?8388518:Ls,y>0?j:0,Qn/2);s.c(v+.196,1.098,M,.171,.797,.171,bn),s.line([v+.222,1.396,M],[v+.222,4.337,M],.038,f0)}}s.frame(r,u,a,Qn,()=>{sa(s,12666925,!1,e.plate),s.b(0,.298,0,1.684,.122,4.321,bn);for(let m of[-1.471,1.388])s.line([-.98,.342,m],[.98,.342,m],.144,yn),s.b(0,.28,m,.51,.122,.39,yn);s.line([-.376,.265,1.52],[-.376,.265,-2.248],.079,Gn),s.c(-.376,.29,-1.698,.199,.632,.199,7829622,0,Qn/2);for(let m=-1;m<=1;m++)s.b(.192,.233,m*.48,.683,.045,.107,yn)}),s.frame(p.x,0,p.z,Qn/2,()=>{for(let m of[-1.86,0,1.86])for(let v of[-.276,.276])s.b(m,1.281,v,.07,2.247,.078,Pi);for(let m=0;m<4;m++){let v=.267+m*.551;s.b(0,v,0,p.d,.088,p.w,yn),s.b(0,v,.35,p.d,.062,.018,ti);for(let M=0;M<4;M++){let S=(M-1.5)*.899;if(m===2||M===3)for(let y=-1;y<2;y++)d(S+y*.252,v+.045,.193,m===1?Ls:M%2?Pi:ti);else s.b(S,v+.253,0,.778,.411,.626,9465680,J),s.b(S,v+.246,.316,.091,.404,.01,11836534),s.b(S-.193,v+.29,.32,.212,.098,.012,no)}}});for(let m=0;m<5;m++){let v=.303+m*.281;s.c(x.x,v,x.z,x.w-.027,.262,x.d-.027,f0);for(let M of[-.069,.069])s.c(x.x,v+M,x.z,x.w-.016,.048,x.d-.016,2369065)}s.c(x.x,1.56,x.z,.66,.031,.66,yn),s.c(x.x,1.58,x.z,.514,.019,.514,bn),s.frame(b.x,0,b.z,Qn/2,()=>{s.c(0,.832,0,.685,1.042,.685,Ls);for(let m of[-1,1])s.s(0,.832+m*.519,0,.68,.31,.68,Ls),s.c(0,.832+m*.375,0,.697,.049,.697,bn),s.b(m*.21,.244,0,.093,.171,.46,yn);s.b(0,1.498,0,.701,.075,.466,yn),s.c(.107,1.68,0,.281,.519,.281,bn,0,0,0,Qn/2);for(let m=0;m<5;m++)s.b(-.24,1.56+m*.067,0,.232,.042,.221,Gn);s.c(0,1.392,.344,.195,.082,.195,no,0,Qn/2),s.b(.014,1.408,.391,.014,.085,.011,bn,0,0,0,-.55);for(let m=0;m<3;m++)s.ring(.12,.893,.315+m*.037,.539,.561,.41,f0)}),n.add(s.mesh(t))}var nn=.15,he=Pt+nn,Xm=-Math.PI/2,l_=-Xm,_n=2635065,xr=8950930,Rf=12373709,Wm=12831933,Tc=14147020,Xi=1659468,d0=1130040,fs=10354653,Ec=15771720,Ac=16763256,Cc=1120800;function qm(n,t,e,i){let s=cn(244),r=new kt;function a(){n.add(r.mesh(t)),r=new kt}function o(x,b,g,d,m){r.b(x,b+.061,g,d+.18,.13,.37,_n);for(let v of[-1,1])r.b(x,b-.02,g+v*.083,d,.062,.062,m,j);i(x,b-.08,g,2.6,m,.31)}function l(x,b,g,d,m,v,M=Xm){r.b(x,b,g,.098,m+.1,d+.1,Cc),r.label(x+Math.sign(M)*.056,b,g,d,m,e[v],M)}function c(x,b,g,d){for(let[m,v]of[[d,.29*d],[.29*d,d]])r.b(x,b,g,.058,m,v,fs,j)}for(let[x,b,g,d]of[[q.storeNorth,q.storeSouth,"prescriptions",fs],[q.north,q.south,"stairs",Ac]]){let m=(x+b)/2,v=b-x;for(let M of[-1,1]){let S=m+M*(v/2+.025);r.b(10.07,1.65,S,.4,3.17,.164,_n),r.b(9.85,1.62,S,.053,3.06,.086,xr),r.b(9.835,1.57,S-M*.049,.062,2.86,.017,d,j);for(let y=0;y<5;y++)r.b(9.807,.39+y*.56,S,.025,.042,.04,Rf)}r.b(10.22,3.195,m,.59,.686,v+.21,_n),r.c(10.25,3.09,m,.438,v-.056,.438,xr,0,Math.PI/2);for(let M=0;M<4;M++)r.b(9.96,2.786+M*.087,m,.127,.078,v-.08,M===0?xr:5792612);r.b(9.951,2.724,m,.22,.052,v-.05,Cc),r.b(10.21,2.742,m,.063,.042,v-.23,d,j);for(let M of[-1,1])r.b(9.874,2.795,m+M*v*.36,.08,.105,.18,_n);l(9.816,2.952,m,g==="stairs"?1.67:1.87,.334,g),r.b(10.058,.156,m,.21,.023,v-.05,xr),r.b(10.039,.17,m,.048,.012,v-.22,g==="stairs"?Ec:Xi)}r.b(14.23,.145,11,8.53,.014,3.8,6451052,J);for(let x of[-1,1])r.b(14.21,.159,11+x*1.46,8.4,.014,.058,8369063),r.b(14.25,3.25,11+x*1.86,8.37,.21,.104,Xi);for(let x of[11.93,16.58])o(x,3.225,11,1.48,fs);for(let[x,b]of[[10.255,.51],[13.48,1.8],[17.93,1.14]])r.b(x,1.77,9.105,b,3.2,.071,5598567,J),r.b(x,1.18,9.155,b,.166,.041,Xi),r.b(x,.279,9.16,b,.22,.061,_n);r.b(13.48,1.996,9.18,1.13,1.13,.083,d0),r.b(13.48,1.996,9.232,.82,.247,.044,fs,j),r.b(13.48,1.996,9.234,.247,.82,.044,fs,j),r.b(14.25,1.76,12.875,8.46,3.34,.078,10267039,J);for(let x of[.27,1.22,2.91])r.b(14.25,x,12.815,8.45,.13,.098,x===.27?_n:Xi);r.b(14.02,2,12.79,2.88,.63,.076,_n),r.label(14.02,2,12.74,2.71,.49,e.pharm,Math.PI),a(),r.b(14.14,.148,6.73,8.17,.015,4.69,Wm,Qo);for(let x of[5.48,8.41])r.b(14,.159,x,7.95,.014,.096,Xi);for(let x of[11.36,15.53])o(x,3.288,6.75,2.02,14352368);r.b(14.25,1.785,4.596,8.37,3.27,.065,10993333,J),r.b(14.25,2.829,4.65,8.42,.45,.077,Xi),r.label(13.64,2.825,4.698,1.58,.415,e.firstAid),r.b(18.15,1.77,6.73,.09,3.28,4.3,10992569,J),l(17.819,2.86,6.71,2.12,.476,"prescriptions");let h=[4621452,14846281,13392194,8882346,4228957,6397117];function u(x,b,g,d,m,v){let M=d/m,S=.31,y=h[0];for(let _=0;_<m;_++){if(_%3===0&&(S=.182+s()*.14,y=h[Math.floor(s()*h.length)]),s()<.22)continue;let w=x+(_-(m-1)/2)*M,T=s()>.21?Tc:y;_%9===3?(r.c(w,b+S*.4,g,.134,S*.8,.134,10908231),r.c(w,b+S*.85,g,.132,S*.161,.132,Rf),r.c(w,b+S*.425,g,.137,S*.345,.137,Wm)):(r.b(w,b+S/2,g,M*.89,S,.183,T,J),r.b(w,b+S*.57,g+v*.094,M*.877,S*.28,.012,T===Tc?y:Tc))}}for(let x of uo){let{kind:b,x:g,z:d,w:m,d:v,h:M}=x;if(b==="rxShelves"||b==="rxIsland"){let S=b==="rxShelves",y=S?5:3;r.b(g,nn+.117,d,m,.233,v,_n),r.b(g,nn+M*.5,S?d-.237:d,m,M,.091,Xi);for(let _ of[-1,1])r.b(g+_*(m/2-.032),nn+M/2,d,.066,M,v,5862512);for(let _=0;_<y;_++){let w=nn+.248+_*(S?.403:.341);r.b(g,w,d,m,.047,v,13488584);for(let T of S?[1]:[-1,1])r.b(g,w,d+T*v*.5,m,.055,.022,3626582),u(g,w+.028,d+T*(v/2-.144),m-.103,S?30:10,T)}if(r.b(g,nn+M,d,m+.01,.076,v+.012,Xi),S){r.b(g,nn+M-.058,d+.256,m,.021,.044,fs,j);for(let _=-1;_<=1;_++)r.b(g+_*m/4,nn+M/2,d,.042,M,v,6720647)}else c(g-m*.5-.024,.846,d,.489)}else if(b==="rxDrawers"){r.b(g,nn+M/2,d,m-.06,M,v,_n);for(let S=0;S<6;S++)for(let y=0;y<6;y++){let _=.454+S*.371,w=d+(y-2.5)*.639;r.b(g-.22,_,w,.061,.345,.607,y===3&&S===2?5399907:10596775),r.b(g-.27,_+.076,w,.054,.048,.224,_n)}}else{r.b(g,nn+(M-.06)*.5,d,m-.075,M-.06,v-.07,d0,J);for(let y of[-1,0,1])r.b(g-m*.5+.021,.673,d+y*.77,.04,.773,.714,Xi);r.b(g,nn+M-.04,d,m,.08,v,14801341,J),r.b(g-m*.5,nn+M-.104,d,.03,.035,v-.09,fs,j),c(g-m*.5-.022,.659,d,.51),r.b(g,1.228,d-.54,.429,.103,.632,Cc),r.c(g,1.424,d-.54,.083,.36,.083,_n),r.b(g,1.577,d-.54,.089,.456,.678,Cc,0,0,0,-.15),r.b(g-.053,1.577,d-.54,.02,.399,.591,2117714,j,0,0,-.15);for(let y=0;y<4;y++)r.b(g-.099,1.692-y*.066,d-.54,.023,.018,.469-y*.047,10213833,j);let S=Qf;r.b(S.x,nn+S.y-.018,S.z,.498,.032,.63,_n);for(let y of[-1,1])r.b(S.x+y*.24,nn+S.y+.021,S.z,.027,.062,.64,Ec),r.b(S.x,nn+S.y+.021,S.z+y*.305,.485,.062,.027,Ec)}}for(let x=0;x<10;x++)r.b(14.79+s()*.7,.17+x*.001,7.02+s()*1.56,.12,.003,.198,Tc,J,0,s()*3);a();let f=q.end-q.start;r.b(14.12,.149,Mn,8.26,.02,q.south-q.north,6648429,J),r.b(14.17,2.097,q.south+.025,8.3,4.18,.096,9016976,J),r.b(18.292,5.615,Mn,.224,2.828,q.south-q.north,10266017,J),r.b((q.end+10.38)/2,he+.468,(q.rail+q.north)/2,q.end-10.38,.987,q.north-q.rail,4419427,J),r.b((q.end+10.38)/2,he+.995,(q.rail+q.north)/2,q.end-10.38,.105,.302,_n),r.b((q.end+10.38)/2,he+1.05,(q.rail+q.north)/2,q.end-10.38,.032,.25,Ec),r.b((q.end+10.38)/2,2.188,q.north+.023,q.end-10.38,4.08,.047,7438971,J);for(let[x,b]of Gc.entries()){let g=b.h+nn,d=b.x-b.w*.5;r.b(b.x,nn+b.h*.5,b.z,b.w,b.h,b.d,8094076,J),r.b(b.x,g-.027,b.z,b.w+.018,.054,b.d,3489604,J),r.b(d+.019,g+.004,b.z,.046,.014,b.d-.18,14726260),r.b(d-.006,g-.026,b.z,.018,.049,b.d-.18,12554330),r.b(d-.005,g-.151,b.z,.014,.042,b.d-.18,3621953);for(let m of[-1,1]){let v=Mn+m*(b.d*.5-.087);r.b(b.x,g+.058,v,b.w+.006,.214,.116,d0),x%4===1&&(r.b(d-.005,g-.104,v-m*.293,.036,.082,.252,_n),r.b(d-.029,g-.104,v-m*.293,.022,.045,.185,Ac,j))}}for(let x of[-1,1]){let b=Mn+x*((q.south-q.north)/2-.185);for(let g of[q.start+.09,q.start+f*.33,q.start+f*.66,q.end-.064]){let d=nn+Aa(g);r.c(g,d+.55,b,.051,.943,.051,xr),r.c(g,d+.156,b,.112,.076,.112,_n)}r.line([q.start,nn+1.041,b],[q.end,he+1.041,b],.081,13338433),r.line([q.start,nn+.586,b],[q.end,he+.586,b],.035,xr)}r.b(18.14,he+.667,Mn,.091,1.316,q.south-q.north,Xi),r.b(18.07,he+1.32,Mn,.061,.081,q.south-q.north,Ec),l(18.079,he+1.976,Mn-.05,1.132,.96,"floorTwo"),o(16.58,6.716,15.28,1.72,Ac),o(12.33,6.72,15.28,1.24,Ac);for(let x of[-1,1]){let b=Mn+x*1.68;r.b(10.76,3.66,b,.46,.2,.2,_n),r.b(10.76,3.623,b,.34,.08,.234,Ac,j)}for(let x of W0)r.b(x.x,he-.26,x.z,x.w,.48,x.d,7831160,J),r.b(x.x,he-.009,x.z,x.w,.026,x.d,9742755,Qo);r.b(14.25,he+2.767,10.985,8.46,.096,12.03,11186855,J),r.b(14.25,he+1.39,4.73,8.46,2.8,1.46,7885381,Te),r.b(14.25,he+1.39,17.64,8.46,2.8,.72,7885381,Te),r.b(18.309,he+1.39,9.49,.258,2.8,8.06,11450025,J);for(let[x,b]of[[q.stockNorth,9.72],[12.28,q.south]])r.b(10.39,he+1.39,(x+b)/2,.159,2.8,b-x,8413528,Te),r.b(10.489,he+1.39,(x+b)/2,.051,2.77,b-x,7902347,J);for(let x of[-1,1]){let b=11+x*1.288;r.b(10.278,he+1.365,b,.378,2.78,.124,_n),r.b(10.074,he+1.365,b,.036,2.72,.043,fs,j),r.b(10.432,he+1.365,b,.131,2.72,.043,fs,j)}for(let x of[8.2,13.8,16.6]){r.b(10.525,he+1.407,x,.038,1.766,1.432,Cc);for(let b=0;b<9;b++)r.b(10.56,he+.687+b*.174,x,.064,.131,1.324,xr,0,0,0,.214)}l(10.097,he+2.569,11,2.49,.356,"stockroom"),l(10.494,he+2.569,11,1.044,.369,"exit",l_),r.b(18.127,he+.662,9.44,.113,1.303,8.06,Xi),r.b(18.042,he+1.313,9.47,.064,.083,8.022,Rf),l(18.041,he+1.991,10.93,2.822,.557,"pharm"),c(17.972,he+.864,10.93,.652);let p=q.stockNorth+.38;r.b(14.32,he+1.17,p,7.59,2.34,.69,d0);for(let x=0;x<6;x++){let b=11.206+1.25*x;for(let g=0;g<4;g++){let d=he+.334+g*.563,m=[7956042,9599326,10656643,5334366][Math.floor(s()*4)];r.b(b,d,p+.144,1.165,.481,.463,m,J),r.b(b+.119,d,p+.383,.126,.485,.012,13219205),r.b(b-.267,d+.048,p+.386,.282,.149,.015,Tc),r.b(b-.267,d+.076,p+.4,.212,.025,.017,_n),r.b(b,d-.26,p+.275,1.239,.041,.233,xr)}r.b(b-.615,he+1.22,p+.37,.062,2.43,.073,_n)}r.label(12.14,he+2.482,p+.41,1.036,.328,e.supply);for(let x of[12.29,16.16])o(x,he+2.554,8.21,2.12,14479335),o(x,he+2.554,11.763,2.12,fs);a()}var Cn=Math.PI,vn=3158326,Ii=1251358,Ds=11320256,In=13145933,io=16760177,Rc=9175027,so=6305578,Us=14010280,Pc=9976622,p0=11197183;function Ym(n,t,e,i){let s=cn(122),r=new kt,a=()=>{n.add(r.mesh(t)),r=new kt};function o(l,c,h,u,f=1.6){r.b(l,c+.071,h,f+.22,.1,.37,vn);for(let p of[-.086,.086])r.b(l,c,h+p,f,.057,.054,u,j);i(l,c-.055,h,2.3,u,.42)}for(let{x:l,z:c,w:h,d:u,h:f,finish:p}of Tr){if(p==="stairwell")continue;let x=p==="concrete"||p==="shop";r.b(l,f/2,c,h,f,u,x?6315613:p==="rear"?7557440:7426122,x?J:Te)}for(let l of[-1,1]){if(l>0)r.b(18.93,.052,-4.5,17.23,.173,53,6315611,J);else{let c=xt.z-xt.half,h=xt.z+xt.half;for(let[u,f,p,x]of[[-27.545,-10.315,-31,c],[-27.545,-10.315,h,22],[-27.545,xt.lip,c,h],[xt.wall,-10.315,c,h]])r.b((u+f)/2,.052,(p+x)/2,f-u,.173,x-p,6315611,J)}if(l<0)for(let[c,h]of[[-31,-19],[-13.9,Ot.bay]])r.b(-14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,J);else for(let[c,h]of[[-31,q.north],[q.south,22]])r.b(14.25,3.62,(c+h)/2,8.5,.36,h-c,4736837,J);r.b(18.49*l,8.9,-4.5,.18,10,53,6769475,Te);for(let c of[-16,-9,-2,5,12,17])for(let h of[5.9,9.2,12.5])r.b(18.61*l,h,c,.13,1.82,1.32,Ii),r.b(18.69*l,h,c,.05,1.61,1.14,s()<.13?12227427:2502713,dn),r.b(18.76*l,h-.96,c,.52,.12,1.63,vn),r.b(18.74*l,h,c,.055,.056,1.21,vn);a()}for(let{id:l,side:c,z:h,size:u}of Os){let f=l==="garage",p=l==="diner",x=l==="hotel",b=p?Rc:l==="pharm"?10483116:f?p0:io,g=x||l==="rialto";for(let d of f?[10]:[10,18.5]){r.b(c*d,3.31,h,.42,.62,u+.28,g?so:vn),r.b(c*d,2.984,h,.43,.042,u+.12,b,j);for(let m of[-1,1]){let v=h+m*(u/2+.056);r.b(d*c,1.58,v,.44,2.94,.16,g?In:Ds),r.b(d*c,1.64,v-m*.062,.46,2.78,.028,b,j)}d===18.5?(r.label(c*(d+.224),3.31,h,2.67,.49,e[l==="pharm"?"pharm":x?"laurel":p?"diner":l==="auto"?"shop":"theater"],c*Cn/2),r.label(c*(d-.224),3.31,h,2.08,.4,e[c>0?"yard":"alley"],-c*Cn/2)):r.label(c*10.23,3.29,h,1.21,.42,e.st,c*Cn/2),i(d*c,2.9,h,3,b,.35)}if(l==="pharm"){qm(n,t,e,i);continue}if(!(f||x||p)){if(l==="auto"){Gm(n,t,e,i);continue}for(let d of[1]){let m=h+d*(u/2-.034);for(let v of[.4,1.26,2.92])r.b(c*14.25,v,m,8.19,.095,.09,In);for(let v of[11.2,13.3,15.32,17.31]){r.b(c*v,1.65,m,.13,3.19,.14,In),r.b(c*v,1.86,m-d*.081,.66,1.81,.11,8006952);for(let M of[1.12,2.61])r.b(c*v,M,m-d*.141,.67,.04,.036,In);for(let M of[-1,1])r.b(c*v+M*.105,1.87,m-d*.149,.07,.96,.026,io,j,0,0,M*.24)}for(let v of[11.97,14.25,16.53])r.b(c*v,3.26,m-d*.29,.12,.18,.15,vn),r.b(c*v,3.1,m-d*.29,.095,.16,.1,b,j)}r.b(-14.25,.148,h,8.46,.013,2.51,7481377,Et);for(let d of[-1,1])r.b(-14.25,.158,h+d*1.12,8.46,.013,.052,In);for(let d=0;d<14;d++)for(let m of[-1,1])r.s(-10.51-d*.57,3.18,h+m*1.14,.1,.1,.1,16768674,j);for(let d of[12,16.5])o(c*d,3.23,h+.87,b,1.22);a()}}r.b(-14.25,.144,2,8.47,.012,13.8,13420728,Qo),r.b(-14.25,3.41,2,8.39,.08,13.9,6515043);for(let l of[-4.706,8.7]){r.b(-14.25,1.68,l,7.9,3.08,.06,3693657);for(let c of[.29,1.41,3.07])r.b(-14.25,c,l,7.99,.06,.095,c>2?Rc:Ds,c>2?j:0)}for(let l of[-10.39,-18.1])for(let c of[-2.24,6.19]){r.b(l,1.28,c,.082,2.28,4.78,3564646);let h=l<-14?.05:-.05;for(let u of[.36,1.32,2.39])r.b(l+h,u,c,.06,.046,4.78,Ds);for(let u=-2;u<=2;u++)r.b(l+h,1.87,c+u*.922,.054,.85,.85,1056547,dn),r.b(l+h,3.01,c+u*.94,.068,.048,.87,Rc,j)}for(let{kind:l,x:c,z:h,w:u,d:f}of ks)if(l==="booth"){for(let p of[-1,1]){r.b(c,.42,h+p*1.17,u,.51,.81,vn),r.b(c,.705,h+p*1.17,u,.16,.82,Pc),r.b(c,1.03,h+p*1.467,u,.73,.22,Pc,0,.085*p),r.b(c,1.4,h+p*1.492,u+.01,.047,.21,Us);for(let x=-3;x<=3;x++)r.b(c+x*.27,1.05,h+p*1.354,.021,.59,.023,7545887,0,.085*p)}r.c(c,.51,h,.135,.72,.135,Ds),r.b(c,.893,h,u*.85,.089,.97,Ds),r.b(c,.95,h,u*.84,.027,.95,Us),r.c(c-.38,1.034,h,.143,.16,.143,Us),r.c(c-.38,1.119,h,.117,.009,.117,so),r.c(c+.26,1.11,h-.245,.089,.29,.089,Pc),r.c(c,2.96,h,.034,.91,.034,vn),r.s(c,2.555,h,.61,.33,.61,Pc),r.c(c,2.49,h,.53,.1,.53,16770739,j),i(c,2.41,h,1.54,io,.53)}else if(l==="counter"){r.b(c,.714,h,u-.105,1.14,f-.12,2389624);for(let p of[.276,.38,1.01,1.105])r.b(c,p,h,u-.05,.038,f-.08,Ds);r.b(c,1.25,h,u,.132,f,Us);for(let p of[-1,1])r.b(c+.17,1.49,h+p*1.27,.33,.36,.34,Ds);r.b(c+.14,1.58,h,.49,.49,.57,Ii),r.b(c+.39,1.68,h,.02,.123,.45,Rc,j)}else if(l==="shelf"){r.b(c,1.33,h,u,2.36,f,vn);for(let p of[.6,1.2,1.8,2.4])r.b(c,p,h+.32,u,.067,.22,Ds);for(let p=0;p<25;p++){let x=.16+s()*.29;r.c(c-3.14+p*.258,1.23+x*.5,h+.31,.121,x,.121,[Pc,Us,4358777,In][p%4])}r.label(c,2.13,h+.332,2.8,.49,e.coffee)}for(let l of[-15.93,-12.58])o(l,3.21,2,Rc,2.62);a(),r.b(14.25,.144,-3,8.47,.012,13.75,11707022,Qo),r.b(14.25,.159,-3,8.47,.015,2.84,8661540,Et);for(let l of[-1,1]){for(let c of[1.17,1.26])r.b(14.25,.171,-3+l*c,8.46,.012,.047,In);for(let c=0;c<12;c++)r.b(10.43+c*.69,.173,-3+l*.91,.174,.014,.174,In,0,0,Cn/4)}for(let l of[10.391,18.106])for(let c of[-7.32,1.32]){r.b(l,1.782,c,.082,3.28,4.86,so);let h=l<14?.055:-.055;for(let u of[.32,1.19,3.21])r.b(l+h,u,c,.08,.065,4.86,In);for(let u=-2;u<=2;u++)r.b(l+h,2.17,c+u*.92,.053,1.69,.8,7816753),u%2&&r.b(l+h*2.33,2.19,c+u*.92,.11,.59,.15,io,j)}for(let{kind:l,x:c,z:h,w:u,d:f}of ks)if(l==="column"){r.b(c,1.75,h,.63,3.28,.63,7760474,J);for(let p of[.36,3.16])r.b(c,p,h,u,.41,f,so);for(let p of[.58,.69,2.95,2.83])r.b(c,p,h,.739,.052,.739,In);for(let p of[-1,1])r.b(c+p*.316,1.762,h,.035,1.85,.056,io,j)}else if(l==="desk"){r.b(c,.705,h,u-.15,1.16,f-.096,so);for(let p=-2;p<=2;p++)r.b(c+p*.88,.748,h,.747,.72,f-.069,8671287);for(let p of[.255,1.16])r.b(c,p,h,u-.13,.052,f-.028,In);r.b(c,1.308,h,u,.152,f,11574136,J),r.s(c-.826,1.43,h-.329,.212,.16,.212,In),r.b(c+.79,1.63,h,.724,.46,.1,Ii,0,-.15),r.b(c+.79,1.45,h,.12,.2,.14,Ii);for(let p=0;p<5;p++)r.b(c+s()-.62,1.397+p*.007,h+.153,.34,.007,.25,Us,0,s()*.47)}else if(l==="mail"){r.b(c,1.54,h,u,2.77,f,so),r.label(c,2.6,h-.288,3.23,.48,e.reception,Cn);for(let p=-6;p<=6;p++)for(let x=0;x<4;x++)r.b(c+p*.39,1.139+x*.31,h-.28,.354,.27,.039,2170652),s()>.47&&r.b(c+p*.39,1.09+x*.31,h-.301,.22,.105,.05,Us,0,0,s()*.2),r.b(c+p*.39,1.265+x*.31,h-.305,.103,.042,.023,In)}else if(l==="sofa"){r.b(c,.46,h,u,.55,f,2242608),r.b(c,.948,h-.39,u,.74,.32,3165252);for(let p of[-1,1])r.b(c+p*1.63,.76,h,.27,.51,f,3426617);for(let p=-1;p<=1;p++)r.b(c+p,.72,h+.16,.97,.19,.76,4415829);r.c(c,2.397,-9.706,1.225,.13,1.225,In,0,Cn/2),r.c(c,2.397,-9.63,1.064,.033,1.064,Us,0,Cn/2);for(let p=0;p<12;p++)r.b(c+.46*Math.sin(p*Cn/6),2.397+.46*Math.cos(p*Cn/6),-9.603,.036,.09,.02,Ii,0,0,-p*Cn/6);r.line([c,2.397,-9.59],[c-.29,2.68,-9.59],.04,Ii),r.line([c,2.397,-9.59],[c+.18,2.46,-9.59],.05,Ii)}else l==="table"&&(r.b(c,.443,h,u-.42,.57,f-.43,so),r.b(c,.739,h,u,.132,f,8741195),r.b(c,.826,h,.44,.064,.31,Us,0,.3));for(let l of[-6.65,-2.96,.73]){r.c(14.24,3.227,l,.075,.39,.075,In);for(let[c,h]of[[3.04,1.54],[2.9,1.19],[2.76,.84]])r.c(14.24,c,l,h,.129,h,16768938,j),r.c(14.24,c-.063,l,h+.04,.039,h+.04,In);i(14.24,2.653,l,3.19,io,.64)}a(),r.b(22.99,3.645,-17,9.13,.52,14,6449003,J),r.b(22.99,4.32,-10.126,9.13,.87,.26,6907753,J),r.b(22.99,4.759,-10.126,9.23,.078,.29,In),r.b(18.58,1.27,-23.94,17.67,.52,.13,2576746),r.label(21.33,2.37,-23.843,2.13,1.15,e.p1);for(let l of[12.26,15.75,19.49,23.17,26.71])r.b(l,.15,-21.22,.072,.018,5.51,12691295),l<23&&r.b(l,.151,-12.36,.072,.017,4.52,12691295);for(let l of[12.5,17.7,24.55]){r.b(l,3.234,-17,.63,.34,13.89,7632505,J);for(let c of[-21.25,-16.88,-12.65])o(l,2.93,c,p0,2.7)}for(let l of[-20.31,-19.82,-14.54])r.b(18.86,3.011,l,16.52,.127,.14,7946548);for(let{kind:l,x:c,z:h,w:u,d:f,h:p}of ks)if(l==="pillar"){r.b(c,1.82,h,u,3.62,f,8618108,J),r.b(c,.91,h,u+.044,1.53,f+.044,3158582);for(let x=0;x<4;x++)r.b(c,.42+x*.321,h,u+.058,.128,f+.058,13867828);r.b(c,1.776,h,u+.011,.158,f+.011,3306134);for(let x of[-1,1])r.label(c,2.27,h+x*.482,.718,.42,e.p1,x>0?0:Cn)}else if(l==="island"){r.b(c,.355,h,u,.44,f,7698297,J);for(let x of[-1,1]){r.b(c,1.55,h+x*1.43,2.54,1.95,2.11,3757650);for(let b of[-1,1]){for(let g=-4;g<=4;g++)r.b(c+b*1.29,1.49,h+x*1.43+g*.189,.213,1.36,.052,5862250);r.c(c+b*.72,2.81,h+x*1.43,.19,.58,.19,Ii);for(let g=0;g<4;g++)r.c(c+b*.72,2.62+g*.121,h+x*1.43,.332,.054,.332,7440262);r.c(c+b*1.67,1.76,h+x*3.29,.12,3.26,.12,Ds),r.c(c+b*1.67,3.412,h+x*3.29,.117,.153,.117,16734234,j)}for(let b of[.63,1.19,2.78])r.b(c+1.65*x,b,h,.058,.056,f-.23,vn),r.b(c,b,h+3.3*x,u-.11,.056,.058,vn);for(let b=0;b<29;b++)r.b(c+1.65*x,1.68,h-3.212+b*.23,.034,2.22,.034,vn);for(let b=0;b<15;b++)r.b(c-1.61+b*.23,1.68,h+3.3*x,.036,2.22,.036,vn);r.label(c,1.751,h+3.35*x,1.43,.764,e.live,x>0?0:Cn),r.label(c+x*1.716,1.637,h,1.58,.43,e.danger,x*Cn/2),i(c,3.164,h+x*1.38,3.82,4635391,.54)}}else if(l==="crate"){r.b(c,p/2+.134,h,u,p,f,7163959,J);for(let x of[-1,1])r.b(c,.923,h+x*(f/2-.096),u+.031,p,.119,11239767),r.b(c+x*(u/2-.096),.923,h,.137,p,f+.03,10449228),r.b(c,.921+.669*x,h,u+.041,.113,f+.067,9660747),r.line([c+x*(u/2+.03),.25,h-f/2+.1],[c+x*(u/2+.03),1.563,h+f/2-.1],.113,9597526,0,!0),r.label(c,1.027,h+x*(f/2+.022),u*.47,.32,e.electric,x>0?0:Cn)}a();for(let l of[-1,1]){r.frame(l*27.5,0,0,-l*Cn/2,()=>{let c=l<0?[[-30.5,-17.6],[-14.4,30.5]]:[[-30.5,Jt.top-Jt.half],[Jt.top+Jt.half,30.5]];r.b(0,8.856,-.43,61,11.7,.86,5589061,Te);for(let[h,u]of c)r.b((h+u)/2,1.456,-.43,u-h,3.1,.86,5589061,Te),r.b((h+u)/2,.59,.048,u-h,.151,.222,vn);for(let h of[3.83,4.14,10.31,14.61])r.b(0,h,.048,59,.151,.222,vn);for(let h=-5;h<=5;h++){let u=h*4.03;if(h===-4&&l===1)Hm(n,t,e,i);else if(h%2===0&&!(l===-1&&h===-4)){r.b(u,1.719,.04,3.53,3.23,.103,Ii),r.b(u,1.698,.105,3.2,2.97,.04,4277575);for(let f=0;f<15;f++)r.b(u,.29+f*.193,.136,3.21,.042,.032,6711653);r.b(u,3.43,.27,3.83,.119,.73,vn)}else if(h%2!==0){for(let f of[-1,1])r.c(u+f*.91,7.26,.116,.108,14.5,.108,vn);r.b(u,1.61,.127,1.39,1.657,.21,4412753),r.label(u,1.72,.24,.857,.441,e.live)}for(let f of[5.46,8.47,11.97]){r.b(u,f,.045,2.49,1.687,.203,Ii),r.b(u,f,.155,2.35,1.48,.062,s()<.095?10848355:1713713,dn);for(let p of[-.58,.009,.58])r.b(u+p,f,.199,.077,1.52,.072,vn);r.b(u,f,.201,2.39,.073,.077,vn),r.b(u,f-.841,.156,2.59,.104,.41,7432544,J)}}for(let h of[-14,-7,1,9,15])r.b(h,3.846,.691,.217,.15,1.49,Ii),r.b(h,3.756,1.369,.737,.23,.479,vn),r.b(h,3.616,1.369,.635,.087,.387,l*h>0?io:p0,j),i(26.129*l,3.49,l*h,3.81,l*h>0?16753998:p0,.69)});for(let c of l===1?[-6,6,14]:[-14,-5,7,13])for(let h of[0,.23])for(let u=0;u<9;u++){let f=p=>[l*(18.43+p*1.02),6.73+h-Math.sin(p*Cn/9)*1.36,c+p*.246+h];r.line(f(u),f(u+1),.036,Ii,0,!0)}for(let c=0;c<68;c++){let h=l*(18.8+s()*8.32),u=s()*35-17.42;r.b(h<xt.wall&&h>xt.lip-.3&&Math.abs(u-xt.z)<xt.half+.22?h-4.26:h,.159,u,.124+s()*.19,.016,.119+s()*.19,s()<.28?11707791:3881269,J,0,s()*Cn)}for(let c of[-1,1]){if(l===1&&c===-1)continue;let h=l===1?18:c*19;r.label(l*22.81,2.52,h-c*.024,4.3,.79,e[l===1?"yard":"alley"],c===1?Cn:0)}a()}}var ei=Math.PI,Ne=1448219,Ce=4276549,qi=9537657;var Zm=15244081,Pf=16774082;function Km(n=!1){let t=n?1024:2048,e=Tn(t,t),i=cn(753);n&&e.scale(.5,.5);let s={};function r(o,l,c,h,u,f,p,x,b=!0,g=!1){if(s[o]=[(l+2)/2048,1-(c+u-2)/2048,(h-4)/2048,(u-4)/2048],e.save(),e.translate(l,c),e.fillStyle=x,e.fillRect(0,0,h,u),e.beginPath(),e.rect(0,0,h,u),e.clip(),e.strokeStyle=p,e.shadowColor=p,e.shadowBlur=b?n?8:16:0,e.lineWidth=4,e.strokeRect(10,10,h-20,u-20),e.textAlign="center",e.textBaseline="middle",e.fillStyle=p,g)for(let d=0;d<f.length;d++){e.font="bold 177px sans-serif",e.fillStyle=d===2?"#ffa359":p,e.shadowColor="#ff2800",e.shadowBlur=n?16:32;for(let m=0;m<3;m++)e.fillText(f[d],h/2,(d+.53)*u/f.length,h*.76)}else e.font=(o==="diner"?"italic ":"")+"bold "+Math.round(u*.71)+"px sans-serif",e.fillText(f,h/2,u*.542,h*.92),b&&e.fillText(f,h/2,u*.542,h*.92);e.shadowBlur=0,e.fillStyle="rgba(10,5,10,.36)";for(let d=0;d<h*u/220;d++)e.fillRect(i()*h,i()*u,i()*6,1+i()*4);e.restore()}r("hotel",0,0,208,1024,"HOTEL","#ffecd2","#8c251d",!0,!0),r("diner",220,0,925,220,"NIGHT OWL","#bafff4","#10454b"),r("laurel",220,230,1220,166,"L A U R E L    H O T E L","#ffe2a6","#6f3020"),r("pharm",220,410,1e3,164,"PHARMACY","#bbcbc3","#233231",!1),r("shop",220,580,1030,190,"EAST END AUTO","#d6a077","#382a24",!1),r("danger",220,780,752,165,"KEEP  OUT","#e7d7bd","#7d3225",!1),r("st",0,1040,718,182,"MERCER  ST","#bcdaca","#0f4844",!1),r("electric",0,1240,940,208,"\u26A1  M I L L H A V E N","#b5c4c3","#2c434b",!1),r("plate",0,1460,410,170,"NJ \u2022 973","#332d1b","#c5b781",!1),r("garage",0,1640,1050,190,"P A R K I N G   \u2192","#9cd7ee","#202e43"),r("warning",1080,1060,756,285,"QUARANTINE","#181b19","#e2af53",!1),r("cafe",1080,1370,686,184,"D I N E R","#ffb99b","#7b231c"),r("theater",1080,1570,840,224,"R I A L T O","#f2bd7f","#663026"),r("stop",1510,0,456,456,"STOP","#ebddd1","#99251f",!1),r("yard",1290,465,730,136,"UTILITY   YARD","#e7c486","#283232",!1),r("alley",1290,620,730,136,"SERVICE   ALLEY","#bbd2d9","#192a31",!1),r("coffee",1290,776,730,160,"C O F F E E   \u2022   24 HR","#ffd198","#6e2625"),r("reception",0,1850,890,175,"R E C E P T I O N","#f6cb85","#472a1f",!1),r("exit",905,1850,465,175,"EXIT","#e6ffec","#13645b"),r("p1",1380,1850,310,175,"P1","#e6ecf0","#144664",!1),r("live",1705,1850,327,175,"\u26A1  04","#222123","#dca745",!1),r("power",428,1462,635,161,"\u26A1  ELECTRIC","#fff3cc","#0f3c44",!1),r("dispatch",225,952,673,78,"D I S P A T C H","#ffce71","#352915"),r("stockroom",915,952,735,78,"S T O C K R O O M","#94fbe2","#183c38"),r("unit",748,1040,284,170,"04","#fbca51","#183035",!1),r("prescriptions",1161,0,318,100,"Rx  PICKUP","#cffff1","#10473f",!1),r("firstAid",1161,110,318,100,"FIRST AID","#eaffee","#216053",!1),r("stairs",1660,951,382,78,"STAIRS  /  02","#ffe0a5","#513116",!1),r("floorTwo",1258,245,232,201,"02","#ffcf7c","#233334",!1),r("supply",1778,1370,260,93,"SUPPLY","#dcffeb","#1e453f",!1),r("parts",1860,1060,178,76,"PARTS","#ffe898","#482611",!1),r("bay",1860,1142,178,76,"LIFT 01","#b9ebff","#153653",!1),r("oil",1860,1226,178,76,"OIL","#ecdfa5","#842b20",!1),r("service",977,788,298,119,"SERVICE","#f1d6a2","#73281a",!1);let a=new tn(e.canvas);return a.anisotropy=n?1:4,{map:a,uv:s}}async function Jm(n,t,e,i){let s=cn(72),r=[],a=(d,m,v,M,S,y=.6)=>r.push({x:d,y:m,z:v,size:M,color:S,strength:y}),o=new kt,l=()=>{n.add(o.mesh(t)),o=new kt},c=new kt,{x:h,z:u,r:f}=Be;for(let[d,m,v,M]of[[-13.5,13.5,-46.5,u-f],[-13.5,13.5,u+f,38.5],[-13.5,h-f,u-f,u+f],[h+f,13.5,u-f,u+f]])c.b((d+m)/2,-.031,(v+M)/2,m-d,.06,M-v,4540496,xm);let p=c.mesh(t);n.add(p);function x(d,m,v,M){let S=d;for(let y=1;y<=12;y++){let _=y/12,w=[d[0]+_*(m[0]-d[0]),d[1]+_*(m[1]-d[1])-v*_*(1-_)*4,d[2]+_*(m[2]-d[2])];o.line(S,w,M,1381660,0,!0),S=w}}for(let d of[-1,1]){for(let m=-19;m<15;m++)if(o.b(8.46*d,.014,m*2,3.87,.253,1.979,7827818,J),o.b(6.51*d,.036,m*2,.24,.27,1.988,9736330,J),m%4===0){o.b(6.15*d,.006,m*2,.43,.02,.79,Ne);for(let v=-4;v<=4;v++)o.b(6.15*d,.022,m*2+v*.08,.42,.016,.034,qi)}for(let m=0;m<270;m++){let v=(s()**.42*8.5+1)*d,M=s()*54-31,S=Math.hypot(v-h,M-u)<.98?v+1.98:v,y=Math.abs(S)>6.41?.164:.018;if(m%4===0)o.b(S,y,M,.12+s()*.19,.008,.23,s()>.35?11249306:7297098,J,0,s()*6);else{let _=.026+s()**4*.19;o.r(S,y,M,_*1.8,_,_*1.25,s()>.4?6710886:3682092,J,0,s()*6,s())}}for(let m of[-28,-12,10,19])if(!Os.some(v=>v.side===d&&Math.abs(m+.75-v.z)<v.size/2+1.5))for(let v=0;v<6;v++){let M=d*(8.45+s()),S=m+1.55*s(),y=.45+s()*.46;o.r(M,.13+y/2,S,.62,y,.68,2500911,0,.1,s()*4,.12),o.c(M,.19+y,S,.18,.14,.18,1776672)}}for(let[d,m]of[[1,7],[-3,-16],[3,-28]]){o.c(d,.002,m,.95,.022,.95,Ce),o.ring(d,.012,m,.86,.86,.089,Ne,0,ei/2);for(let v=-3;v<=3;v++)o.b(d+v*.086,.018,m,.03,.01,.54,Ne)}l(),await i("Raising the storefronts",55);function b(d,m,v,M,S,y,_){let w=v*3.28+4.6;if(d==="theater"){o.b(0,(w+11.18)/2,-4.08,m,w-11.18,8.16,M,Te);return}let T=d==="hotel"?9732461:7170661,E=y?3.45:0,A=S&&d==="pharm";if(A){let U=Pt+.15+2.8;o.b(0,(w+U)/2,-4.08,m,w-U,8.16,M,Te)}else _?(o.b(0,(w+4.72)/2,-4.08,m,w-4.72,8.16,M,Te),d==="shop"&&o.b(0,4.07,-.154,m,1.3,.27,M,Te)):S?Um(o,e,w,E,M):o.b(0,(w+E)/2,-4.08,m,w-E,8.16,M,Te);o.b(0,y?3.59:2,.05,m,y?.84:4.01,.21,Ce,J);for(let U of[3.97,4.25,w-.68,w-.24,w])S&&U===4.25||(o.b(0,U,.13,m+.05,.18,.53,T,J),o.b(0,U-.135,.22,m+.07,.07,.48,Ne));let I=Math.max(2,Math.round(m/2.76)),D=m/I;for(let U=0;U<I;U++){let W=(U+.5)*D-m/2;if(!A&&(!y||Math.abs(W)-D/2>=y/2-.05)){o.b(W-D/2,2,.25,.34,4.08,.58,T,J),o.b(W,1.74,.175,D-.38,2.84,.094,1053981,dn);for(let k=-1;k<=1;k++)o.b(W+k*(D-.45)/2,1.72,.239,.065,2.91,.08,qi);if(o.b(W,2.61,.245,D-.41,.1,.08,Ce),d==="garage"||d==="shop"){o.b(W,1.73,.3,D-.31,2.93,.11,4407878);for(let k=0;k<14;k++)o.b(W,.41+k*.198,.37,D-.34,.047,.044,7630967)}else if(s()>.27)for(let k=0;k<3;k++)o.b(W,.73+.61*k,.31+k*.025,D-.1,.22,.072,k===0?7819834:5849908,J,0,0,(s()-.5)*.44)}for(let k=0;k<v;k++){if(S&&k===0&&Math.abs(W)<1.3)continue;let nt=5.86+k*3.28,lt=s()<.09;o.b(W,nt,.065,1.68,2.41,.17,Ne),o.b(W,nt,.173,1.39,2.12,.065,lt?11961688:1054500,lt?j:dn);for(let mt of[-1,1])o.b(W+.79*mt,nt,.174,.12,2.27,.19,T,J),o.b(W,nt+mt*1.173,.21,1.88,.145,.42,T,J);if(o.b(W,nt+.11,.23,1.51,.079,.102,Ce),o.b(W,nt,.23,.055,2.27,.08,Ce),s()<.19&&k>0&&!S&&Math.abs(W)>3.3){o.b(W,nt-.83,.47,1.02,.59,.69,8617589);for(let mt=-2;mt<=2;mt++)o.b(W,nt-.83+mt*.084,.821,.89,.027,.015,Ce)}}U%2===0&&o.b(W,w+.68,-1.5,1.9,1.26,1.5,Ce)}let z=Vs-Sn,H=Pt+.15;o.b(0,H-.051,z/2,m,.102,z,5263705,J);for(let U of[-6.89,-3.44,0,3.44,6.89])o.b(U,H+.012,z/2,.052,.029,z,qi);if(o.b(0,H+.008,z-.057,m,.023,.096,14791793),d==="hotel"||d==="theater"){o.b(0,3.56,1.49,m-.58,.88,2.75,5841956);for(let U of[3.08,3.23,3.95,4.08])o.b(0,U,1.59,m-.44,.058,2.74,16749384,j);o.label(0,3.605,2.88,m*.62,.64,e[d==="hotel"?"laurel":"theater"]);for(let U=0;U<30;U++)o.s((U-14.5)*(m-.64)/30,3.13,2.89,.08,.08,.08,Pf,j);if(d==="hotel"){for(let U of[7.7,12.79])o.b(0,U,1.25,.3,.17,2.42,Ce);o.b(0,10.45,2.27,.48,6.58,1.47,10429718);for(let U of[-1,1])o.label(U*.247,10.45,2.27,1.38,6.39,e.hotel,U*ei/2),o.b(U*.23,10.45,3,.054,6.45,.054,16738116,j);o.b(0,10.45,3,.092,6.41,.052,16729381,j)}}else{for(let W=0;W<22;W++){let k=(W+.5-11)*m/22,nt=W%3===0?10326660:d==="diner"?2114634:3291461;o.b(k,3.534,1.413,m/22,1.115,2.674,nt),o.b(k,3.137,2.763,m/22,.316,.147,nt)}if(o.b(0,3.67,2.768,m-.41,.793,.105,2106412),S&&d==="pharm")for(let W of[-1,1])o.b(W*5.58,3.66,2.839,.53,.15,.072,7929816,j),o.b(W*5.58,3.66,2.837,.15,.53,.068,7929816,j);if(o.label(0,3.656,2.836,Math.min(m-.6,d==="diner"?5.6:7.9),.706,e[d]),d==="diner"){for(let W of[3.21,4.09])o.b(0,W,2.837,m-.28,.049,.061,5373951,j);o.b(-4.95,7.96,1.53,.28,.95,2.8,Ne);for(let W of[-1,1])o.label(-4.95+W*.15,7.96,1.53,2.75,.83,e.cafe,W*ei/2)}}o.c(m/2-.46,w/2,.32,.128,w,.128,Ne);for(let U=0;U<5;U++)o.b(m/2-.46,U*3.19+.64,.32,.187,.12,.187,Ce)}for(let d of[-1,1]){let m=d>0?["shop","garage","hotel","pharm","electric"]:["pharm","theater","diner","shop","garage"],v=[6637378,6448235,8411467,7628901,5457992];for(let M=0;M<5;M++){let S=-32+M*14+(d>0?1:6);o.frame(d*10.35,0,S,-d*ei/2,()=>b(m[M],14,[6,4,6,4,6][M],v[M],d===-1&&S===2||d===1&&S===11,Os.find(y=>y.side===d&&y.z===S)?.size??0,d===-1&&S>=16)),l()}}Dm(n,t),a(-13.62,6.19,2,3.4,16759648,.56),a(13.62,6.19,11,3.4,7929803,.44),await i("Placing vehicles",64);for(let d of[-1,1]){for(let v=-3;v<=3;v++){let M=v*9,S=d*(39+s()*12),y=12+s()*27;o.b(M,y/2,S,9,y,9,4275776,Te);for(let _=0;_<Math.floor(y/3.5);_++)for(let w=-1;w<=1;w++){let T=s()<.09;o.b(M+w*2.5,_*3.5+1.5,S-4.52*d,1.53,2.25,.12,T?13080418:Ne,T?j:dn)}o.b(M,y+.8,S,4,1.6,4,Ce),o.c(M-2,y+2,S,.13,6,.13,Ne)}let m=d<0?-31.2:22.2;o.frame(0,0,m,d<0?0:ei,()=>{let v=d>0?10.15:10.5;for(let M=-3;M<=3;M++){let S=Math.max(-v,M*3-1.5),y=Math.min(v,M*3+1.5);o.b((S+y)/2,.59,0,y-S-.02,1.18,.65,7762282,J),o.b((S+y)/2,1.15,0,y-S,.18,.76,12558425),o.c(M*3,1.69,0,.09,3.5,.09,Ne);for(let _=0;_<12;_++)for(let w of[-1,1]){let T=M*3+w*(_*.25-1.5),E=Math.max(0,-v-T*w),A=Math.min(1.5,v-T*w);E<A&&o.line([T+w*E,1.23+E*2.05/1.5,0],[T+w*A,1.23+A*2.05/1.5,0],.018,Ce,0,!0)}}o.b(0,3.28,0,2*v,.054,.054,Ce),o.label(0,1.92,.13,3.5,1.1,e.warning);for(let M of[-6,6])o.label(M,.68,.34,2.36,.5,e.danger),o.c(M,3.5,0,.2,.32,.2,16723474,j),a(M,3.5,m,1.9,16720905)})}l();for(let[d,[m,v]]of Ws.entries()){let M=Math.sign(m),S=m-M*1.02;o.c(m,3.5,v,.22,7,.22,5062711),o.c(m,.62,v,.38,1.3,.38,Ce),o.b(m,6.78,v,2.25,.14,.18,4668210);for(let y of[-.9,.05,.87])if(o.c(m+y,6.94,v,.1,.33,.1,Ne),d+2<Ws.length){let[_,w]=Ws[d+2];x([m+y,7,v],[_+y,7,w],.9+y*.22,.033)}d%2===0&&(x([m,6.5,v],[-m,6.65,v-7],1.28,.038),x([m,6.58,v],[-m,6.71,v-7],1.54,.018)),o.line([m,5.08,v],[S,5.96,v],.079,Ce),o.b(S,5.97,v,.75,.17,.48,Ce),o.b(S,5.846,v,.63,.084,.39,d===0||d===5?13627647:Pf,j),a(S,5.74,v,4.8,d===0||d===5?9293567:16757583,.74),a(S,5.79,v,1.6,16769442,.99),d%2&&(o.b(m,3.3,v,1.55,.42,.12,Ce),o.label(m,3.3,v+.063,1.48,.39,e.st),o.b(m,2.26,v,.78,.78,.13,Ne),o.label(m,2.26,v+.067,.75,.75,e.stop)),o.b(m,1.3,v,.25,.31,.25,Zm)}for(let d of[5.6,7.9,10.2])a(7.6,d,-2.56,5,16722702,.4);a(8,3.1,-3,8,16734742,.41),a(-8.7,3.32,2,7,1697528,.44),l();function g(d){o.b(0,.5,0,2.36-.25,.32,5.5,Ne),o.b(0,(1.33+.49)/2,0,2.36,1.33-.49,5.5,d),o.b(0,1.33,2.75-.73,2.36-.12,.132,1.35,d,0,.064),o.b(0,1.33+.41,.06,2.36-.15,.91,1.84,d),o.b(0,1.33+.454,1.03,2.36-.37,.773,.094,2307397,dn,-.34),o.b(0,1.33+.46,1.11,.04,.782,.058,Ne,0,-.34),o.b(0,1.33+.895,.087,2.36+.025,.136,1.95,d),o.b(0,1.33+.865,1.098,2.36-.12,.063,.224,Ne,0,.12);for(let y of[-1,1])o.b(y*1.14,1.071,.02,.068,.094,2.78,qi),o.b(y*1.191,1.798,-1.25,.041,1.45,.035,Ce),o.b(y*1.195,2.41,-1.86,.048,.039,1.629,qi),o.b(y*1.198,1.28,-1.86,.054,.094,1.627,Ce),o.b(y*.987,1.363,1.385,.079,.061,.42,Ce);o.b(0,1.33+.44,-.9,2.36-.39,.684,.07,Ne,dn,.19);for(let y of[-1,1]){o.line([y*(2.36/2-.101),1.33+.11,1.22],[y*(2.36/2-.101),1.33+.89,.876],.109,d,0,!0),o.b(y*(2.36/2-.057),1.33+.48,.035,.038,.683,1.61,1319986,dn),o.b(y*(2.36/2-.024),1.33+.48,.033,.08,.772,.082,d),o.b(y*(2.36/2+.01),1.33-.08,.19,.052,.043,.29,qi),o.b(y*(2.36/2+.053),1.33+.18,.9,.42,.06,.06,Ne),o.b(y*(2.36/2+.22),1.33+.28,.89,.18,.24,.135,Ce),o.b(y*(2.36/2-.28),1.33-.23,2.75+.05,.4,.29,.088,Ne),o.b(y*(2.36/2-.24),1.33-.24,-2.75-.037,.36,.2,.08,11217174,j),o.b(y*.26,1.33+.16,1.184,.63,.035,.045,Ne,0,0,0,.22),o.c(y*.88,1.33-.22,2.75+.102,.3,.107,.3,Pf,j,ei/2),o.ring(y*.88,1.33-.22,2.75+.166,.36,.36,.25,qi),o.b(y*.88,1.33-.47,2.75+.075,.26,.09,.056,16748822,j);for(let _ of[-1,1]){let w=_*1.8399999999999999,T=(2.36/2-.104)*y,E=.494;o.b(T,E*1.8,w,.51,.24,E*2.37,d),o.c(T,E,w,E*2,.39,E*2,1053721,0,0,0,ei/2),o.c(T+.201*y,E,w,E*1.21,.026,E*1.21,Ce,0,0,0,ei/2),o.ring(T+.22*y,E,w,E*1.22,E*1.22,.44,qi,0,0,ei/2);for(let A=0;A<6;A++)o.b(T+.24*y,E+Math.cos(A*ei/3)*E*.34,w+Math.sin(A*ei/3)*E*.34,.035,.054,.054,Ne)}}{o.b(0,1.68,-1.85,2.36,1.84,1.76,d),o.b(0,2.58,-1.85,2.36+.04,.09,1.89,qi);for(let y of[-1,1])o.label(y*(2.36/2+.012),1.87,-1.85,1.69,.385,e.electric,y*ei/2),o.b(y*.87,1.66,-2.75-.038,.049,1.59,.061,qi);o.b(0,2.398,.12,1.42,.152,.28,Ne);for(let y=-2;y<=2;y++)o.b(y*.28,2.412,.23,.24,.12,.1,13458199)}o.b(0,1.33-.237,2.75+.04,1.23,.456,.12,Ne);for(let y=-2;y<=2;y++)o.b(0,1.33-.24+y*.077,2.75+.11,1.18,.026,.032,qi);o.b(0,.47,2.75+.075,2.36+.072,.163,.23,Ce),o.b(0,.48,-2.75-.06,2.36+.045,.14,.18,Ce),o.label(0,.47,2.75+.196,.45,.174,e.plate),o.label(0,.68,-2.75-.08,.45,.174,e.plate,ei);{for(let y of[-.59,.59])o.b(y,.89,2.75+.25,.067,.86,.109,Ce);o.b(0,1.28,2.75+.249,1.24,.067,.073,Ce),o.b(0,.66,2.75+.249,1.24,.067,.073,Ce)}}for(let{x:d,z:m,w:v,kind:M}of Gs){if(M==="divider"){o.b(d,.28,m,v,.56,.66,9209726,J),o.b(d,.66,m,v,.399,.38,8552310,J);for(let S of[-1,1]){o.b(d,.687,m+S*.197,v,.26,.04,Ne);for(let y=0;y<Math.floor(v/.38);y++)o.b(d-v/2+.21+y*.38,.687,m+S*.226,.169,.287,.021,Zm,0,0,0,.49)}}else if(M==="bin"){o.b(d,.72,m,1.61,1.38,3.24,2510923),o.b(d,1.46,m,1.71,.16,3.37,Ne);for(let S=-3;S<=3;S++)o.b(d,.76,m+S*.46,1.69,1.27,.057,4088920)}else{let S=M==="truck",y=M==="wreck",_=y?4471605:d>23?6255223:d>18?6567479:d>9?5398620:d>0?5466487:6960176;if(o.frame(d,Math.abs(d)>6.4?.14:0,m,S?0:y?-.056:ei+(Math.abs(d)<6?.065:.016),()=>{S?(g(d>0?14276797:5857362),d>0&&Nm(o,e)):sa(o,_,y,e.plate)}),S&&d>0)for(let w of[-1,1])a(d+w*.89,2.43,m+.79,1.68,16754232,.67);if(S)for(let w of[-1,1])a(d+.88*w,1.11,m+3.01,3.3,16760675,.77),a(d+.88*w,1.11,m+3.03,1.4,16773044,.95)}l()}return await i("Opening the side streets",68),Ym(n,t,e,a),Rm(n,t,a),{glows:r,floor:p,syncCellar:Am(n,t,a),syncFreight:Bm(n,t,a),syncRecord:Vm(n,t,a),syncItems:zm(n,t,e)}}function $m(n,t,e,i=!1){let s=cn(451),r={value:0},a={value:1},o=[],l=[];function c(p,x,b,g,d,m,v,M){(p===2||p===4?l:o).push([x,b,g,d,m,(v>>16)/255,(v>>8&255)/255,(v&255)/255,M,p,s(),s()])}for(let{x:p,y:x,z:b,size:g,color:d,strength:m}of e)c(0,p,x,b,g,g,d,m),m>.72&&c(0,p,x,b,g*1.4,g*.097,d,m*.5);for(let{x:p,z:x,kind:b}of Gs)if(b==="wreck"){for(let g=0;g<(i?48:85);g++){let d=.38+s()*1.42;c(1,p+s()*1.63-.815,1.02,x+1.61+(s()-.5)*1.29,d,d*(1.2+s()),16736263,.88)}for(let g=0;g<(i?18:32);g++)c(2,p+s()-.5,2.02,x+1.62,2+s()*2,3.5+s()*2,2762540,.43);for(let g=0;g<(i?44:88);g++)c(3,p+s()*2-1,1,x+1.65,.024,.11,16757290,.98);c(0,p,2,x+2.49,9,9,16731402,.65),c(0,p,1.55,x+2.49,4,4,16736267,.8)}for(let p=0;p<(i?16:28);p++)c(4,s()*18-9,.39+s()*1.7,s()*55-31,6+s()*8,1+s()*3,10005181,.19);for(let p of[l,o]){let x=new ac,b=new hi(1,1);x.index=b.index,x.attributes=b.attributes;let g=new cc(new Float32Array(p.flat()),12,1);x.setAttribute("origin",new rr(g,3,0)),x.setAttribute("size",new rr(g,2,3)),x.setAttribute("tint",new rr(g,4,5)),x.setAttribute("param",new rr(g,3,9)),x.instanceCount=p.length;let d=new ye({transparent:!0,depthWrite:!1,blending:p===o?Wr:Ts,uniforms:{t:r,noiseMap:{value:t}},vertexShader:`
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
      }`}),m=new hn(x,d);m.frustumCulled=!1,m.renderOrder=p===o?4:3,n.add(m)}let h=[];for(let p=0;p<(i?1100:2600);p++){let x=s()*32-16,b=s()*17,g=s()*32-16;h.push(x,b,g,x,b,g)}let u=new He;u.setAttribute("position",new ie(h,3));let f=new Vr(u,new ye({transparent:!0,depthWrite:!1,uniforms:{t:r,amount:a},vertexShader:`uniform float t,amount;
    varying float a;
    void main(){
      vec3 p=position;
      p.y=mod(p.y-t*12.,17.)+max(0.,cameraPosition.y-8.);
      p.xz=mod(p.xz-cameraPosition.xz+vec2(16.+t*1.48,16.),32.)-16.+cameraPosition.xz;
      float f=mod(float(gl_VertexID),2.);
      p+=vec3(-.041,.344,0.)*f;
      a=amount*(.14-.12*f)*smoothstep(.1,3.,distance(p,cameraPosition));
      bool shelter = p.x< -27.45 || p.x>27.48 || (abs(p.x)>9.96 && abs(p.x)<18.5) || (p.x>=18.5 && p.z<=-10. && p.z>=-24.);
      bool canopy = abs(p.x)>7.5 && abs(p.x)<10.35;
      if((p.x< -10. && p.x> -18.5 && p.z< -5. && p.z> -19. && p.y<11.5)||(shelter && p.y<7.1)||(canopy && p.y<4.21))a=0.;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}"}));return f.frustumCulled=!1,f.renderOrder=7,n.add(f),{clock:r,rain:f,rainOn:a}}var m0=class{constructor(t,e,i){K(this,"renderer");K(this,"world",new Br);K(this,"camera",new ln(63,1,.045,150));K(this,"mirrorCam",new ln);K(this,"target",new wi(512,288,{depthBuffer:!0}));K(this,"material");K(this,"street");K(this,"fx");K(this,"quality",1);K(this,"w",1);K(this,"h",1);K(this,"compact");this.compact=i,this.quality=i?0:1,this.renderer=new Vh({canvas:t,context:e,antialias:!i,alpha:!1}),this.renderer.autoClear=!1,this.renderer.debug.onShaderError=()=>{Fi.fail("Graphics setup failed","The browser couldn\u2019t draw the scene. Retry with low graphics or open the private link in Safari.")},this.resize()}async prepare(){await $i("Painting street signs",26);let t=Km(this.compact);await $i("Creating road textures",37);let e=bm(this.compact?256:512);this.material=ym(t.map,e,this.target.texture),this.world.add(_m(e)),await $i("Building Mercer Street",47),this.street=await Jm(this.world,this.material,t.uv,$i),await $i("Adding weather",71),this.fx=$m(this.world,e,this.street.glows,this.compact),this.resize()}resize(){let t=this.w=Math.max(1,window.innerWidth),e=this.h=Math.max(1,window.innerHeight),i=Math.min((this.compact?[.86,1,1.35]:[.65,1,1.5])[this.quality],devicePixelRatio,this.compact?[860,1120,1360][this.quality]/Math.max(t,e):[480,900,1260][this.quality]/e,2300/t);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.round(t*i),Math.round(e*i),!1),this.quality>0&&this.target.setSize(Math.max(1,Math.round(t*i*.46)),Math.max(1,Math.round(e*i*.46)))}view(t,e,i,s,r,a,o){let l=this.camera;l.position.set(t,e,i),l.rotation.set(r,-s,a,"YXZ"),l.fov!==o&&(l.fov=o,l.updateProjectionMatrix())}draw(t,e){let{renderer:i,camera:s,mirrorCam:r,material:a}=this;this.fx.clock.value=a.uniforms.t.value=t;let o=s.position.y<-.36;this.fx.rain.visible=e&&!o,a.uniforms.wet.value=+e,a.uniforms.reflectOn.value=+(this.quality>0&&!o),this.quality>0&&!o&&(r.copy(s),r.position.y=-s.position.y,r.rotation.x=-s.rotation.x,r.rotation.z=-s.rotation.z,this.street.floor.visible=!1,a.uniforms.mirror.value=null,this.fx.rain.visible=!1,i.setRenderTarget(this.target),i.clear(),i.render(this.world,r),this.street.floor.visible=!0,this.fx.rain.visible=e,a.uniforms.mirror.value=this.target.texture,i.setRenderTarget(null)),i.clear(),i.render(this.world,s)}};var g0=class{constructor(){K(this,"ctx");K(this,"master");K(this,"bed");K(this,"drops");K(this,"buffer");K(this,"plantVoices",[]);K(this,"plantTick",-1);K(this,"muted",!1);K(this,"volume",.65)}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.state!=="closed"&&this.ctx.resume().catch(()=>{});return}try{let t=this.ctx=new AudioContext,e=t.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=5,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(e).connect(t.destination),this.bed=t.createGain(),this.bed.gain.value=0,this.bed.connect(this.master);let i=this.buffer=t.createBuffer(1,t.sampleRate*3,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;for(let r of[49,49.26,73.42,98.12,146.83]){let a=t.createOscillator(),o=t.createGain();a.frequency.value=r,o.gain.value=r>90?.013:.036,a.connect(o).connect(this.bed),a.start()}for(let r of[310,2800]){let a=t.createBufferSource(),o=t.createBiquadFilter(),l=t.createGain();a.buffer=i,a.loop=!0,o.type="bandpass",o.frequency.value=r,o.Q.value=.43,l.gain.value=r>1e3?.048:.11,r>1e3&&(this.drops=l),a.connect(o).connect(l).connect(this.bed),a.start()}}catch{this.ctx=void 0}}levels(t,e,i=!1){if(!this.ctx||!this.master||!this.bed||!this.drops)return;let s=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,s,.03),this.bed.gain.setTargetAtTime(t?1:0,s,.13),this.drops.gain.setTargetAtTime(e?i?.011:.048:0,s,.17)}machinery(t){let e=this.ctx,i=this.bed,s=t.p,r=t.time;if(!e||!i||!this.buffer)return;if(!C0(s)){if(this.plantTick>=0){for(let c of this.plantVoices)c.gain.gain.setTargetAtTime(0,e.currentTime,.16);this.plantTick=-1}return}if(this.plantTick<=r&&r-this.plantTick<.044)return;if(this.plantTick=r,!this.plantVoices.length)for(let c of[89,179,234,3150,945]){let h=e.createGain(),u=e.createStereoPanner();if(h.gain.value=0,h.connect(u).connect(i),c<200){let f=e.createOscillator();f.type=c<100?"triangle":"sine",f.frequency.value=c,f.connect(h),f.start()}else{let f=e.createBufferSource(),p=e.createBiquadFilter();f.buffer=this.buffer,f.loop=!0,p.type="bandpass",p.frequency.value=c,p.Q.value=.74,f.connect(p).connect(h),f.start(0,c%2)}this.plantVoices.push({gain:h,pan:u})}let a=(c,h,u,f)=>{let p=h-s.x,x=u-s.z,b=Math.hypot(p,x),g=this.plantVoices[c];g.pan.pan.setTargetAtTime(.86*(p*Math.cos(s.yaw)+x*Math.sin(s.yaw))/(b+.18),e.currentTime,.08),g.gain.gain.setTargetAtTime(f/(1+.115*b*b),e.currentTime,.075)},o=Math.sin(r*9.62);a(0,-16.98,4.1,.122+.021*o),a(1,-16.98,4.1,.041-.013*o),a(2,-20.78,.64,.43+.069*o);let l=r%7.6;a(3,-22.1,3.31,.026+(l<1.16?.27*Math.sin(l*2.7)*Math.exp(-l*1.8):0)),a(4,Math.max(-13.8,Math.min(-6,s.x)),2.25,.172+.033*Math.sin(r*3.7))}note(t,e,i,s,r="sine",a=0,o=0){let l=this.ctx;if(!l||!this.master||this.muted)return;let c=l.currentTime+a,h=l.createGain(),u=l.createStereoPanner();if(u.pan.value=Math.max(-1,Math.min(1,o)),h.connect(u).connect(this.master),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(s,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+i),r==="noise"){let f=l.createBufferSource(),p=l.createBiquadFilter();f.buffer=this.buffer,p.type="bandpass",p.frequency.setValueAtTime(t,c),p.frequency.exponentialRampToValueAtTime(e,c+i),f.connect(p).connect(h),f.start(c,Math.random()),f.stop(c+i+.01)}else{let f=l.createOscillator();f.type=r,f.frequency.setValueAtTime(t,c),f.frequency.exponentialRampToValueAtTime(e,c+i),f.connect(h),f.start(c),f.stop(c+i+.01)}}click(){this.note(810,490,.068,.064,"triangle")}play(t,e){let i=e.p,s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r),o=(s*Math.cos(i.yaw)+r*Math.sin(i.yaw))/(a+.01);switch(t.kind){case"swing":this.note(350,1840,.2,.21,"noise",.018,-.19),this.note(620,145,.17,.24,"noise",.064,.15);break;case"strike":case"finish":this.note(158,37,.21,.57,"sine",0,o),this.note(1500,185,.145,.59,"noise",0,o),this.note(454,122,.122,.25,"triangle",.014,o),t.kind==="finish"&&this.note(240,44,.37,.17,"triangle",.024,o);break;case"rung":this.note(317,173,.119,.14,"triangle"),this.note(1385,511,.081,.115,"noise");break;case"key":for(let l=0;l<3;l++)this.note(520*2**(l/3),530*2**(l/3),.26,.136,"sine",l*.075);break;case"motor":this.note(110,46,.59,.28,"triangle"),this.note(840,145,.55,.21,"noise"),this.note(46,72,2.12,.29,"triangle",.53),this.note(190,92,2.18,.12,"noise",.52),this.note(95,43,.31,.24,"sine",2.61);break;case"unlock":this.note(147,61,.3,.32,"triangle"),this.note(360,2110,.5,.235,"noise"),this.note(650,1200,.23,.145,"sine",.32);break;case"climb":this.note(840,212,.21,.18,"noise",0,-.24),this.note(590,78,.21,.24,"noise",.087,.31);break;case"scramble":this.note(119,71,.47,.13,"sawtooth",0,o),this.note(360,114,.38,.2,"noise",.06,o);break;case"land":this.note(137,42,.19,.21),this.note(993,198,.15,.23,"noise"),(e.standing()?.host.kind==="car"||e.standing()?.host.kind==="truck")&&this.note(214,129,.31,.09,"triangle");break;case"shot":this.note(182,37,.25,.4),this.note(2160,140,.21,.54,"noise"),this.note(1180,112,.144,.13,"triangle"),this.note(610,62,.46,.12,"noise",.077,-.42);break;case"hit":case"kill":this.note(520,66,.18,.45,"noise",.02,o),this.note(1720,1040,.1,.075,"triangle",.021),t.kind==="kill"&&this.note(360,56,.41,.19,"triangle",.02);break;case"hurt":this.note(220,35,.54,.41,"triangle"),this.note(1320,120,.42,.49,"noise",0,o);break;case"growl":{let l=.29/(1+a*.055);this.note(253,56,.85,l*2.6,"noise",0,o),this.note(91+Math.random()*46,44,.74,l*.41,"sawtooth",.02,o),this.note(288,59,.61,l*.67,"triangle",.07,o);break}case"step":this.note(150,44,.16,.14),this.note(1270,108,.22,.23,"noise");break;case"wave":this.note(147,130,1.05,.107,"sawtooth"),this.note(138,122,1.06,.13,"triangle",.018);break;case"reload":this.note(1980,170,.27,.25,"noise"),this.note(134,834,1.3,.091,"triangle");break;case"ready":this.note(2080,620,.14,.29,"noise"),this.note(960,975,.21,.084);break;case"clear":for(let[l,c]of[196,293.66,392,466.16].entries())this.note(c,c,1.1,.13,"triangle",l*.13);break}}};var di=n=>document.getElementById(n),x0=class{constructor(t,e){K(this,"keys",new Set);K(this,"clicks",new Set);K(this,"touch",Ra);K(this,"stickX",0);K(this,"stickY",0);K(this,"jump",!1);K(this,"reload",!1);K(this,"single",!1);K(this,"melee",!1);K(this,"duck",!1);K(this,"aim",!1);K(this,"locked",!1);K(this,"firstMotion",!1);K(this,"hooks");K(this,"canvas");this.canvas=t,this.hooks=e,document.body.classList.toggle("touch",this.touch);let{active:i,pause:s,summon:r}=e;document.addEventListener("contextmenu",m=>{i()&&m.preventDefault()}),window.addEventListener("blur",()=>{i()&&s()}),document.addEventListener("visibilitychange",()=>{document.hidden&&i()&&s()}),document.addEventListener("pointerlockchange",()=>{let m=this.locked;this.locked=document.pointerLockElement===t,this.firstMotion=this.locked,this.locked&&!i()&&document.exitPointerLock(),m&&!this.locked&&i()&&s()}),window.addEventListener("keydown",m=>{!i()||m.ctrlKey||m.altKey||m.metaKey||(["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(m.code)&&m.preventDefault(),this.keys.add(m.code),!m.repeat&&((m.code==="Escape"||m.code==="KeyP")&&s(),m.code==="KeyF"&&r(),m.code==="Space"&&(this.jump=!0),m.code==="KeyR"&&(this.reload=!0),m.code==="KeyX"&&(this.single=!0),(m.code==="KeyV"||m.code==="KeyE")&&(this.melee=!0)))}),window.addEventListener("keyup",m=>this.keys.delete(m.code)),document.addEventListener("mousemove",m=>{!i()||!this.locked||!m.movementX&&!m.movementY||this.firstMotion&&(this.firstMotion=!1,Math.hypot(m.movementX,m.movementY)>48)||this.look(m.movementX,m.movementY)});let a=new Map;function o(m,v){a.set(m.pointerId,{x:m.clientX,y:m.clientY,start:performance.now(),moved:0}),v.setPointerCapture(m.pointerId)}let l=m=>{if(!i()||this.locked)return;let v=a.get(m.pointerId);if(!v)return;let M=m.clientX-v.x,S=m.clientY-v.y;v.moved+=Math.hypot(M,S),v.x=m.clientX,v.y=m.clientY,this.look(M,S,m.pointerType!=="mouse")};t.addEventListener("pointerdown",m=>{i()&&(m.preventDefault(),m.pointerType==="mouse"&&(m.button===2&&this.clicks.add(2),m.button===1&&(this.melee=!0,this.clicks.add(1)),m.button===0&&this.locked&&(this.clicks.add(0),this.single=!0)),this.locked||o(m,t))}),t.addEventListener("pointermove",l),t.addEventListener("pointerup",m=>{let v=a.get(m.pointerId);i()&&!this.locked&&m.button===0&&v&&v.moved<6&&performance.now()-v.start<500&&(this.single=!0)}),document.addEventListener("mousedown",m=>{this.locked&&i()&&(this.clicks.add(m.button),m.button===0&&(this.single=!0),m.button===1&&(this.melee=!0))}),document.addEventListener("mouseup",m=>this.clicks.delete(m.button));let c=di("stick"),h=c.querySelector("i"),u=-1,f=-1,p=-1,x=m=>{if(m.pointerId!==u||!i())return;let v=c.getBoundingClientRect(),M=v.width*.38,S=(m.clientX-v.x-v.width*.5)/M,y=(m.clientY-v.y-v.height*.5)/M,_=Math.max(1,Math.hypot(S,y));this.stickX=S/_,this.stickY=y/_,h.style.transform="translate("+this.stickX*M+"px,"+this.stickY*M+"px)"};c.onpointerdown=m=>{i()&&(u=m.pointerId,o(m,c),x(m))},c.onpointermove=x;let b=di("fire");b.onpointerdown=m=>{i()&&(f=m.pointerId,o(m,b),this.clicks.add(5),this.single=!0)},b.onpointermove=l;let g=di("meleeBtn");g.onpointerdown=m=>{i()&&(p=m.pointerId,o(m,g),this.melee=!0,this.clicks.add(6))},g.onpointermove=l;let d=m=>{m.pointerId===p&&(this.clicks.delete(6),p=-1),a.delete(m.pointerId),m.pointerType==="mouse"&&this.clicks.delete(m.button),m.pointerId===u&&(this.stickX=this.stickY=0,h.style.transform="",u=-1),m.pointerId===f&&(this.clicks.delete(5),f=-1)};g.addEventListener("lostpointercapture",d),window.addEventListener("pointercancel",d),window.addEventListener("pointerup",d),di("jumpBtn").onpointerdown=()=>{this.jump=!0,this.duck=!1,di("duckBtn").classList.remove("active")},di("reloadBtn").onpointerdown=()=>this.reload=!0,di("aimBtn").onpointerdown=()=>di("aimBtn").classList.toggle("active",this.aim=!this.aim),di("duckBtn").onpointerdown=()=>di("duckBtn").classList.toggle("active",this.duck=!this.duck)}look(t,e,i=!1){let s=this.hooks.game().p,r=(i?2.7/Math.max(innerHeight,390):.0023)*this.hooks.sens()*(1-s.aim*.46);s.yaw+=t*r,s.pitch=Je(s.pitch-e*r,-1.38,1.38)}capture(){if(!(this.touch||this.locked||!this.canvas.requestPointerLock))try{this.canvas.requestPointerLock()?.catch(()=>{})}catch{}}release(){document.pointerLockElement&&document.exitPointerLock(),this.keys.clear(),this.clicks.clear(),this.stickX=this.stickY=0,this.melee=this.jump=this.reload=this.single=this.aim=this.duck=!1,di("duckBtn").classList.remove("active"),di("aimBtn").classList.remove("active"),di("stick").querySelector("i").style.transform=""}read(t){let e=s=>+this.keys.has(s),i=vd();return i.forward=e("KeyW")-e("KeyS")-this.stickY,i.side=e("KeyD")-e("KeyA")+this.stickX,i.sprint=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||Math.hypot(this.stickX,this.stickY)>.88,i.jump=this.jump,i.reload=this.reload,i.duck=this.duck||this.keys.has("KeyC"),i.aim=this.aim||this.clicks.has(2)||this.keys.has("KeyZ"),i.melee=this.melee||this.keys.has("KeyV")||this.keys.has("KeyE")||this.clicks.has(1)||this.clicks.has(6),i.fire=this.single||this.clicks.has(0)||this.clicks.has(5)||this.keys.has("KeyX"),this.melee=this.jump=this.reload=this.single=!1,this.look((e("ArrowRight")-e("ArrowLeft"))*t*990,(e("ArrowDown")-e("ArrowUp"))*t*640),i}};var b0=class{constructor(t){K(this,"geometry",new He);K(this,"lines");K(this,"points",new zn(new Float32Array(384),3).setUsage(Xu));K(this,"ttl",0);this.geometry.setAttribute("position",this.points),this.lines=new Vr(this.geometry,new Go({transparent:!0,depthWrite:!1,blending:Wr})),this.lines.visible=!1,this.lines.frustumCulled=!1,this.lines.renderOrder=9,t.add(this.lines)}fire(t,e,i){e.updateMatrixWorld();let s=new F((1-i)*.1,-.142,-.95).applyMatrix4(e.matrixWorld),r=new F(t.x,t.y,t.z);this.lines.material.color.set(t.kind==="kill"?16759907:6747391);let a=0,o=c=>this.points.setXYZ(a++,c.x,c.y,c.z),l=c=>(Math.random()-.5)*c;for(let c=0;c<2;c++){let h=s;for(let u=1;u<=13;u++){let f=s.clone().lerp(r,u/13);u!==13&&f.add(new F(l(.09),l(.09),l(.09))),o(h),o(f),h=f}}for(let c=0;c<22;c++)o(r),o(r.clone().add(new F(l(.7),l(.65),l(.65))));this.points.needsUpdate=!0,this.ttl=.099}update(t){this.ttl-=t,this.lines.visible=this.ttl>0,this.lines.material.opacity=this.ttl*10,this.ttl>.05?this.geometry.setDrawRange(0,96):this.geometry.setDrawRange(52,44)}};var At=n=>document.getElementById(n),ze=n=>document.querySelector(n),Rn=(n,t)=>{At(n).textContent!==t&&(At(n).textContent=t)},oa=n=>String(n).padStart(2,"0"),If=(n,t,e)=>{At(n).title=e,At(n).setAttribute("aria-label",e),ze("#"+n+" use").setAttribute("href","#"+t)},y0=ze("#view");async function h_(){let n=new g0,t=new kc(ze("#song"),n);await $i("Starting the 3D view",14),y0.addEventListener("webglcontextlost",V=>{V.preventDefault();let X=document.querySelector("dialog[open]");X&&X.close(),document.exitPointerLock?.(),t?.stop(),Fi.fail("Graphics interrupted","The browser stopped the 3D view. Restart with low graphics to reduce memory use.")});let e=y0.getContext("webgl2",{alpha:!1,antialias:!Cr,powerPreference:Cr?"default":"high-performance"});if(!e){Fi.fail("WebGL 2 unavailable","This view can\u2019t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.");return}vm(ze("#title"),Cr);let i=new m0(y0,e,Cr);await i.prepare(),await $i("Preparing the infected",78);let s=new Kh(i.world,i.material),r=new Jh(i.material),a=new b0(i.world),o=new wo(!0);for(let[V,X]of[[.08,11.05],[-1.83,3],[1,-2],[-4.5,-4],[2.4,-9]]){let ft=o.add(V,X);ft.yaw=Math.atan2(-.7-V,14.6-X),ft.walk=2*ft.id}let l=new wo,c="home",h=()=>c==="play",u=0,f=0,p=0,x=0,b=0,g=0,d=!0,m=ze("#dialog"),v=ze("#blockMap"),M=-1;function S(){return Wt(l.p)||![0,3,7].includes(Ki(l.p))}let y={quality:Cr?0:1,sens:100,vol:65,music:62,rain:!0,bob:!0,meter:!1,muted:!1},_={...y},w=Ra?"DeadCurrent:touch:1":"DeadCurrent:settings:1";try{Object.assign(_,JSON.parse(localStorage.getItem(w)||"{}"))}catch{}K0&&(_.quality=0,_.rain=!1);let T=new x0(y0,{active:h,game:()=>l,pause:()=>z(),summon:()=>H(),sens:()=>_.sens/100});function E(){_.quality=Number.isFinite(_.quality)?Je(Math.round(_.quality),0,2):y.quality,i.quality!==_.quality&&(i.quality=_.quality,i.resize()),n.muted=_.muted,n.volume=_.vol/100,t.mix(_.music/100),n.levels(h(),_.rain,S());let V=_.vol===0||_.muted;If("mute",V?"muted":"speaker",V?"Enable sound":"Mute sound");for(let X of["quality","sens","vol","music"])ze("#"+X).value=String(_[X]);for(let X of["rain","bob","meter"])ze("#"+X).checked=_[X];At("fps").hidden=!_.meter;try{localStorage.setItem(w,JSON.stringify(_))}catch{}d=!0}for(let V of["quality","sens","vol","music"]){let X=ze("#"+V);X.oninput=()=>{_[V]=Number(X.value),V==="vol"&&(_.muted=!1),E()},V==="vol"&&(X.onchange=()=>{n.start(),E(),n.click()})}for(let V of["rain","bob","meter"]){let X=ze("#"+V);X.onchange=()=>{_[V]=X.checked,E()}}At("defaults").onclick=()=>{Object.assign(_,y),E()},At("mute").onclick=()=>{n.start(),_.vol?_.muted=!_.muted:(_.vol=65,_.muted=!1),E(),n.click()},At("fullscreen").hidden=!document.fullscreenEnabled,At("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{At("fullscreen").hidden=!0}},document.addEventListener("fullscreenchange",()=>{let V=!!document.fullscreenElement;If("fullscreen",V?"shrink":"expand",V?"Exit full screen":"Full screen")});for(let V of document.querySelectorAll("[data-panel]"))V.onclick=()=>{At("options").hidden=V.dataset.panel!=="options",At("controls").hidden=V.dataset.panel!=="controls",m.showModal(),m.scrollTop=0};m.onclick=V=>{if(V.target===m){let X=m.getBoundingClientRect();(V.clientX<X.left||V.clientX>X.right||V.clientY<X.top||V.clientY>X.bottom)&&m.close()}},At("closeDialog").onclick=()=>m.close(),document.addEventListener("click",V=>{V.target.closest("button")&&!h()&&(n.start(),n.levels(!1,_.rain),n.click())});function A(){let V=c==="home",X=h();if(At("home").hidden=!V,At("intermission").hidden=V||X,At("overlay").hidden=X,At("hud").hidden=!X,At("pauseBtn").hidden=!X,At("mapBtn").hidden=!X,At("summon").hidden=l.mode!=="field",At("damage").style.opacity="0",X||T.release(),!X&&!V){let ft=l.mode==="field",It=l.state==="won",Lt=l.state==="lost";Rn("runName",ft?"Field Test":"The Blackout"),Rn("endTitle",It?"Survived":Lt?"Overrun":"Paused"),Rn("results",(ft?"":"Wave "+oa(l.wave)+"  /  ")+l.kills+" down  /  "+Math.floor(l.time/60)+":"+oa(Math.floor(l.time%60))),ze("#continue span").textContent=It?"Go endless":Lt?"Try again":"Resume",At("again").hidden=Lt,ze("#again span").textContent=ft?"Reset test":"Restart run"}(V||c==="end")&&t.stop(),t.setActive(X),n.levels(X,_.rain,S()),u=performance.now(),f=0,d=!0,document.activeElement?.blur()}function I(V=!1){t.stop(),l=new wo(V),a.ttl=0,D()}function D(){c="play",n.start(),A(),n.click(),T.capture()}function z(){h()&&(c="paused",A())}function H(){h()&&l.mode==="field"&&l.summon()}let U=!1;function W(){v.open&&(v.close(),U&&c==="paused"&&!document.hidden&&D())}function k(){if(m.open||v.open||!At("boot").hidden)return;U=h(),U&&z();let V=c==="home"?0:Wt(l.p)?l.p.x<10?-1:6:Ki(l.p),X=l.mode==="field"&&c==="paused",ft=X?zt=>{l.relocate(zt)&&(U=!0,a.ttl=0,W())}:void 0,It=ze("#floorPlan"),Lt=c==="home"?Ln[0]:l.p,L=c==="home"?"search":l.task;Td(It,Lt,V,ft,L,c!=="home"&&l.freight.linked,c!=="home"&&l.freight.sewerOpen),At("routeCaption").hidden=L==="search"||Wt(Lt),ze("#routeCaption b").textContent=L==="open"?"Truck 04 open":"Truck 04 \xB7 rear",It.style.cursor=X?"pointer":"default";let ue=At("destinations");ue.replaceChildren(),Ln.forEach(({name:zt,color:St},vt)=>{let re=document.createElement(X?"button":"div"),_t=document.createElement("b");_t.textContent=String(vt+1),_t.style.backgroundColor=St,re.classList.toggle("here",vt===V),re.append(_t,document.createTextNode(zt)),ft&&(re.setAttribute("aria-label","Travel to "+zt),re.onclick=()=>ft(vt)),ue.append(re)}),Rn("where",c==="home"?"Start on Mercer Street":Wc(l.p)??Ln[V].name),At("drills").hidden=!X,At("sewerTest").onclick=()=>{!X||!l.relocate(4)||(Object.assign(l.p,{x:-20.12,z:10.97,y:-4.6,yaw:0,pitch:.12}),U=!0,a.ttl=0,W())},At("cellarTest").onclick=()=>{!X||!l.relocate(3)||(Object.assign(l.p,{x:-24.55,z:-16,yaw:Math.PI/2,pitch:-.315}),U=!0,a.ttl=0,W())},At("liftTest").onclick=()=>{!X||!l.relocate(4)||(Object.assign(l.p,{x:-23.45,z:16,yaw:-Math.PI/2,pitch:.09}),U=!0,a.ttl=0,W())},At("truckTest").hidden=L!=="carrying",At("truckTest").onclick=()=>{!X||!l.truckTest()||(U=!0,a.ttl=0,W())},At("mapHelp").hidden=X,At("practice").onclick=()=>{!X||!l.practice()||(U=!0,a.ttl=0,W())},Rn("mapHelp",X?"Choose a location to travel and reset targets.":c==="home"?"Use Field Test to jump between locations.":"The orange arrow shows your position and heading."),ze("#mapReturn span").textContent=U?"Resume":"Back",v.showModal(),v.scrollTop=0}At("mapReturn").onclick=W,v.oncancel=V=>{V.preventDefault(),W()},At("mapBtn").onclick=At("mapLink").onclick=k,window.addEventListener("keydown",V=>{V.code!=="KeyM"||V.repeat||V.metaKey||V.altKey||V.ctrlKey||(V.preventDefault(),v.open?W():k())}),At("pauseBtn").onclick=z,At("start").onclick=()=>I(),At("field").onclick=()=>I(!0),At("summon").onclick=H;let nt=At("freight");function lt(){!h()||!l.useFreight()||(nt.blur(),nt.hidden=!0)}nt.onclick=lt,window.addEventListener("keydown",V=>{V.code==="KeyG"&&!V.repeat&&!V.metaKey&&!V.ctrlKey&&!V.altKey&&lt()});let mt=At("jukebox");function qt(){!h()||!B0(l.p)||(n.click(),t.toggle(),mt.blur())}mt.onclick=qt,window.addEventListener("keydown",V=>{V.code==="KeyJ"&&!V.repeat&&!V.metaKey&&!V.ctrlKey&&!V.altKey&&qt()}),At("again").onclick=()=>I(l.mode==="field"),At("continue").onclick=()=>{if(l.state==="lost")return I();l.state==="won"&&(l.endless=!0,l.nextWave()),D()},At("mainMenu").onclick=()=>{c="home",a.ttl=0,A()};let Xt=ze("#direction").getContext("2d"),me="";function ce(){let V=l,X=V.p,ft=V.mode==="field";Rn("wave",ft?"Field test":"Wave "+oa(V.wave)),Rn("left",V.remaining+" infected");let It=Wt(X)?6:Ki(X);It!==M&&(M=It,n.levels(!0,_.rain,S())),Rn("area",Wc(X)??Ln[M].name),Rn("capacity","/ "+V.capacity),At("job").hidden=V.task==="search";let Lt=V.task==="carrying"?"Key \xB7 Truck 04 rear":"Truck 04 open";ze("#job span").textContent!==Lt&&(ze("#job span").textContent=Lt),At("job").classList.toggle("done",V.task==="open");let L=V.climbTarget(),ue=V.standing(),zt=At("actionCue"),St="",vt=T.touch?"Tap":"Space";X.climb?.ride?St=X.climb.ride.up?"Going up":"Going down":X.climb?St="Climbing":L?.ride?St=(T.touch?"Ladder":vt+" / Ladder")+(L.ride.up?" up":" down"):L?St=(T.touch?"\u2191":"Space")+"  /  Climb "+L.surface.label:E0(X)?St="Auditorium locked":V.freight.hint(X)?St=V.freight.hint(X):V.notice>0?St=V.objective:V.atTruck&&V.task==="search"?St="Locked \xB7 Dispatch key required":V.task==="search"&&X.y>=Pt&&Ji(X)?.side===-1?St="Collect the key":ft&&ue&&!Wc(X)&&(St=ue.label),zt.hidden=!St||!!X.reload||!!X.swing,St&&ze("#actionCue span").textContent!==St&&(ze("#actionCue span").textContent=St);let re=L?.ride?L.ride.up?"Ladder up":"Ladder down":L?"Climb":"Jump";me!==re&&(me=re,If("jumpBtn",L?.ride?"ladder":L?"climb":"jump",re),At("jumpBtn").classList.toggle("available",!!L),At("jumpBtn").classList.toggle("down",L?.ride?.up===!1));let _t=E0(X)||Oc(X)||V.freight.hint(X)?"serviceKey":L?.ride||X.climb?.ride?"ladder":L||X.climb||!V.notice&&!V.atTruck&&!Ji(X)?"climb":"serviceKey",Zt=ze("#actionCue use");Zt.getAttribute("href")!=="#"+_t&&Zt.setAttribute("href","#"+_t),At("meleeBtn").classList.toggle("striking",X.swing>.15),At("meleeBtn").classList.toggle("contact",X.impact>0),Rn("hp",String(X.hp)),Rn("charge",oa(X.charge)),ze("#health div").style.width=X.hp+"%",ze("#health div").style.background=X.hp<=40?"var(--ember)":"var(--paper)",At("charge").style.color=X.charge<6?"var(--ember)":"var(--paper)",At("damage").style.opacity=String(Math.max(X.hurt*1.74,X.hp<=20?.28:0)),At("reticle").style.opacity=String(1-X.aim),At("reticle").style.transform="translate(-50%,-50%) scale("+(1+X.kick*.6+.17*X.moving)+")",At("hitmark").style.opacity=String(X.hit*9),At("hitmark").style.color=X.impact>0?"#ffbd75":X.critical?"#ff7034":"white",At("loadingCell").hidden=X.reload===0||!!X.swing||!!X.climb,ze("#loadingCell i").style.width=(1-X.reload/Fa)*100+"%",Rn("callout",V.delay>0?(V.wave===1?"Survive "+tu+" waves":"Wave "+oa(V.wave-1)+" clear")+"  \xB7  "+Math.ceil(V.delay):"");let Le="";V.time<7&&(T.touch?Le=V.time>3.65?"\u2191  Jump or climb  /  Fist  Melee":"Left stick to move  /  Drag to look":T.locked?Le=ft?"F  Spawn   /   V  Melee   /   M  Map":"WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map":Le="Drag to look  /  X  Fire  /  V  Melee  /  P  Pause");let ee=V.freight.action(X);if(nt.hidden=!ee,ee==="Unlock sewer"&&(zt.hidden=!0),ee){let C=ee.startsWith("Climb")?"#ladder":ee==="Unlock sewer"?"#lockGate":"#liftGate",G=nt.querySelector("use");G.getAttribute("href")!==C&&G.setAttribute("href",C),Rn("freightAction",ee),Rn("freightLabel",ee==="Unlock sewer"?"Pump room  \xB7  Both doors":ee==="Climb up"?"Mercer Street":ee==="Climb down"?"Sewer  \xB7  Pump room":ee==="Open hatch"?"Rialto  \xB7  Receiving":ee==="Unlock tunnel"?"B1  \u21C4  P2  \xB7  Both gates":ee==="Unlock shutter"?"Freight 01  \xB7  Manual release":ee.startsWith("Ride")?"Walk out to "+(Wt(X)?"B1":"Service Alley"):"Freight 01  \xB7  "+(Wt(X)?"B1":"Service Alley"))}let P=B0(X);if(mt.hidden=!P,P){Rn("jukeAction",t.action);let C=Math.floor(t.time),G=Math.floor(C/60)+":"+oa(C%60);Rn("jukeTitle",t.failed?"Audio unavailable":t.engaged?t.muted?"Muted":t.playing?"tronnald  \xB7  "+G:"Loading record\u2026":"Stratospheric Dogfight"),mt.classList.toggle("spinning",t.playing),At("jukeTime").style.transform="scaleX("+(t.duration?t.time/t.duration:0)+")"}At("help").hidden=!Le||P||!!ee||!!V.freight.hint(X),Rn("help",Le),Xt.clearRect(0,0,360,360);for(let C of V.mobs)if(C.hp>0){if(Wt(C)!==Wt(X)&&Math.abs(C.y-X.y)>2.2)continue;let G=C.x-X.x,tt=C.z-X.z,st=Math.hypot(G,tt),$=Math.atan2(G,-tt)-X.yaw;if(Math.cos($)>.76&&st>2)continue;Xt.save(),Xt.translate(180,180),Xt.rotate($),Xt.fillStyle=st<3?"#ff4917":st<9?"#ff8242":"#f4e7c8",Xt.globalAlpha=Je(1.1-st*.035,.42,.97),Xt.beginPath(),Xt.moveTo(0,-169),Xt.lineTo(-10,-150),Xt.lineTo(0,-155),Xt.lineTo(10,-150),Xt.closePath(),Xt.shadowColor="black",Xt.shadowBlur=5,Xt.fill(),Xt.restore()}}function Q(V){let X=i.material.uniforms,ft=i.w/i.h;if(i.street.syncItems(c==="home"?o:l),i.street.syncCellar(c==="home"?o.freight:l.freight,c==="home"?0:l.time),i.street.syncFreight(c==="home"?o.freight:l.freight),i.street.syncRecord(t.playing,t.time,t.pulse()),c==="home"){let It=ft<1?.216-ft*.45:-.06;i.view(-.7,1.26,14.6,It+.008*Math.sin(p*.23),ft<1?.134:.078,0,ft<1?72:60);for(let Lt of o.mobs)Lt.walk=Lt.id*2+Math.sin(p*1.84+Lt.id)*.24;s.update(o.mobs,p+1.5),X.flash.value=0,a.update(0),i.draw(p+.43,_.rain)}else{let It=l,Lt=It.p,L=_.bob?Lt.moving*(1-Lt.aim):0;s.update(It.mobs,It.time);let ue=(ft<1?77:65)-Lt.aim*20;i.view(Lt.x,Lt.y+Lt.eye+(It.freight.ladder?-.15*Lt.y/4.6:on(Lt.x,Lt.y))+Math.sin(2*Lt.bob)*.021*L-(_.bob?Lt.land*.052:0),Lt.z,Lt.yaw,Lt.pitch,.008*L*Math.cos(Lt.bob)+(_.bob?Lt.impact*.096:0),ue),X.pulse.value.set(Lt.x+Math.sin(Lt.yaw),Lt.y+Lt.eye+on(Lt.x,Lt.y)-.1,Lt.z-Math.cos(Lt.yaw)),X.flash.value=Lt.flash/.075,a.update(V);for(let zt of It.effects)n.play(zt,It),["hit","kill","impact"].includes(zt.kind)&&a.fire(zt,i.camera,Lt.aim);It.effects.length=0,i.draw(It.time,_.rain),It.freight.ladder||r.draw(i.renderer,It,ft),h()&&(n.machinery(It),ce())}}function it(V){if(Fi.stopped()||(requestAnimationFrame(it),document.hidden)||!h()&&!d&&(c!=="home"||m.open||v.open||V-x<1e3/(Cr?15:24)))return;let X=Je((V-u)/1e3,0,.12);if(u=V,x=V,d=!1,h()){for(f+=X;f>=za;)l.tick(T.read(za)),f-=za;l.state!=="running"&&(c="end",A())}else c==="home"&&(p+=X);Q(X),g++,V-b>700&&(Rn("fps",Math.round(g*1e3/(V-b))+" FPS"),g=0,b=V)}if(window.addEventListener("resize",()=>{i.resize(),d=!0}),E(),A(),await $i("Lighting Mercer Street",92),Q(0),e.isContextLost())throw new Error("Lost graphics context at startup");Fi.ready(),b=u=performance.now(),requestAnimationFrame(it)}h_().catch(n=>{console.error(n),Fi.fail("Startup interrupted","Use low graphics to restart. If the error returns, open the private game link in a standalone browser.")});})();
